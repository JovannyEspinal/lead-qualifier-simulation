export const SAMPLE_LEADS = [
  {
    id: 1,
    name: "Sarah Chen",
    company: "TechFlow Inc",
    title: "VP of Sales",
    email: "sarah@techflow.com",
    industry: "SaaS",
    companySize: "150 employees",
  },
  {
    id: 2,
    name: "Marcus Johnson",
    company: "DataPipe",
    title: "Head of Revenue",
    email: "marcus@datapipe.com",
    industry: "Data Analytics",
    companySize: "80 employees",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    company: "CloudBase",
    title: "Sales Director",
    email: "emily@cloudbase.com",
    industry: "Cloud Infrastructure",
    companySize: "320 employees",
  },
  {
    id: 4,
    name: "James Park",
    company: "Nexus AI",
    title: "Chief Revenue Officer",
    email: "james@nexusai.com",
    industry: "AI/ML",
    companySize: "45 employees",
  },
  {
    id: 5,
    name: "Priya Patel",
    company: "ScaleUp",
    title: "VP Business Development",
    email: "priya@scaleup.com",
    industry: "FinTech",
    companySize: "200 employees",
  },
];

export const LEAD_SCORES = [
  {
    id: 1,
    name: "Sarah Chen",
    company: "TechFlow Inc",
    title: "VP of Sales",
    score: 92,
    status: "Hot",
    reasoning:
      "Strong ICP match — VP Sales at a 150-person SaaS company squarely in our target range. Active signals suggest she's evaluating tools in this space. Budget authority confirmed at this level.",
  },
  {
    id: 4,
    name: "James Park",
    company: "Nexus AI",
    title: "Chief Revenue Officer",
    score: 88,
    status: "Hot",
    reasoning:
      "CRO at a high-growth AI startup with full budget authority. Company size fits perfectly within ICP range. Fast-growing team likely experiencing the exact lead qualification pain we solve.",
  },
  {
    id: 5,
    name: "Priya Patel",
    company: "ScaleUp",
    title: "VP Business Development",
    score: 79,
    status: "Warm",
    reasoning:
      "Good fit on title and company size, but FinTech is a secondary market for us. VP BizDev has slightly less direct ownership of sales efficiency than VP Sales. Worth pursuing with tailored messaging.",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    company: "CloudBase",
    title: "Sales Director",
    score: 71,
    status: "Warm",
    reasoning:
      "Right title and strong decision-making authority, but at 320 employees CloudBase may be at the upper edge of our sweet spot. Cloud Infrastructure vertical is adjacent but not core to our ICP.",
  },
  {
    id: 2,
    name: "Marcus Johnson",
    company: "DataPipe",
    title: "Head of Revenue",
    score: 58,
    status: "Cold",
    reasoning:
      "Data Analytics focus doesn't align well with our core ICP. While the title is relevant, DataPipe's 80-person team is likely solving different pain points. Lower priority for this campaign.",
  },
];

export const DRAFT_MESSAGE = `Hi {first_name}, I noticed TechFlow has been scaling its sales team rapidly — congrats on the growth. Most VP Sales leaders I talk to at this stage are dealing with the same bottleneck: their reps are spending 40% of their time on leads that never convert. We built an AI agent that qualifies leads in real time, scores them automatically, and only surfaces the ones worth your team's time. Would it be worth a 20-minute call to see if it's relevant for TechFlow? Happy to show you a live demo.`;

export const ITERATION_MESSAGES = [
  `Hi {first_name}, I noticed TechFlow has been scaling its sales team rapidly — congrats on the growth. Most VP Sales leaders I talk to at this stage are dealing with the same bottleneck: their reps are spending 40% of their time on leads that never convert. We built an AI agent that qualifies leads in real time, scores them automatically, and only surfaces the ones worth your team's time. Would it be worth a 20-minute call to see if it's relevant for TechFlow? Happy to show you a live demo.`,

  `Hi {first_name}, scaling a sales team at TechFlow's stage is exciting — and chaotic. The #1 complaint I hear from VP Sales at Series B SaaS companies? Their reps are buried in unqualified leads. We built an AI qualification layer that scores leads in real time and routes only the high-probability ones to your reps. Teams using it typically reclaim 30% of rep capacity within the first month. Worth 20 minutes to see if it maps to your situation?`,

  `Hi {first_name}, I work with VP Sales leaders at Series B SaaS companies who are scaling fast but watching rep productivity stall. Sound familiar? The root cause is almost always the same: reps spending hours on leads that were never going to close. Our AI qualification engine fixes that — it scores and routes leads automatically so your team only touches the ones worth their time. Customers see 30%+ improvement in rep utilization within 30 days. Want to see it live? I can show you in 20 minutes.`,
];

export type PersonaReaction =
  | "Booked Meeting"
  | "Interested"
  | "Ignored"
  | "Objection"
  | "Blocked";

export interface Persona {
  name: string;
  title: string;
  company: string;
  reaction: PersonaReaction;
  quote?: string;
}

