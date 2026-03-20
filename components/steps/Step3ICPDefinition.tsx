"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ICP_TEXT } from "@/lib/data";

interface Step3ICPDefinitionProps {
  onNext: () => void;
  onICPCapture: (icpText: string) => void;
}

const DEFAULT_PATTERNS = [
  { label: "Titles", value: "VP / Director / CRO level", icon: "👤" },
  { label: "Industries", value: "SaaS · Data · AI · FinTech", icon: "🏭" },
  { label: "Company Size", value: "45–320 employees", icon: "🏢" },
  { label: "Seniority", value: "C-Suite & VP+ only", icon: "⭐" },
];

export default function Step3ICPDefinition({ onNext, onICPCapture }: Step3ICPDefinitionProps) {
  // TODO: Replace with API call
  // POST /api/infer-icp
  // Body: { csvData: string } — raw CSV content from the uploaded leads file
  // Returns: { icpText: string, detectedPatterns: { label: string, value: string }[], stats: { totalLeads: number, industries: number, seniorityPercent: number } }
  const [icpText, setIcpText] = useState(ICP_TEXT);
  const [patterns, setPatterns] = useState(DEFAULT_PATTERNS);

  const updatePattern = (index: number, value: string) => {
    setPatterns((prev) => prev.map((p, i) => (i === index ? { ...p, value } : p)));
  };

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
            <span className="text-xs text-muted-foreground font-medium">Step 3 of 8</span>
          </div>
          <h2 className="text-4xl font-bold text-foreground mb-3">Define Your ICP</h2>
          <p className="text-muted-foreground text-lg">
            Review detected patterns and refine your ideal customer profile
          </p>
        </div>

        {/* Split layout */}
        <div className="grid grid-cols-2 gap-6">
          {/* Left panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <div className="rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-8 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
                  <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-foreground font-semibold text-base">Your Leads</p>
                  <p className="text-muted-foreground text-sm">Detected patterns from 5 leads</p>
                </div>
              </div>

              <div className="space-y-3">
                {patterns.map((pattern, i) => (
                  <motion.div
                    key={pattern.label}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
                    className="flex items-start gap-3 p-5 rounded-2xl bg-foreground/[0.03] border border-foreground/[0.06]"
                  >
                    <div className="text-xl leading-none mt-0.5">{pattern.icon}</div>
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1 font-medium">
                        {pattern.label}
                      </p>
                      <Input
                        value={pattern.value}
                        onChange={(e) => updatePattern(i, e.target.value)}
                        className="h-8 bg-transparent border-foreground/10 text-foreground/80 text-sm font-medium focus:border-blue-500/40 px-2"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Stats */}
              <div className="mt-6 grid grid-cols-3 gap-3">
                {[
                  { val: "5", label: "Total Leads" },
                  { val: "3", label: "Industries" },
                  { val: "100%", label: "VP+ Level" },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + i * 0.1, duration: 0.4 }}
                    className="text-center p-4 rounded-2xl bg-foreground/[0.03] border border-foreground/[0.06]"
                  >
                    <p className="text-2xl font-bold text-foreground">{stat.val}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className="rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-8 h-full flex flex-col">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                  <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </div>
                <div>
                  <p className="text-foreground font-semibold text-base">ICP Definition</p>
                  <p className="text-muted-foreground text-sm">AI-generated draft — edit as needed</p>
                </div>
              </div>

              <div className="flex-1 flex flex-col">
                <Textarea
                  value={icpText}
                  onChange={(e) => setIcpText(e.target.value)}
                  className="flex-1 min-h-[200px] bg-foreground/[0.03] border-foreground/10 text-foreground/80 text-base leading-relaxed resize-none focus:border-emerald-500/40 focus:ring-emerald-500/20 placeholder:text-foreground/40"
                  placeholder="Describe your ideal customer profile..."
                />

                <div className="mt-4 p-4 rounded-2xl bg-amber-500/5 border border-amber-500/10">
                  <p className="text-sm text-amber-400/80 leading-relaxed">
                    <span className="font-semibold">Tip:</span> The more specific your ICP, the more accurate the lead scoring. Include company stage, team size, pain points, and budget signals.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Score button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.4 }}
          className="flex justify-end mt-8"
        >
          <Button
            onClick={() => { onICPCapture(icpText); onNext(); }}
            className="h-14 px-10 bg-blue-600 hover:bg-blue-500 text-white font-medium hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-200 rounded-2xl text-base"
          >
            Score Leads
            <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
