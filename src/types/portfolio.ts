export type AssetFormatSet = {
  webp: string;
  avif: string;
  pdf: string;
  width: number;
  height: number;
};

export interface Profile {
  name: string;
  legalNameNote: string;
  tagline: string;
  degree: string;
  specialization: string;
  currentYear: string;
  institution: string;
  academicDuration: string;
  location: string;
  email: string;
  summary: string;
  portrait: {
    avif: string;
    webp: string;
    avif960: string;
    webp960: string;
    avif640: string;
    webp640: string;
    fallbackJpg: string;
    alt: string;
  };
  resume: {
    publicPdf: string;
    editionNote: string;
  };
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'instagram' | 'email';
  label: string;
  handle: string;
  url: string;
  external: boolean;
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  period: string;
  score?: string;
  status: 'ongoing' | 'completed';
  location?: string;
}

export interface Organization {
  id: string;
  name: string;
  shortName?: string;
  roleType: 'issuer' | 'organizer' | 'partner' | 'institution' | 'club' | 'platform';
  url?: string;
  logoPath?: string;
}

export type ProjectVisibility = 'public' | 'private';
export type ProjectStatus = 'Active' | 'Completed' | 'Prototype' | 'Deployed';

export interface Project {
  slug: string;
  number: string;
  title: string;
  tagline: string;
  category: string;
  collaborationType: 'Individual' | 'Collaborative' | 'Hackathon Team';
  status: ProjectStatus;
  visibility: ProjectVisibility;
  repoUrl?: string;
  repoLabel?: string;
  liveUrl?: string;
  summary: string;
  problemStatement: string;
  solution: string;
  features: string[];
  architectureHighlights: string[];
  techStack: string[];
  notes?: string;
  featured: boolean;
  screenshot?: {
    webp: string;
    avif: string;
    alt: string;
    width: number;
    height: number;
    objectPosition?: 'top' | 'center';
  };
  screenshotPath?: string;
  logoPath?: string;
}

export type AchievementCategory = 'Hackathon' | 'Competition' | 'Internship';

export interface Achievement {
  id: string;
  slug: string;
  title: string;
  category: AchievementCategory;
  recognition: string;
  dateLabel: string;
  sortDate: string;
  year: number;
  team?: string;
  credentialId?: string;
  verificationUrl?: string;
  organizationIds: string[];
  highlight: boolean;
  redactedFields?: string[];
  certificate: AssetFormatSet;
  summary: string;
}

export type CertificationDomain =
  'AI & Generative AI' | 'Data & Analytics' | 'Programming' | 'Digital & Career';

export interface Certification {
  id: string;
  slug: string;
  title: string;
  domain: CertificationDomain;
  issuerId: string;
  partnerOrganizationIds: string[];
  dateLabel: string;
  sortDate: string;
  year: number;
  credentialId?: string;
  verificationUrl?: string;
  durationLabel?: string;
  scoreLabel?: string;
  skillsDeveloped: string[];
  redactedFields?: string[];
  certificate: AssetFormatSet;
  pages: number;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organizationId: string;
  organizationName: string;
  period: string;
  type: 'Internship' | 'Leadership' | 'Club' | 'Event Organizing';
  summary: string;
  highlights: string[];
  relatedAchievementSlug?: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  skills: string[];
}

export interface PortfolioStats {
  totalUniqueCertificates: number;
  totalAchievements: number;
  totalCertifications: number;
  totalHackathons: number;
  totalCompetitions: number;
  totalInternships: number;
  totalProjects: number;
  publicReposCount: number;
  liveDemosCount: number;
  totalOrganizations: number;
  totalSkills: number;
  totalExperienceEntries: number;
}
