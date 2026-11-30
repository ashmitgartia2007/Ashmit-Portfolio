import { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { CustomCursor } from "./components/CustomCursor";
import { IntroSequence } from "./components/IntroSequence";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { ProfileSelector } from "./components/ProfileSelector";
import { AboutSection } from "./components/AboutSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { CaseStudyModal } from "./components/CaseStudyModal";
import { SkillsSection } from "./components/SkillsSection";
import { AchievementsSection } from "./components/AchievementsSection";
import { CertificationsSection } from "./components/CertificationsSection";
import { JourneySection } from "./components/JourneySection";
import { ContactSection } from "./components/ContactSection";
import { ImageLightbox, type LightboxImage } from "./components/ImageLightbox";
import { PROJECTS } from "./data/portfolio";
import type { Project, ViewerProfileId } from "./types/portfolio";

const SECTION_IDS = [
  "home",
  "about",
  "projects",
  "skills",
  "achievements",
  "certifications",
  "journey",
  "contact",
];

export function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  const [activeProfile, setActiveProfile] = useState<ViewerProfileId>("recruiter");
  const [activeCaseStudy, setActiveCaseStudy] = useState<Project | null>(null);
  const [lightboxImages, setLightboxImages] = useState<LightboxImage[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Sync deep-linked project case studies via URL hash (#project/<id>)
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith("#project/")) {
        const projectId = hash.replace("#project/", "");
        const matched = PROJECTS.find((p) => p.id === projectId) ?? null;
        setActiveCaseStudy(matched);
      } else {
        setActiveCaseStudy(null);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  // Track active navigation section and back-to-top button visibility
  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 550);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-28% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  // Lock body scroll when intro, case study modal, or lightbox is open
  useEffect(() => {
    const locked = showIntro || activeCaseStudy !== null || lightboxIndex !== null;
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showIntro, activeCaseStudy, lightboxIndex]);

  const scrollToSection = useCallback((href: string) => {
    const id = href.replace(/^#/, "");
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleSelectProfile = useCallback(
    (id: ViewerProfileId, scrollTarget?: string) => {
      setActiveProfile(id);
      if (scrollTarget) {
        window.setTimeout(() => scrollToSection(scrollTarget), 120);
      }
    },
    [scrollToSection]
  );

  const handleOpenCaseStudy = useCallback((project: Project) => {
    setActiveCaseStudy(project);
    window.history.pushState(null, "", `#project/${project.id}`);
  }, []);

  const handleCloseCaseStudy = useCallback(() => {
    setActiveCaseStudy(null);
    if (window.location.hash.startsWith("#project/")) {
      window.history.pushState(null, "", "#projects");
    }
  }, []);

  const handleOpenLightbox = useCallback(
    (images: LightboxImage[], startIndex: number) => {
      setLightboxImages(images);
      setLightboxIndex(startIndex);
    },
    []
  );

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080808] text-white">
        <CustomCursor />

        {showIntro && <IntroSequence onComplete={() => setShowIntro(false)} />}

        <Navbar
          activeSection={activeSection}
          activeProfile={activeProfile}
          onReplayIntro={() => setShowIntro(true)}
          onNavigateSection={scrollToSection}
        />

        <main>
          <HeroSection onNavigateSection={scrollToSection} />
          <ProfileSelector
            activeProfile={activeProfile}
            onSelectProfile={handleSelectProfile}
          />
          <AboutSection activeProfile={activeProfile} />
          <ProjectsSection
            activeProfile={activeProfile}
            onOpenCaseStudy={handleOpenCaseStudy}
            onOpenLightbox={handleOpenLightbox}
          />
          <SkillsSection />
          <AchievementsSection />
          <CertificationsSection />
          <JourneySection />
          <ContactSection
            onReplayIntro={() => setShowIntro(true)}
            onNavigateSection={scrollToSection}
          />
        </main>

        {/* Case Study Page/Modal */}
        <CaseStudyModal
          project={activeCaseStudy}
          onClose={handleCloseCaseStudy}
          onOpenLightbox={handleOpenLightbox}
        />

        {/* Shared Image Lightbox */}
        <ImageLightbox
          images={lightboxImages}
          currentIndex={lightboxIndex}
          onClose={handleCloseLightbox}
          onChangeIndex={setLightboxIndex}
        />

        {/* Floating Back-to-Top Button */}
        {showBackToTop && !activeCaseStudy && lightboxIndex === null && (
          <button
            type="button"
            onClick={() => scrollToSection("#home")}
            aria-label="Back to top"
            className="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#141414]/95 text-white shadow-lg backdrop-blur-md transition hover:border-[#E50914] hover:bg-[#E50914]"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
