import type { Certification, ExperienceEntry, Project } from '../types/portfolio';
import { achievements } from './achievements';
import { getAchievementDisplayCategory } from './affiliations';
import { certifications } from './certifications';
import { experience } from './experience';
import { projects } from './projects';
import { getOrganizationById } from './stats';

export interface SkillRelations {
  projects: Project[];
  certifications: Certification[];
  experience: ExperienceEntry[];
  evidenceTags: string[];
}

function normalize(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9+#]+/g, ' ')
    .trim();
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const SKILL_ALIASES: Record<string, string[]> = {
  python: ['python'],
  javascript: ['javascript', 'es6'],
  typescript: ['typescript'],
  sql: ['sql', 'postgresql', 'sqlite'],
  react: ['react', 'react 19', 'react flow'],
  'tailwind css': ['tailwind', 'tailwind css v4'],
  'machine learning': [
    'machine learning',
    'scikit-learn',
    'applied machine learning',
    'model evaluation',
  ],
  'computer vision': ['computer vision', 'yolov8', 'tensorflow.js', 'teachable machine'],
  'llm integration': ['llm', 'claude', 'gemini', 'prompt', 'ai fluency'],
  'data analytics': ['data analytics', 'data cleaning', 'pandas', 'numpy'],
  rag: ['rag', 'pgvector', 'evidence'],
  langgraph: ['langgraph'],
  fastapi: ['fastapi'],
  express: ['express', 'node.js'],
  postgresql: ['postgresql', 'pgvector', 'supabase'],
  docker: ['docker'],
  solidity: ['solidity', 'hardhat', 'openzeppelin'],
  hardhat: ['hardhat', 'solidity'],
  prisma: ['prisma'],
  vite: ['vite'],
  git: ['git', 'github'],
  github: ['github'],
  vercel: ['vercel'],
  supabase: ['supabase'],
  'rest apis': ['rest', 'fastapi', 'express'],
  html: ['html', 'html5'],
  css: ['css', 'css3', 'tailwind'],
};

function matchesToken(needle: string, haystack: string): boolean {
  const n = normalize(needle);
  const h = normalize(haystack);
  if (!n || !h) return false;
  if (n === h) return true;
  const nBoundary = new RegExp(`(?:^|\\s)${escapeRegExp(n)}(?:\\s|$)`);
  if (nBoundary.test(h)) return true;
  // Allow concise haystack tokens (e.g., "tailwind" matching "tailwind css") only when >= 3 chars
  if (h.length >= 3) {
    const hBoundary = new RegExp(`(?:^|\\s)${escapeRegExp(h)}(?:\\s|$)`);
    return hBoundary.test(n);
  }
  return false;
}

/**
 * Pure structured lookup linking a skill name strictly to verified
 * projects, certifications, and experience records.
 */
export function getSkillRelations(skillName: string): SkillRelations {
  const key = normalize(skillName);
  const aliases = SKILL_ALIASES[key] ?? [key];

  const matchedProjects = projects.filter((p) => {
    const tokens = [...p.techStack, p.category, p.tagline];
    return tokens.some((t) => aliases.some((a) => matchesToken(a, t)));
  });

  const matchedCerts = certifications.filter((c) => {
    const tokens = [...c.skillsDeveloped, c.title, c.domain];
    return tokens.some((t) => aliases.some((a) => matchesToken(a, t)));
  });

  const matchedExp = experience.filter((e) => {
    const blob = normalize(`${e.role} ${e.summary} ${e.highlights.join(' ')}`);
    return aliases.some((a) => {
      const token = normalize(a);
      return Boolean(token) && new RegExp(`(?:^|\\s)${escapeRegExp(token)}(?:\\s|$)`).test(blob);
    });
  });

  const evidenceTags: string[] = [];
  if (matchedProjects.length > 0) evidenceTags.push('Used in projects');
  if (matchedCerts.length > 0) evidenceTags.push('Studied through certifications');
  if (matchedExp.length > 0) evidenceTags.push('Practical experience');
  if (evidenceTags.length === 0) evidenceTags.push('Academic / Self-study');

  return {
    projects: matchedProjects,
    certifications: matchedCerts,
    experience: matchedExp,
    evidenceTags,
  };
}

export function getAchievementCategoriesWithCounts() {
  const counts = {
    All: achievements.length,
    Hackathons: achievements.filter(
      (a) =>
        a.category === 'Hackathon' &&
        getAchievementDisplayCategory(a.id, a.category) === 'Hackathon',
    ).length,
    Datathons: achievements.filter(
      (a) => getAchievementDisplayCategory(a.id, a.category) === 'Datathon',
    ).length,
    Competitions: achievements.filter((a) => a.category === 'Competition').length,
    Internship: achievements.filter((a) => a.category === 'Internship').length,
  };
  return counts;
}

export function getCertificationIssuers() {
  const seen = new Map<string, { id: string; label: string; count: number }>();
  for (const cert of certifications) {
    const org = getOrganizationById(cert.issuerId);
    const label = org?.shortName ?? org?.name ?? cert.issuerId;
    const prev = seen.get(cert.issuerId);
    if (prev) {
      prev.count += 1;
    } else {
      seen.set(cert.issuerId, { id: cert.issuerId, label, count: 1 });
    }
  }
  return Array.from(seen.values()).sort(
    (a, b) => b.count - a.count || a.label.localeCompare(b.label),
  );
}

export function getCertificationSkills() {
  const counts = new Map<string, number>();
  for (const cert of certifications) {
    for (const s of cert.skillsDeveloped) {
      counts.set(s, (counts.get(s) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([skill, count]) => ({ skill, count }));
}

export function getProjectCategories() {
  return Array.from(new Set(projects.map((p) => p.category)));
}

export function getProjectStatuses() {
  return Array.from(new Set(projects.map((p) => p.status)));
}

export function getProjectTechnologies() {
  const counts = new Map<string, number>();
  for (const p of projects) {
    for (const t of p.techStack) {
      counts.set(t, (counts.get(t) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([tech, count]) => ({ tech, count }));
}
