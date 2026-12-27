export interface ProfileData {
  name: string;
  monogram: string;
  shortName: string;
  headline: string[];
  heroSubheading: string;
  positioningStatement: string;
  coreMotto: string;
  roles: string[];
  location: string;
  shortLocation: string;
  email: string;
  github: string;
  linkedin: string;
  resumePath: string;
  resumeAvailable: boolean;
  siteUrl: string;
  seoTitle: string;
  seoDescription: string;
  academicSnapshot: {
    degree: string;
    institution: string;
    university: string;
    period: string;
    year: string;
    cgpa: string;
  };
}

export interface ProjectVisualMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  status: "Implemented" | "Prototype" | "Concept & Pipeline" | "Research Lab";
  statusNote: string;
  summary: string;
  problemStatement: string;
  solution: string;
  contribution: string;
  technologies: string[];
  features: string[];
  implementedScope: string[];
  conceptualScope?: string[];
  repositoryUrl?: string;
  repositoryNote?: string;
  demoUrl?: string;
  images: string[];
  visualTheme: "focusguard" | "kaaval" | "memora" | "lifegraph" | "curveguard";
  highlights: ProjectVisualMetric[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  type: string;
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  position: string;
  prize?: string;
  year?: string;
  tier: "featured" | "major" | "recognition";
  track?: string;
  description: string;
  image?: string;
}

export interface CodingProfileData {
  platform: string;
  handle?: string;
  profileUrl?: string;
  profileNote: string;
  problemsSolved: number;
  contestRating: number;
  lastUpdatedNote: string;
  focusAreas: {
    name: string;
    description: string;
  }[];
}

export interface SkillItem {
  name: string;
  projectSlugs?: string[];
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  items: SkillItem[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: string;
  credentialId?: string;
  verificationUrl?: string;
  image?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  university: string;
  period: string;
  currentYear: string;
  cgpa: string;
  location: string;
  focusAreas: string[];
}

export interface CommunityMembership {
  id: string;
  organization: string;
  role: string;
  description: string;
}

export interface LanguageProficiency {
  language: string;
  level: "Native" | "Professional" | "Limited";
  levelScore: number; // 1-4 discrete indicator blocks, not arbitrary %
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}
