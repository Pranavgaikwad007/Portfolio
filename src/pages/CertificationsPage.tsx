import { Eye } from 'lucide-react';
import { motion } from 'motion/react';
import { lazy, Suspense, useMemo, useState } from 'react';
import { Reveal } from '../components/animations/Reveal';
import type { CertificateModalItem } from '../components/pdf/CertificatePDFViewer';
import { updateSpotlight } from '../components/projects/FeaturedProject';
import {
  AffiliationList,
  EmptyState,
  FilterPill,
  SearchBar,
} from '../components/shared/FilterControls';
import { OptimizedImage } from '../components/shared/OptimizedImage';
import { PageHeader } from '../components/shared/PageHeader';
import { useMotionPreference } from '../context/MotionContext';
import { certifications, getOrganizationById, getPortfolioStats, profile } from '../data';
import { certificateAffiliations, certificationDescriptions } from '../data/affiliations';
import { getCertificationIssuers, getCertificationSkills } from '../data/selectors';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const CertificatePDFViewer = lazy(() =>
  import('../components/pdf/CertificatePDFViewer').then((m) => ({
    default: m.CertificatePDFViewer,
  })),
);

function formatScoreBadge(scoreLabel: string): string {
  const [rawTier, rawNumeric] = scoreLabel.split('—').map((part) => part.trim());
  if (rawTier && rawNumeric) {
    const tier = rawTier.replace(/\s+Category$/i, '').trim();
    const numeric = rawNumeric.replace(/\.00%$/, '%').trim();
    return `${tier} · ${numeric}`;
  }
  return scoreLabel;
}

