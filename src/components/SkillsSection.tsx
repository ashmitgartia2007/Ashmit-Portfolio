import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Terminal, Layout, Server, BrainCircuit, Wrench } from "lucide-react";
import { SKILL_CATEGORIES } from "../data/portfolio";
import type { SkillStage } from "../types/portfolio";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  programming: <Terminal className="h-4 w-4 text-[#E50914]" />,
  frontend: <Layout className="h-4 w-4 text-[#E50914]" />,
  backend: <Server className="h-4 w-4 text-[#E50914]" />,
  "ai-ml": <BrainCircuit className="h-4 w-4 text-[#E50914]" />,
  tools: <Wrench className="h-4 w-4 text-[#E50914]" />,
};

const STAGE_STYLES: Record<SkillStage, string> = {
  "Project Experience":
    "border-[#E50914]/50 bg-[#E50914]/15 text-red-200",
  Practising:
    "border-sky-500/40 bg-sky-500/10 text-sky-200",
  Learning:
    "border-white/20 bg-white/5 text-[#AAAAAA]",
};

export const SkillsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [stageFilter, setStageFilter] = useState<"All" | SkillStage>("All");

  const visibleCategories = useMemo(() => {
    const base =
      activeCategory === "all"
        ? SKILL_CATEGORIES
        : SKILL_CATEGORIES.filter((c) => c.id === activeCategory);

    if (stageFilter === "All") return base;

    return base
      .map((cat) => ({
        ...cat,
        items: cat.items.filter((item) => item.stage === stageFilter),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [activeCategory, stageFilter]);

  return (
    <section id="skills" className="relative py-20 sm:py-28 bg-[#080808]">
      <div className="cinema-divider mb-20" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#E50914] mb-2">
              TECHNICAL CAPABILITIES
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-[0.04em] text-white">
              SKILLS &amp; STACK
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#AAAAAA]">
              Categorised honestly by practical exposure—Project Experience, Practising, or Learning—without inflated percentage bars.
            </p>
          </div>

          {/* Stage Filter */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter skills by experience stage">
            {(["All", "Project Experience", "Practising", "Learning"] as const).map(
              (stage) => (
                <button
                  key={stage}
                  type="button"
                  onClick={() => setStageFilter(stage)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    stageFilter === stage
                      ? "bg-[#E50914] text-white"
                      : "border border-white/15 bg-[#141414] text-[#AAAAAA] hover:border-white/35 hover:text-white"
                  }`}
                >
                  {stage}
                </button>
              )
            )}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={`rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
              activeCategory === "all"
                ? "bg-white text-[#080808]"
                : "border border-white/10 bg-[#141414] text-[#AAAAAA] hover:text-white"
            }`}
          >
            All Domains
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                activeCategory === cat.id
                  ? "bg-white text-[#080808]"
                  : "border border-white/10 bg-[#141414] text-[#AAAAAA] hover:text-white"
              }`}
            >
              {CATEGORY_ICONS[cat.id]}
              <span>{cat.title}</span>
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="rounded-2xl border border-white/10 bg-[#141414] p-6 space-y-5"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    {CATEGORY_ICONS[category.id]}
                    <h3 className="text-lg font-bold text-white">{category.title}</h3>
                  </div>
                  <p className="mt-1 text-xs text-[#AAAAAA]">{category.subtitle}</p>
                </div>
                <span className="font-mono text-xs text-[#AAAAAA]">
                  {category.items.length}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {category.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="rounded-xl border border-white/10 bg-[#080808] p-3.5 flex flex-col justify-between gap-2 hover:border-white/25 transition"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-semibold text-white">
                        {skill.name}
                      </span>
                    </div>
                    {skill.note && (
                      <p className="text-xs text-[#AAAAAA] leading-snug">
                        {skill.note}
                      </p>
                    )}
                    <div className="pt-1">
                      <span
                        className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                          STAGE_STYLES[skill.stage]
                        }`}
                      >
                        {skill.stage}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
