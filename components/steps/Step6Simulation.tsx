"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ITERATION_MESSAGES,
  ITERATION_PERSONAS,
  BOOKING_RATES,
  type Persona,
  type PersonaReaction,
} from "@/lib/data";

interface Step6SimulationProps {
  onNext: () => void;
}

const REACTION_STYLES: Record<
  PersonaReaction,
  { label: string; className: string }
> = {
  "Booked Meeting": {
    label: "Booked Meeting",
    className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  },
  Interested: {
    label: "Interested",
    className: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  },
  Ignored: {
    label: "Ignored",
    className: "bg-foreground/10 text-muted-foreground border-foreground/20",
  },
  Objection: {
    label: "Objection",
    className: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  },
  Blocked: {
    label: "Blocked",
    className: "bg-red-500/15 text-red-400 border-red-500/30",
  },
};

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);
}

function getAvatarColor(name: string) {
  const colors = [
    "bg-blue-500/30",
    "bg-purple-500/30",
    "bg-emerald-500/30",
    "bg-amber-500/30",
    "bg-red-500/30",
    "bg-pink-500/30",
    "bg-cyan-500/30",
    "bg-indigo-500/30",
  ];
  const idx = name.charCodeAt(0) % colors.length;
  return colors[idx];
}

function diffMessages(oldMsg: string, newMsg: string): React.ReactNode[] {
  const oldWords = oldMsg.split(" ");
  const newWords = newMsg.split(" ");
  const result: React.ReactNode[] = [];

  let i = 0;
  let j = 0;
  while (j < newWords.length) {
    if (i < oldWords.length && oldWords[i] === newWords[j]) {
      result.push(<span key={j}>{newWords[j]} </span>);
      i++;
      j++;
    } else {
      result.push(
        <span
          key={j}
          className="bg-blue-500/20 text-blue-300 rounded px-0.5"
        >
          {newWords[j]}{" "}
        </span>
      );
      j++;
      if (i < oldWords.length && !newWords.slice(j, j + 3).includes(oldWords[i])) {
        i++;
      }
    }
  }
  return result;
}

