"use client";

import React, { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { SectionCard } from "@/components/SectionCard";
import { Search, Layers, X } from "lucide-react";

export default function SectionsPage() {
  const [filter, setFilter] = useState<"all" | "active" | "coming-soon">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSections = siteConfig.sections.filter((section) => {
    if (filter === "active" && section.status !== "active") return false;
    if (filter === "coming-soon" && section.status !== "coming-soon") return false;

    if (!searchQuery.trim()) return true;

    const query = searchQuery.toLowerCase();
    const titleMatch = section.title.toLowerCase().includes(query);
    const descMatch =
      section.shortDescription.toLowerCase().includes(query) ||
      section.fullDescription.toLowerCase().includes(query);
    const tagMatch = section.categoryTag.toLowerCase().includes(query);
    const topicMatch =
      section.expectedTopics?.some((t) => t.toLowerCase().includes(query)) ?? false;

    return titleMatch || descMatch || tagMatch || topicMatch;
  });

  return (
    <div className="min-h-screen py-12 text-[#f4f6ff] md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Breadcrumb Navigation */}
        <div className="mb-8 flex items-center gap-2 text-xs font-bold text-slate-400">
          <Link href="/" className="transition-colors hover:text-[#38bdf8]">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#38bdf8]">Publication Sections</span>
        </div>

        {/* Page Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <div className="mb-2 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#38bdf8]">
              <Layers className="h-4 w-4" />
              <span>Campus Trails 27 Star Map</span>
            </div>
            <h1 className="text-4xl font-black tracking-tight text-white md:text-6xl">
              PUBLICATION SECTIONS
            </h1>
            <p className="mt-3 max-w-2xl text-base text-slate-300">
              Browse all article constellations for Campus Trails 27. Submissions are currently open for active sections.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/5 p-1.5 backdrop-blur-md md:self-auto">
            <button
              onClick={() => setFilter("all")}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                filter === "all"
                  ? "bg-white text-[#050712] shadow-md"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              All ({siteConfig.sections.length})
            </button>
            <button
              onClick={() => setFilter("active")}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                filter === "active"
                  ? "bg-gradient-to-r from-[#ff6b4a] to-[#ec4899] text-white shadow-[0_0_16px_rgba(255,107,74,0.4)]"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              Active ({siteConfig.sections.filter((s) => s.status === "active").length})
            </button>
            <button
              onClick={() => setFilter("coming-soon")}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                filter === "coming-soon"
                  ? "bg-[#38bdf8] text-[#050712] shadow-md"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              Coming Soon ({siteConfig.sections.filter((s) => s.status === "coming-soon").length})
            </button>
          </div>
        </div>

        {/* Real-time Search Input Bar */}
        <div className="relative mb-10 max-w-xl">
          <div className="relative flex items-center">
            <Search className="absolute left-4 h-5 w-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search constellations (e.g. Tamil, Games, Hostel, Comics, Reviews)..."
              className="w-full rounded-full border border-white/15 bg-white/5 py-3.5 pl-12 pr-10 text-sm text-white placeholder-slate-400 backdrop-blur-md transition-all focus:border-[#38bdf8] focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[#38bdf8]/25"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 rounded-full p-1 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          {searchQuery && (
            <p className="mt-2 pl-4 text-xs font-semibold text-slate-400">
              Found {filteredSections.length} matching section{filteredSections.length !== 1 ? "s" : ""}
            </p>
          )}
        </div>

        {/* Section Cards Catalog Grid */}
        {filteredSections.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSections.map((section) => (
              <SectionCard key={section.id} section={section} />
            ))}
          </div>
        ) : (
          <div className="cosmic-glass rounded-3xl p-12 text-center">
            <p className="text-base font-bold text-white">
              No publication sections found matching &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              onClick={() => setSearchQuery("")}
              className="mt-4 rounded-full bg-gradient-to-r from-[#ff6b4a] to-[#ec4899] px-6 py-2.5 text-xs font-bold text-white shadow-md hover:brightness-110"
            >
              Clear Search
            </button>
          </div>
        )}

        {/* Informational Callout regarding Section Activation */}
        <div className="cosmic-glass mx-auto mt-16 max-w-3xl rounded-3xl p-8 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#38bdf8]">
            Editorial Telemetry
          </span>
          <h3 className="mt-2 text-xl font-bold text-white">
            Want to suggest or contribute to an upcoming section?
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Upcoming sections are scheduled for activation during Phase 2 of Edition 27. When activated, each section provides a dedicated submission form and guidelines.
          </p>
          <div className="mt-6">
            <Link
              href="/collection"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-xs font-bold text-white transition-all hover:border-[#38bdf8] hover:bg-[#38bdf8] hover:text-[#050712]"
            >
              Submit to Main Article Collection Instead →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