export function CertificationsPage() {
  useDocumentTitle(
    `${profile.name} | Certifications`,
    'All 13 verified course and assessment certifications earned by Pranav Gaikwad from Cisco, Anthropic, IBM SkillsBuild, NASSCOM, and CII.',
  );

  const { enabled } = useMotionPreference();
  const stats = getPortfolioStats();
  const issuers = useMemo(() => getCertificationIssuers(), []);
  const skillsList = useMemo(() => getCertificationSkills(), []);

  const [issuerFilter, setIssuerFilter] = useState<string>('All');
  const [skillFilter, setSkillFilter] = useState<string>('All');
  const [yearFilter, setYearFilter] = useState<string>('All');
  const [query, setQuery] = useState<string>('');
  const [modalItem, setModalItem] = useState<CertificateModalItem | null>(null);

  const years = useMemo(
    () => [
      'All',
      ...Array.from(new Set(certifications.map((c) => String(c.year))))
        .sort()
        .reverse(),
    ],
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...certifications]
      .filter((cert) => {
        if (issuerFilter !== 'All' && cert.issuerId !== issuerFilter) return false;
        if (skillFilter !== 'All' && !cert.skillsDeveloped.includes(skillFilter)) return false;
        if (yearFilter !== 'All' && String(cert.year) !== yearFilter) return false;
        if (q) {
          const issuerName = getOrganizationById(cert.issuerId)?.name ?? '';
          const desc = certificationDescriptions[cert.id] ?? '';
          const hay =
            `${cert.title} ${cert.domain} ${issuerName} ${desc} ${cert.skillsDeveloped.join(' ')}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => b.sortDate.localeCompare(a.sortDate));
  }, [issuerFilter, skillFilter, yearFilter, query]);

  const isFiltered =
    issuerFilter !== 'All' || skillFilter !== 'All' || yearFilter !== 'All' || query.trim() !== '';

  const reset = () => {
    setIssuerFilter('All');
    setSkillFilter('All');
    setYearFilter('All');
    setQuery('');
  };

  return (
    <div className="space-y-12 pb-8">
      <PageHeader
        index="05"
        label="Certifications"
        rightMeta={`${stats.totalCertifications} OF ${stats.totalUniqueCertificates} UNIQUE CERTIFICATES`}
        title={
          <>
            Learning <em className="serif-metallic">Never Stops.</em>
          </>
        }
        description="Every certification represents a concept explored, a skill practiced, or a technology understood more deeply. Sensitive fields are permanently redacted on public copies."
      />

      {/* Search & Filters */}
      <section
        aria-label="Filter certifications"
        className="space-y-4 border border-[var(--line)] bg-[var(--surface)] p-5"
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Search course title, issuer, skill, or keyword…"
            ariaLabel="Search certifications"
          />
          <select
            value={skillFilter}
            onChange={(e) => setSkillFilter(e.target.value)}
            aria-label="Filter by skill"
            className="max-w-[260px] rounded-full border border-[var(--line)] bg-[var(--bg)] px-4 py-2.5 text-[12px] text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
          >
            <option value="All">All skills</option>
            {skillsList.map(({ skill, count }) => (
              <option key={skill} value={skill}>
                {skill} ({count})
              </option>
            ))}
          </select>
          <select
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value)}
            aria-label="Filter by year"
            className="rounded-full border border-[var(--line)] bg-[var(--bg)] px-4 py-2.5 text-[12px] text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
          >
            {years.map((y) => (
              <option key={y} value={y}>
                {y === 'All' ? 'All years' : y}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <FilterPill
            label="All Certifications"
            count={certifications.length}
            active={issuerFilter === 'All'}
            onClick={() => setIssuerFilter('All')}
          />
          {issuers.map((iss) => (
            <FilterPill
              key={iss.id}
              label={iss.label}
              count={iss.count}
              active={issuerFilter === iss.id}
              onClick={() => setIssuerFilter(iss.id)}
            />
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--line-subtle)] pt-3 text-xs text-[var(--muted)]">
          <span>
            Showing <strong className="text-[var(--ink)]">{filtered.length}</strong> of{' '}
            {certifications.length} certifications
          </span>
          {isFiltered && (
            <button
              type="button"
              onClick={reset}
              className="font-mono-label text-[9.5px] text-[var(--accent)] hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>
      </section>

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching certifications"
          description="Try clearing a filter or searching with another course or skill keyword."
          onReset={reset}
        />
      ) : (
        <motion.section
          key={`${issuerFilter}-${skillFilter}-${yearFilter}-${query}`}
          initial={enabled ? { opacity: 0, y: 12 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: enabled ? 0.3 : 0, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Certifications gallery"
          className="motion-reveal grid gap-6 md:grid-cols-2"
        >
          {filtered.map((cert, idx) => {
            const issuer = getOrganizationById(cert.issuerId);
            const affiliations = certificateAffiliations[cert.id] ?? [];
            const desc = certificationDescriptions[cert.id];

            return (
              <Reveal key={cert.id} delay={Math.min(idx * 0.03, 0.24)}>
                <article
                  onPointerMove={updateSpotlight}
                  className="spotlight-card group flex h-full flex-col overflow-hidden border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--accent)]/40"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setModalItem({
                        title: cert.title,
                        subtitle: `${issuer?.name ?? cert.issuerId} · ${cert.dateLabel}${cert.scoreLabel ? ` · ${cert.scoreLabel}` : ''}`,
                        pdfUrl: cert.certificate.pdf,
                        previewWebp: cert.certificate.webp,
                        redactedNote: cert.redactedFields?.length
                          ? `Sanitized copy — redacted: ${cert.redactedFields.join(', ')}`
                          : cert.pages > 1
                            ? `Sanitized ${cert.pages}-page PDF (includes scorecard)`
                            : 'Sanitized public PDF',
                      })
                    }
                    aria-label={`View certificate for ${cert.title}`}
                    className="relative block w-full overflow-hidden border-b border-[var(--line)] bg-[#060606] text-left"
                  >
                    <OptimizedImage
                      avif={cert.certificate.avif}
                      webp={cert.certificate.webp}
                      alt={`Sanitized certificate preview for ${cert.title}`}
                      width={cert.certificate.width}
                      height={cert.certificate.height}
                      loading="lazy"
                      className="aspect-[16/11] w-full object-contain p-3 transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:scale-[1.02]"
                    />
                    <span className="font-mono-label absolute left-3 top-3 rounded-full border border-[var(--line-strong)] bg-[#030303]/85 px-2.5 py-1 text-[8.5px] text-[var(--ink-soft)] backdrop-blur-md">
                      {cert.domain}
                    </span>
                    {cert.scoreLabel && (
                      <span className="font-mono-label absolute right-3 top-3 rounded-full border border-[var(--accent)]/60 bg-[var(--accent)]/15 px-2.5 py-1 text-[8.5px] text-[var(--accent)] backdrop-blur-md">
                        {formatScoreBadge(cert.scoreLabel)}
                      </span>
                    )}
                  </button>

                  <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                    <div className="space-y-2">
                      <p className="font-mono-label text-[9.5px] text-[var(--accent)]">
                        {issuer?.shortName ?? issuer?.name ?? cert.issuerId}
                      </p>
                      <h2 className="font-display text-[26px] leading-[1.12] tracking-[-0.02em] text-[var(--ink)]">
                        {cert.title}
                      </h2>
                      <p className="font-mono-label text-[9.5px] text-[var(--muted)]">
                        {cert.dateLabel}
                        {cert.scoreLabel ? ` · ${cert.scoreLabel}` : ''}
                        {cert.durationLabel ? ` · ${cert.durationLabel}` : ''}
                      </p>
                      {desc && (
                        <p className="pt-1 text-[13.5px] leading-[1.65] text-[var(--muted)]">
                          {desc}
                        </p>
                      )}
                    </div>

                    <div className="space-y-4 border-t border-[var(--line-subtle)] pt-4">
                      <div>
                        <p className="font-mono-label mb-2 text-[8.5px] text-[var(--muted)]">
                          Skills Developed
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {cert.skillsDeveloped.map((skill) => (
                            <button
                              key={skill}
                              type="button"
                              onClick={() => setSkillFilter(skill === skillFilter ? 'All' : skill)}
                              className={`rounded-[3px] border px-2 py-0.5 text-[10.5px] transition-colors ${
                                skillFilter === skill
                                  ? 'border-[var(--accent)] text-[var(--accent)]'
                                  : 'border-[var(--line)] text-[var(--ink-soft)] hover:border-[var(--accent)]'
                              }`}
                            >
                              {skill}
                            </button>
                          ))}
                        </div>
                      </div>

                      {affiliations.length > 0 && (
                        <AffiliationList affiliations={affiliations} compact />
                      )}

                      {cert.redactedFields && cert.redactedFields.length > 0 && (
                        <p className="font-mono-label text-[8.5px] text-[var(--muted)]">
                          Sanitized copy — redacted: {cert.redactedFields.join(', ')}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            setModalItem({
                              title: cert.title,
                              subtitle: `${issuer?.name ?? cert.issuerId} · ${cert.dateLabel}`,
                              pdfUrl: cert.certificate.pdf,
                              previewWebp: cert.certificate.webp,
                              redactedNote: cert.redactedFields?.length
                                ? `Sanitized copy — redacted: ${cert.redactedFields.join(', ')}`
                                : cert.pages > 1
                                  ? `Sanitized ${cert.pages}-page PDF (includes scorecard)`
                                  : 'Sanitized public PDF',
                            })
                          }
                          className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] px-4 py-2 text-xs text-[var(--ink)] transition-all duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.96]"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>View Certificate{cert.pages > 1 ? ` (${cert.pages}p)` : ''}</span>
                        </button>
                        {cert.verificationUrl && (
                          <a
                            href={cert.verificationUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="font-mono-label text-[9px] text-[var(--muted)] hover:text-[var(--accent)]"
                          >
                            Verify badge ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </motion.section>
      )}

      <Suspense fallback={null}>
        <CertificatePDFViewer item={modalItem} onClose={() => setModalItem(null)} />
      </Suspense>
    </div>
  );
}
