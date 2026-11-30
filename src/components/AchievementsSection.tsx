import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Award, ExternalLink, Calendar, Building2 } from "lucide-react";
import { ACHIEVEMENTS } from "../data/portfolio";

export const AchievementsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="achievements" className="relative py-20 sm:py-28 bg-[#080808]">
      <div className="cinema-divider mb-20" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#E50914] mb-2">
            MILESTONES &amp; INVOLVEMENT
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-[0.04em] text-white">
            ACHIEVEMENTS &amp; EXPERIENCE
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#AAAAAA]">
            Campus hackathons, technical communities, student initiatives, and leadership experiences without fabricated claims or rankings.
          </p>
        </div>

        <div className="relative pl-6 sm:pl-8 border-l border-white/15 space-y-6">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="relative rounded-2xl border border-white/10 bg-[#141414] p-6 transition hover:border-[#E50914]/50"
            >
              {/* Timeline dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] sm:-left-[39px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#E50914] ring-4 ring-[#080808]"
              />

              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded bg-[#E50914]/15 border border-[#E50914]/40 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#E50914]">
                      <Award className="h-3 w-3" />
                      <span>{item.verificationStatus}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-[#AAAAAA]">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{item.date}</span>
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white">{item.title}</h3>

                  <p className="inline-flex items-center gap-1.5 text-sm font-medium text-white/80">
                    <Building2 className="h-4 w-4 text-[#E50914]" />
                    <span>{item.organisation}</span>
                  </p>

                  <p className="max-w-3xl text-sm text-[#AAAAAA] leading-relaxed pt-1">
                    {item.description}
                  </p>
                </div>

                {item.evidenceUrl && (
                  <a
                    href={item.evidenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 self-start shrink-0 rounded-md border border-white/15 bg-[#080808] px-3.5 py-2 text-xs font-medium text-white hover:border-[#E50914] transition"
                  >
                    <span>{item.evidenceLabel ?? "Reference"}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#E50914]" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
