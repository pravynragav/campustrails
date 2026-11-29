"use client";

import React, { useState } from "react";
import {
  Sparkles,
  Quote,
  Feather,
} from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

interface SampleWork {
  id: string;
  category: "tamil" | "english" | "photography" | "comics";
  categoryLabel: string;
  title: string;
  author: string;
  deptAndYear: string;
  excerptOrDesc: string;
  fullContent?: string;
  image?: string;
}

const sampleWorks: SampleWork[] = [
  {
    id: "1",
    category: "tamil",
    categoryLabel: "Tamil Poetry (தமிழ் கவிதை)",
    title: "வகுப்பறை விடியல் (Classroom Dawn)",
    author: "கே. கார்த்திக்",
    deptAndYear: "2nd Year, ECE",
    excerptOrDesc:
      "கரும்பலகை எழுதிய கணக்குகள் மறந்தாலும், நண்பர்கள் சிரித்த அந்த காலை வேளை நினைவில் நிலைத்து நிற்கும்...",
    fullContent: `கரும்பலகை எழுதிய கணக்குகள் மறந்தாலும்,
நண்பர்கள் சிரித்த அந்த காலை வேளை நினைவில் நிலைத்து நிற்கும்.
மழைக்கால மெப்கோ பாதையில்,
குடையோடு பகிர்ந்த ஒரு தேநீர் துளி,
பொறியியல் வாழ்வின் பொன்னான கவிதை!`,
  },
  {
    id: "2",
    category: "english",
    categoryLabel: "English Fiction & Micro-story",
    title: "The Midnight Circuit Debugger",
    author: "R. Vaishnavi",
    deptAndYear: "3rd Year, CSE",
    excerptOrDesc:
      "At 2:00 AM in the computer lab, one trailing semicolon was all that stood between total victory and infinite recursion...",
    fullContent: `The green terminal cursor blinked rhythmically in the quiet library basement. 147 lines of code, three cups of black coffee, and a deadline ticking down to dawn. When the simulation finally rendered standard output without error, we didn't just pass the module — we discovered the joy of problem solving together.`,
  },
  {
    id: "3",
    category: "photography",
    categoryLabel: "Campus Photography & Sketches",
    title: "Golden Hour at Central Library Walkway",
    author: "S. Praveen",
    deptAndYear: "4th Year, Mechanical",
    excerptOrDesc:
      "Capturing the golden sunset reflections on the green campus trees along Mepco's iconic main entrance pathway.",
    image: "/pic/clg.jpeg",
  },
  {
    id: "4",
    category: "comics",
    categoryLabel: "404: Seriousness Not Found (Student Comics)",
    title: "The Viva Voce Chronicles",
    author: "M. Harish & Team",
    deptAndYear: "3rd Year, EEE",
    excerptOrDesc:
      "Panel 1: External Examiner asks a deep theoretical equation.\nPanel 2: Student nods with supreme confidence.\nPanel 3: 'Sir, options A, B, C or D?'",
    fullContent: `Panel 1: [External Examiner]: "Can you explain the frequency response of a low pass filter?"\nPanel 2: [Student]: Nods thoughtfully, adjusting spectacles.\nPanel 3: [Student]: "Sir, if we pass it, does it low-key mean we passed the lab?"\nPanel 4: [Examiner & Student]: Laughing together!`,
  },
];

