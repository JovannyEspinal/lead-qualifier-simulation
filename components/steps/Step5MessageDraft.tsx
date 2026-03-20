"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface Step5MessageDraftProps {
  onNext: () => void;
  scoredLeads: { name: string; company: string; title: string; score: number; reasoning: string }[];
  icpText: string;
}

export default function Step5MessageDraft({ onNext, scoredLeads, icpText }: Step5MessageDraftProps) {
  // TODO: Replace with API call
  // POST http://localhost:8000/generate-message
  // Body: { icp: icpText, leads: scoredLeads }
  // Returns: { result: { message: string, reasoning: string } }
  // On response: stream message into streamedText char by char, set reasoning, setIsComplete(true)
  const [streamedText, setStreamedText] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedMessage, setEditedMessage] = useState("");
  const [reasoning, setReasoning] = useState("");

  useEffect(() => {
    const fetchMessage = async () => {
      const response = await fetch("http://localhost:8000/generate-message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ icp: icpText, leads: scoredLeads }),
      });

      const data = await response.json();
      const message = data.result.message;
      const reason = data.result.reasoning;

      setReasoning(reason);
      setEditedMessage(message);

      let idx = 0;
      const speed = 18;
      const interval = setInterval(() => {
        if (idx < message.length) {
          setStreamedText(message.slice(0, idx + 1));
          idx++;
        } else {
          clearInterval(interval);
          setIsComplete(true);
        }
      }, speed);

      return () => clearInterval(interval);
    };

    fetchMessage();
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-16">
      <motion.div
        className="w-full max-w-2xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-foreground/10 bg-foreground/5 mb-4">
            <span className="text-xs text-muted-foreground font-medium">Step 6 of 8</span>
          </div>
          <h2 className="text-4xl font-bold text-foreground mb-3">
            {isComplete ? "Your Outreach Message" : "Crafting your outreach message..."}
          </h2>
          <p className="text-muted-foreground text-lg">
            {isComplete
              ? "Personalized for your top ICP matches"
              : "AI is generating a tailored message for your leads"}
          </p>
        </div>

        {/* Message card */}
        <motion.div
          className="rounded-2xl border border-foreground/10 bg-foreground/[0.02] overflow-hidden"
        >
          {/* Card header */}
          <div className="px-6 py-5 border-b border-foreground/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/40" />
                <div className="w-3 h-3 rounded-full bg-amber-500/40" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/40" />
              </div>
              <span className="text-sm text-foreground/40 ml-2">outreach_v1.txt</span>
            </div>
            <AnimatePresence>
              {!isComplete && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-blue-400"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">Writing</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Message content */}
          <div className="p-8">
            {isEditing ? (
              <Textarea
                value={editedMessage}
                onChange={(e) => setEditedMessage(e.target.value)}
                className="min-h-[200px] bg-transparent border-none text-foreground/80 text-base leading-relaxed resize-none focus:ring-0 p-0"
                autoFocus
              />
            ) : (
              <p className="text-foreground/80 text-base leading-relaxed whitespace-pre-wrap min-h-[200px]">
                {isComplete ? editedMessage : streamedText}
                {!isComplete && (
                  <motion.span
                    className="inline-block w-0.5 h-5 bg-blue-400 ml-0.5 align-middle"
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                  />
                )}
              </p>
            )}
          </div>
        </motion.div>

        {/* Reasoning card */}
        <AnimatePresence>
          {isComplete && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mt-4 rounded-2xl border border-blue-500/20 bg-blue-500/5 p-5"
            >
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3.5 h-3.5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-blue-400 mb-1 uppercase tracking-wider">AI Reasoning</p>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    {reasoning}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Actions */}
        <AnimatePresence>
          {isComplete && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.4 }}
              className="flex items-center justify-between mt-6"
            >
              <Button
                variant="outline"
                onClick={() => setIsEditing(!isEditing)}
                className="h-14 px-6 border-foreground/10 bg-foreground/5 text-foreground/80 hover:bg-foreground/10 hover:text-foreground rounded-2xl text-base"
              >
                {isEditing ? (
                  <>
                    <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Done Editing
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit Message
                  </>
                )}
              </Button>
              <Button
                onClick={onNext}
                className="h-14 px-10 bg-blue-600 hover:bg-blue-500 text-white font-medium hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-200 rounded-2xl text-base"
              >
                Run Simulation
                <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
