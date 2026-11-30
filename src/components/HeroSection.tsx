import React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Github, Linkedin, Mail, FolderKanban, GraduationCap, MapPin } from "lucide-react";
import { SITE_META, PROJECTS } from "../data/portfolio";

interface HeroSectionProps {
  onNavigateSection: (href: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigateSection }) => {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const photoY = useTransform(scrollY, [0, 500], [0, prefersReducedMotion ? 0 : 28]);

  const publicRepoCount = PROJECTS.filter((p) => p.githubUrl).length;

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-[#080808]"
    >
      {/* Subtle cinematic red lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 75% 25%, rgba(229, 9, 20, 0.14) 0%, rgba(8, 8, 8, 0) 70%), radial-gradient(ellipse 50% 40% at 15% 80%, rgba(229, 9, 20, 0.08) 0%, rgba(8, 8, 8, 0) 65%)",
        }}
      />
      <div aria-hidden="true" className="cinema-grain pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column — Editorial Intro */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Status & Series Stamp */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded bg-[#E50914] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
                ASHMIT: THE SERIES
              </span>
              {SITE_META.showAvailabilityStatus && (
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#141414]/90 px-3.5 py-1 text-xs text-[#AAAAAA]">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{SITE_META.availabilityStatus}</span>
                </span>
              )}
            </div>

            {/* Oversized Title */}
            <div className="space-y-2">
              <h1 className="font-display text-6xl sm:text-7xl md:text-8xl xl:text-[6.25rem] tracking-[0.04em] text-white leading-[0.92]">
                {SITE_META.headline}
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl font-medium text-white/90 tracking-tight">
                {SITE_META.positioning}
              </p>
              <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.24em] text-[#E50914]">
                {SITE_META.tagline}
              </p>
            </div>

            {/* Recruiter-Clear Description */}
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#AAAAAA]">
              {SITE_META.heroDescription}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigateSection("#projects")}
                className="inline-flex items-center gap-2 rounded-md bg-[#E50914] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(229,9,20,0.45)] transition hover:bg-[#F40612]"
              >
                <FolderKanban className="h-4 w-4" />
                <span>Explore Projects</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateSection("#contact")}
                className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-[#141414] px-5 py-3 text-sm font-semibold text-white transition hover:border-white/45 hover:bg-[#1E1E1E]"
              >
                <Mail className="h-4 w-4 text-[#E50914]" />
                <span>Contact Me</span>
              </button>

              <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 py-3 text-sm font-medium text-white transition hover:border-white/40 hover:bg-white/10"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 py-3 text-sm font-medium text-white transition hover:border-[#0A66C2]/80 hover:bg-[#0A66C2]/15"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>

            {/* 10-Second Recruiter Snapshot */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/10">
              <div className="rounded-lg border border-white/10 bg-[#141414]/80 px-4 py-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#AAAAAA]">
                  <GraduationCap className="h-3.5 w-3.5 text-[#E50914]" />
                  <span>Education</span>
                </div>
                <p className="mt-1 text-sm font-semibold text-white">BCA (2025–2028)</p>
                <p className="text-xs text-[#AAAAAA]">Amity University Raipur</p>
              </div>

              <div className="rounded-lg border border-white/10 bg-[#141414]/80 px-4 py-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#AAAAAA]">
                  <FolderKanban className="h-3.5 w-3.5 text-[#E50914]" />
                  <span>Core Focus</span>
                </div>
                <p className="mt-1 text-sm font-semibold text-white">AI / ML &amp; Full-Stack</p>
                <p className="text-xs text-[#AAAAAA]">{publicRepoCount} Verified GitHub Builds</p>
              </div>

              <div className="rounded-lg border border-white/10 bg-[#141414]/80 px-4 py-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#AAAAAA]">
                  <MapPin className="h-3.5 w-3.5 text-[#E50914]" />
                  <span>Exploring Next</span>
                </div>
                <p className="mt-1 text-sm font-semibold text-white">GenAI, RAG &amp; Agents</p>
                <button
                  type="button"
                  onClick={() => onNavigateSection("#profiles")}
                  className="inline-flex items-center gap-1 text-xs text-[#E50914] hover:underline mt-0.5"
                >
                  <span>Choose Profile Lens</span>
                  <ArrowDownRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Column — Authentic Profile Portrait */}
          <motion.div
            style={{ y: photoY }}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[380px] sm:max-w-[410px]">
              {/* Subtle red editorial frame glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-2xl opacity-55 blur-2xl"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(229, 9, 20, 0.35), rgba(20, 20, 20, 0.1))",
                }}
              />

              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#141414] shadow-cinema-card">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={SITE_META.profileImages.primary}
                    alt={`${SITE_META.fullName} — ${SITE_META.positioning}`}
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>

                {/* Editorial vignette caption */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080808] via-[#080808]/85 to-transparent p-5 pt-14">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#E50914]">
                        STARRING
                      </p>
                      <p className="text-base font-semibold text-white">
                        {SITE_META.fullName}
                      </p>
                      <p className="text-xs text-[#AAAAAA]">
                        Amity University Raipur · India
                      </p>
                    </div>
                    <span className="rounded border border-white/15 bg-[#080808]/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-white">
                      BCA ’28
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
