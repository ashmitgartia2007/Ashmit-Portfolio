import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, Bot, ArrowUpRight, Compass } from "lucide-react";
import {
  JOURNEY_MILESTONES,
  FUTURE_EXPLORATIONS,
  UPCOMING_FLAGSHIP,
} from "../data/portfolio";

export const JourneySection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="journey" className="relative py-20 sm:py-28 bg-[#080808]">
      <div className="cinema-divider mb-20" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-24">
        {/* Part 1: Learning Journey */}
        <div>
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#E50914] mb-2">
              ACADEMIC &amp; TECHNICAL PROGRESSION
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-[0.04em] text-white">
              FROM LEARNING TO BUILDING
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#AAAAAA]">
              A learning timeline tracking how core BCA fundamentals grew into machine learning, deep learning, full-stack products, and Generative AI exploration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {JOURNEY_MILESTONES.map((step, idx) => (
              <motion.div
                key={step.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25) }}
                className="group rounded-2xl border border-white/10 bg-[#141414] p-6 flex flex-col justify-between gap-4 hover:border-[#E50914]/55 transition"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#E50914]">
                      {step.phase}
                    </span>
                    <span className="font-mono text-xs text-white/30 group-hover:text-[#E50914] transition-colors">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{step.title}</h3>
                  <p className="text-sm text-[#AAAAAA] leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
                  {step.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-white/10 bg-[#080808] px-2.5 py-0.5 font-mono text-[10px] text-white/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Part 2: Future Vision & NEXUS AI Concept */}
        <div className="space-y-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#E50914] mb-2">
              SEASON 02 · FUTURE VISION
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-[0.04em] text-white">
              WHAT I&apos;M EXPLORING NEXT
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#AAAAAA]">
              Areas I am actively studying and aiming to build deeper projects around during my BCA journey.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FUTURE_EXPLORATIONS.map((area) => (
              <div
                key={area.title}
                className="rounded-xl border border-white/10 bg-[#141414] p-5 space-y-2 hover:border-white/25 transition"
              >
                <div className="flex items-center gap-2">
                  <Compass className="h-4 w-4 text-[#E50914] shrink-0" />
                  <h3 className="text-sm font-semibold text-white">{area.title}</h3>
                </div>
                <p className="text-xs text-[#AAAAAA] leading-relaxed">
                  {area.description}
                </p>
              </div>
            ))}
          </div>

          {/* Upcoming Flagship Concept Card: NEXUS AI */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="relative overflow-hidden rounded-2xl border border-[#E50914]/45 bg-gradient-to-br from-[#161012] via-[#141414] to-[#0C0C0C] p-6 sm:p-8 lg:p-10 shadow-[0_0_50px_-20px_rgba(229,9,20,0.45)]"
          >
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
              <div className="lg:max-w-xl space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#E50914]/50 bg-[#E50914]/15 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#E50914]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{UPCOMING_FLAGSHIP.badge}</span>
                </div>

                <div>
                  <h3 className="font-display text-4xl sm:text-5xl tracking-[0.05em] text-white">
                    {UPCOMING_FLAGSHIP.title}
                  </h3>
                  <p className="text-base font-medium text-white/85">
                    {UPCOMING_FLAGSHIP.subtitle}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-[#AAAAAA] leading-relaxed">
                  {UPCOMING_FLAGSHIP.concept}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:w-[54%]">
                {UPCOMING_FLAGSHIP.plannedModules.map((mod) => (
                  <div
                    key={mod.role}
                    className="rounded-xl border border-white/10 bg-[#080808]/90 p-4 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                        <Bot className="h-3.5 w-3.5 text-[#E50914]" />
                        {mod.role}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-white/30" />
                    </div>
                    <p className="text-xs text-[#AAAAAA] leading-relaxed">
                      {mod.responsibility}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
