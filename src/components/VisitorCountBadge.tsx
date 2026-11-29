"use client";

import React, { useEffect, useState } from "react";
import { Eye } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

interface VisitorCountBadgeProps {
  variant?: "hero" | "nav" | "footer";
  className?: string;
}

export const VisitorCountBadge: React.FC<VisitorCountBadgeProps> = ({
  variant = "nav",
  className = "",
}) => {
  const [visits, setVisits] = useState<number>(siteConfig.initialVisitorCount || 1500);

  useEffect(() => {
    async function getVisits() {
      try {
        const hasVisitedSession = sessionStorage.getItem("ct27_visited");
        const incrementFlag = !hasVisitedSession ? "?increment=true" : "";
        const res = await fetch(`/api/visitor-count${incrementFlag}`);
        const data = await res.json();

        if (!hasVisitedSession) {
          sessionStorage.setItem("ct27_visited", "true");
        }

        if (typeof data.visits === "number" && data.visits > 0) {
          setVisits(data.visits);
        }
      } catch (err) {
        console.error("Error loading visitor count:", err);
      }
    }

    getVisits();
  }, []);

  if (variant === "hero") {
    return (
      <div
        className={`inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-bold text-white shadow-[0_0_20px_rgba(56,189,248,0.18)] backdrop-blur-md transition-all hover:scale-105 hover:border-[#38bdf8]/40 ${className}`}
        title="Live Website Visitor Count"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#38bdf8] opacity-75"></span>
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#38bdf8]"></span>
        </span>
        <Eye className="h-4 w-4 text-[#38bdf8]" />
        <span className="font-mono text-sm font-extrabold text-white">
          {visits.toLocaleString()}
        </span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
          Explorers
        </span>
      </div>
    );
  }

  if (variant === "footer") {
    return (
      <div
        className={`inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-mono text-slate-200 backdrop-blur-sm ${className}`}
        title="Total Website Visitors"
      >
        <Eye className="h-3.5 w-3.5 text-[#38bdf8]" />
        <span>{visits.toLocaleString()} views</span>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs backdrop-blur-md transition-all hover:border-[#38bdf8]/40 hover:bg-white/10 ${className}`}
      title="Live Website Visitor Count"
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#38bdf8] opacity-75"></span>
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#38bdf8]"></span>
      </span>
      <Eye className="h-3.5 w-3.5 text-[#38bdf8]" />
      <span className="font-mono font-extrabold">{visits.toLocaleString()}</span>
      <span className="hidden text-[10px] uppercase tracking-wider text-slate-400 sm:inline">
        views
      </span>
    </div>
  );
};
