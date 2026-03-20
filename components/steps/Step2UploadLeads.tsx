"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { SAMPLE_LEADS } from "@/lib/data";

type Lead = (typeof SAMPLE_LEADS)[number];

interface Step2UploadLeadsProps {
  onNext: () => void;
  onLeadsCapture: (leads: Lead[]) => void;
}

const COLUMNS = ["Name", "Company", "Title", "Email", "Industry", "Company Size"];
const FIELD_KEYS = ["name", "company", "title", "email", "industry", "companySize"] as const;

export default function Step2UploadLeads({ onNext, onLeadsCapture }: Step2UploadLeadsProps) {
  const [uploaded, setUploaded] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([...SAMPLE_LEADS]);
  const [editingCell, setEditingCell] = useState<{ id: number; key: string } | null>(null);

  const updateLead = (id: number, key: string, value: string) => {
    setLeads((prev) => prev.map((l) => l.id === id ? { ...l, [key]: value } : l));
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
            <span className="text-xs text-muted-foreground font-medium">Step 2 of 8</span>
          </div>
          <h2 className="text-4xl font-bold text-foreground mb-3">Upload Your Leads</h2>
          <p className="text-muted-foreground text-lg">Import a CSV file with your prospect list</p>
        </div>

        {/* Drop zone */}
        <AnimatePresence mode="wait">
          {!uploaded ? (
            <motion.div
              key="dropzone"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
              onDragLeave={() => setIsDragOver(false)}
              onDrop={(e) => { e.preventDefault(); setIsDragOver(false); setUploaded(true); }}
              className="relative"
            >
              <div
                className={`border-2 border-dashed rounded-2xl p-16 text-center transition-all duration-300 ${
                  isDragOver
                    ? "border-blue-500 bg-blue-500/5"
                    : "border-foreground/10 bg-foreground/[0.02] hover:border-foreground/20 hover:bg-foreground/[0.04]"
                }`}
              >
                <motion.div
                  animate={{ y: isDragOver ? -8 : 0 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="w-20 h-20 rounded-2xl bg-foreground/5 border border-foreground/10 flex items-center justify-center mx-auto mb-6">
                    <svg className="w-9 h-9 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                  </div>
                  <p className="text-foreground text-xl font-medium mb-2">
                    Drop your CSV here
                  </p>
                  <p className="text-foreground/50 text-base mb-8">
                    Supports CSV, XLS, XLSX — or use the sample below
                  </p>
                  <Button
                    onClick={() => { setUploaded(true); }}
                    className="bg-foreground/10 hover:bg-foreground/15 text-foreground border border-foreground/10 px-8 h-14 rounded-2xl text-base"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Upload sample leads
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="table"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Success banner */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 mb-6"
              >
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-base text-emerald-400">
                  <span className="font-medium">5 leads loaded</span> — sample_leads.csv
                </p>
              </motion.div>

              {/* Column mapping */}
              <div className="mb-5">
                <p className="text-xs text-foreground/50 uppercase tracking-widest mb-3 font-medium">Column Mapping</p>
                <div className="grid grid-cols-6 gap-2">
                  {COLUMNS.map((col) => (
                    <div key={col} className="flex items-center gap-1">
                      <div className="flex-1 px-3 py-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-blue-400 font-medium text-center truncate">
                        {col}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Table */}
              <div className="rounded-2xl border border-foreground/10 overflow-hidden bg-foreground/[0.02]">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-foreground/10">
                      {COLUMNS.map((col) => (
                        <th key={col} className="px-5 py-4 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {leads.map((lead, i) => (
                      <motion.tr
                        key={lead.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08, duration: 0.4 }}
                        className="border-b border-foreground/5 last:border-0 transition-colors"
                      >
                        {FIELD_KEYS.map((key) => (
                          <td
                            key={key}
                            className="px-2 py-2 text-base text-foreground/80"
                            onClick={() => setEditingCell({ id: lead.id, key })}
                          >
                            {editingCell?.id === lead.id && editingCell?.key === key ? (
                              <input
                                autoFocus
                                value={lead[key]}
                                onChange={(e) => updateLead(lead.id, key, e.target.value)}
                                onBlur={() => setEditingCell(null)}
                                onKeyDown={(e) => e.key === "Enter" && setEditingCell(null)}
                                className="w-full bg-blue-500/10 border border-blue-500/30 rounded-lg px-3 py-1.5 text-sm text-foreground outline-none"
                              />
                            ) : (
                              <span className="block px-3 py-1.5 rounded-lg hover:bg-foreground/5 cursor-text transition-colors">
                                {lead[key]}
                              </span>
                            )}
                          </td>
                        ))}
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Continue button */}
        <AnimatePresence>
          {uploaded && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="flex justify-end mt-8"
            >
              <Button
                onClick={() => { onLeadsCapture(leads); onNext(); }}
                className="h-14 px-10 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-2xl text-base"
              >
                Continue
                <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
