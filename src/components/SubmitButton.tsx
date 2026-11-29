"use client";

import React, { useState } from "react";
import { ExternalLink, Info, AlertCircle, X, Check } from "lucide-react";

interface SubmitButtonProps {
  formUrl?: string;
  label?: string;
  variant?: "primary" | "secondary" | "outline" | "dark";
  className?: string;
  size?: "sm" | "md" | "lg";
}

export const SubmitButton: React.FC<SubmitButtonProps> = ({
  formUrl,
  label = "Submit Article",
  variant = "primary",
  className = "",
  size = "md",
}) => {
  const [showNotice, setShowNotice] = useState(false);
  const [copied, setCopied] = useState(false);

  const isPlaceholder =
    !formUrl ||
    formUrl.trim() === "" ||
    formUrl.includes("PLACEHOLDER") ||
    formUrl.includes("YOUR_FORM");

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isPlaceholder) {
      e.preventDefault();
      setShowNotice(true);
    }
  };

  const copyConfigSnippet = () => {
    navigator.clipboard.writeText(
      `// Set in src/config/siteConfig.ts\narticleCollectionForm: "https://forms.google.com/YOUR_FORM_ID"`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  let variantStyles = "";
  if (variant === "primary") {
    variantStyles =
      "bg-gradient-to-r from-[#ff6b4a] via-[#f97316] to-[#ec4899] hover:brightness-110 text-white shadow-[0_10px_30px_rgba(255,107,74,0.32)] hover:shadow-[0_14px_36px_rgba(255,107,74,0.5)] hover:-translate-y-0.5 border border-white/15";
  } else if (variant === "secondary") {
    variantStyles =
      "bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:-translate-y-0.5 backdrop-blur-md";
  } else if (variant === "outline") {
    variantStyles =
      "border border-[#38bdf8]/50 text-[#7dd3fc] hover:bg-[#38bdf8]/15 hover:border-[#38bdf8] hover:text-white";
  } else if (variant === "dark") {
    variantStyles =
      "bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-md";
  }

  let sizeStyles = "px-6 py-3.5 text-sm";
  if (size === "sm") sizeStyles = "px-4 py-2 text-xs";
  if (size === "lg") sizeStyles = "px-8 py-4 text-base";

  return (
    <>
      <a
        href={formUrl || "#"}
        target={isPlaceholder ? "_self" : "_blank"}
        rel={isPlaceholder ? undefined : "noopener noreferrer"}
        onClick={handleClick}
        className={`group inline-flex items-center justify-center gap-3 rounded-full font-bold transition-all duration-300 ${variantStyles} ${sizeStyles} ${className}`}
      >
        <span>{label}</span>
        <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>

      {showNotice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03050e]/80 p-4 backdrop-blur-md animate-fade-up">
          <div className="cosmic-glass relative w-full max-w-md rounded-2xl p-6 text-[#f4f6ff]">
            <button
              onClick={() => setShowNotice(false)}
              className="absolute right-4 top-4 rounded-full p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#38bdf8]/20 text-[#38bdf8]">
                <Info className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Central Google Form Link</h3>
                <p className="text-xs text-slate-400">Campus Trails 27 Configuration</p>
              </div>
            </div>

            <p className="mb-4 text-sm leading-relaxed text-slate-300">
              This button is linked to the central Google Form URL in{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-[#38bdf8]">
                src/config/siteConfig.ts
              </code>
              .
            </p>

            <div className="mb-5 rounded-xl border border-white/10 bg-white/5 p-4 text-xs leading-6 text-slate-300">
              <p className="mb-1 flex items-center gap-1.5 font-semibold text-white">
                <AlertCircle className="h-3.5 w-3.5 text-amber-400" />
                Current Status:
              </p>
              The Google Form URL is currently set to a central placeholder. Replacing the URL in{" "}
              <span className="font-mono text-white">siteConfig.ts</span> will immediately activate live Google Form submissions across the website!
            </div>

            <div className="flex flex-col gap-2">
              <button
                onClick={copyConfigSnippet}
                className="flex items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-400" /> : null}
                <span>{copied ? "Snippet Copied to Clipboard!" : "Copy Configuration Code Snippet"}</span>
              </button>

              <button
                onClick={() => setShowNotice(false)}
                className="rounded-xl bg-gradient-to-r from-[#ff6b4a] to-[#ec4899] px-4 py-2.5 text-xs font-bold text-white transition-all hover:brightness-110"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
