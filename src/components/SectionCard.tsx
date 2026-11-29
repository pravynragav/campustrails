import React from "react";
import Link from "next/link";
import { SectionItem } from "@/config/siteConfig";
import { StatusBadge } from "./StatusBadge";
import {
  BookOpen,
  Users,
  MessageSquare,
  PenTool,
  Cpu,
  ArrowUpRight,
  Clock,
  Gamepad2,
  Award,
  HelpCircle,
  Film,
  Smile,
  Heart,
  History,
} from "lucide-react";

interface SectionCardProps {
  section: SectionItem;
  className?: string;
}

export const SectionCard: React.FC<SectionCardProps> = ({
  section,
  className = "",
}) => {
  const isActive = section.status === "active";

  const getIcon = () => {
    switch (section.id) {
      case "main-article-collection":
        return <BookOpen className="h-6 w-6" />;
      case "interactive-ct":
        return <Gamepad2 className="h-6 w-6" />;
      case "campus-chronicles":
      case "campus-life":
        return <Users className="h-6 w-6" />;
      case "one-question-many-voices":
      case "student-voices":
        return <MessageSquare className="h-6 w-6" />;
      case "diy-creative-corner":
      case "creative-corner":
        return <PenTool className="h-6 w-6" />;
      case "what-i-learned":
      case "tech-research":
        return <Cpu className="h-6 w-6" />;
      case "a-year-in-mepco":
        return <Award className="h-6 w-6" />;
      case "book-movie-reviews":
        return <Film className="h-6 w-6" />;
      case "seriousness-not-found":
        return <Smile className="h-6 w-6" />;
      case "everyday-heroes":
        return <Heart className="h-6 w-6" />;
      case "how-well-do-you-know-mepco":
        return <HelpCircle className="h-6 w-6" />;
      case "scenes-from-the-past":
      case "alumni-chronicles":
        return <History className="h-6 w-6" />;
      default:
        return <BookOpen className="h-6 w-6" />;
    }
  };

  return (
    <Link
      href={`/sections/${section.id}`}
      className={`cosmic-glass group relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 text-[#f4f6ff] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#38bdf8]/50 hover:shadow-[0_20px_50px_rgba(56,189,248,0.18)] ${
        !isActive ? "opacity-80" : ""
      } ${className}`}
    >
      {/* Subtle Nebula Corner Aura on Hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#38bdf8]/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      />

      {/* Top Header */}
      <div className="relative">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm font-bold text-[#38bdf8]">
              {section.number}
            </span>
            <span className="h-px w-4 bg-white/20" />
          </div>
          <StatusBadge status={section.status} />
        </div>

        {/* Orbital Icon Container */}
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-[#7dd3fc] transition-all duration-300 group-hover:scale-105 group-hover:border-[#ff7657]/60 group-hover:bg-gradient-to-br group-hover:from-[#ff6b4a] group-hover:to-[#ec4899] group-hover:text-white group-hover:shadow-[0_0_24px_rgba(255,107,74,0.45)]">
          {getIcon()}
        </div>

        {/* Category Tag */}
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 transition-colors group-hover:text-[#7dd3fc]">
          {section.categoryTag}
        </span>

        {/* Section Title */}
        <h3 className="mt-1 text-2xl font-black tracking-tight text-white transition-colors group-hover:text-[#38bdf8]">
          {section.title}
        </h3>

        {/* Short Description */}
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-300/80 transition-colors group-hover:text-slate-200">
          {section.shortDescription}
        </p>
      </div>

      {/* Card Footer */}
      <div className="relative mt-8 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-bold uppercase tracking-wider">
        <span className="text-slate-400 transition-colors group-hover:text-white">
          {isActive ? "Explore Constellation" : "Upcoming Orbit"}
        </span>

        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white shadow-sm transition-all duration-300 group-hover:translate-x-1 group-hover:border-[#38bdf8] group-hover:bg-[#38bdf8] group-hover:text-[#050712]">
          {isActive ? (
            <ArrowUpRight className="h-4 w-4" />
          ) : (
            <Clock className="h-4 w-4 text-amber-400 group-hover:text-[#050712]" />
          )}
        </div>
      </div>
    </Link>
  );
};
