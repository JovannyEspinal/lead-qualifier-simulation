"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { SAMPLE_LEADS } from "@/lib/data";

interface Step4LeadScoringProps {
  onNext: () => void;
  leads: typeof SAMPLE_LEADS;
  icpText: string;
  onScoredLeadsCapture: (leads: { name: string; company: string; title: string; score: number; reasoning: string }[]) => void;
}

function Tooltip({ text, children }: { text: string; children: React.ReactNode }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative inline-flex" onMouseEnter={() => setVisible(true)} onMouseLeave={() => setVisible(false)}>
      {children}
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-52 bg-zinc-900 border border-white/10 text-xs text-zinc-300 rounded-xl px-3 py-2 leading-relaxed shadow-xl z-50 text-center pointer-events-none"
          >
            {text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ScoreBadge({ score }: { score: number }) {
  const color =
    score >= 85
      ? "text-emerald-400"
      : score >= 65
      ? "text-amber-400"
      : "text-red-400";
  return (
    <Tooltip text="Scored 0-100 across title fit, company size, industry match, and buying intent signals.">
      <span className={`text-2xl font-bold tabular-nums cursor-default ${color}`}>{score}</span>
    </Tooltip>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Hot: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    Warm: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    Cold: "bg-red-500/15 text-red-400 border-red-500/30",
  };
  return (
    <Tooltip text="Hot = 85+, Warm = 65–84, Cold = below 65. Based on ICP alignment across four dimensions.">
      <span
        className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold border cursor-default ${
          styles[status] || styles.Cold
        }`}
      >
        {status}
      </span>
    </Tooltip>
  );
}

interface ScoredLead {
  id: number;
  name: string;
  company: string;
  title: string;
  score: number;
  status: "Hot" | "Warm" | "Cold";
  reasoning: string;
}

export default function Step4LeadScoring({ onNext, leads, icpText, onScoredLeadsCapture }: Step4LeadScoringProps) {
  console.log("Step4 received:", { leads, icpText });
  const [scoredLeads, setScoredLeads] = useState<ScoredLead[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(0);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [selected, setSelected] = useState<Set<number>>(
    new Set<number>()
  );

  // TODO: Replace with API call
  // POST /api/score-leads
  // Body: { csvData: string, icpText: string }
  // Returns: streamed NDJSON — one scored lead per line: { id: number, name: string, company: string, title: string, score: number, status: "Hot" | "Warm" | "Cold", reasoning: string }
  useEffect(() => {
    const fetchScores = async () => {
      const leadStrings = leads.map(
        (lead) => `${lead.name} - ${lead.title} at ${lead.company} (${lead.companySize}, ${lead.industry})`
      );

      const response = await fetch("http://localhost:8000/score-leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ icp: icpText, leads: leadStrings }),
      })
      const data = await response.json();

      const scored = data.result.map((lead: { name: string; score: number; reasoning: string }, index: number) => ({
        id: index + 1,
        name: lead.name,
        company: leads[index].company,
        title: leads[index].title,
        score: lead.score,
        status: lead.score >= 85 ? "Hot" : lead.score >= 65 ? "Warm" : "Cold",
        reasoning: lead.reasoning,
      }));

      setScoredLeads(scored);
      onScoredLeadsCapture(scored.map(({ name, company, title, score, reasoning }: ScoredLead) => ({ name, company, title, score, reasoning })));
      setIsLoading(false);
    }

    fetchScores();
  }, []);

  useEffect(() => {
    if (visibleCount < scoredLeads.length) {
      const timer = setTimeout(() => {
        setVisibleCount((v) => v + 1);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [visibleCount, scoredLeads]);

  const toggleSelect = (id: number) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const allDone = visibleCount >= scoredLeads.length && scoredLeads.length > 0;

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6">
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2.5 h-2.5 rounded-full bg-blue-400"
              animate={{ opacity: [0.3, 1, 0.3], y: [0, -8, 0] }}
              transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </div>
        <p className="text-muted-foreground text-lg">Scoring your leads...</p>
        <p className="text-sm text-muted-foreground/50">This may take a few seconds</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-16">
      <motion.div
        className="w-full max-w-5xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-foreground/10 bg-foreground/5 mb-4">
            <span className="text-xs text-muted-foreground font-medium">Step 5 of 8</span>
          </div>
          <h2 className="text-4xl font-bold text-foreground mb-3">Lead Scoring</h2>
          <p className="text-muted-foreground text-lg">
            AI is evaluating each lead against your ICP
          </p>
        </div>

        {/* Scoring animation header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <AnimatePresence mode="wait">
              {!allDone ? (
                <motion.div
                  key="scoring"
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
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          delay: i * 0.2,
                        }}
                      />
                    ))}
                  </div>
                  <span className="text-base text-muted-foreground">
                    Scoring leads... {visibleCount}/{scoredLeads.length}
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key="done"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-2"
                >
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center">
                    <svg
                      className="w-3 h-3 text-emerald-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="text-base text-emerald-400 font-medium">
                    Scoring complete
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <p className="text-sm text-muted-foreground">
            Click a row to see AI reasoning
          </p>
        </div>

        {/* Table */}
        <div className="rounded-2xl border border-foreground/10 overflow-hidden bg-foreground/[0.02]">
          <table className="w-full">
            <thead>
              <tr className="border-b border-foreground/10">
                <th className="px-5 py-4 w-10"></th>
                <th className="px-5 py-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Name
                </th>
                <th className="px-5 py-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Company
                </th>
                <th className="px-5 py-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Title
                </th>
                <th className="px-5 py-4 text-center text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Score
                </th>
                <th className="px-5 py-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {scoredLeads.slice(0, visibleCount).map((lead) => (
                  <React.Fragment key={lead.id}>
                    <motion.tr
                      key={`row-${lead.id}`}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      onClick={() =>
                        setExpandedId(expandedId === lead.id ? null : lead.id)
                      }
                      className={`border-b border-foreground/5 cursor-pointer transition-colors ${
                        expandedId === lead.id
                          ? "bg-blue-500/5"
                          : "hover:bg-foreground/[0.03]"
                      }`}
                    >
                      <td className="px-5 py-5 w-10" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={selected.has(lead.id)}
                          onChange={() => toggleSelect(lead.id)}
                          className="w-4 h-4 rounded border-foreground/20 bg-foreground/5 text-blue-500 cursor-pointer accent-blue-500"
                        />
                      </td>
                      <td className="px-5 py-5">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-foreground/10 flex items-center justify-center text-xs font-bold text-foreground/80">
                            {lead.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </div>
                          <span className="text-base text-foreground font-medium">
                            {lead.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-5 text-base text-foreground/80">
                        {lead.company}
                      </td>
                      <td className="px-5 py-5 text-base text-muted-foreground">
                        {lead.title}
                      </td>
                      <td className="px-5 py-5 text-center">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
                        >
                          <ScoreBadge score={lead.score} />
                        </motion.div>
                      </td>
                      <td className="px-5 py-5">
                        <StatusBadge status={lead.status} />
                      </td>
                    </motion.tr>
                    <AnimatePresence>
                      {expandedId === lead.id && (
                        <motion.tr
                          key={`expanded-${lead.id}`}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <td colSpan={6} className="px-5 pb-5 bg-blue-500/[0.04] border-b border-foreground/5">
                            <motion.div
                              initial={{ height: 0 }}
                              animate={{ height: "auto" }}
                              exit={{ height: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="flex items-start gap-3 pt-3 pl-14">
                                <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                  <svg
                                    className="w-3.5 h-3.5 text-blue-400"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                  </svg>
                                </div>
                                <p className="text-base text-foreground/80 leading-relaxed">
                                  {lead.reasoning}
                                </p>
                              </div>
                            </motion.div>
                          </td>
                        </motion.tr>
                      )}
                    </AnimatePresence>
                  </React.Fragment>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {/* Generate button */}
        <AnimatePresence>
          {allDone && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="flex items-center justify-between mt-8"
            >
              <p className="text-base text-muted-foreground">
                {selected.size} of {scoredLeads.length} leads selected
              </p>
              <Button
                onClick={onNext}
                className="h-14 px-10 bg-blue-600 hover:bg-blue-500 text-white font-medium hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-200 rounded-2xl text-base"
              >
                Generate Message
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
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
