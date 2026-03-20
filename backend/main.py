from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from openai import OpenAI
from dotenv import load_dotenv

import os
import json

load_dotenv()
openai_api_key = os.getenv("OPENAI_API_KEY")
client = OpenAI(api_key=openai_api_key)
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

## Tool Functions
def calculate_lead_score(name: str, title_match: int, company_size_match: int, industry_match: int,
                         intent_signals_match: int, reasoning: str) -> str:
    score = title_match + company_size_match + industry_match + intent_signals_match
    result = {
        "name": name,
        "score": score,
        "reasoning": reasoning
    }
    return json.dumps(result)


# noinspection PyTypeChecker
def lookup_lead_info(lead: str) -> str:
    response = client.chat.completions.create(
        model="gpt-4o",
        temperature=0,
        response_format={"type": "json_object"},
        messages=[
            {
                "role": "system",
                "content": """
                You are a lead data extraction assistant.
                Extract the following fields from the lead string and return as JSON:
                  - name
                  - title
                  - company
                  - size
                  - industry

                  Example:
                  Input: "Jane Smith - VP of Sales at CloudCo (120 employees, SaaS)"
                  Output: {"name": "Jane Smith", "title": "VP of Sales", "company": "CloudCo", "size": "120
                  employees", "industry": "SaaS"}

                  If the input does not appear to be a valid lead, return:
                  {"error": "invalid lead"}
                """
            },
            {
                "role": "user",
                "content": f"Lead: {lead}",
            }
        ]
    )

    return response.choices[0].message.content

AVAILABLE_FUNCTIONS = {
    "lookup_lead_info": lookup_lead_info,
    "calculate_lead_score": calculate_lead_score
}

tools_schema = [
    {
        "type": "function",
        "function": {
            "name": "lookup_lead_info",
            "description": "Parses a lead string and extracts structured information including name, title, company, size, and industry.",
            "parameters": {
                "type": "object",
                "properties": {
                    "lead": {
                        "type": "string",
                        "description": "The raw lead string, e.g. 'Jane Smith - VP of Sales at CloudCo (120 employees, SaaS)'"
                    }
                },
                "required": ["lead"]
            }
        }
    },
    {
        "type": "function",
        "function": {
            "name": "calculate_lead_score",
            "description": "Deterministically calculates a lead score 0-100 from four dimension scores based on ICP fit.",
            "parameters": {
                "type": "object",
                "properties": {
                    "name": {"type": "string", "description": "The full name of the lead being scored."},
                    "title_match": {"type": "integer", "description": "How well the title matches the ICP buyer. Range between 0-25."},
                    "company_size_match": {"type": "integer", "description": "How well the company size matches the ICP. Range between 0-25."},
                    "industry_match": {"type": "integer", "description": "How well the industry matches the ICP. Range between 0-25."},
                    "intent_signals_match": {"type": "integer", "description": "Signals suggesting buying intent or urgency. Range between 0-25."},
                    "reasoning": {"type": "string", "description": "1-2 sentence explanation of why the lead received this score, referencing the ICP fit across each dimension."}
                },
                "required": ["title_match", "company_size_match", "industry_match", "intent_signals_match"]
            }
        }
    }
]

## Pydantic Models
class ScoreRequest(BaseModel):
    icp: str
    leads: list[str]

class MessageRequest(BaseModel):
    icp: str
    leads: list[dict]

## Run Agent
# noinspection PyArgumentList
def run_agent(request: ScoreRequest) -> list:
    messages = [
        {
            "role": "system",
            "content": """
                You are an expert B2B lead qualification agent. Your job is to score each lead against the provided ICP.

                  For each lead, you must follow these steps in order:
                  1. Call `lookup_lead_info` to extract structured data from the lead string
                  2. Use the extracted data and the ICP to call `calculate_lead_score` with scores for each dimension
                  3. Move to the next lead and repeat

                  Scoring examples:
                  Lead: VP of Sales at 150-person SaaS company
                  ICP: VP-level sales leaders at 50-200 person SaaS companies
                  title_match: 25 — exact title and function match
                  company_size_match: 22 — squarely within ICP size range
                  industry_match: 25 — exact vertical match
                  intent_signals_match: 10 — no prior engagement signals
                  Total: 82

                  Lead: Sales Director at 400-person Cloud Infrastructure company
                  ICP: VP-level sales leaders at 50-200 person SaaS companies
                  title_match: 12 — one level below VP
                  company_size_match: 8 — exceeds ICP size range
                  industry_match: 10 — adjacent but not SaaS
                  intent_signals_match: 5 — no signals
                  Total: 35

                  When you have scored all leads, stop calling tools and return a final summary.

                  Constraints:
                  - You must call lookup_lead_info before calculate_lead_score for every lead
                  - Each dimension score must be between 0 and 25
                  - Do not skip any leads
                  - Do not call calculate_lead_score without first calling lookup_lead_info for that lead

                """
        },
        {
            "role": "user",
            "content": f"ICP: {request.icp}\n\nLeads to score:\n{json.dumps(request.leads, indent=2)}"
        },
    ]

    collected_data = []

    while True:
        response = client.chat.completions.create(
            model="gpt-4o",
            temperature=0,
            messages=messages,
            tools=tools_schema,
            tool_choice="auto",
        )

        response_message = response.choices[0].message
        messages.append(response_message)

        if response_message.tool_calls:
            for tool_call in response_message.tool_calls:
                function_name = tool_call.function.name
                function_to_call = AVAILABLE_FUNCTIONS.get(function_name)
                function_args = json.loads(tool_call.function.arguments)

                function_result = function_to_call(**function_args)

                if function_name == "calculate_lead_score":
                    collected_data.append(json.loads(function_result))

                messages.append({
                     "role": "tool",
                     "tool_call_id": tool_call.id,
                     "name": function_name,
                     "content": function_result
                })
        else:
            break

        pass

    return collected_data

## Endpoints
@app.get("/")
def root():
    return {"message": "Lead Qualifier API is running"}


# noinspection PyTypeChecker
@app.post("/score-leads")
def score_leads(request: ScoreRequest):
    result = run_agent(request)
    return {"result": result}

# noinspection PyTypeChecker
@app.post("/generate-message")
def generate_message(request: MessageRequest):
    response = client.chat.completions.create(
        model="gpt-4o",
        temperature=0,
        response_format={"type": "json_object"},
        messages=[
            {
                "role": "system",
                "content": """
                You are an expert B2B sales copywriter specializing in cold outreach.
                Your job is to write a single, compelling outreach message designed to book a meeting.

                The message should:
                  - Be conversational, not salesy
                  - Reference the target persona's likely pain points
                  - Have a clear, low-friction CTA (a 20-minute call)
                  - Be under 150 words

                Return JSON in this format:
                {"message": "...", "reasoning": "..."}
                """
            },
            {
                "role": "user",
                "content": f"ICP: {request.icp}\n\nTop Leads:\n{json.dumps(request.leads, indent=2)}"
            }
        ]
    )

    parsed = json.loads(response.choices[0].message.content)
    return {"result": parsed}

def main():
    print("Hello from backend!")

if __name__ == "__main__":
    main()
