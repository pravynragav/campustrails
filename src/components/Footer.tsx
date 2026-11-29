import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { Mail, ArrowUpRight, Award, UserCheck, Sparkles } from "lucide-react";
import { VisitorCountBadge } from "@/components/VisitorCountBadge";

export const Footer: React.FC = () => {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#04060f]/90 text-[#f4f6ff] backdrop-blur-xl">
      {/* Subtle Cosmic Horizon Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#38bdf8]/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[520px] -translate-x-1/2 rounded-full bg-[#38bdf8]/10 blur-[90px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1.1fr]">
          {/* Main Brand & Leadership Info */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-3 text-xl font-black tracking-tighter text-white"
            >
              <img
                src={siteConfig.collegeLogoPath}
                alt="Campus Trails 27 Logo"
                className="h-9 w-9 rounded-xl border border-white/20 object-cover shadow-[0_0_15px_rgba(56,189,248,0.2)]"
              />
              <div className="flex items-baseline gap-1">
                <span>CAMPUS TRAILS</span>
                <span className="text-[#38bdf8]">✦</span>
                <span className="ml-1 font-mono text-sm text-[#ff7657]">27</span>
              </div>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {siteConfig.description}
            </p>

            {/* Patron & Faculty Leadership */}
            <div className="mt-6 space-y-2 border-t border-white/10 pt-4 text-xs">
              <div className="flex items-center gap-2 text-slate-200">
                <Award className="h-4 w-4 text-[#fbbf24]" />
                <span className="font-bold">Patron:</span>
                <span className="text-slate-400">{siteConfig.patron}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-200">
                <UserCheck className="h-4 w-4 text-[#38bdf8]" />
                <span className="font-bold">Faculty In-Charge:</span>
                <span className="text-slate-400">{siteConfig.facultyInCharge}</span>
              </div>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <h4 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#38bdf8]">
              <Sparkles className="h-3.5 w-3.5" />
              Navigation
            </h4>
            <ul className="space-y-3 text-sm font-medium text-slate-300">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home — Launchpad
                </Link>
              </li>
              <li>
                <Link
                  href="/collection"
                  className="transition-colors hover:text-white"
                >
                  Main Article Collection
                </Link>
              </li>
              <li>
                <Link
                  href="/sections"
                  className="transition-colors hover:text-white"
                >
                  Publication Sections ({siteConfig.sections.length} Constellations)
                </Link>
              </li>
              <li>
                <Link
                  href="/guidelines"
                  className="transition-colors hover:text-white"
                >
                  Submission Guidelines
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Submissions */}
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#ff7657]">
              Mission Control Contact
            </h4>

            <div className="mb-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
              <span className="mb-1 block text-[11px] uppercase tracking-wider text-slate-400">
                Official CT Email
              </span>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="inline-flex items-center gap-2 font-mono text-sm font-bold text-[#38bdf8] hover:underline"
              >
                <Mail className="h-4 w-4" />
                {siteConfig.contactEmail}
              </a>
            </div>

            <a
              href={siteConfig.articleCollectionForm}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff6b4a] to-[#ec4899] px-5 py-2.5 text-xs font-bold text-white shadow-[0_0_24px_rgba(255,107,74,0.3)] transition-all hover:scale-105 hover:shadow-[0_0_28px_rgba(255,107,74,0.5)]"
            >
              <span>Submit Article via Google Form</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 md:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-3 font-bold text-slate-200">
            <span>
              CAMPUS TRAILS<span className="text-[#38bdf8]"> 27</span> ·{" "}
              {siteConfig.institution}
            </span>
            <VisitorCountBadge variant="footer" />
          </div>

          <div className="text-center">
            Patron: {siteConfig.patron} · Faculty In-Charge: {siteConfig.facultyInCharge}
          </div>

          <div>© {siteConfig.year} Campus Trails 27 · Cosmic Edition.</div>
        </div>
      </div>
    </footer>
  );
};
