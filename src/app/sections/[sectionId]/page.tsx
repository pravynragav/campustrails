import { notFound } from "next/navigation";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { StatusBadge } from "@/components/StatusBadge";
import { SubmitButton } from "@/components/SubmitButton";
import { SubmissionInfo } from "@/components/SubmissionInfo";
import {
  Clock,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

interface SectionPageProps {
  params: Promise<{
    sectionId: string;
  }>;
}

export async function generateStaticParams() {
  return siteConfig.sections.map((section) => ({
    sectionId: section.id,
  }));
}

export async function generateMetadata({ params }: SectionPageProps) {
  const { sectionId } = await params;
  const section = siteConfig.sections.find((s) => s.id === sectionId);

  if (!section) {
    return {
      title: "Section Not Found | Campus Trails 27",
    };
  }

  return {
    title: `${section.title} | Campus Trails 27`,
    description: section.shortDescription,
  };
}

export default async function SectionDetailPage({ params }: SectionPageProps) {
  const { sectionId } = await params;
  const section = siteConfig.sections.find((s) => s.id === sectionId);

  if (!section) {
    notFound();
  }

  const isActive = section.status === "active";
  const formUrl = section.formUrl || siteConfig.articleCollectionForm;

  return (
    <div className="min-h-screen py-12 text-[#f4f6ff] md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Breadcrumb Navigation */}
        <div className="mb-8 flex items-center gap-2 text-xs font-bold text-slate-400">
          <Link href="/" className="transition-colors hover:text-[#38bdf8]">
            Home
          </Link>
          <span>/</span>
          <Link href="/sections" className="transition-colors hover:text-[#38bdf8]">
            Sections
          </Link>
          <span>/</span>
          <span className="text-[#38bdf8]">{section.title}</span>
        </div>

        {/* Section Header Card */}
        <div className="cosmic-glass mb-12 overflow-hidden rounded-3xl p-8 md:p-14">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="font-mono text-sm font-bold text-[#38bdf8]">
                  {section.number}
                </span>
                <span className="h-px w-8 bg-white/20" />
                <StatusBadge status={section.status} size="md" />
              </div>

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                {section.categoryTag}
              </span>

              <h1 className="mt-2 text-4xl font-black tracking-tight text-white md:text-6xl">
                {section.title.toUpperCase()}
              </h1>

              <p className="mt-6 text-base leading-relaxed text-slate-300 md:text-lg">
                {section.fullDescription}
              </p>

              {/* Conditional Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                {isActive ? (
                  <>
                    <SubmitButton
                      formUrl={formUrl}
                      label={`Submit to ${section.title}`}
                      variant="primary"
                      size="lg"
                    />
                    <Link
                      href="/guidelines"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-4 text-sm font-bold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                    >
                      <span>Guidelines</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </>
                ) : (
                  <div className="inline-flex items-center gap-3 rounded-2xl border border-amber-400/30 bg-amber-400/10 px-5 py-3.5 text-xs font-bold text-amber-300">
                    <Clock className="h-4 w-4" />
                    <span>Submissions for this section are coming soon</span>
                  </div>
                )}
              </div>
            </div>

            {/* Right Topics / Expectations Card */}
            <div className="rounded-2xl border border-white/10 bg-[#050816]/60 p-6 backdrop-blur-md">
              <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#38bdf8]">
                {isActive ? "Expected Topics & Themes" : "What To Expect"}
              </h3>
              <ul className="space-y-3 text-sm text-slate-200">
                {section.expectedTopics?.map((topic, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-white/10 pt-4 text-xs text-slate-400">
                Status: {isActive ? "Open for Edition 27" : "Upcoming Release"}
              </div>
            </div>
          </div>
        </div>

        {/* Section Content & Submission Info */}
        {isActive ? (
          <div className="space-y-12">
            <SubmissionInfo
              info={section.submissionInfo || siteConfig.submissionInfo}
            />

            <div className="cosmic-glass rounded-3xl p-8 text-center">
              <h3 className="mb-2 text-2xl font-black text-white">
                Ready to launch your contribution?
              </h3>
              <p className="mx-auto mb-6 max-w-xl text-sm text-slate-300">
                Click the button below to open the configured Google Form for {section.title}.
              </p>
              <SubmitButton
                formUrl={formUrl}
                label={`Open Google Form for ${section.title}`}
                variant="primary"
                size="lg"
              />
            </div>
          </div>
        ) : (
          <div className="cosmic-glass rounded-3xl p-8 md:p-12">
            <div className="mx-auto max-w-2xl text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-3xl border border-amber-400/30 bg-amber-400/10 text-amber-400">
                <Clock className="h-8 w-8" />
              </div>

              <h2 className="text-3xl font-black text-white">
                {section.title} is Coming Soon
              </h2>

              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Submissions for <strong className="text-white">{section.title}</strong> are not open yet. Our editorial team is preparing the mission guidelines and submission form for this constellation.
              </p>

              <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5 text-left text-xs leading-relaxed text-slate-300">
                <p className="mb-1 flex items-center gap-2 font-bold text-white">
                  <Sparkles className="h-4 w-4 text-[#38bdf8]" />
                  Editorial Notice:
                </p>
                When this section opens, the editorial team will update the section status in{" "}
                <code className="font-mono text-[#38bdf8]">src/config/siteConfig.ts</code> from{" "}
                <code className="font-mono">&quot;coming-soon&quot;</code> to{" "}
                <code className="font-mono">&quot;active&quot;</code> and attach the Google Form link.
              </div>

              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  href="/collection"
                  className="rounded-full bg-gradient-to-r from-[#ff6b4a] to-[#ec4899] px-6 py-3.5 text-xs font-bold text-white transition-all hover:brightness-110"
                >
                  Submit to Main Article Collection Instead
                </Link>
                <Link
                  href="/sections"
                  className="rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-xs font-bold text-white transition-colors hover:bg-white/15"
                >
                  View Other Sections
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
