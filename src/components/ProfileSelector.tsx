import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BriefcaseBusiness, Code2, Compass, CheckCircle2, ArrowRight } from "lucide-react";
import { PROFILE_LENSES } from "../data/portfolio";
import type { ViewerProfileId } from "../types/portfolio";

interface ProfileSelectorProps {
  activeProfile: ViewerProfileId;
  onSelectProfile: (id: ViewerProfileId, scrollTarget?: string) => void;
}

const ICONS: Record<ViewerProfileId, React.ReactNode> = {
  recruiter: <BriefcaseBusiness className="h-7 w-7" />,
  developer: <Code2 className="h-7 w-7" />,
  explorer: <Compass className="h-7 w-7" />,
};

export const ProfileSelector: React.FC<ProfileSelectorProps> = ({
  activeProfile,
  onSelectProfile,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const current = PROFILE_LENSES.find((p) => p.id === activeProfile) ?? PROFILE_LENSES[0];

  return (
    <section id="profiles" className="relative py-20 sm:py-24 bg-[#080808]">
      <div className="cinema-divider mb-16" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#E50914] mb-2">
            INTERACTIVE VIEWING MODE
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-[0.04em] text-white">
            WHO&apos;S WATCHING?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#AAAAAA]">
            Select a profile to tailor how project highlights, technical details, and story sections are presented.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PROFILE_LENSES.map((profile, idx) => {
            const isSelected = activeProfile === profile.id;
            return (
              <motion.button
                key={profile.id}
                type="button"
                onClick={() => onSelectProfile(profile.id, profile.recommendedSection)}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`group relative text-left rounded-xl p-6 transition-all duration-300 border ${
                  isSelected
                    ? "bg-[#141414] border-[#E50914] shadow-[0_0_32px_-8px_rgba(229,9,20,0.4)]"
                    : "bg-[#141414]/70 border-white/10 hover:border-white/30 hover:bg-[#141414]"
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-lg border transition-colors ${
                      isSelected
                        ? "bg-[#E50914] border-[#E50914] text-white"
                        : "bg-[#080808] border-white/10 text-[#AAAAAA] group-hover:text-white group-hover:border-white/25"
                    }`}
                  >
                    {ICONS[profile.id]}
                  </div>

                  {isSelected ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E50914]/15 border border-[#E50914]/50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#E50914]">
                      <CheckCircle2 className="h-3 w-3" />
                      Active
                    </span>
                  ) : (
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#AAAAAA]">
                      {profile.code}
                    </span>
                  )}
                </div>

                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E50914]">
                  {profile.code}
                </p>
                <h3 className="mt-1 font-display text-3xl tracking-[0.05em] text-white">
                  {profile.title}
                </h3>
                <p className="mt-2 text-sm text-[#AAAAAA] leading-relaxed">
                  {profile.description}
                </p>

                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-medium text-white/80 group-hover:text-white">
                  <span>{profile.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 text-[#E50914] transition-transform group-hover:translate-x-1" />
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Live Lens Indicator Bar */}
        <div className="mt-6 rounded-xl border border-white/10 bg-[#141414]/80 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-sm">
            <span className="h-2 w-2 rounded-full bg-[#E50914] shrink-0" />
            <p className="text-[#AAAAAA]">
              <span className="font-semibold text-white">Active Lens — {current.label}:</span>{" "}
              {current.focusMessage}
            </p>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#AAAAAA] shrink-0">
            Adapts Project Cards &amp; Highlights
          </span>
        </div>
      </div>
    </section>
  );
};
