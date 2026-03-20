"use client";

import { motion } from "framer-motion";

const STEPS = [
  "Start",
  "Upload Leads",
  "ICP",
  "API Key",
  "Scoring",
  "Message",
  "Simulation",
  "Results",
];

interface StepIndicatorProps {
  currentStep: number;
}

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
  if (currentStep === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-3 flex items-center justify-between bg-background/80 backdrop-blur-md border-b border-foreground/[0.06]"
    >
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-md bg-blue-600 flex items-center justify-center">
          <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <span className="text-sm font-semibold text-foreground">Lead Qualifier</span>
      </div>

      {/* Step dots */}
      <div className="flex items-center gap-1">
        {STEPS.map((step, i) => {
          const stepNum = i + 1;
          const isActive = stepNum === currentStep;
          const isDone = stepNum < currentStep;
          return (
            <div key={i} className="flex items-center gap-1">
              <div
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-6 bg-blue-500"
                    : isDone
                    ? "w-3 bg-blue-500/40"
                    : "w-3 bg-foreground/10"
                }`}
                title={step}
              />
            </div>
          );
        })}
      </div>

      {/* Step label */}
      <div className="text-xs text-muted-foreground font-medium w-24 text-right">
        {currentStep} / {STEPS.length}
      </div>
    </motion.div>
  );
}
