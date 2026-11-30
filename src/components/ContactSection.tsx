import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Copy,
  Check,
  ArrowUp,
  Play,
} from "lucide-react";
import { SITE_META } from "../data/portfolio";

interface ContactSectionProps {
  onReplayIntro: () => void;
  onNavigateSection: (href: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  onReplayIntro,
  onNavigateSection,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: trigger mailto if clipboard API is unavailable
      window.location.href = `mailto:${SITE_META.email}`;
    }
  };

  return (
    <section id="contact" className="relative pt-20 pb-12 bg-[#080808]">
      <div className="cinema-divider mb-20" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#141414] p-7 sm:p-12 shadow-cinema-card"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 65% 55% at 85% 20%, rgba(229, 9, 20, 0.16), transparent 65%)",
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#E50914] mb-2">
                  CONNECT · COLLABORATE · HIRE
                </p>
                <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-[0.04em] text-white leading-none">
                  LET&apos;S BUILD SOMETHING MEANINGFUL.
                </h2>
              </div>

              <p className="max-w-2xl text-base sm:text-lg text-[#AAAAAA] leading-relaxed">
                I&apos;m always interested in connecting with developers, recruiters, mentors and people building meaningful technology.
              </p>

              {/* Primary Contact Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={SITE_META.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#E50914] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_25px_rgba(229,9,20,0.4)] transition hover:bg-[#F40612]"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>Connect on LinkedIn</span>
                </a>

                <a
                  href={SITE_META.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-[#080808] px-5 py-3 text-sm font-semibold text-white transition hover:border-white/45"
                >
                  <Github className="h-4 w-4" />
                  <span>Explore GitHub</span>
                </a>

                <a
                  href={`mailto:${SITE_META.email}`}
                  className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#E50914]"
                >
                  <Mail className="h-4 w-4 text-[#E50914]" />
                  <span>Send Email</span>
                </a>
              </div>

              {/* Direct Email Card */}
              <div className="inline-flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-[#080808]/90 px-4 py-3 text-xs sm:text-sm">
                <span className="font-mono text-[#AAAAAA]">Email:</span>
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="font-mono font-medium text-white hover:text-[#E50914] transition"
                >
                  {SITE_META.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 rounded border border-white/15 bg-[#141414] px-2.5 py-1 text-[11px] text-[#AAAAAA] hover:text-white transition"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                <span className="text-[11px] text-[#737373]">
                  ({SITE_META.emailNote})
                </span>
              </div>
            </div>

            {/* Right Authentic Profile Photo */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="w-56 sm:w-64 overflow-hidden rounded-2xl border border-white/15 bg-[#080808] shadow-xl">
                <div className="aspect-square w-full overflow-hidden">
                  <img
                    src={SITE_META.profileImages.primary}
                    alt={`${SITE_META.fullName} contact portrait`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="border-t border-white/10 px-4 py-3 text-center">
                  <p className="text-sm font-semibold text-white">{SITE_META.fullName}</p>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#E50914]">
                    {SITE_META.tagline}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <footer className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#AAAAAA]">
          <div className="flex items-center gap-3">
            <span className="flex h-6 w-6 items-center justify-center rounded bg-[#E50914] font-display text-sm text-white">
              A
            </span>
            <span>
              {SITE_META.fullName} · {SITE_META.brandTitle} · {SITE_META.education.institution}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-1.5 text-[#AAAAAA] hover:text-white transition"
            >
              <Play className="h-3 w-3 text-[#E50914] fill-current" />
              <span>Replay Intro</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection("#home")}
              className="inline-flex items-center gap-1.5 text-[#AAAAAA] hover:text-white transition"
            >
              <ArrowUp className="h-3.5 w-3.5 text-[#E50914]" />
              <span>Back to Top</span>
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
};
