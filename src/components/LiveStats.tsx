"use client";

import React, { useEffect, useState } from "react";
import { FileCheck, Eye, RefreshCw, Sparkles, CheckCircle2, HelpCircle } from "lucide-react";

interface StatsData {
  visitors: number | null;
  submissions: number | null;
  submissionsConfigured: boolean;
  loading: boolean;
}

export const LiveStats: React.FC = () => {
  const [stats, setStats] = useState<StatsData>({
    visitors: null,
    submissions: null,
    submissionsConfigured: false,
    loading: true,
  });

  const loadStats = async () => {
    try {
      const hasVisitedSession = sessionStorage.getItem("ct27_visited");
      const incrementFlag = !hasVisitedSession ? "?increment=true" : "";

      const visitorRes = await fetch(`/api/visitor-count${incrementFlag}`);
      const visitorData = await visitorRes.json();
      if (!hasVisitedSession) {
        sessionStorage.setItem("ct27_visited", "true");
      }

      const submissionsRes = await fetch("/api/submissions-count");
      const submissionsData = await submissionsRes.json();

      setStats({
        visitors: visitorData.visits ?? null,
        submissions: submissionsData.count ?? null,
        submissionsConfigured: Boolean(submissionsData.configured && submissionsData.count !== null),
        loading: false,
      });
    } catch (err) {
      console.error("Failed to load live stats:", err);
      setStats((prev) => ({ ...prev, loading: false }));
    }
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const hasVisitedSession = sessionStorage.getItem("ct27_visited");
        const incrementFlag = !hasVisitedSession ? "?increment=true" : "";

        const visitorRes = await fetch(`/api/visitor-count${incrementFlag}`);
        const visitorData = await visitorRes.json();
        if (!hasVisitedSession) {
          sessionStorage.setItem("ct27_visited", "true");
        }

        const submissionsRes = await fetch("/api/submissions-count");
        const submissionsData = await submissionsRes.json();

        if (!cancelled) {
          setStats({
            visitors: visitorData.visits ?? null,
            submissions: submissionsData.count ?? null,
            submissionsConfigured: Boolean(submissionsData.configured && submissionsData.count !== null),
            loading: false,
          });
        }
      } catch (err) {
        console.error("Failed to load live stats:", err);
        if (!cancelled) {
          setStats((prev) => ({ ...prev, loading: false }));
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="cosmic-glass w-full rounded-3xl p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#38bdf8]">
            <Sparkles className="h-4 w-4" />
            <span>Mission Telemetry</span>
          </div>
          <h3 className="mt-1 text-2xl font-black text-white">
            Campus Engagement & Stats
          </h3>
        </div>

        <button
          onClick={loadStats}
          disabled={stats.loading}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10 disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${stats.loading ? "animate-spin text-[#38bdf8]" : ""}`} />
          <span>Refresh Telemetry</span>
        </button>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 transition-all hover:border-[#38bdf8]/40">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Total Explorers
            </span>
            <div className="rounded-xl bg-[#38bdf8]/15 p-2.5 text-[#38bdf8]">
              <Eye className="h-5 w-5" />
            </div>
          </div>

          <div className="mt-4">
            <div className="text-4xl font-black text-white">
              {stats.loading ? (
                <span className="inline-block h-8 w-20 animate-pulse rounded bg-white/10" />
              ) : stats.visitors !== null ? (
                stats.visitors.toLocaleString()
              ) : (
                "150+"
              )}
            </div>
            <p className="mt-1 text-xs font-medium text-slate-400">
              People who have visited Campus Trails 27
            </p>
          </div>
        </div>

        <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 transition-all hover:border-[#ff7657]/40">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Form Responses
            </span>
            <div className="rounded-xl bg-[#ff6b4a]/20 p-2.5 text-[#ff7657]">
              <FileCheck className="h-5 w-5" />
            </div>
          </div>

          <div className="mt-4">
            <div className="text-4xl font-black text-white">
              {stats.loading ? (
                <span className="inline-block h-8 w-20 animate-pulse rounded bg-white/10" />
              ) : stats.submissionsConfigured && stats.submissions !== null ? (
                stats.submissions.toLocaleString()
              ) : (
                <span className="text-xl font-bold text-amber-400">Pending URL</span>
              )}
            </div>

            {stats.submissionsConfigured ? (
              <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Live connected to Google Form responses
              </p>
            ) : (
              <p className="mt-1 flex items-center gap-1 text-xs font-medium text-slate-400">
                <HelpCircle className="h-3.5 w-3.5 text-amber-400" />
                Add published Google Sheet CSV link in siteConfig
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
