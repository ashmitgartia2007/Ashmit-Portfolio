import React, { useEffect, useState } from "react";
import { Menu, X, Play, Sparkles } from "lucide-react";
import { SITE_META, PROFILE_LENSES } from "../data/portfolio";
import type { ViewerProfileId } from "../types/portfolio";

interface NavbarProps {
  activeSection: string;
  activeProfile: ViewerProfileId;
  onReplayIntro: () => void;
  onNavigateSection: (href: string) => void;
}

const NAV_LINKS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "achievements", label: "Achievements", href: "#achievements" },
  { id: "certifications", label: "Certifications", href: "#certifications" },
  { id: "journey", label: "Journey", href: "#journey" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  activeProfile,
  onReplayIntro,
  onNavigateSection,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentLens = PROFILE_LENSES.find((p) => p.id === activeProfile);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    onNavigateSection(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#080808]/92 backdrop-blur-md border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.65)]"
          : "bg-gradient-to-b from-[#080808]/90 via-[#080808]/55 to-transparent"
      }`}
    >
      {/* Scroll progress indicator */}
      <div className="h-[2px] w-full bg-white/5">
        <div
          className="h-full bg-[#E50914] transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-3.5">
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick("#home");
          }}
          className="flex items-center gap-3 group"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded bg-[#E50914] font-display text-xl leading-none text-white shadow-[0_0_20px_rgba(229,9,20,0.5)]">
            A
          </span>
          <div className="flex flex-col">
            <span className="font-display text-lg sm:text-xl tracking-[0.08em] text-white group-hover:text-[#E50914] transition-colors leading-none">
              ASHMIT
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-[#AAAAAA]">
              THE SERIES
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className={`relative px-3 py-1.5 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                  isActive ? "text-white" : "text-[#AAAAAA] hover:text-white"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-[#E50914]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          {currentLens && (
            <button
              type="button"
              onClick={() => handleLinkClick("#profiles")}
              title="Switch viewing profile lens"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#141414]/90 px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-[#AAAAAA] hover:border-[#E50914]/60 hover:text-white transition"
            >
              <Sparkles className="h-3 w-3 text-[#E50914]" />
              <span>{currentLens.label}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onReplayIntro}
            title="Replay opening title sequence"
            className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#141414] px-3 py-1.5 text-[11px] font-medium text-[#AAAAAA] hover:border-white/25 hover:text-white transition"
          >
            <Play className="h-3 w-3 fill-current text-[#E50914]" />
            <span>Intro</span>
          </button>

          {/* Small navbar profile image */}
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("#about");
            }}
            className="relative block h-8 w-8 overflow-hidden rounded-md border border-white/20 hover:border-[#E50914] transition"
            title={SITE_META.fullName}
          >
            <img
              src={SITE_META.profileImages.primary}
              alt={SITE_META.fullName}
              className="h-full w-full object-cover object-top"
            />
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center rounded-md border border-white/10 bg-[#141414] p-2 text-white hover:border-[#E50914] transition"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#080808]/98 backdrop-blur-lg">
          <nav aria-label="Mobile Navigation" className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-[#E50914]/15 text-white border border-[#E50914]/40"
                      : "text-[#AAAAAA] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#E50914]" />}
                </a>
              );
            })}
            <div className="mt-2 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onReplayIntro();
                }}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#141414] px-3 py-2 text-xs text-white"
              >
                <Play className="h-3.5 w-3.5 text-[#E50914] fill-current" />
                Replay Intro
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick("#profiles")}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#E50914]/40 bg-[#E50914]/10 px-3 py-2 text-xs text-white"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#E50914]" />
                Mode: {currentLens?.label}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
