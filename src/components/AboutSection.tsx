import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { GraduationCap, Cpu, Compass, BookOpen, Sparkles } from "lucide-react";
import { SITE_META } from "../data/portfolio";
import type { ViewerProfileId } from "../types/portfolio";

interface AboutSectionProps {
  activeProfile: ViewerProfileId;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ activeProfile }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="relative py-20 sm:py-28 bg-[#080808]">
      <div className="cinema-divider mb-20" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Portrait + Education Card */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#141414] shadow-cinema-card">
              <div className="aspect-[4/4] sm:aspect-[4/4.3] w-full overflow-hidden">
                <img
                  src={
                    activeProfile === "explorer"
                      ? SITE_META.profileImages.secondary
                      : SITE_META.profileImages.primary
                  }
                  alt={`${SITE_META.fullName} portrait`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="border-t border-white/10 bg-[#141414] px-5 py-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-white">{SITE_META.fullName}</p>
                  <p className="text-xs text-[#AAAAAA]">
                    {SITE_META.education.degree} · {SITE_META.education.duration}
                  </p>
                </div>
                <span className="rounded-full border border-[#E50914]/40 bg-[#E50914]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#E50914]">
                  Amity Raipur
                </span>
              </div>
            </div>

            {/* Dedicated Education Card */}
            <div className="rounded-2xl border border-white/10 bg-[#141414] p-6 space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E50914]/15 text-[#E50914]">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#AAAAAA]">
                    EDUCATION
                  </p>
                  <h3 className="text-base font-semibold text-white">
                    {SITE_META.education.institution}
                  </h3>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 space-y-1.5 text-sm">
                <p className="text-white font-medium">{SITE_META.education.degree}</p>
                <p className="text-[#AAAAAA]">Duration: {SITE_META.education.duration}</p>
                <div className="pt-1">
                  <p className="text-white">
                    CGPA:{" "}
                    <span className="font-mono font-semibold text-[#E50914]">
                      {SITE_META.education.cgpa}
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-[#AAAAAA] leading-relaxed">
                    {SITE_META.education.cgpaVerificationNote}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative + Pillars */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-8"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#E50914] mb-2">
                EPISODE OVERVIEW · ABOUT ME
              </p>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-[0.04em] text-white">
                THE STORY SO FAR
              </h2>
            </div>

            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-[#AAAAAA]">
              {SITE_META.aboutParagraphs.map((paragraph, index) => (
                <p key={index} className={index === 0 ? "text-white/95 font-medium" : ""}>
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Structured Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-xl border border-white/10 bg-[#141414] p-5 space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Cpu className="h-4 w-4 text-[#E50914]" />
                  <span>Technical Focus</span>
                </div>
                <p className="text-sm text-[#AAAAAA] leading-relaxed">
                  Programming foundations in Python &amp; C++, applied Machine Learning, NLP, Deep Learning prototypes, full-stack React/TypeScript &amp; Flask/FastAPI systems, and Generative AI.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#141414] p-5 space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <BookOpen className="h-4 w-4 text-[#E50914]" />
                  <span>Personal Learning Philosophy</span>
                </div>
                <p className="text-sm text-[#AAAAAA] leading-relaxed">
                  {SITE_META.learningPhilosophy}
                </p>
              </div>
            </div>

            {/* Current Career Interests */}
            <div className="rounded-xl border border-white/10 bg-[#141414]/80 p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Compass className="h-4 w-4 text-[#E50914]" />
                <span>Current Career &amp; Research Interests</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {SITE_META.interests.map((interest) => (
                  <span
                    key={interest}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#080808] px-3 py-1.5 text-xs text-white/90"
                  >
                    <Sparkles className="h-3 w-3 text-[#E50914]" />
                    <span>{interest}</span>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
