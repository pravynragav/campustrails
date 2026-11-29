import Link from "next/link";
import { Layers, Home, Orbit } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center px-5 py-20 text-center text-[#f4f6ff]">
      <div className="cosmic-glass w-full max-w-lg rounded-3xl p-8 md:p-14">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#38bdf8]/30 bg-[#38bdf8]/10 text-[#38bdf8]">
          <Orbit className="h-7 w-7" />
        </div>
        <span className="cosmic-text-gradient font-mono text-6xl font-black">404</span>
        <h1 className="mt-4 text-3xl font-black tracking-tight text-white">
          Lost in Deep Space
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          These cosmic coordinates do not exist or have drifted out of orbit in Campus Trails 27.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff6b4a] to-[#ec4899] px-6 py-3.5 text-xs font-bold text-white transition-all hover:brightness-110"
          >
            <Home className="h-4 w-4" />
            <span>Return to Launchpad</span>
          </Link>

          <Link
            href="/sections"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-xs font-bold text-white transition-colors hover:bg-white/15"
          >
            <Layers className="h-4 w-4" />
            <span>Browse Star Catalog</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
