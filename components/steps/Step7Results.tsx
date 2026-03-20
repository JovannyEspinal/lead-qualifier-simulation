"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  ITERATION_MESSAGES,
  ITERATION_PERSONAS,
  CHART_DATA,
  BOOKING_RATES,
  type PersonaReaction,
} from "@/lib/data";

const REACTION_STYLES: Record<
  PersonaReaction,
  { label: string; dot: string; bg: string; text: string; border: string }
> = {
  "Booked Meeting": {
    label: "Booked Meeting",
    dot: "bg-emerald-400",
    bg: "bg-emerald-500/15",
    text: "text-emerald-400",
    border: "border-emerald-500/30",
  },
  Interested: {
    label: "Interested",
    dot: "bg-blue-400",
    bg: "bg-blue-500/15",
    text: "text-blue-400",
    border: "border-blue-500/30",
  },
  Ignored: {
    label: "Ignored",
    dot: "bg-foreground/30",
    bg: "bg-foreground/[0.07]",
    text: "text-muted-foreground",
    border: "border-foreground/20",
  },
  Objection: {
    label: "Objection",
    dot: "bg-amber-400",
    bg: "bg-amber-500/15",
    text: "text-amber-400",
    border: "border-amber-500/30",
  },
  Blocked: {
    label: "Blocked",
    dot: "bg-red-400",
    bg: "bg-red-500/15",
    text: "text-red-400",
    border: "border-red-500/30",
  },
};

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2);
}

function getAvatarColor(name: string) {
  const colors = [
    "bg-blue-500/30", "bg-purple-500/30", "bg-emerald-500/30",
    "bg-amber-500/30", "bg-red-500/30", "bg-pink-500/30",
    "bg-cyan-500/30", "bg-indigo-500/30",
  ];
  return colors[name.charCodeAt(0) % colors.length];
}

function diffMessages(oldMsg: string, newMsg: string): React.ReactNode[] {
  const oldWords = oldMsg.split(" ");
  const newWords = newMsg.split(" ");
  const result: React.ReactNode[] = [];
  let i = 0, j = 0;
  while (j < newWords.length) {
    if (i < oldWords.length && oldWords[i] === newWords[j]) {
      result.push(<span key={j}>{newWords[j]} </span>);
      i++; j++;
    } else {
      result.push(
        <span key={j} className="bg-blue-500/20 text-blue-300 rounded px-0.5">
          {newWords[j]}{" "}
        </span>
      );
      j++;
      if (i < oldWords.length && !newWords.slice(j, j + 3).includes(oldWords[i])) i++;
    }
  }
  return result;
}

