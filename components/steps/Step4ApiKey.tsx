"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Step4ApiKeyProps {
  onNext: () => void;
  onApiKeyCapture: (key: string) => void;
}

export default function Step4ApiKey({ onNext, onApiKeyCapture }: Step4ApiKeyProps) {
  const [apiKey, setApiKey] = useState("");

  const handleNext = () => {
    onApiKeyCapture(apiKey);
    onNext();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-16">
      <motion.div
        className="w-full max-w-lg"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-foreground/10 bg-foreground/5 mb-4">
            <span className="text-xs text-muted-foreground font-medium">Step 4 of 8</span>
          </div>
          <h2 className="text-4xl font-bold text-foreground mb-3">Enter Your API Key</h2>
          <p className="text-muted-foreground text-lg">
            Your key is used to score leads and generate messages
          </p>
        </div>

        {/* Key input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-8 space-y-6"
        >
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground/70">OpenAI API Key</label>
            <Input
              type="password"
              placeholder="sk-..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && apiKey && handleNext()}
              className="h-12 bg-foreground/5 border-foreground/10 text-foreground placeholder:text-foreground/30 focus:border-blue-500/50 focus:ring-blue-500/20 rounded-xl text-base"
            />
          </div>

          <div className="p-4 rounded-xl bg-foreground/[0.03] border border-foreground/[0.06]">
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your key is sent directly to your backend and never stored. You can find it at{" "}
              <span className="text-foreground/60 font-mono text-xs">platform.openai.com/api-keys</span>
            </p>
          </div>

          <Button
            onClick={handleNext}
            disabled={!apiKey}
            className="w-full h-12 bg-blue-600 hover:bg-blue-500 text-white font-medium hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all duration-200 rounded-xl text-base disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Continue to Lead Scoring
            <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
