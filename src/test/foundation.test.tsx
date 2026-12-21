import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { AppRoutes } from '../App';
import {
  achievements,
  certifications,
  getOrganizationById,
  getPortfolioStats,
  profile,
  projects,
} from '../data';

function renderRoute(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe('Phase 1 portfolio data integrity', () => {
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

  it('enforces audit decisions on dates, exclusions, and privacy', () => {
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

describe('Phase 1 homepage & navigation', () => {
  it('renders hero, tagline, portrait, featured projects, and updated + stats', () => {
    renderRoute('/');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Pranav Gaikwad/i);
    expect(screen.getAllByText(profile.tagline).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByAltText(profile.portrait.alt)).toBeInTheDocument();

    expect(screen.getByText('28').parentElement).toHaveTextContent(/^28\+$/);
    expect(screen.getByText('18th').parentElement).toHaveTextContent(/^18th$/);
    expect(screen.getByText('7').parentElement).toHaveTextContent(/^7\+$/);
    expect(screen.getByText('12').parentElement).toHaveTextContent(/^12\+$/);

    for (const title of ['PramaanSetu', 'SupeRR Selector', 'Continuum', 'PROOF']) {
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
    }

    expect(screen.getByText(/Certification Highlight/i)).toBeInTheDocument();
    expect(screen.getByText(/Organizations Behind My Journey/i)).toBeInTheDocument();
  });

  it('maps real screenshots strictly to the 6 supplied projects without fabricating missing ones', () => {
    const withShots = projects.filter((p) => Boolean(p.screenshot)).map((p) => p.slug);
    expect(withShots).toEqual([
      'pramaansetu',
      'superrr-selector',
      'continuum',
      'proof',
      'swasthyanet',
      'foodbridge',
    ]);
    const withoutShots = projects.filter((p) => !p.screenshot).map((p) => p.slug);
    expect(withoutShots).toEqual(['saferide-ai']);
  });

  it('switches perspective tabs cleanly', async () => {
    renderRoute('/');
    fireEvent.click(screen.getByRole('tab', { name: /Compete/i }));
    expect(
      await screen.findByRole('heading', { name: /Ship under pressure/i }, { timeout: 3000 }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /Organize/i }));
    expect(
      await screen.findByRole('heading', { name: /Grow with a community/i }, { timeout: 3000 }),
    ).toBeInTheDocument();
  });

  it('opens and closes mobile menu with Escape key', async () => {
    renderRoute('/');
    fireEvent.click(screen.getByRole('button', { name: /Open menu/i }));
    expect(screen.getByRole('dialog', { name: /Site navigation menu/i })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => {
      expect(
        screen.queryByRole('dialog', { name: /Site navigation menu/i }),
      ).not.toBeInTheDocument();
    });
  });

  it('copies email with confirmation feedback', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });

    renderRoute('/');
    fireEvent.click(screen.getByRole('button', { name: /Copy email address/i }));
    expect(writeText).toHaveBeenCalledWith(profile.email);
    expect(await screen.findByText(new RegExp(`Copied ${profile.email}`))).toBeInTheDocument();
  });

  it('renders project detail route and custom 404 route', async () => {
    const first = renderRoute('/projects/pramaansetu');
    expect(
      await screen.findByRole('heading', { level: 1, name: 'PramaanSetu' }),
    ).toBeInTheDocument();
    first.unmount();

    renderRoute('/does-not-exist');
    expect(
      await screen.findByRole('heading', { level: 1, name: /Page not found/i }),
    ).toBeInTheDocument();
    expect(document.querySelector('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex, nofollow',
    );
  });
});
