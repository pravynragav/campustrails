import React from "react";

interface StatusBadgeProps {
  status: "active" | "coming-soon";
  className?: string;
  size?: "sm" | "md";
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  className = "",
  size = "sm",
}) => {
  const isSmall = size === "sm";

  if (status === "active") {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border border-[#38bdf8]/40 bg-[#38bdf8]/10 font-semibold text-[#7dd3fc] shadow-[0_0_16px_rgba(56,189,248,0.18)] ${
          isSmall ? "px-2.5 py-0.5 text-[11px]" : "px-3.5 py-1 text-xs"
        } ${className}`}
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#38bdf8] opacity-75"></span>
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#38bdf8]"></span>
        </span>
        Open for Submissions
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 font-medium text-slate-300 ${
        isSmall ? "px-2.5 py-0.5 text-[11px]" : "px-3.5 py-1 text-xs"
      } ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-amber-400/80"></span>
      Coming Soon
    </span>
  );
};
