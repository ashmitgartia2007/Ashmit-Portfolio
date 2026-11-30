import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BadgeCheck, ExternalLink, KeyRound } from "lucide-react";
import { CERTIFICATES } from "../data/portfolio";

export const CertificationsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [issuerFilter, setIssuerFilter] = useState<string>("All");

  const issuers = useMemo(() => {
    return ["All", "Google Cloud Skills Boost", "Other Providers"];
  }, []);

  const filteredCertificates = useMemo(() => {
    if (issuerFilter === "All") return CERTIFICATES;
    if (issuerFilter === "Google Cloud Skills Boost") {
      return CERTIFICATES.filter((c) => c.issuer === "Google Cloud Skills Boost");
    }
    return CERTIFICATES.filter((c) => c.issuer !== "Google Cloud Skills Boost");
  }, [issuerFilter]);

  return (
    <section id="certifications" className="relative py-20 sm:py-28 bg-[#080808]">
      <div className="cinema-divider mb-20" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#E50914] mb-2">
              VERIFIED CREDENTIALS &amp; BADGES
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-[0.04em] text-white">
              LEARNING &amp; CERTIFICATIONS
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#AAAAAA]">
              Authentic credentials across Generative AI, LLMs, Responsible AI, Cybersecurity, Python, and Data Analytics. No synthetic certificate graphics are ever generated.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {issuers.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setIssuerFilter(filter)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                  issuerFilter === filter
                    ? "bg-[#E50914] text-white"
                    : "border border-white/15 bg-[#141414] text-[#AAAAAA] hover:border-white/35 hover:text-white"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Responsive Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCertificates.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25) }}
              className="flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#141414] transition hover:border-[#E50914]/55"
            >
              {/* Card Body */}
              <div className="flex flex-1 flex-col p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#E50914]">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    <span>{cert.issuer}</span>
                  </span>
                  <span className="font-mono text-[10px] text-[#AAAAAA]">
                    {cert.issueDate}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white leading-snug">
                  {cert.title}
                </h3>

                {cert.credentialId && (
                  <div className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-[#080808] px-3 py-1.5 text-xs">
                    <KeyRound className="h-3.5 w-3.5 text-[#E50914]" />
                    <span className="text-[#AAAAAA]">Credential ID:</span>
                    <span className="font-mono font-semibold text-white">
                      {cert.credentialId}
                    </span>
                  </div>
                )}

                <p className="text-xs text-[#AAAAAA] leading-relaxed">
                  {cert.verificationNote}
                </p>

                <div className="mt-auto pt-3 border-t border-white/10 flex flex-wrap items-center gap-2">
                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#E50914] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#F40612] transition"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
