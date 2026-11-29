"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/siteConfig";
import { Menu, X, ArrowUpRight, BookOpen, ExternalLink, Sparkles } from "lucide-react";
import { VisitorCountBadge } from "@/components/VisitorCountBadge";

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#050712]/90 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl"
          : "border-b border-white/5 bg-[#050712]/65 backdrop-blur-md"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
        {/* Brand Logo & Cosmic Crest */}
        <Link
          href="/"
          className="group flex items-center gap-3 text-lg font-black tracking-tighter text-white"
        >
          <div className="relative flex h-10 w-10 overflow-hidden rounded-xl border border-white/20 bg-white/10 shadow-[0_0_20px_rgba(56,189,248,0.18)] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#38bdf8]/60">
            <img
              src={siteConfig.collegeLogoPath}
              alt="Campus Trails 27 Logo"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <div className="flex items-baseline gap-1 leading-none">
              <span className="tracking-tight text-white">CAMPUS TRAILS</span>
              <span className="text-[#38bdf8] transition-transform duration-300 group-hover:scale-125">
                ✦
              </span>
              <span className="ml-0.5 text-xs font-mono font-bold text-[#ff7657]">
                27
              </span>
            </div>
            <span className="mt-1 text-[9px] font-bold uppercase tracking-widest text-slate-400">
              Mepco Schlenk Engg. College
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden items-center gap-8 text-xs font-bold uppercase tracking-widest md:flex">
          {siteConfig.navigation.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link transition-colors ${
                  isActive
                    ? "active text-[#38bdf8] font-black"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Action Pill & Mini Visitor Badge */}
        <div className="flex items-center gap-3">
          <VisitorCountBadge variant="nav" />
          <a
            href="https://heyzine.com/flip-book/95723d93ee.html"
            target="_blank"
            rel="noopener noreferrer"
            className="group hidden items-center gap-2 rounded-full bg-gradient-to-r from-[#ff6b4a] via-[#f97316] to-[#ec4899] px-4 py-2 text-xs font-bold text-white shadow-[0_0_24px_rgba(255,107,74,0.3)] transition-all duration-300 hover:shadow-[0_0_28px_rgba(255,107,74,0.55)] hover:scale-105 md:flex"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>CT26 Magazine</span>
            <ExternalLink className="h-3 w-3 opacity-80 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <Link
            href="/collection"
            className="group hidden items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-white backdrop-blur-md transition-all duration-300 hover:border-[#38bdf8]/60 hover:bg-[#38bdf8]/15 hover:shadow-[0_0_20px_rgba(56,189,248,0.25)] md:flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#38bdf8]" />
            <span>CT27</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-slate-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#38bdf8]" />
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15 md:hidden"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-20 z-40 border-b border-white/10 bg-[#070b1a]/95 p-6 shadow-2xl backdrop-blur-2xl md:hidden animate-fade-up">
          <div className="flex flex-col gap-5">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#38bdf8]">
              Orbital Navigation
            </span>
            {siteConfig.navigation.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-lg font-black tracking-tight transition-colors ${
                    isActive
                      ? "text-[#38bdf8]"
                      : "text-white hover:text-[#ff7657]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="mt-4 space-y-3 border-t border-white/10 pt-5">
              <p className="mb-3 text-xs text-slate-400">
                {siteConfig.institution}
              </p>
              <a
                href="https://heyzine.com/flip-book/95723d93ee.html"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff6b4a] to-[#ec4899] py-3 text-xs font-bold text-white shadow-md"
              >
                <BookOpen className="h-4 w-4" />
                <span>Read CT26 Magazine</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" />
              </a>
              <Link
                href="/collection"
                className="flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 py-3 text-xs font-bold text-white shadow-sm"
              >
                <span>Contribute to CT27</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
