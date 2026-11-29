"use client";

import React, { useState, useEffect } from "react";
import { Clock, Calendar, AlertCircle } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

export const CountdownTimer: React.FC = () => {
  const targetDate = new Date("2026-11-30T23:59:59").getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isExpired: false,
  });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, isExpired: false });
    };

    calculateTime();
    const timer = setInterval(calculateTime, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  if (timeLeft.isExpired) {
    return (
      <div className="inline-flex items-center gap-2 rounded-2xl border border-rose-500/30 bg-rose-500/15 px-4 py-2 text-xs font-bold text-rose-300 backdrop-blur-md">
        <AlertCircle className="h-4 w-4" />
        <span>Submissions for CT27 Edition are now closed.</span>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-white/15 bg-[#070b1a]/80 p-6 text-white shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl">
      <div className="mb-5 flex flex-col justify-between gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff6b4a] to-[#ec4899] text-white shadow-[0_0_20px_rgba(255,107,74,0.35)]">
            <Clock className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-sm font-black uppercase tracking-wide text-white">
              Launch Window Closing
            </h4>
            <p className="mt-0.5 flex items-center gap-1.5 font-mono text-xs text-slate-300">
              <Calendar className="h-3 w-3 text-[#38bdf8]" />
              {siteConfig.submissionInfo.deadline}
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#38bdf8]/40 bg-[#38bdf8]/15 px-3 py-1 text-[11px] font-bold text-[#7dd3fc] sm:self-center">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#38bdf8] opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#38bdf8]"></span>
          </span>
          Orbital Portal Active
        </span>
      </div>

      <div className="grid grid-cols-4 gap-2 text-center sm:gap-4">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
          <span className="block font-mono text-2xl font-black text-white sm:text-4xl">
            {String(timeLeft.days).padStart(2, "0")}
          </span>
          <span className="mt-1 block text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Days
          </span>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
          <span className="block font-mono text-2xl font-black text-white sm:text-4xl">
            {String(timeLeft.hours).padStart(2, "0")}
          </span>
          <span className="mt-1 block text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Hours
          </span>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
          <span className="block font-mono text-2xl font-black text-white sm:text-4xl">
            {String(timeLeft.minutes).padStart(2, "0")}
          </span>
          <span className="mt-1 block text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Mins
          </span>
        </div>

        <div className="rounded-2xl border border-[#38bdf8]/35 bg-[#38bdf8]/15 p-3 backdrop-blur-sm shadow-[0_0_20px_rgba(56,189,248,0.15)]">
          <span className="block font-mono text-2xl font-black text-[#38bdf8] sm:text-4xl">
            {String(timeLeft.seconds).padStart(2, "0")}
          </span>
          <span className="mt-1 block text-[10px] font-bold uppercase tracking-wider text-[#7dd3fc]">
            Secs
          </span>
        </div>
      </div>
    </div>
  );
};
