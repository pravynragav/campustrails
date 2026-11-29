import React from "react";
import { SubmissionDetails } from "@/config/siteConfig";
import { Calendar, Users, FileCheck, RefreshCw, Mail, FileText } from "lucide-react";

interface SubmissionInfoProps {
  info: SubmissionDetails;
  className?: string;
}

export const SubmissionInfo: React.FC<SubmissionInfoProps> = ({
  info,
  className = "",
}) => {
  return (
    <div className={`cosmic-glass rounded-3xl p-6 md:p-8 ${className}`}>
      <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#38bdf8]">
            Mission Parameters & Details
          </span>
          <h3 className="text-2xl font-black tracking-tight text-white">
            Submission Information
          </h3>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#38bdf8]/30 bg-[#38bdf8]/10 text-[#38bdf8]">
          <FileText className="h-5 w-5" />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {/* Deadline */}
        <div className="flex gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#ff7657]">
            <Calendar className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Submission Deadline
            </h4>
            <p className="mt-1 text-sm font-semibold text-white">
              {info.deadline}
            </p>
          </div>
        </div>

        {/* Eligible Contributors */}
        <div className="flex gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#38bdf8]">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Eligible Contributors
            </h4>
            <p className="mt-1 text-sm font-semibold text-white">
              {info.eligibleContributors}
            </p>
          </div>
        </div>

        {/* Submission Method */}
        <div className="flex gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#a78bfa]">
            <FileCheck className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Submission Method
            </h4>
            <p className="mt-1 text-sm font-semibold text-white">
              {info.submissionMethod}
            </p>
          </div>
        </div>

        {/* Review Process */}
        <div className="flex gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#fbbf24]">
            <RefreshCw className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Review Process
            </h4>
            <p className="mt-1 text-sm font-semibold text-white">
              {info.reviewProcess}
            </p>
          </div>
        </div>
      </div>

      {/* Accepted formats & Contact */}
      <div className="mt-8 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
        <div>
          <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
            Accepted Formats
          </h4>
          <div className="flex flex-wrap gap-2">
            {info.acceptedFormats.map((format, idx) => (
              <span
                key={idx}
                className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-200"
              >
                {format}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
            Editorial Contact
          </h4>
          <a
            href={`mailto:${info.contactEmail}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#38bdf8] hover:underline"
          >
            <Mail className="h-4 w-4" />
            {info.contactEmail}
          </a>
        </div>
      </div>
    </div>
  );
};
