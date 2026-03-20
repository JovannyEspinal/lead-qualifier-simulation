"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Step1Landing from "@/components/steps/Step1Landing";
import Step2UploadLeads from "@/components/steps/Step2UploadLeads";
import Step3ICPDefinition from "@/components/steps/Step3ICPDefinition";
import Step4ApiKey from "@/components/steps/Step4ApiKey";
import Step5LeadScoring from "@/components/steps/Step4LeadScoring";
import { SAMPLE_LEADS } from "@/lib/data";
import Step6MessageDraft from "@/components/steps/Step5MessageDraft";
import Step7Simulation from "@/components/steps/Step6Simulation";
import Step8Results from "@/components/steps/Step7Results";
import StepIndicator from "@/components/StepIndicator";

const pageVariants = {
  initial: { opacity: 0, x: 30 },
  enter: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -30 },
};

const pageTransition = {
  type: "tween" as const,
  duration: 0.4,
  ease: "easeInOut" as const,
};

export default function Home() {
  const [step, setStep] = useState(1);
  const [leads, setLeads] = useState<typeof SAMPLE_LEADS>([]);
  const [icpText, setIcpText] = useState("");
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_apiKey, setApiKey] = useState("");
  const [scoredLeads, setScoredLeads] = useState<{ name: string; company: string; title: string; score: number; reasoning: string }[]>([]);

  const goNext = () => setStep((s) => Math.min(s + 1, 8));
  const goReset = () => setStep(1);

  return (
    <div className="relative min-h-screen bg-background">
      <StepIndicator currentStep={step} />

      <div className={step > 1 ? "pt-12" : ""}>
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            variants={pageVariants}
            initial="initial"
            animate="enter"
            exit="exit"
            transition={pageTransition}
          >
            {step === 1 && <Step1Landing onNext={goNext} onDemo={() => setStep(2)} />}
            {step === 2 && <Step2UploadLeads onNext={goNext} onLeadsCapture={setLeads} />}
            {step === 3 && <Step3ICPDefinition onNext={goNext} onICPCapture={setIcpText} />}
            {step === 4 && <Step4ApiKey onNext={goNext} onApiKeyCapture={setApiKey} />}
            {step === 5 && <Step5LeadScoring onNext={goNext} leads={leads} icpText={icpText} onScoredLeadsCapture={setScoredLeads} />}
            {step === 6 && <Step6MessageDraft onNext={goNext} scoredLeads={scoredLeads} icpText={icpText} />}
            {step === 7 && <Step7Simulation onNext={goNext} />}
            {step === 8 && <Step8Results onReset={goReset} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