export default function Step6Simulation({ onNext }: Step6SimulationProps) {
  const [currentIteration, setCurrentIteration] = useState(0);
  const [visiblePersonas, setVisiblePersonas] = useState<number>(0);
  const [isRunning, setIsRunning] = useState(true);
  const [iterationPersonas, setIterationPersonas] = useState<Persona[][]>([[]]);

  const TOTAL_ITERATIONS = 3;

  // TODO: Replace with API call
  // POST /api/run-simulation
  // Body: { message: string, leads: { name: string, title: string, company: string }[], iterations: number }
  // Returns: streamed NDJSON — each line is one persona result for the current iteration:
  //   { iteration: number, updatedMessage: string, bookingRate: number, persona: { name: string, title: string, company: string, reaction: PersonaReaction, quote: string } }
  //   Iterate through all personas per iteration, then advance to next iteration with a revised message, until all iterations complete.
  useEffect(() => {
    if (!isRunning) return;

    const personas = ITERATION_PERSONAS[currentIteration] || [];

    if (visiblePersonas < personas.length) {
      const timer = setTimeout(() => {
        setVisiblePersonas((v) => v + 1);
      }, 350);
      return () => clearTimeout(timer);
    } else if (currentIteration < TOTAL_ITERATIONS - 1) {
      const timer = setTimeout(() => {
        setCurrentIteration((v) => v + 1);
        setVisiblePersonas(0);
        setIterationPersonas((prev) => [...prev, []]);
      }, 2500);
      return () => clearTimeout(timer);
    } else {
      setIsRunning(false);
    }
  }, [visiblePersonas, currentIteration, isRunning]);

  useEffect(() => {
    setIterationPersonas((prev) => {
      const updated = [...prev];
      const personas = ITERATION_PERSONAS[currentIteration] || [];
      updated[currentIteration] = personas.slice(0, visiblePersonas);
      return updated;
    });
  }, [visiblePersonas, currentIteration]);

  const progress = ((currentIteration * 8 + visiblePersonas) / (TOTAL_ITERATIONS * 8)) * 100;
  const currentMessage = ITERATION_MESSAGES[currentIteration];
  const prevMessage = currentIteration > 0 ? ITERATION_MESSAGES[currentIteration - 1] : null;
  const currentRate = BOOKING_RATES[currentIteration];

  return (
    <div className="min-h-screen flex flex-col px-6 py-16">
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-foreground/10 bg-foreground/5 mb-4">
            <span className="text-xs text-muted-foreground font-medium">Step 7 of 8</span>
          </div>
          <h2 className="text-4xl font-bold text-foreground mb-3">Simulation Loop</h2>
          <p className="text-muted-foreground text-lg">
            Testing your message across {TOTAL_ITERATIONS} iterations of diverse personas
          </p>
        </div>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-base text-muted-foreground">
              Iteration {currentIteration + 1} of {TOTAL_ITERATIONS} · {Math.round(progress)}% complete
            </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={currentIteration}
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-base font-semibold"
                style={{
                  color: currentRate >= 60 ? "#10b981" : currentRate >= 45 ? "#f59e0b" : "#3b82f6",
                }}
              >
                {currentRate}% booking rate
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="h-2 rounded-full bg-foreground/10 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-500"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Two-panel layout */}
        <div className="grid grid-cols-2 gap-6">
          {/* Left: Message */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-base font-semibold text-foreground">Current Message</span>
              <AnimatePresence>
                {currentIteration > 0 && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-xs px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-400 border border-blue-500/30"
                  >
                    v{currentIteration + 1} — updated
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIteration}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.4 }}
                className="rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-6"
              >
                <p className="text-base text-foreground/80 leading-relaxed">
                  {prevMessage
                    ? diffMessages(prevMessage, currentMessage)
                    : currentMessage}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Iteration stats */}
            <div className="grid grid-cols-3 gap-3">
              {BOOKING_RATES.slice(0, currentIteration + 1).map((rate, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={`p-4 rounded-2xl border text-center ${
                    i === currentIteration
                      ? "border-blue-500/30 bg-blue-500/10"
                      : "border-foreground/10 bg-foreground/[0.02]"
                  }`}
                >
                  <p className="text-xl font-bold text-foreground">{rate}%</p>
                  <p className="text-sm text-muted-foreground mt-0.5">Iter {i + 1}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Personas feed */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-base font-semibold text-foreground">Live Persona Feed</span>
              <span className="text-sm text-muted-foreground">
                {visiblePersonas} / {ITERATION_PERSONAS[currentIteration]?.length || 8} responded
              </span>
            </div>

            <div className="space-y-2.5 max-h-[520px] overflow-y-auto pr-1">
              <AnimatePresence>
                {(iterationPersonas[currentIteration] || []).map((persona, i) => {
                  const style = REACTION_STYLES[persona.reaction];
                  return (
                    <motion.div
                      key={`${currentIteration}-${i}`}
                      initial={{ opacity: 0, x: 20, scale: 0.95 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="flex items-start gap-3 p-4 rounded-2xl border border-foreground/[0.06] bg-foreground/[0.02] hover:bg-foreground/[0.04] transition-colors"
                    >
                      {/* Avatar */}
                      <div
                        className={`w-10 h-10 rounded-full ${getAvatarColor(persona.name)} flex items-center justify-center text-xs font-bold text-white flex-shrink-0`}
                      >
                        {getInitials(persona.name)}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <div>
                            <span className="text-base font-medium text-foreground">
                              {persona.name}
                            </span>
                            <span className="text-sm text-muted-foreground ml-1.5">
                              {persona.title} @ {persona.company}
                            </span>
                          </div>
                          <span
                            className={`flex-shrink-0 text-xs px-2 py-0.5 rounded-full border font-medium ${style.className}`}
                          >
                            {style.label}
                          </span>
                        </div>
                        {persona.quote && (
                          <p className="text-sm text-muted-foreground italic">
                            &ldquo;{persona.quote}&rdquo;
                          </p>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Continue button */}
        <AnimatePresence>
          {!isRunning && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="flex justify-center mt-10"
            >
              <Button
                onClick={onNext}
                className="h-14 px-12 bg-blue-600 hover:bg-blue-500 text-white font-medium hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-200 rounded-2xl text-base"
              >
                View Results
                <svg
                  className="ml-2 w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
