import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from '../App';
import {
  achievements,
  certifications,
  getOrganizationById,
  getPortfolioStats,
  projects,
} from '../data';

function renderRoute(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe('Phase 0.1 portfolio data integrity', () => {
  it('calculates exactly 28 unique certificates dynamically with no duplicates', () => {
    const stats = getPortfolioStats();
    expect(stats.totalUniqueCertificates).toBe(28);
    expect(stats.totalAchievements).toBe(15);
    expect(stats.totalCertifications).toBe(13);
    expect(stats.totalHackathons).toBe(12);
    expect(stats.totalCompetitions).toBe(2);
    expect(stats.totalInternships).toBe(1);

    const allIds = [...achievements.map((a) => a.id), ...certifications.map((c) => c.id)];
    expect(new Set(allIds).size).toBe(28);
  });

  it('contains strictly the 7 approved projects', () => {
    expect(projects.map((p) => p.slug)).toEqual([
      'pramaansetu',
      'superrr-selector',
      'continuum',
      'proof',
      'saferide-ai',
      'swasthyanet',
      'foodbridge',
    ]);
  });

  it('enforces audit decisions on dates, exclusions, and anomalies', () => {
    const astraWin = achievements.find((a) => a.slug === 'astra-logo-competition-winner-2025');
    expect(astraWin?.dateLabel).toBe('21 September 2025');
    expect(astraWin?.year).toBe(2025);

    const codezen = achievements.find((a) => a.slug === 'codezen-india-2026');
    expect(codezen).toBeDefined();

    const hasInfosys = certifications.some((c) => c.title.toLowerCase().includes('infosys'));
    expect(hasInfosys).toBe(false);

    const cii = certifications.find((c) => c.slug === 'cii-applied-ml-ai-2026');
    expect(cii?.durationLabel).toBeUndefined();
    expect(cii?.redactedFields?.length).toBeGreaterThan(0);
  });

  it('resolves every referenced organization ID', () => {
    for (const item of achievements) {
      for (const orgId of item.organizationIds) {
        expect(getOrganizationById(orgId), `missing org ${orgId}`).toBeDefined();
      }
    }
    for (const cert of certifications) {
      expect(getOrganizationById(cert.issuerId), `missing issuer ${cert.issuerId}`).toBeDefined();
      for (const orgId of cert.partnerOrganizationIds) {
        expect(getOrganizationById(orgId), `missing partner ${orgId}`).toBeDefined();
      }
    }
  });
});

describe('Phase 0.1 routing shell', () => {
  it('renders home, projects, project detail, and custom 404 routes', () => {
    renderRoute('/');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Pranav Gaikwad/i);
    expect(screen.getByText('28')).toBeInTheDocument();
  });

  it('renders project detail route for approved slug', () => {
    renderRoute('/projects/pramaansetu');
    expect(screen.getByRole('heading', { level: 1, name: 'PramaanSetu' })).toBeInTheDocument();
  });

  it('renders custom 404 for unknown route', () => {
    renderRoute('/does-not-exist');
    expect(screen.getByRole('heading', { level: 1, name: /Page not found/i })).toBeInTheDocument();
  });
});
