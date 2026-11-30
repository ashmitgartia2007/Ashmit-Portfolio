import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface IntroSequenceProps {
  onComplete: () => void;
}

export const IntroSequence: React.FC<IntroSequenceProps> = ({ onComplete }) => {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState<"prelude" | "title" | "exit">("prelude");

  useEffect(() => {
    if (prefersReducedMotion) {
      const quickTimer = window.setTimeout(onComplete, 900);
      return () => window.clearTimeout(quickTimer);
    }

    const titleTimer = window.setTimeout(() => setStage("title"), 1350);
    const exitTimer = window.setTimeout(() => setStage("exit"), 3400);
    const doneTimer = window.setTimeout(onComplete, 4050);

    return () => {
      window.clearTimeout(titleTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete, prefersReducedMotion]);

  return (
    <AnimatePresence>
      <motion.div
        key="intro-overlay"
        initial={{ opacity: 1 }}
        animate={{ opacity: stage === "exit" ? 0 : 1 }}
        transition={{ duration: prefersReducedMotion ? 0.2 : 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#080808] px-6 text-center select-none"
        role="dialog"
        aria-label="Opening Sequence"
      >
        {/* Subtle ambient red backdrop glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 48%, rgba(229, 9, 20, 0.14) 0%, rgba(8, 8, 8, 0) 58%)",
          }}
        />

        <div className="relative z-10 max-w-4xl">
          {stage === "prelude" && !prefersReducedMotion ? (
            <motion.div
              key="prelude"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center gap-4"
            >
              <div className="flex items-center gap-2.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#E50914] shadow-[0_0_16px_#E50914]" />
                <span className="font-mono text-xs uppercase tracking-[0.38em] text-[#AAAAAA]">
                  ASHMIT: THE SERIES
                </span>
              </div>
              <p className="font-mono text-sm sm:text-base uppercase tracking-[0.42em] text-white/90">
                THE NEXT CHAPTER BEGINS
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="main-title"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, letterSpacing: "0.22em" }}
              animate={{ opacity: 1, scale: 1, letterSpacing: "0.08em" }}
              transition={{ duration: prefersReducedMotion ? 0.15 : 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-4"
            >
              <div className="flex items-center gap-2">
                <span className="h-[2px] w-7 bg-[#E50914]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#E50914]">
                  ORIGINAL PORTFOLIO
                </span>
                <span className="h-[2px] w-7 bg-[#E50914]" />
              </div>

              <h1 className="font-display text-6xl sm:text-8xl md:text-9xl tracking-[0.06em] text-white leading-none">
                ASHMIT GARTIA
              </h1>

              <motion.p
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: prefersReducedMotion ? 0 : 0.3, duration: 0.5 }}
                className="font-mono text-xs sm:text-sm uppercase tracking-[0.32em] text-[#AAAAAA]"
              >
                BUILDING INTELLIGENCE. CREATING IMPACT.
              </motion.p>
            </motion.div>
          )}
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="group absolute bottom-8 right-6 sm:right-10 z-20 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#141414]/90 px-4 py-2 text-xs font-medium uppercase tracking-widest text-[#AAAAAA] transition hover:border-[#E50914] hover:text-white"
        >
          <span>Skip Intro</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
};
