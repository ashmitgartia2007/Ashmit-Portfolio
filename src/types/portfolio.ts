export type ViewerProfileId = "recruiter" | "developer" | "explorer";

export type ProjectCategory =
  | "All"
  | "AI / ML"
  | "Full-Stack"
  | "Computer Vision"
  | "NLP"
  | "Learning";

export type SkillStage = "Project Experience" | "Practising" | "Learning";

export interface ProfileLens {
  id: ViewerProfileId;
  code: string;
  label: string;
  title: string;
  description: string;
  focusMessage: string;
  recommendedSection: string;
  ctaLabel: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectCaseStudy {
  overview: string;
  problemStatement: string;
  whyIBuiltIt: string;
  myContribution: string[];
  features: string[];
  architecture: {
    summary: string;
    layers: { name: string; detail: string }[];
  };
  challenges: string[];
  futureImprovements: string[];
  verificationNote: string;
}

export interface Project {
  id: string;
  episodeCode: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  tags: Exclude<ProjectCategory, "All">[];
  tier: "flagship" | "core" | "learning" | "additional";
  shortDescription: string;
  techStack: string[];
  githubUrl: string | null;
  referenceUrl?: { label: string; url: string };
  liveDemoUrl: string | null;
  liveDemoNote?: string;
  disclaimer?: string;
  screenshots: ProjectScreenshot[];
  screenshotFolder: string;
  caseStudy: ProjectCaseStudy;
  featured: boolean;
}

export interface SkillItem {
  name: string;
  stage: SkillStage;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface AchievementItem {
  id: string;
  title: string;
  organisation: string;
  date: string;
  description: string;
  verificationStatus: "Verified" | "Reported — Pending Link";
  evidenceUrl?: string;
  evidenceLabel?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  image: string | null;
  editableImagePath: string;
  verificationUrl?: string;
  verificationNote: string;
}

export interface JourneyMilestone {
  id: string;
  phase: string;
  title: string;
  description: string;
  tags: string[];
}

export interface FutureExploration {
  title: string;
  description: string;
}
