"use client";

import React, { useState, useEffect } from "react";
import { Rocket } from "lucide-react";

export const ScrollProgress: React.FC = () => {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const fullHeight = document.documentElement.scrollHeight - windowHeight;
      const currentScroll = window.scrollY;

      if (fullHeight > 0) {
        const percent = Math.min(100, Math.max(0, (currentScroll / fullHeight) * 100));
        setScrollPercent(percent);
      }

      setShowBackToTop(currentScroll > 380);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* Top Fixed Cosmic Trajectory Progress Beam */}
      <div className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[3px] bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-[#38bdf8] via-[#818cf8] to-[#ff6b4a] shadow-[0_0_14px_rgba(56,189,248,0.85)] transition-all duration-150 ease-out"
          style={{ width: `${scrollPercent}%` }}
        />
      </div>

      {/* Floating Warp-Back-to-Orbit Thruster Button */}
      <button
        onClick={scrollToTop}
        aria-label="Return to orbit top"
        title="Return to Orbit"
        className={`group fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-[#38bdf8]/40 bg-[#0b1024]/90 text-white shadow-[0_0_25px_rgba(56,189,248,0.3)] backdrop-blur-xl transition-all duration-500 hover:scale-110 hover:border-[#ff7657] hover:bg-gradient-to-tr hover:from-[#38bdf8] hover:to-[#ff6b4a] active:scale-95 ${
          showBackToTop
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-10 opacity-0"
        }`}
      >
        <Rocket className="h-5 w-5 -rotate-45 transition-transform duration-300 group-hover:-translate-y-0.5" />
      </button>
    </>
  );
};