export const SampleShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"all" | "tamil" | "english" | "photography" | "comics">("all");
  const [selectedSample, setSelectedSample] = useState<SampleWork | null>(null);

  const filteredSamples =
    activeTab === "all"
      ? sampleWorks
      : sampleWorks.filter((item) => item.category === activeTab);

  const tabs: Array<{ id: typeof activeTab; label: string }> = [
    { id: "all", label: "All Categories" },
    { id: "tamil", label: "Tamil (தமிழ்)" },
    { id: "english", label: "English Stories" },
    { id: "photography", label: "Photos & Art" },
    { id: "comics", label: "Comics & Humour" },
  ];

  return (
    <section className="mx-auto max-w-7xl px-5 py-20 text-[#f4f6ff] md:px-8 md:py-28">
      <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <div className="mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#38bdf8]">
            <Sparkles className="h-4 w-4" />
            <span>Inspiration &amp; Sample Submissions</span>
          </div>
          <h2 className="text-4xl font-black tracking-[-0.05em] text-white md:text-6xl">
            SAMPLE WORKS <span className="text-[#38bdf8]">&amp;</span> EXCERPTS
          </h2>
          <p className="mt-3 max-w-xl text-base text-slate-300">
            Take inspiration from selected student submissions across literature, Tamil poetry, photography, and creative comics.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 text-xs font-bold">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-4 py-2 transition-all ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-[#ff6b4a] to-[#ec4899] text-white shadow-[0_0_16px_rgba(255,107,74,0.35)]"
                  : "border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Samples */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filteredSamples.map((sample) => (
          <div
            key={sample.id}
            onClick={() => setSelectedSample(sample)}
            className="cosmic-glass group flex cursor-pointer flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#38bdf8]/50 hover:shadow-[0_18px_40px_rgba(56,189,248,0.16)]"
          >
            <div>
              <span className="mb-4 inline-block rounded-full border border-[#38bdf8]/30 bg-[#38bdf8]/10 px-3 py-1 text-[10px] font-bold text-[#7dd3fc]">
                {sample.categoryLabel}
              </span>

              {sample.image && (
                <div className="mb-4 h-40 w-full overflow-hidden rounded-2xl border border-white/10">
                  <img
                    src={sample.image}
                    alt={sample.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}

              <h3 className="text-xl font-black text-white transition-colors group-hover:text-[#38bdf8]">
                {sample.title}
              </h3>

              <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-slate-300">
                {sample.excerptOrDesc}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-semibold text-slate-400">
              <div>
                <span className="block font-bold text-white">{sample.author}</span>
                <span className="text-[10px]">{sample.deptAndYear}</span>
              </div>
              <span className="flex items-center gap-0.5 font-bold text-[#38bdf8] transition-transform group-hover:translate-x-1">
                Read →
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Full Excerpt Modal */}
      {selectedSample && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03050e]/80 p-5 backdrop-blur-md animate-fade-up">
          <div className="cosmic-glass max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl p-8 text-[#f4f6ff]">
            <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
              <span className="rounded-full border border-[#38bdf8]/30 bg-[#38bdf8]/10 px-3 py-1 text-xs font-bold text-[#7dd3fc]">
                {selectedSample.categoryLabel}
              </span>
              <button
                onClick={() => setSelectedSample(null)}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-bold text-slate-200 hover:bg-white/15"
              >
                Close ✕
              </button>
            </div>

            <h3 className="text-2xl font-black text-white">{selectedSample.title}</h3>
            <p className="mt-1 text-xs font-semibold text-slate-400">
              By {selectedSample.author} ({selectedSample.deptAndYear})
            </p>

            {selectedSample.image && (
              <div className="my-5 overflow-hidden rounded-2xl border border-white/10">
                <img
                  src={selectedSample.image}
                  alt={selectedSample.title}
                  className="w-full object-cover"
                />
              </div>
            )}

            <div className="mt-5 whitespace-pre-line rounded-2xl border border-white/10 bg-white/5 p-5 text-sm font-medium italic leading-relaxed text-slate-200">
              <Quote className="mb-2 h-5 w-5 text-[#38bdf8]" />
              {selectedSample.fullContent || selectedSample.excerptOrDesc}
            </div>

            <div className="mt-6 flex justify-end">
              <a
                href={siteConfig.articleCollectionForm}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff6b4a] to-[#ec4899] px-6 py-2.5 text-xs font-bold text-white shadow-md hover:brightness-110"
              >
                <span>Submit Work Like This</span>
                <Feather className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