interface TooltipPayloadItem {
  dataKey: string;
  name: string;
  color: string;
  value: number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-background border border-foreground/10 rounded-2xl p-4 text-sm shadow-xl">
        <p className="text-muted-foreground mb-2 font-medium">{label}</p>
        {payload.map((p) => (
          <div key={p.dataKey} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
            <span className="text-foreground/80">{p.name}:</span>
            <span className="text-foreground font-semibold">{p.value}%</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function Step7Results({ onReset }: { onReset: () => void }) {
  const [activeVersion, setActiveVersion] = useState(2);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(ITERATION_MESSAGES[2]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const finalPersonas = ITERATION_PERSONAS[2];

  return (
    <div className="min-h-screen px-6 py-16">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="text-xs text-emerald-400 font-medium">Simulation Complete</span>
          </div>
          <h2 className="text-5xl font-bold text-foreground mb-4">Results</h2>
          <p className="text-muted-foreground text-lg">
            Your message improved from <span className="text-foreground font-semibold">37.5%</span> to{" "}
            <span className="text-emerald-400 font-semibold">68%</span> booking rate over 3 iterations
          </p>
        </motion.div>

        {/* Section 1: Message Evolution Timeline */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 text-sm font-bold">1</span>
            Message Evolution
          </h3>

          {/* Timeline */}
          <div className="relative flex items-center justify-center mb-8">
            <div className="absolute inset-x-0 top-1/2 h-px bg-foreground/10" />
            <div className="relative flex items-center gap-32">
              {ITERATION_MESSAGES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveVersion(i)}
                  className="relative flex flex-col items-center gap-2 group"
                >
                  <motion.div
                    className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-bold text-base transition-all duration-200 ${
                      activeVersion === i
                        ? "border-blue-500 bg-blue-500/20 text-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                        : "border-foreground/20 bg-foreground/5 text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                    }`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    v{i + 1}
                  </motion.div>
                  <div className="text-center">
                    <p className={`text-sm font-semibold ${activeVersion === i ? "text-foreground" : "text-muted-foreground"}`}>
                      Iteration {i + 1}
                    </p>
                    <p className={`text-sm font-bold ${
                      BOOKING_RATES[i] >= 60 ? "text-emerald-400" :
                      BOOKING_RATES[i] >= 45 ? "text-amber-400" : "text-blue-400"
                    }`}>
                      {BOOKING_RATES[i]}%
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Active message */}
          <motion.div
            key={activeVersion}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-8"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground uppercase tracking-wider font-medium">
                Version {activeVersion + 1} — {BOOKING_RATES[activeVersion]}% booking rate
              </span>
              {activeVersion > 0 && (
                <span className="text-xs text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full border border-blue-500/20">
                  Changes highlighted in blue
                </span>
              )}
            </div>
            <p className="text-base text-foreground/80 leading-relaxed">
              {activeVersion > 0
                ? diffMessages(ITERATION_MESSAGES[activeVersion - 1], ITERATION_MESSAGES[activeVersion])
                : ITERATION_MESSAGES[0]}
            </p>
          </motion.div>
        </motion.section>

        {/* Section 2: Performance Chart */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 text-sm font-bold">2</span>
            Performance Chart
          </h3>

          <div className="rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-8">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={CHART_DATA} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.1)" />
                <XAxis
                  dataKey="iteration"
                  stroke="rgba(128,128,128,0.2)"
                  tick={{ fill: "#71717a", fontSize: 12 }}
                />
                <YAxis
                  stroke="rgba(128,128,128,0.2)"
                  tick={{ fill: "#71717a", fontSize: 12 }}
                  domain={[0, 100]}
                  tickFormatter={(v) => `${v}%`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  wrapperStyle={{ paddingTop: "16px" }}
                  formatter={(value) => (
                    <span style={{ color: "#a1a1aa", fontSize: "12px" }}>{value}</span>
                  )}
                />
                <Line
                  type="monotone"
                  dataKey="bookingRate"
                  name="Booking Rate"
                  stroke="#10b981"
                  strokeWidth={2.5}
                  dot={{ fill: "#10b981", r: 5, strokeWidth: 0 }}
                  activeDot={{ r: 7, fill: "#10b981" }}
                />
                <Line
                  type="monotone"
                  dataKey="ignored"
                  name="Ignored"
                  stroke="#52525b"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                  dot={{ fill: "#52525b", r: 3, strokeWidth: 0 }}
                />
                <Line
                  type="monotone"
                  dataKey="objection"
                  name="Objection"
                  stroke="#f59e0b"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                  dot={{ fill: "#f59e0b", r: 3, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.section>

        {/* Section 3: Persona Breakdown */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400 text-sm font-bold">3</span>
            Final Iteration Persona Breakdown
          </h3>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {finalPersonas.map((persona, i) => {
              const style = REACTION_STYLES[persona.reaction];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                  className="rounded-2xl border border-foreground/[0.06] bg-foreground/[0.02] p-5 hover:bg-foreground/[0.04] transition-colors"
                >
                  <div className="flex items-center gap-2.5 mb-3">
                    <div
                      className={`w-10 h-10 rounded-full ${getAvatarColor(persona.name)} flex items-center justify-center text-xs font-bold text-white flex-shrink-0`}
                    >
                      {getInitials(persona.name)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-base font-medium text-foreground truncate">{persona.name}</p>
                      <p className="text-sm text-muted-foreground truncate">{persona.company}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{persona.title}</p>
                  <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border font-medium ${style.bg} ${style.text} ${style.border}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                    {style.label}
                  </span>
                  {persona.quote && (
                    <p className="text-sm text-muted-foreground mt-2 italic leading-relaxed line-clamp-2">
                      &ldquo;{persona.quote}&rdquo;
                    </p>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* Section 4: Final Message */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400 text-sm font-bold">4</span>
            Final Optimized Message
          </h3>

          <div className="rounded-2xl border border-foreground/10 bg-foreground/[0.02] overflow-hidden">
            {/* Badge */}
            <div className="px-8 py-5 border-b border-foreground/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-base font-semibold text-foreground">
                  Best performing version — 68% booking rate
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground bg-foreground/5 px-3 py-1.5 rounded-xl border border-foreground/10">
                  Iteration 3 / v3
                </span>
              </div>
            </div>

            <div className="p-8">
              <p className="text-foreground/80 text-base leading-relaxed">
                {ITERATION_MESSAGES[2]}
              </p>
            </div>

            <div className="px-8 pb-8 flex items-center gap-3">
              <Button
                onClick={handleCopy}
                className={`h-14 px-8 font-medium transition-all duration-200 rounded-2xl text-base ${
                  copied
                    ? "bg-emerald-600 hover:bg-emerald-500"
                    : "bg-blue-600 hover:bg-blue-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]"
                }`}
              >
                {copied ? (
                  <>
                    <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Copied!
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    Copy Message
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                className="h-14 px-8 border-foreground/10 bg-foreground/5 text-foreground/80 hover:bg-foreground/10 hover:text-foreground rounded-2xl text-base"
              >
                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Export CSV
              </Button>
              <Button
                onClick={onReset}
                variant="outline"
                className="h-14 px-8 border-foreground/10 bg-foreground/5 text-foreground/80 hover:bg-foreground/10 hover:text-foreground ml-auto rounded-2xl text-base"
              >
                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Start Over
              </Button>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
