import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { AppRoutes } from '../App';
import { CertificatePDFViewer } from '../components/pdf/CertificatePDFViewer';
import { achievements, certifications, getOrganizationById, profile, projects } from '../data';
import { certificateAffiliations, certificationDescriptions } from '../data/affiliations';
import { getAchievementCategoriesWithCounts, getSkillRelations } from '../data/selectors';

function renderRoute(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe('Phase 2 certificate & affiliation integrity', () => {
  it('maps every one of the 28 unique certificates to unique PDFs and verified affiliations', () => {
    const allCerts = [...achievements, ...certifications];
    expect(allCerts).toHaveLength(28);

    const uniquePdfs = new Set(allCerts.map((c) => c.certificate.pdf));
    expect(uniquePdfs.size).toBe(28);

    for (const c of allCerts) {
      const affs = certificateAffiliations[c.id];
      expect(affs && affs.length > 0, `missing affiliations for ${c.id}`).toBe(true);
      for (const aff of affs ?? []) {
        expect(
          getOrganizationById(aff.organizationId),
          `bad org ${aff.organizationId}`,
        ).toBeDefined();
      }
    }

    for (const cert of certifications) {
      expect(certificationDescriptions[cert.id], `missing description for ${cert.id}`).toBeTruthy();
      expect(cert.skillsDeveloped.length, `missing skills for ${cert.id}`).toBeGreaterThan(0);
    }
  });

  it('computes accurate achievement subcategory counts (11 hackathons + 1 datathon + 2 competitions + 1 internship)', () => {
    const counts = getAchievementCategoriesWithCounts();
    expect(counts.All).toBe(15);
    expect(counts.Hackathons).toBe(11);
    expect(counts.Datathons).toBe(1);
    expect(counts.Competitions).toBe(2);
    expect(counts.Internship).toBe(1);
  });

  it('keeps NASSCOM Digital 101 Gold in certifications and out of achievements', () => {
    expect(achievements.some((a) => a.slug === 'nasscom-digital-101-gold-2026')).toBe(false);
    const nasscom = certifications.find((c) => c.slug === 'nasscom-digital-101-gold-2026');
    expect(nasscom?.scoreLabel).toContain('Gold');
    expect(nasscom?.scoreLabel).toContain('87');
  });

  it('maps Python skills to real projects, certifications, and internship', () => {
    const rel = getSkillRelations('Python');
    expect(rel.projects.some((p) => p.slug === 'superrr-selector')).toBe(true);
    expect(rel.certifications.some((c) => c.slug === 'cisco-python-essentials-1-2026')).toBe(true);
    expect(rel.experience.some((e) => e.id === 'cisco-aicte-ai-internship')).toBe(true);
  });

  it('uses word-boundary skill matching so C, C++, and Java do not false-match React or JavaScript', () => {
    for (const academic of ['C', 'C++', 'Java', 'Kotlin']) {
      const rel = getSkillRelations(academic);
      expect(rel.projects, `${academic} should not false-match projects`).toHaveLength(0);
      expect(rel.certifications, `${academic} should not false-match certs`).toHaveLength(0);
      expect(rel.evidenceTags).toEqual(['Academic / Self-study']);
    }
  });
});

describe('Phase 2 dedicated pages & interactive features', () => {
  it('renders /about with education, tagline, and portrait', async () => {
    renderRoute('/about');
    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent(/Beyond the Code/i);
    expect(
      screen.getAllByText(/MIT Academy of Engineering, Alandi, Pune/i).length,
    ).toBeGreaterThanOrEqual(1);
    expect(screen.getByAltText(profile.portrait.alt)).toBeInTheDocument();
  });

  it('renders /experience with Cisco internship, ASTRA, AlgoVeda, and AgentCraft', async () => {
    renderRoute('/experience');
    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent(
      /Real-World Experience/i,
    );
    expect(screen.getByText(/Artificial Intelligence Virtual Intern/i)).toBeInTheDocument();
    expect(screen.getAllByText(/ASTRA Student Association/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/AlgoVeda MITAOE/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/AgentCraft 2026/i).length).toBeGreaterThanOrEqual(1);
  });

  it('renders /projects with all 7 approved projects, live filtering, and empty state', async () => {
    renderRoute('/projects');
    for (const p of projects) {
      expect(await screen.findByRole('heading', { name: p.title })).toBeInTheDocument();
    }

    fireEvent.change(screen.getByLabelText(/Search projects/i), {
      target: { value: 'zzzz-nonexistent' },
    });
    expect(screen.getByText(/No matching projects/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Reset filters/i }));
    expect(screen.getByText(/Showing/i)).toHaveTextContent('Showing 7 of 7 projects');
  });

  it('filters /achievements accurately by category and search', async () => {
    renderRoute('/achievements');
    expect(await screen.findByText(/Showing/i)).toHaveTextContent('Showing 15 of 15 achievements');

    fireEvent.click(screen.getByRole('button', { name: /Datathons/i }));
    expect(screen.getByText(/Showing/i)).toHaveTextContent('Showing 1 of 15 achievements');
    expect(screen.getByRole('heading', { name: 'Datathon 2026' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Competitions/i }));
    expect(screen.getByText(/Showing/i)).toHaveTextContent('Showing 2 of 15 achievements');
    expect(
      screen.getByRole('heading', { name: /ASTRA Logo Design Competition/i }),
    ).toBeInTheDocument();
  });

  it('filters /certifications by issuer, skill, and search', async () => {
    renderRoute('/certifications');
    expect(await screen.findByText(/Showing/i)).toHaveTextContent(
      'Showing 13 of 13 certifications',
    );

    fireEvent.click(screen.getByRole('button', { name: /Anthropic/i }));
    expect(screen.getByText(/Showing/i)).toHaveTextContent('Showing 4 of 13 certifications');

    fireEvent.change(screen.getByLabelText(/Search certifications/i), {
      target: { value: 'Claude 101' },
    });
    expect(screen.getByText(/Showing/i)).toHaveTextContent('Showing 1 of 13 certifications');
  });

  it('switches interactive skill relationships on /skills', async () => {
    renderRoute('/skills');
    expect(await screen.findByRole('heading', { level: 2, name: 'Python' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Solidity' }));
    expect(screen.getByRole('heading', { level: 2, name: 'Solidity' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'PramaanSetu' })).toBeInTheDocument();
  });

  it('renders /contact without phone number and copies email', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });

    renderRoute('/contact');
    expect(await screen.findByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(screen.queryByText(/\+91[\s-]?\d{5}[\s-]?\d{5}/)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Copy email address/i }));
    expect(writeText).toHaveBeenCalledWith(profile.email);
    expect(await screen.findByText(new RegExp(`Copied ${profile.email}`))).toBeInTheDocument();
  });

  it('supports Escape closing and accessible controls in CertificatePDFViewer', async () => {
    const onClose = vi.fn();
    render(
      <CertificatePDFViewer
        item={{
          title: 'CodeZen India 2026',
          subtitle: 'WeCodeCoders · Participation',
          pdfUrl: '/assets/achievements/codezen-india-2026.pdf',
          previewWebp: '/assets/achievements/codezen-india-2026.webp',
        }}
        onClose={onClose}
      />,
    );

    expect(
      screen.getByRole('dialog', { name: /Certificate viewer: CodeZen India 2026/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Download sanitized PDF/i })).toHaveAttribute(
      'href',
      '/assets/achievements/codezen-india-2026.pdf',
    );
    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => expect(onClose).toHaveBeenCalledTimes(1));
  });
});
