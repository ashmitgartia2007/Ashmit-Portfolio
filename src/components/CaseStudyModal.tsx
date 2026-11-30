import { useEffect, useRef } from "react";
import {
  X,
  Github,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  Layers,
  Wrench,
  Rocket,
  ZoomIn,
  ShieldCheck,
  ImageOff,
} from "lucide-react";
import type { Project } from "../types/portfolio";
import type { LightboxImage } from "./ImageLightbox";

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenLightbox: (images: LightboxImage[], startIndex: number) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onOpenLightbox,
}) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab") {
        const dialog = closeButtonRef.current?.closest('[role="dialog"]');
        const focusable = dialog
          ? Array.from(dialog.querySelectorAll<HTMLElement>(
              'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])' 
            ))
          : [];
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  const { caseStudy } = project;

  return (
    <div
      className="fixed inset-0 z-[80] overflow-y-auto bg-black/88 backdrop-blur-md p-3 sm:p-6 lg:p-10"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} Case Study`}
      onClick={onClose}
    >
      <div
        className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-[#0D0D0D] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Case Study Top Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-white/10 bg-[#080808]/95 px-5 sm:px-8 py-4 backdrop-blur-md">
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#E50914] truncate">
              {project.episodeCode} · CASE STUDY
            </p>
            <h2 className="font-display text-2xl sm:text-3xl tracking-wider text-white truncate">
              {project.title} — {project.subtitle}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#141414] text-white hover:border-[#E50914] transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5 sm:p-8 lg:p-10 space-y-10">
          {/* Disclaimer Banner (if applicable) */}
          {project.disclaimer && (
            <div className="flex items-start gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-100">
              <AlertTriangle className="h-5 w-5 shrink-0 text-amber-400 mt-0.5" />
              <p>{project.disclaimer}</p>
            </div>
          )}

          {/* Action Links Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#141414] p-4">
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-white/10 bg-[#080808] px-2.5 py-1 font-mono text-xs text-white/90"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-2.5">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-white/10 border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:bg-white/15 transition"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub Repository</span>
                </a>
              ) : project.referenceUrl ? (
                <a
                  href={project.referenceUrl.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-white/10 border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:bg-white/15 transition"
                >
                  <ExternalLink className="h-4 w-4 text-[#E50914]" />
                  <span>{project.referenceUrl.label}</span>
                </a>
              ) : null}

              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#E50914] px-4 py-2 text-xs font-semibold text-white hover:bg-[#F40612] transition"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Verified Live Demo</span>
                </a>
              )}
            </div>
          </div>

          {project.liveDemoNote && (
            <p className="text-xs font-mono text-[#AAAAAA] -mt-6">
              * {project.liveDemoNote}
            </p>
          )}

          {/* 1. Overview, 2. Problem Statement, 3. Why I Built It */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-xl border border-white/10 bg-[#141414] p-5 space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E50914]">
                01 · Project Overview
              </p>
              <p className="text-sm text-[#AAAAAA] leading-relaxed">{caseStudy.overview}</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#141414] p-5 space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E50914]">
                02 · Problem Statement
              </p>
              <p className="text-sm text-[#AAAAAA] leading-relaxed">
                {caseStudy.problemStatement}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#141414] p-5 space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E50914]">
                03 · Why I Built It
              </p>
              <p className="text-sm text-[#AAAAAA] leading-relaxed">{caseStudy.whyIBuiltIt}</p>
            </div>
          </div>

          {/* 4. My Contribution & 5. Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-white/10 bg-[#141414] p-6 space-y-3">
              <h3 className="text-base font-semibold text-white flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#E50914]" />
                <span>04 · My Contribution</span>
              </h3>
              <ul className="space-y-2.5 text-sm text-[#AAAAAA]">
                {caseStudy.myContribution.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#E50914] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#141414] p-6 space-y-3">
              <h3 className="text-base font-semibold text-white flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#E50914]" />
                <span>05 · Verified Features</span>
              </h3>
              <ul className="space-y-2.5 text-sm text-[#AAAAAA]">
                {caseStudy.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-white/60 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 6 & 7. Architecture */}
          <div className="rounded-xl border border-white/10 bg-[#141414] p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-[#E50914]" />
              <h3 className="text-base font-semibold text-white">
                06 · Architecture &amp; System Flow
              </h3>
            </div>
            <p className="text-sm text-[#AAAAAA] leading-relaxed">
              {caseStudy.architecture.summary}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              {caseStudy.architecture.layers.map((layer, idx) => (
                <div
                  key={layer.name}
                  className="rounded-lg border border-white/10 bg-[#080808] p-4 space-y-1.5"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#E50914]">
                    Layer 0{idx + 1}
                  </p>
                  <p className="text-sm font-semibold text-white">{layer.name}</p>
                  <p className="text-xs text-[#AAAAAA] leading-relaxed">{layer.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 8. Actual Screenshots Gallery */}
          <div className="space-y-4">
            <h3 className="text-base font-semibold text-white">
              07 · Actual Application Screenshots
            </h3>

            {project.screenshots.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.screenshots.map((shot, idx) => (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() =>
                      onOpenLightbox(
                        project.screenshots.map((s) => ({
                          src: s.src,
                          alt: s.alt,
                          caption: `${project.title} — ${s.caption}`,
                        })),
                        idx
                      )
                    }
                    className="group relative overflow-hidden rounded-xl border border-white/12 bg-[#141414] text-left transition hover:border-[#E50914]"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#080808]">
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 px-4 py-3 border-t border-white/10">
                      <span className="text-xs text-white/90 font-medium truncate">
                        {shot.caption}
                      </span>
                      <ZoomIn className="h-4 w-4 shrink-0 text-[#E50914]" />
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-white/15 bg-[#141414]/60 p-6 flex items-center gap-4 text-sm text-[#AAAAAA]">
                <ImageOff className="h-6 w-6 shrink-0 text-[#E50914]" />
                <div>
                  <p className="text-white font-medium">
                    Authentic screenshots pending upload
                  </p>
                  <p className="text-xs mt-1">
                    No fabricated screenshots are shown. Place real UI captures inside{" "}
                    <code className="font-mono text-white/80">public{project.screenshotFolder}</code>{" "}
                    and register them in <code className="font-mono text-white/80">src/data/portfolio.ts</code>.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* 9. Challenges & 10. Future Improvements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-white/10 bg-[#141414] p-6 space-y-3">
              <h3 className="text-base font-semibold text-white flex items-center gap-2">
                <Wrench className="h-4 w-4 text-[#E50914]" />
                <span>08 · Development Challenges</span>
              </h3>
              <ul className="space-y-2.5 text-sm text-[#AAAAAA]">
                {caseStudy.challenges.map((ch, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#E50914] shrink-0" />
                    <span>{ch}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#141414] p-6 space-y-3">
              <h3 className="text-base font-semibold text-white flex items-center gap-2">
                <Rocket className="h-4 w-4 text-[#E50914]" />
                <span>09 · Future Improvements</span>
              </h3>
              <ul className="space-y-2.5 text-sm text-[#AAAAAA]">
                {caseStudy.futureImprovements.map((imp, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                    <span>{imp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Source Verification Transparency */}
          <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#080808] p-4 text-xs text-[#AAAAAA]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
            <p>{caseStudy.verificationNote}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