export const ITERATION_PERSONAS: Persona[][] = [
  [
    {
      name: "Alex Turner",
      title: "VP Sales",
      company: "Stripe",
      reaction: "Booked Meeting",
      quote: "This speaks directly to my pain. Let's talk.",
    },
    {
      name: "Diana Lee",
      title: "Sales Director",
      company: "Notion",
      reaction: "Interested",
      quote: "Intriguing — I'd want to see the data first.",
    },
    {
      name: "Ryan Cooper",
      title: "Head of Revenue",
      company: "Figma",
      reaction: "Ignored",
    },
    {
      name: "Sofia Martinez",
      title: "CRO",
      company: "Linear",
      reaction: "Booked Meeting",
      quote: "20 minutes? Absolutely. When are you free?",
    },
    {
      name: "Tom Bradley",
      title: "VP Sales",
      company: "Vercel",
      reaction: "Objection",
      quote: "We already have a solution in place.",
    },
    {
      name: "Nina Okafor",
      title: "Sales Director",
      company: "Loom",
      reaction: "Interested",
      quote: "How does this integrate with our CRM?",
    },
    {
      name: "Chris Wong",
      title: "VP Business Dev",
      company: "Retool",
      reaction: "Ignored",
    },
    {
      name: "Aisha Johnson",
      title: "Chief Revenue Officer",
      company: "Amplitude",
      reaction: "Booked Meeting",
      quote: "Send me a calendar link.",
    },
  ],
  [
    {
      name: "Alex Turner",
      title: "VP Sales",
      company: "Stripe",
      reaction: "Booked Meeting",
      quote: "The ROI framing is what got me. Let's move forward.",
    },
    {
      name: "Diana Lee",
      title: "Sales Director",
      company: "Notion",
      reaction: "Booked Meeting",
      quote: "The 30% stat is compelling. I want to verify it.",
    },
    {
      name: "Ryan Cooper",
      title: "Head of Revenue",
      company: "Figma",
      reaction: "Interested",
      quote: "More relevant than the first message. Tell me more.",
    },
    {
      name: "Sofia Martinez",
      title: "CRO",
      company: "Linear",
      reaction: "Booked Meeting",
      quote: "Exactly what we're dealing with. Book it.",
    },
    {
      name: "Tom Bradley",
      title: "VP Sales",
      company: "Vercel",
      reaction: "Interested",
      quote: "Our current solution has gaps. Worth exploring.",
    },
    {
      name: "Nina Okafor",
      title: "Sales Director",
      company: "Loom",
      reaction: "Booked Meeting",
      quote: "The rep utilization angle resonates. Let's talk.",
    },
    {
      name: "Chris Wong",
      title: "VP Business Dev",
      company: "Retool",
      reaction: "Interested",
      quote: "I'm passing this to our VP Sales.",
    },
    {
      name: "Aisha Johnson",
      title: "Chief Revenue Officer",
      company: "Amplitude",
      reaction: "Booked Meeting",
      quote: "30% productivity gain in 30 days? I need to see this.",
    },
  ],
  [
    {
      name: "Alex Turner",
      title: "VP Sales",
      company: "Stripe",
      reaction: "Booked Meeting",
      quote: "Best cold email I've gotten in months. Well done.",
    },
    {
      name: "Diana Lee",
      title: "Sales Director",
      company: "Notion",
      reaction: "Booked Meeting",
      quote: "Scheduled for next Tuesday.",
    },
    {
      name: "Ryan Cooper",
      title: "Head of Revenue",
      company: "Figma",
      reaction: "Booked Meeting",
      quote: "This version nailed the pain point. Booked.",
    },
    {
      name: "Sofia Martinez",
      title: "CRO",
      company: "Linear",
      reaction: "Booked Meeting",
      quote: "Already forwarded to my ops team.",
    },
    {
      name: "Tom Bradley",
      title: "VP Sales",
      company: "Vercel",
      reaction: "Booked Meeting",
      quote: "The urgency framing works. Let's do a call.",
    },
    {
      name: "Nina Okafor",
      title: "Sales Director",
      company: "Loom",
      reaction: "Booked Meeting",
      quote: "Solid message. Calendar invite sent.",
    },
    {
      name: "Chris Wong",
      title: "VP Business Dev",
      company: "Retool",
      reaction: "Interested",
      quote: "Sharing with the revenue team this week.",
    },
    {
      name: "Aisha Johnson",
      title: "Chief Revenue Officer",
      company: "Amplitude",
      reaction: "Booked Meeting",
      quote: "You had me at rep utilization. Let's go.",
    },
  ],
];

export const BOOKING_RATES = [37.5, 52, 68];

export const CHART_DATA = [
  { iteration: "Iteration 1", bookingRate: 37.5, ignored: 25, objection: 12.5 },
  { iteration: "Iteration 2", bookingRate: 52, ignored: 12.5, objection: 6.25 },
  { iteration: "Iteration 3", bookingRate: 68, ignored: 12.5, objection: 6.25 },
];

export const ICP_TEXT = `We help B2B SaaS companies with 50-500 employees, targeting VP-level and above sales and revenue leaders who are struggling with lead qualification and sales efficiency.`;
