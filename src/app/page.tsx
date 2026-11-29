import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { SubmitButton } from "@/components/SubmitButton";
import { SectionCard } from "@/components/SectionCard";
import { StatusBadge } from "@/components/StatusBadge";
import { CountdownTimer } from "@/components/CountdownTimer";
import { OneQuestionVoices } from "@/components/OneQuestionVoices";
import { ScrollRevealWrapper } from "@/components/ScrollRevealWrapper";
import {
  ArrowRight,
  Sparkles,
  FileText,
  PenTool,
  Languages,
  ImageIcon,
  Award,
  UserCheck,
  Rocket,
  Compass,
  Orbit,
} from "lucide-react";

export default function Home() {
  const mainCollection = siteConfig.sections.find(
    (s) => s.id === "main-article-collection"
  )!;

  return (
    <div className="relative min-h-screen overflow-hidden text-[#f4f6ff]">
      {/* Side Rotated Orbital Telemetry Labels */}
      <div className="pointer-events-none absolute left-6 top-48 hidden select-none text-[11px] font-bold uppercase tracking-[0.3em] text-white/20 lg:block writing-mode-vertical rotate-180">
        MISSION 2026 ———— COSMIC EDITION CT27
      </div>
      <div className="pointer-events-none absolute right-6 top-48 hidden select-none text-[11px] font-bold uppercase tracking-[0.3em] text-white/20 lg:block writing-mode-vertical">
        MEPCO SCHLENK ENGINEERING COLLEGE
      </div>

      {/* HERO LAUNCHPAD SECTION */}
      <section className="relative pb-20 pt-12 md:pb-28 md:pt-20">
        {/* Subtle Celestial Coordinate Grid */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(148,163,184,0.45)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.45)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]" />

        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          {/* Header Cosmic Mission Badges */}
          <div className="mb-8 flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-[#38bdf8]">
            <span className="h-px w-8 bg-gradient-to-r from-[#38bdf8] to-[#ff6b4a]" />
            <span className="inline-flex items-center gap-1.5">
              <Orbit className="h-3.5 w-3.5 text-[#38bdf8]" />
              Cosmic Journey • Edition 27
            </span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] text-slate-200 backdrop-blur-md">
              {siteConfig.institution}
            </span>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-[1.28fr_0.72fr]">
            {/* Left Content */}
            <div>
              <h1 className="animate-fade-up text-[clamp(3.3rem,8.2vw,8.2rem)] font-black leading-[0.88] tracking-[-0.055em] text-white">
                STORIES
                <br />
                FROM OUR
                <br />
                <span className="cosmic-text-gradient drop-shadow-[0_0_32px_rgba(56,189,248,0.28)]">
                  CAMPUS.
                </span>
              </h1>

              <p className="mt-8 max-w-xl text-lg leading-relaxed text-slate-300 md:text-xl">
                Embark on a <span className="font-semibold text-[#7dd3fc]">cosmic journey</span> of
                voices, ideas, experiences, and stellar creativity across our campus universe.
              </p>

              {/* Languages & Formats Glass Pills */}
              <div className="mt-6 flex flex-wrap gap-2.5 text-xs font-semibold text-slate-200">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 backdrop-blur-md">
                  <Languages className="h-4 w-4 text-[#38bdf8]" />
                  Tamil (கவிதைகள் & கதைகள்)
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 backdrop-blur-md">
                  <PenTool className="h-4 w-4 text-[#ff7657]" />
                  English Stories & Poetry
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 backdrop-blur-md">
                  <ImageIcon className="h-4 w-4 text-[#a78bfa]" />
                  Photographs & Drawings
                </span>
              </div>

              {/* DOMINANT HERO ACTION AREA */}
              <div className="mt-10 flex flex-col items-start gap-4">
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#7dd3fc]">
                  <Sparkles className="h-4 w-4 animate-pulse text-[#fbbf24]" />
                  <span>01 / Launchpad — Explore 12 Star Constellations</span>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href="/sections"
                    className="group relative inline-flex items-center justify-center gap-3.5 rounded-full border border-white/20 bg-gradient-to-r from-[#ff6b4a] via-[#f97316] to-[#ec4899] px-9 py-5 text-sm font-black uppercase tracking-wider text-white shadow-[0_12px_40px_rgba(255,107,74,0.4)] transition-all duration-300 hover:scale-105 hover:shadow-[0_16px_54px_rgba(255,107,74,0.65)] active:scale-95 sm:text-base"
                  >
                    <Rocket className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    <span>Begin Cosmic Journey</span>
                    <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </Link>

                  <Link
                    href="/collection"
                    className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-7 py-5 text-xs font-bold uppercase tracking-wider text-slate-100 backdrop-blur-md transition-all hover:border-[#38bdf8]/60 hover:bg-[#38bdf8]/15 hover:shadow-[0_0_24px_rgba(56,189,248,0.25)]"
                  >
                    <Compass className="h-4 w-4 text-[#38bdf8]" />
                    <span>Main Article Collection</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Celestial "27" Orbital Emblem */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="animate-float-slow relative flex items-center justify-center">
                {/* Outer Rotating Orbital Ring */}
                <div
                  aria-hidden="true"
                  className="animate-spin-slow pointer-events-none absolute h-[320px] w-[320px] rounded-full border border-dashed border-[#38bdf8]/30 sm:h-[380px] sm:w-[380px]"
                >
                  <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#38bdf8] shadow-[0_0_16px_#38bdf8]" />
                </div>

                {/* Inner Counter-Rotating Ring */}
                <div
                  aria-hidden="true"
                  className="animate-spin-reverse-slow pointer-events-none absolute h-[240px] w-[240px] rounded-full border border-[#ff7657]/25 sm:h-[290px] sm:w-[290px]"
                >
                  <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#ff7657] shadow-[0_0_14px_#ff7657]" />
                </div>

                {/* Soft Core Nebula Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-64 w-64 rounded-full bg-gradient-to-tr from-[#38bdf8]/20 via-[#818cf8]/20 to-[#ff6b4a]/20 blur-3xl"
                />

                {/* Giant Luminous "27" */}
                <div className="relative select-none text-[210px] font-black leading-none tracking-tighter text-white/[0.08] sm:text-[290px]">
                  <span className="bg-gradient-to-b from-white/25 via-white/10 to-transparent bg-clip-text text-transparent">
                    27
                  </span>
                </div>

                {/* Rotating Circular Celestial Seal */}
                <div className="cosmic-glass absolute -bottom-4 left-2 flex h-36 w-36 items-center justify-center rounded-full sm:-bottom-6 sm:left-4">
                  <div className="relative flex h-full w-full items-center justify-center">
                    <svg
                      className="animate-spin-slow h-full w-full p-2.5"
                      viewBox="0 0 100 100"
                    >
                      <path
                        id="circlePath"
                        d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                        fill="none"
                      />
                      <text className="fill-[#7dd3fc] text-[8.8px] font-bold uppercase tracking-[0.23em]">
                        <textPath href="#circlePath">
                          COSMIC JOURNEY • VOICES • IDEAS • STORIES •
                        </textPath>
                      </text>
                    </svg>
                    <div className="absolute flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-tr from-[#38bdf8] to-[#ff6b4a] text-white shadow-[0_0_20px_rgba(56,189,248,0.5)]">
                      <Sparkles className="h-5 w-5" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Cosmic Journey Waypoints Strip */}
          <div className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { step: "01", label: "Mothership Portal", href: "#collection" },
              { step: "02", label: "Deep Transmissions", href: "#voices" },
              { step: "03", label: "12 Constellations", href: "#sections" },
              { step: "04", label: "Mission Control", href: "#about" },
            ].map((wp) => (
              <a
                key={wp.step}
                href={wp.href}
                className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs font-bold backdrop-blur-md transition-all hover:border-[#38bdf8]/50 hover:bg-white/[0.08]"
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[#38bdf8]">{wp.step}</span>
                  <span className="text-slate-200 group-hover:text-white">
                    {wp.label}
                  </span>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#38bdf8]" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CELESTIAL MARQUEE BANNER */}
      <div className="overflow-hidden border-y border-white/10 bg-[#080d20]/80 py-3.5 backdrop-blur-md">
        <div className="animate-marquee whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.3em] text-slate-200">
          COSMIC JOURNEY&nbsp;&nbsp;✦&nbsp;&nbsp;STORIES&nbsp;&nbsp;✦&nbsp;&nbsp;PEOPLE&nbsp;&nbsp;✦&nbsp;&nbsp;IDEAS&nbsp;&nbsp;✦&nbsp;&nbsp;EXPERIENCES&nbsp;&nbsp;✦&nbsp;&nbsp;CAMPUS CHRONICLES&nbsp;&nbsp;✦&nbsp;&nbsp;TAMIL &amp; ENGLISH LITERATURE&nbsp;&nbsp;✦&nbsp;&nbsp;MEPCO SCHLENK ENGINEERING COLLEGE&nbsp;&nbsp;✦&nbsp;&nbsp;CAMPUS TRAILS 27&nbsp;&nbsp;✦&nbsp;&nbsp;COSMIC JOURNEY&nbsp;&nbsp;✦&nbsp;&nbsp;STORIES&nbsp;&nbsp;✦&nbsp;&nbsp;PEOPLE&nbsp;&nbsp;✦&nbsp;&nbsp;
        </div>
      </div>

      {/* 1. FEATURED MAIN ARTICLE COLLECTION BANNER */}
      <section
        id="collection"
        className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28"
      >
        <ScrollRevealWrapper variant="fade-up">
          <div className="cosmic-glass overflow-hidden rounded-3xl">
            <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
              {/* Visual Header Left */}
              <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#38bdf8]/15 via-[#111936]/80 to-[#ff6b4a]/15 p-8 md:p-12 lg:border-b-0 lg:border-r">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-[#38bdf8]/20 blur-3xl"
                />
                <div className="relative flex items-center gap-3">
                  <span className="font-mono text-sm font-bold text-[#38bdf8]">
                    01
                  </span>
                  <span className="h-px w-8 bg-white/20" />
                  <StatusBadge status="active" />
                </div>

                <div className="relative my-6">
                  <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ff6b4a] to-[#ec4899] text-white shadow-[0_0_28px_rgba(255,107,74,0.45)]">
                    <PenTool className="h-7 w-7" />
                  </div>
                  <h3 className="text-3xl font-black tracking-tight text-white md:text-5xl">
                    MAIN ARTICLE
                    <br />
                    <span className="cosmic-text-gradient">COLLECTION</span>
                  </h3>
                </div>

                <span className="relative font-mono text-xs uppercase tracking-widest text-slate-400">
                  MOTHERSHIP PORTAL • EDITION 27
                </span>
              </div>

              {/* Content Right */}
              <div className="flex flex-col justify-between p-8 md:p-14">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#38bdf8]">
                    Currently Open for Submissions
                  </span>
                  <h2 className="mt-2 text-3xl font-black tracking-tight text-white md:text-4xl">
                    Have a story worth launching?
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-slate-300 md:text-lg">
                    Submit your article, idea, Tamil/English poem, story, photograph, or drawing and become part of Campus Trails 27: The Cosmic Edition.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2 text-xs text-slate-200">
                    <span className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5">
                      Tamil Poems &amp; Stories (கவிதைகள் &amp; கதைகள்)
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5">
                      English Literature
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5">
                      Photographs
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5">
                      Drawings &amp; Artwork
                    </span>
                  </div>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-5">
                  <SubmitButton
                    formUrl={mainCollection.formUrl}
                    label="Contribute Now"
                    variant="primary"
                    size="lg"
                  />
                  <Link
                    href="/guidelines"
                    className="text-xs font-bold uppercase tracking-wider text-slate-300 transition-colors hover:text-[#38bdf8]"
                  >
                    Read Submission Guidelines →
                  </Link>
                </div>

                {/* Countdown Timer */}
                <div className="mt-8">
                  <CountdownTimer />
                </div>
              </div>
            </div>
          </div>
        </ScrollRevealWrapper>
      </section>

      {/* 2. ONE QUESTION, MANY VOICES INTERACTIVE WIDGET */}
      <section
        id="voices"
        className="mx-auto max-w-7xl px-5 pb-20 md:px-8 md:pb-28"
      >
        <ScrollRevealWrapper variant="fade-up">
          <OneQuestionVoices />
        </ScrollRevealWrapper>
      </section>

      {/* 3. SECTIONS CATALOG GRID ("12 CONSTELLATIONS") */}
      <section
        id="sections"
        className="relative border-y border-white/10 bg-[#060918]/75 py-20 backdrop-blur-sm md:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#38bdf8]">
                03 / Explore Universe
              </p>
              <h2 className="text-4xl font-black tracking-[-0.05em] text-white md:text-6xl">
                SECTIONS CATALOG
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest text-[#7dd3fc] backdrop-blur-md">
                {siteConfig.sections.length} Star Constellations
              </span>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.sections.map((section, idx) => (
              <ScrollRevealWrapper
                key={section.id}
                variant="fade-up"
                delay={(idx % 3) * 70}
              >
                <SectionCard section={section} className="h-full" />
              </ScrollRevealWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT & LEADERSHIP SECTION ("MISSION CONTROL") */}
      <section
        id="about"
        className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28"
      >
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#38bdf8]">
              04 / Mission Control
            </p>
            <h2 className="mt-3 text-4xl font-black leading-tight tracking-[-0.045em] text-white md:text-6xl">
              A publication made
              <br />
              <span className="text-slate-400">by the campus,</span>
              <br />
              <span className="cosmic-text-gradient">for the cosmos.</span>
            </h2>
            <p className="mt-8 text-base leading-relaxed text-slate-300 md:text-lg">
              Campus Trails brings together the stories, perspectives, creativity, research, literature, and experiences that make student life at Mepco Schlenk Engineering College unforgettable. Every contribution becomes a star in our collective galaxy.
            </p>

            {/* Patron & Leadership Glass Card */}
            <div className="cosmic-glass mt-8 space-y-3 rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <Award className="h-5 w-5 text-[#fbbf24]" />
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Patron
                  </span>
                  <span className="text-sm font-black text-white">
                    {siteConfig.patron}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 border-t border-white/10 pt-3">
                <UserCheck className="h-5 w-5 text-[#38bdf8]" />
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Faculty In-Charge
                  </span>
                  <span className="text-sm font-black text-white">
                    {siteConfig.facultyInCharge}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 border-t border-white/10 pt-3">
                <FileText className="h-5 w-5 text-[#ff7657]" />
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Official CT Email
                  </span>
                  <a
                    href={`mailto:${siteConfig.contactEmail}`}
                    className="font-mono text-xs font-bold text-[#38bdf8] hover:underline"
                  >
                    {siteConfig.contactEmail}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right College Observatory Card */}
          <div className="cosmic-glass overflow-hidden rounded-3xl text-[#f4f6ff]">
            <div className="relative h-72 w-full overflow-hidden">
              <img
                src={siteConfig.collegeImagePath}
                alt="Mepco Schlenk Engineering College Campus"
                className="h-full w-full object-cover opacity-85 transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090d1e] via-[#090d1e]/30 to-transparent" />
              <div className="absolute right-4 top-4 rounded-full border border-white/20 bg-[#050712]/70 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#7dd3fc] backdrop-blur-md">
                9.52° N • 77.85° E
              </div>
            </div>
            <div className="p-8">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#38bdf8]">
                Mepco Schlenk Engineering College
              </span>
              <h3 className="mt-1 text-2xl font-black text-white">
                Sivakasi, Tamil Nadu
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Autonomous Institution affiliated to Anna University. Dedicated to engineering excellence, student research, and visionary publication voyages like Campus Trails 27.
              </p>
              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-xs text-slate-400">
                <span>EDITION 27 • COSMIC VOYAGE</span>
                <span>EST. 1984</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
