import type { PortfolioStats } from '../types/portfolio';
import { achievements } from './achievements';
import { certifications } from './certifications';
import { experience } from './experience';
import { organizations } from './organizations';
import { projects } from './projects';
import { skillGroups } from './skills';

/**
 * Pure dynamic statistics calculated directly from typed content arrays.
 * Zero hardcoded totals anywhere in the application.
 */
export function getPortfolioStats(): PortfolioStats {
  return {
    totalUniqueCertificates: achievements.length + certifications.length,
    totalAchievements: achievements.length,
    totalCertifications: certifications.length,
    totalHackathons: achievements.filter((a) => a.category === 'Hackathon').length,
    totalCompetitions: achievements.filter((a) => a.category === 'Competition').length,
    totalInternships: achievements.filter((a) => a.category === 'Internship').length,
    totalProjects: projects.length,
    publicReposCount: projects.filter((p) => p.visibility === 'public' && Boolean(p.repoUrl))
      .length,
    liveDemosCount: projects.filter((p) => Boolean(p.liveUrl)).length,
    totalOrganizations: organizations.length,
    totalSkills: skillGroups.reduce((sum, group) => sum + group.skills.length, 0),
    totalExperienceEntries: experience.length,
  };
}

export function getOrganizationById(id: string) {
  return organizations.find((org) => org.id === id);
}
