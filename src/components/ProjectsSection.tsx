import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Github,
  ExternalLink,
  FileText,
  ImageOff,
  AlertTriangle,
  Sparkles,
  Layers,
  ZoomIn,
} from "lucide-react";
import { PROJECTS } from "../data/portfolio";
import type { Project, ProjectCategory, ViewerProfileId } from "../types/portfolio";
import type { LightboxImage } from "./ImageLightbox";

interface ProjectsSectionProps {
  activeProfile: ViewerProfileId;
  onOpenCaseStudy: (project: Project) => void;
  onOpenLightbox: (images: LightboxImage[], startIndex: number) => void;
}

const CATEGORIES: ProjectCategory[] = [
  "All",
  "AI / ML",
  "Full-Stack",
  "Computer Vision",
  "NLP",
  "Learning",
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  activeProfile,
  onOpenCaseStudy,
  onOpenLightbox,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");
  const [showAdditional, setShowAdditional] = useState(false);

  const primaryProjects = useMemo(
    () => PROJECTS.filter((p) => p.tier !== "additional"),
    []
  );

  const additionalProjects = useMemo(
    () => PROJECTS.filter((p) => p.tier === "additional"),
    []
  );

  const filteredPrimary = useMemo(() => {
    if (selectedCategory === "All") return primaryProjects;
    return primaryProjects.filter(
      (p) => p.category === selectedCategory || p.tags.includes(selectedCategory)
    );
  }, [primaryProjects, selectedCategory]);

  const filteredAdditional = useMemo(() => {
    if (selectedCategory === "All") return additionalProjects;
    return additionalProjects.filter(
      (p) => p.category === selectedCategory || p.tags.includes(selectedCategory)
    );
  }, [additionalProjects, selectedCategory]);

  const renderCard = (project: Project, index: number) => {
    const hasScreenshots = project.screenshots.length > 0;
    const coverImage = hasScreenshots ? project.screenshots[0] : null;
    const isLearning = project.tier === "learning";

    return (
      <motion.article
        key={project.id}
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.24) }}
        className={`group flex flex-col overflow-hidden rounded-2xl border bg-[#141414] transition-all duration-300 hover:-translate-y-1 hover:shadow-cinema-card ${
          isLearning
            ? "border-white/10 hover:border-white/25"
            : "border-white/12 hover:border-[#E50914]/65"
        }`}
      >
        {/* Visual Header */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0D0D0D] border-b border-white/10">
          {coverImage ? (
            <>
              <img
                src={coverImage.src}
                alt={coverImage.alt}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-black/45" />
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox(
                    project.screenshots.map((s) => ({
                      src: s.src,
                      alt: s.alt,
                      caption: `${project.title} — ${s.caption}`,
                    })),
                    0
                  )
                }
                aria-label={`Preview screenshots of ${project.title}`}
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#080808]/85 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm opacity-90 hover:border-[#E50914] transition"
              >
                <ZoomIn className="h-3.5 w-3.5 text-[#E50914]" />
                <span>
                  {project.screenshots.length}{" "}
                  {project.screenshots.length === 1 ? "Screenshot" : "Screenshots"}
                </span>
              </button>
            </>
          ) : (
            <div className="flex h-full w-full flex-col justify-between p-5 bg-[radial-gradient(ellipse_at_top_right,rgba(229,9,20,0.12),#0C0C0C_65%)]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#E50914]">
                  {project.episodeCode}
                </span>
                <span className="inline-flex items-center gap-1 rounded border border-white/10 bg-[#141414] px-2 py-0.5 font-mono text-[10px] text-[#AAAAAA]">
                  <ImageOff className="h-3 w-3" />
                  <span>Preview Pending</span>
                </span>
              </div>

              <div className="space-y-1.5 my-auto">
                <p className="font-display text-3xl tracking-wider text-white/95">
                  {project.title}
                </p>
                <p className="text-xs text-[#AAAAAA] line-clamp-2">
                  {project.caseStudy.architecture.summary}
                </p>
              </div>

              <div className="flex items-center gap-2 text-[11px] font-mono text-[#AAAAAA]">
                <Layers className="h-3.5 w-3.5 text-[#E50914]" />
                <span>Authentic screenshots pending upload to {project.screenshotFolder}</span>
              </div>
            </div>
          )}

          {/* Top-left Tier Badge */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span
              className={`rounded px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                isLearning
                  ? "bg-white/10 text-[#AAAAAA] border border-white/15"
                  : "bg-[#E50914] text-white"
              }`}
            >
              {isLearning ? "Learning Project" : project.category}
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-6 space-y-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#AAAAAA]">
              {project.episodeCode}
            </p>
            <h3 className="mt-1 text-xl font-bold text-white group-hover:text-[#E50914] transition-colors">
              {project.title}
            </h3>
            <p className="text-xs font-medium text-white/75">{project.subtitle}</p>
          </div>

          <p className="text-sm text-[#AAAAAA] leading-relaxed">
            {project.shortDescription}
          </p>

          {/* Profile Lens Contextual Highlight */}
          {activeProfile === "developer" && (
            <div className="rounded-lg border border-white/10 bg-[#080808]/80 px-3.5 py-2.5 text-xs text-[#AAAAAA]">
              <span className="font-mono uppercase tracking-wider text-[#E50914]">
                Architecture:{" "}
              </span>
              {project.caseStudy.architecture.layers[0]?.name} →{" "}
              {project.caseStudy.architecture.layers[project.caseStudy.architecture.layers.length - 1]?.name}
            </div>
          )}
          {activeProfile === "explorer" && (
            <div className="rounded-lg border border-white/10 bg-[#080808]/80 px-3.5 py-2.5 text-xs text-[#AAAAAA]">
              <span className="font-mono uppercase tracking-wider text-[#E50914]">
                Why Built:{" "}
              </span>
              <span className="line-clamp-2">{project.caseStudy.whyIBuiltIt}</span>
            </div>
          )}

          {/* Medical / Verification Disclaimer */}
          {project.disclaimer && (
            <div className="flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200/90">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
              <span>{project.disclaimer}</span>
            </div>
          )}

          {/* Tech Stack Tags */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-[#080808] px-2.5 py-1 font-mono text-[11px] text-white/85"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="mt-auto pt-4 border-t border-white/10 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenCaseStudy(project)}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#E50914] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#F40612]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Case Study</span>
            </button>

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-white transition hover:border-white/40 hover:bg-white/10"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            ) : project.referenceUrl ? (
              <a
                href={project.referenceUrl.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-white transition hover:border-white/40 hover:bg-white/10"
              >
                <ExternalLink className="h-3.5 w-3.5 text-[#E50914]" />
                <span>LinkedIn Ref</span>
              </a>
            ) : null}

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={project.liveDemoNote ?? "Open verified live demo"}
                className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2 text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/20"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </motion.article>
    );
  };

  return (
    <section id="projects" className="relative py-20 sm:py-28 bg-[#080808]">
      <div className="cinema-divider mb-20" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#E50914] mb-2">
              FEATURED RELEASES · CASE STUDIES
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-[0.04em] text-white">
              FEATURED PROJECTS
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#AAAAAA]">
              Prioritising applied AI/ML, full-stack systems, and verified GitHub builds—complete with architecture breakdowns and authentic application screenshots.
            </p>
          </div>

          {/* Working Category Filters */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                    active
                      ? "bg-[#E50914] text-white shadow-[0_0_20px_rgba(229,9,20,0.4)]"
                      : "border border-white/15 bg-[#141414] text-[#AAAAAA] hover:border-white/35 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship & Primary 6 Projects Grid */}
        {filteredPrimary.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPrimary.map((project, idx) => renderCard(project, idx))}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-[#141414] p-10 text-center">
            <p className="text-base text-white font-medium">
              No primary projects match the &ldquo;{selectedCategory}&rdquo; filter.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              className="mt-4 rounded-md bg-[#E50914] px-4 py-2 text-xs font-semibold text-white"
            >
              Reset Filter
            </button>
          </div>
        )}

        {/* Additional Verified GitHub Repositories Toggle */}
        {additionalProjects.length > 0 && (
          <div className="mt-12 pt-8 border-t border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-[#E50914]" />
                <div>
                  <h3 className="text-base font-semibold text-white">
                    More Verified GitHub Repositories
                  </h3>
                  <p className="text-xs text-[#AAAAAA]">
                    Additional public builds discovered on github.com/ashmitgartia2007 (TruthLens &amp; UniSphere).
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowAdditional((prev) => !prev)}
                className="inline-flex items-center justify-center rounded-md border border-white/15 bg-[#141414] px-4 py-2 text-xs font-semibold text-white hover:border-[#E50914] transition"
              >
                {showAdditional ? "Hide Additional Builds" : `Show ${additionalProjects.length} Additional Builds`}
              </button>
            </div>

            {showAdditional && (
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredAdditional.map((project, idx) => renderCard(project, idx))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
