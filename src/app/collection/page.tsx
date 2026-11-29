import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { SubmitButton } from "@/components/SubmitButton";
import { SubmissionInfo } from "@/components/SubmissionInfo";
import { StatusBadge } from "@/components/StatusBadge";
import {
  PenTool,
  FileCheck,
  ArrowRight,
  ShieldCheck,
  Image as ImageIcon,
  Languages,
} from "lucide-react";

export const metadata = {
  title: "Main Article Collection | Campus Trails 27",
  description:
    "Submit your Tamil & English stories, poems, campus photography, and drawings for the Main Article Collection of Campus Trails 27 at Mepco Schlenk Engineering College.",
};

export default function MainCollectionPage() {
  const collectionSection = siteConfig.sections.find(
    (s) => s.id === "main-article-collection"
  )!;

  const formUrl = collectionSection.formUrl || siteConfig.articleCollectionForm;

  return (
    <div className="min-h-screen py-12 text-[#f4f6ff] md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Breadcrumb Navigation */}
        <div className="mb-8 flex items-center gap-2 text-xs font-bold text-slate-400">
          <Link href="/" className="transition-colors hover:text-[#38bdf8]">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#38bdf8]">Main Article Collection</span>
        </div>

        {/* Hero Banner Header */}
        <div className="cosmic-glass mb-12 overflow-hidden rounded-3xl p-8 md:p-14">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="font-mono text-sm font-bold text-[#38bdf8]">01</span>
                <span className="h-px w-8 bg-white/20" />
                <StatusBadge status="active" size="md" />
              </div>

              <h1 className="text-4xl font-black tracking-tight text-white md:text-6xl">
                MAIN ARTICLE
                <br />
                <span className="cosmic-text-gradient">COLLECTION.</span>
              </h1>

              <p className="mt-6 text-base leading-relaxed text-slate-300 md:text-lg">
                {collectionSection.fullDescription}
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <SubmitButton
                  formUrl={formUrl}
                  label="Submit Article via Google Form"
                  variant="primary"
                  size="lg"
                />
                <Link
                  href="/guidelines"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-4 text-sm font-bold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                >
                  <span>Article Guidelines</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Topics & Submission Formats Card */}
            <div className="rounded-2xl border border-white/10 bg-[#050816]/60 p-6 backdrop-blur-md">
              <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#38bdf8]">
                Accepted Submission Types
              </h3>
              <ul className="space-y-3 text-sm text-slate-200">
                <li className="flex items-center gap-3">
                  <Languages className="h-4 w-4 shrink-0 text-[#38bdf8]" />
                  <span>Tamil Poems &amp; Stories (கவிதைகள் &amp; கதைகள்)</span>
                </li>
                <li className="flex items-center gap-3">
                  <PenTool className="h-4 w-4 shrink-0 text-[#ff7657]" />
                  <span>English Fiction, Micro-fiction &amp; Poetry</span>
                </li>
                <li className="flex items-center gap-3">
                  <ImageIcon className="h-4 w-4 shrink-0 text-[#a78bfa]" />
                  <span>Campus Photography &amp; Nature Shots</span>
                </li>
                <li className="flex items-center gap-3">
                  <PenTool className="h-4 w-4 shrink-0 text-[#fbbf24]" />
                  <span>Handmade Drawings, Sketches &amp; Digital Art</span>
                </li>
              </ul>

              <div className="mt-6 space-y-1 border-t border-white/10 pt-4 text-xs text-slate-400">
                <div>Patron: {siteConfig.patron}</div>
                <div>Faculty In-Charge: {siteConfig.facultyInCharge}</div>
                <div>
                  Official Contact:{" "}
                  <a
                    href={`mailto:${siteConfig.contactEmail}`}
                    className="font-mono text-[#38bdf8] hover:underline"
                  >
                    {siteConfig.contactEmail}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Submission Information Section */}
        <div className="mb-12">
          <SubmissionInfo
            info={collectionSection.submissionInfo || siteConfig.submissionInfo}
          />
        </div>

        {/* Guidelines Quick Checklist */}
        <div className="cosmic-glass rounded-3xl p-8">
          <h2 className="mb-4 text-2xl font-black text-white">
            Before You Launch
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-white">
                <Languages className="h-4 w-4 text-[#38bdf8]" />
                Language &amp; Medium
              </h3>
              <p className="text-xs leading-relaxed text-slate-300">
                Submissions can be in Tamil or English. High-resolution photographs (JPG/PNG) and digital/scanned drawings are welcomed.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-white">
                <FileCheck className="h-4 w-4 text-[#ff7657]" />
                Word Count &amp; Format
              </h3>
              <p className="text-xs leading-relaxed text-slate-300">
                Recommended length for articles: 500 to 2,000 words in .docx, .pdf, image, or shared Google Docs link format.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="mb-2 flex items-center gap-2 text-sm font-bold text-white">
                <ShieldCheck className="h-4 w-4 text-[#a78bfa]" />
                Editorial Review
              </h3>
              <p className="text-xs leading-relaxed text-slate-300">
                Submissions are reviewed under the guidance of Faculty In-Charge Dr. J. Senthilkumar. Selected entries will be published in Edition 27.
              </p>
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <SubmitButton
              formUrl={formUrl}
              label="Proceed to Google Form Submission"
              variant="primary"
              size="lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
