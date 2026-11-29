import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { SubmitButton } from "@/components/SubmitButton";
import {
  FileCheck,
  ShieldCheck,
  HelpCircle,
  PenTool,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

export const metadata = {
  title: "Article Guidelines | Campus Trails 27",
  description:
    "Official article writing and submission guidelines for Campus Trails 27 at Mepco Schlenk Engineering College.",
};

export default function GuidelinesPage() {
  return (
    <div className="min-h-screen py-12 text-[#f4f6ff] md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Breadcrumb Navigation */}
        <div className="mb-8 flex items-center gap-2 text-xs font-bold text-slate-400">
          <Link href="/" className="transition-colors hover:text-[#38bdf8]">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#38bdf8]">Guidelines</span>
        </div>

        {/* Page Header */}
        <div className="cosmic-glass mb-12 overflow-hidden rounded-3xl p-8 md:p-14">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#38bdf8]">
              Campus Trails 27 Mission Protocols
            </span>
            <h1 className="mt-2 text-4xl font-black tracking-tight text-white md:text-6xl">
              ARTICLE GUIDELINES
            </h1>
            <p className="mt-6 text-base leading-relaxed text-slate-300 md:text-lg">
              Everything you need to know about preparing, writing, formatting, and submitting your work for publication in Campus Trails 27 at Mepco Schlenk Engineering College.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <SubmitButton
                formUrl={siteConfig.articleCollectionForm}
                label="Submit Article via Google Form"
                variant="primary"
                size="md"
              />
            </div>
          </div>
        </div>

        {/* Guidelines Sections */}
        <div className="space-y-12">
          {/* 1. Article Categories & Requirements */}
          <div className="cosmic-glass rounded-3xl p-8 md:p-10">
            <div className="mb-6 flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#38bdf8]/30 bg-[#38bdf8]/10 text-[#38bdf8]">
                <PenTool className="h-5 w-5" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
                  Section 01
                </span>
                <h2 className="text-2xl font-black text-white">
                  Article Categories &amp; Formats
                </h2>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="mb-2 text-base font-bold text-white">
                  Feature Articles &amp; Essays
                </h3>
                <p className="mb-4 text-xs leading-relaxed text-slate-300">
                  In-depth explorations of campus topics, personal journeys, societal developments, or educational perspectives.
                </p>
                <div className="text-xs font-semibold text-[#38bdf8]">
                  Length: 800 - 2,000 words
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="mb-2 text-base font-bold text-white">
                  Campus Stories &amp; Event Reports
                </h3>
                <p className="mb-4 text-xs leading-relaxed text-slate-300">
                  Coverage of symposiums, sports meets, cultural fests, club activities, and departmental initiatives.
                </p>
                <div className="text-xs font-semibold text-[#38bdf8]">
                  Length: 500 - 1,200 words
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="mb-2 text-base font-bold text-white">
                  Technical &amp; Research Spotlights
                </h3>
                <p className="mb-4 text-xs leading-relaxed text-slate-300">
                  Simplifying complex engineering projects, research achievements, hackathon experiences, or tech breakthroughs.
                </p>
                <div className="text-xs font-semibold text-[#38bdf8]">
                  Length: 600 - 1,500 words
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 md:col-span-2">
                <h3 className="mb-2 text-base font-bold text-white">
                  🎮 Brainrot Side Quests
                </h3>
                <p className="mb-4 text-xs leading-relaxed text-slate-300">
                  Mini-games, browser games, quizzes, aptitude challenges, puzzles, digital stories, AI chatbots, and interactive web experiences shareable via link.
                </p>
                <div className="text-xs font-semibold text-[#ff7657]">
                  Format: Shareable Web Link / Access URL + Title, Description, Type &amp; Team Info
                </div>
              </div>
            </div>
          </div>

          {/* 2. Formatting & File Standards */}
          <div className="cosmic-glass rounded-3xl p-8 md:p-10">
            <div className="mb-6 flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#ff7657]/30 bg-[#ff7657]/10 text-[#ff7657]">
                <FileCheck className="h-5 w-5" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#ff7657]">
                  Section 02
                </span>
                <h2 className="text-2xl font-black text-white">
                  Formatting &amp; File Standards
                </h2>
              </div>
            </div>

            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#38bdf8]" />
                <div>
                  <strong className="text-white">File &amp; Web Formats:</strong> We accept Microsoft Word documents (<code className="font-mono text-[#7dd3fc]">.docx</code>), PDF (<code className="font-mono text-[#7dd3fc]">.pdf</code>), Google Docs links, or active web access URLs for interactive activities (games, quizzes, AI chatbots, puzzles).
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#38bdf8]" />
                <div>
                  <strong className="text-white">Typography:</strong> Please format body text in standard 11pt or 12pt font (Geist, Inter, Arial, or Times New Roman) with 1.15 line spacing.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#38bdf8]" />
                <div>
                  <strong className="text-white">Title &amp; Author Info:</strong> Include the Article Title, Author Name(s), Department, Roll/Register Number, and Email ID at the top of your document.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#38bdf8]" />
                <div>
                  <strong className="text-white">Images &amp; Media:</strong> If your article includes high-resolution images, charts, or photographs, attach them in the Google Form submission field.
                </div>
              </li>
            </ul>
          </div>

          {/* 3. Editorial & Ethics Policy */}
          <div className="cosmic-glass rounded-3xl p-8 md:p-10">
            <div className="mb-6 flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#a78bfa]/30 bg-[#a78bfa]/10 text-[#a78bfa]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#a78bfa]">
                  Section 03
                </span>
                <h2 className="text-2xl font-black text-white">
                  Editorial &amp; Ethics Policy
                </h2>
              </div>
            </div>

            <div className="space-y-4 text-sm text-slate-300">
              <p>
                Campus Trails 27 is committed to fostering constructive, inspiring, and authentic student journalism at Mepco Schlenk Engineering College.
              </p>
              <div className="flex items-start gap-3 rounded-2xl border border-amber-400/30 bg-amber-500/10 p-5 text-xs leading-relaxed text-amber-200">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                <div>
                  <strong className="text-amber-100">Plagiarism &amp; Integrity:</strong> Submissions must be original student work. Uncredited copying or plagiarism will lead to immediate rejection by the editorial board.
                </div>
              </div>
            </div>
          </div>

          {/* 4. Frequently Asked Questions */}
          <div className="cosmic-glass rounded-3xl p-8 md:p-10">
            <div className="mb-6 flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#38bdf8]/30 bg-[#38bdf8]/10 text-[#38bdf8]">
                <HelpCircle className="h-5 w-5" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
                  Section 04
                </span>
                <h2 className="text-2xl font-black text-white">
                  Frequently Asked Questions (FAQs)
                </h2>
              </div>
            </div>

            <div className="space-y-6 text-sm">
              <div>
                <h3 className="font-bold text-white">
                  Who can submit articles to Campus Trails 27?
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Submissions are open to all undergraduate and postgraduate students, research scholars, faculty members, and alumni of Mepco Schlenk Engineering College.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-white">
                  How are articles submitted?
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Submissions are handled exclusively via Google Forms. Clicking any &ldquo;Submit Article&rdquo; or &ldquo;Contribute&rdquo; button on this website will redirect you to the official Google Form where you can upload your draft.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-white">
                  What happens after I submit my article?
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Our student editorial team reviews all submissions for clarity, relevance, and formatting. Selected authors are notified via email prior to publication.
                </p>
              </div>
            </div>
          </div>

          {/* Submission CTA Footer */}
          <div className="cosmic-glass rounded-3xl p-8 text-center md:p-12">
            <h2 className="text-3xl font-black text-white">
              Ready to launch your article?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-slate-300">
              If your manuscript is formatted and ready, proceed to our central Google Form to submit your article for Edition 27.
            </p>
            <div className="mt-8 flex justify-center">
              <SubmitButton
                formUrl={siteConfig.articleCollectionForm}
                label="Open Google Form Submission"
                variant="primary"
                size="lg"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
