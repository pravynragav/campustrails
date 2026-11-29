"use client";

import React, { useState } from "react";
import { siteConfig } from "@/config/siteConfig";
import { SubmitButton } from "./SubmitButton";
import { Sparkles, Send, CheckCircle, Radio } from "lucide-react";

export const OneQuestionVoices: React.FC = () => {
  const sectionData = siteConfig.sections.find(
    (s) => s.id === "one-question-many-voices"
  );
  const formUrl = sectionData?.formUrl || siteConfig.articleCollectionForm;

  const [activePromptIndex, setActivePromptIndex] = useState<number>(0);

  return (
    <section className="cosmic-glass relative overflow-hidden rounded-3xl p-8 text-[#f4f6ff] md:p-14">
      {/* Background cosmic ambient glows */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#38bdf8]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#818cf8]/15 blur-3xl" />

      {/* Header */}
      <div className="relative mb-8 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <span className="font-mono text-sm font-bold text-[#38bdf8]">02</span>
            <span className="h-px w-8 bg-white/20" />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38bdf8]/35 bg-[#38bdf8]/15 px-3 py-1 text-xs font-bold text-[#7dd3fc]">
              <Radio className="h-3.5 w-3.5" />
              Deep Space Transmissions
            </span>
          </div>

          <h2 className="text-3xl font-black tracking-tight text-white md:text-5xl">
            ONE QUESTION, MANY VOICES
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-300/80">
            Tune into an edition prompt below and transmit your personal perspective or campus memory directly via the Google Form.
          </p>
        </div>

        <SubmitButton
          formUrl={formUrl}
          label="Answer Selected Prompt"
          variant="primary"
          size="md"
        />
      </div>

      {/* Interactive Prompt Switcher Tabs */}
      <div className="relative rounded-2xl border border-white/10 bg-[#050816]/60 p-6 backdrop-blur-md md:p-8">
        <div className="mb-4 flex items-center justify-between gap-4">
          <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#38bdf8]">
            <Sparkles className="h-3.5 w-3.5" />
            Select a Prompt Frequency
          </span>
          <span className="font-mono text-xs text-slate-400">
            Signal {activePromptIndex + 1} of {siteConfig.oneQuestionPrompts.length}
          </span>
        </div>

        <div className="space-y-3">
          {siteConfig.oneQuestionPrompts.map((question, idx) => {
            const isSelected = idx === activePromptIndex;

            return (
              <button
                key={idx}
                onClick={() => setActivePromptIndex(idx)}
                className={`flex w-full items-start gap-3.5 rounded-xl border p-4 text-left text-sm font-semibold transition-all duration-300 md:text-base ${
                  isSelected
                    ? "scale-[1.01] border-[#38bdf8]/60 bg-gradient-to-r from-[#38bdf8]/20 via-[#818cf8]/20 to-[#ff6b4a]/20 text-white shadow-[0_0_28px_rgba(56,189,248,0.2)]"
                    : "border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold ${
                    isSelected
                      ? "bg-[#38bdf8] text-[#050712] shadow-[0_0_12px_rgba(56,189,248,0.6)]"
                      : "bg-white/10 text-[#38bdf8]"
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="flex-1">{question}</span>
                {isSelected && (
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#38bdf8]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* CTA Box */}
      <div className="relative mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 text-xs text-slate-300 sm:flex-row">
        <div className="flex items-center gap-3">
          <Send className="h-4 w-4 shrink-0 text-[#ff7657]" />
          <span>
            Selected Signal:{" "}
            <strong className="text-white">
              &ldquo;{siteConfig.oneQuestionPrompts[activePromptIndex]}&rdquo;
            </strong>
          </span>
        </div>
        <SubmitButton
          formUrl={formUrl}
          label="Transmit Your Answer"
          variant="primary"
          size="sm"
        />
      </div>
    </section>
  );
};
