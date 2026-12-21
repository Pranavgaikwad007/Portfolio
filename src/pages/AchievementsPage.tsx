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
import { achievements, getOrganizationById, getPortfolioStats, profile } from '../data';
import { certificateAffiliations, getAchievementDisplayCategory } from '../data/affiliations';
import { getAchievementCategoriesWithCounts } from '../data/selectors';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const CertificatePDFViewer = lazy(() =>
  import('../components/pdf/CertificatePDFViewer').then((m) => ({
    default: m.CertificatePDFViewer,
  })),
);

type CategoryFilter = 'All' | 'Hackathons' | 'Datathons' | 'Competitions' | 'Internship';
type SortOption = 'featured' | 'newest' | 'oldest' | 'category';

export function AchievementsPage() {
  useDocumentTitle(
    `${profile.name} | Hackathons and Achievements`,
    'All 15 verified hackathons, datathons, competitions, and internship credentials earned by Pranav Gaikwad.',
  );

  const { enabled } = useMotionPreference();
  const stats = getPortfolioStats();
  const counts = useMemo(() => getAchievementCategoriesWithCounts(), []);

  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('All');
  const [yearFilter, setYearFilter] = useState<string>('All');
  const [orgFilter, setOrgFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [query, setQuery] = useState<string>('');
  const [modalItem, setModalItem] = useState<CertificateModalItem | null>(null);

  const years = useMemo(
    () => [
      'All',
      ...Array.from(new Set(achievements.map((a) => String(a.year))))
        .sort()
        .reverse(),
    ],
    [],
  );

  const orgOptions = useMemo(() => {
    const map = new Map<string, string>();
    for (const a of achievements) {
      for (const id of a.organizationIds) {
        if (!map.has(id)) {
          const org = getOrganizationById(id);
          map.set(id, org?.shortName ?? org?.name ?? id);
        }
      }
    }
    return Array.from(map.entries()).sort((a, b) => a[1].localeCompare(b[1]));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = achievements.filter((item) => {
      const displayCat = getAchievementDisplayCategory(item.id, item.category);
      if (categoryFilter === 'Hackathons' && displayCat !== 'Hackathon') return false;
      if (categoryFilter === 'Datathons' && displayCat !== 'Datathon') return false;
      if (categoryFilter === 'Competitions' && item.category !== 'Competition') return false;
      if (categoryFilter === 'Internship' && item.category !== 'Internship') return false;
      if (yearFilter !== 'All' && String(item.year) !== yearFilter) return false;
      if (orgFilter !== 'All' && !item.organizationIds.includes(orgFilter)) return false;
      if (q) {
        const orgNames = item.organizationIds
          .map((id) => getOrganizationById(id)?.name ?? id)
          .join(' ');
        const hay =
          `${item.title} ${item.recognition} ${item.team ?? ''} ${item.summary} ${displayCat} ${orgNames}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'featured') {
        if (a.highlight !== b.highlight) return a.highlight ? -1 : 1;
        return b.sortDate.localeCompare(a.sortDate);
      }
      if (sortBy === 'newest') return b.sortDate.localeCompare(a.sortDate);
      if (sortBy === 'oldest') return a.sortDate.localeCompare(b.sortDate);
      return getAchievementDisplayCategory(a.id, a.category).localeCompare(
        getAchievementDisplayCategory(b.id, b.category),
      );
    });
  }, [categoryFilter, yearFilter, orgFilter, sortBy, query]);

  const isFiltered =
    categoryFilter !== 'All' || yearFilter !== 'All' || orgFilter !== 'All' || query.trim() !== '';

  const reset = () => {
    setCategoryFilter('All');
    setYearFilter('All');
    setOrgFilter('All');
    setSortBy('featured');
    setQuery('');
  };

  return (
    <div className="space-y-12 pb-8">
      <PageHeader
        index="04"
        label="Achievements"
        rightMeta={`${stats.totalAchievements} OF ${stats.totalUniqueCertificates} UNIQUE CERTIFICATES`}
        title={
          <>
            Built Through Challenges. <em className="serif-metallic">Recognized Along the Way.</em>
          </>
        }
        description="A complete record of hackathons, datathons, competitions, and virtual internship credentials—separate from the 13 course certifications so every certificate is counted exactly once."
      >
        <div className="flex flex-wrap gap-6 text-xs text-[var(--muted)]">
          <span>
            <strong className="text-[var(--ink)]">{stats.totalHackathons}</strong> Hackathons &amp;
            Datathons
          </span>
          <span>
            <strong className="text-[var(--ink)]">{stats.totalCompetitions}</strong> Competitions
          </span>
          <span>
            <strong className="text-[var(--ink)]">{stats.totalInternships}</strong> Internship
            Certificate
          </span>
        </div>
      </PageHeader>

      {/* Filters & Sorting */}
      <section
        aria-label="Filter and sort achievements"
        className="space-y-4 border border-[var(--line)] bg-[var(--surface)] p-5"
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Search events, teams, awards, or organizations…"
            ariaLabel="Search achievements"
          />
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              aria-label="Filter by year"
              className="rounded-full border border-[var(--line)] bg-[var(--bg)] px-4 py-2 text-[12px] text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y === 'All' ? 'All years' : y}
                </option>
              ))}
            </select>
            <select
              value={orgFilter}
              onChange={(e) => setOrgFilter(e.target.value)}
              aria-label="Filter by organization"
              className="max-w-[210px] rounded-full border border-[var(--line)] bg-[var(--bg)] px-4 py-2 text-[12px] text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
            >
              <option value="All">All organizations</option>
              {orgOptions.map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort achievements"
              className="rounded-full border border-[var(--line)] bg-[var(--bg)] px-4 py-2 text-[12px] text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: Most recent (issued)</option>
              <option value="oldest">Sort: Oldest (issued)</option>
              <option value="category">Sort: Category</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(Object.keys(counts) as CategoryFilter[]).map((cat) => (
            <FilterPill
              key={cat}
              label={cat}
              count={counts[cat]}
              active={categoryFilter === cat}
              onClick={() => setCategoryFilter(cat)}
            />
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--line-subtle)] pt-3 text-xs text-[var(--muted)]">
          <span>
            Showing <strong className="text-[var(--ink)]">{filtered.length}</strong> of{' '}
            {achievements.length} achievements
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
          title="No matching achievements"
          description="Try clearing a filter or broadening your search term."
          onReset={reset}
        />
      ) : (
        <motion.section
          key={`${categoryFilter}-${yearFilter}-${orgFilter}-${sortBy}-${query}`}
          initial={enabled ? { opacity: 0, y: 12 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: enabled ? 0.3 : 0, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Achievement gallery"
          className="motion-reveal grid gap-6 md:grid-cols-2"
        >
          {filtered.map((item, idx) => {
            const displayCat = getAchievementDisplayCategory(item.id, item.category);
            const affiliations = certificateAffiliations[item.id] ?? [];

            return (
              <Reveal key={item.id} delay={Math.min(idx * 0.03, 0.24)}>
                <article
                  onPointerMove={updateSpotlight}
                  className={`spotlight-card group flex h-full flex-col overflow-hidden border bg-[var(--surface)] hover:border-[var(--accent)]/40 ${
                    item.highlight ? 'border-[var(--line-strong)]' : 'border-[var(--line)]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setModalItem({
                        title: item.title,
                        subtitle: `${displayCat} · ${item.recognition} · ${item.dateLabel}`,
                        pdfUrl: item.certificate.pdf,
                        previewWebp: item.certificate.webp,
                        redactedNote: item.redactedFields?.length
                          ? `Sanitized copy — redacted: ${item.redactedFields.join(', ')}`
                          : 'Sanitized public PDF',
                      })
                    }
                    aria-label={`View certificate for ${item.title}`}
                    className="relative block w-full overflow-hidden border-b border-[var(--line)] bg-[#060606] text-left"
                  >
                    <OptimizedImage
                      avif={item.certificate.avif}
                      webp={item.certificate.webp}
                      alt={`Sanitized certificate preview for ${item.title}`}
                      width={item.certificate.width}
                      height={item.certificate.height}
                      loading="lazy"
                      className="aspect-[16/11] w-full object-contain p-3 transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:scale-[1.02]"
                    />
                    <span className="font-mono-label absolute left-3 top-3 rounded-full border border-[var(--line-strong)] bg-[#030303]/85 px-2.5 py-1 text-[8.5px] text-[var(--ink-soft)] backdrop-blur-md">
                      {displayCat}
                    </span>
                    {item.highlight && (
                      <span className="font-mono-label absolute right-3 top-3 rounded-full border border-[var(--accent)]/60 bg-[var(--accent)]/15 px-2.5 py-1 text-[8.5px] text-[var(--accent)] backdrop-blur-md">
                        Featured
                      </span>
                    )}
                  </button>

                  <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                    <div className="space-y-2">
                      <p className="font-mono-label text-[9.5px] text-[var(--accent)]">
                        {item.recognition}
                      </p>
                      <h2 className="font-display text-[26px] leading-[1.12] tracking-[-0.02em] text-[var(--ink)]">
                        {item.title}
                      </h2>
                      <p className="font-mono-label text-[9.5px] text-[var(--muted)]">
                        {item.dateLabel}
                        {item.team ? ` · Team: ${item.team}` : ''}
                      </p>
                      <p className="pt-1 text-[13.5px] leading-[1.65] text-[var(--muted)]">
                        {item.summary}
                      </p>
                    </div>

                    <div className="space-y-4 border-t border-[var(--line-subtle)] pt-4">
                      {affiliations.length > 0 && (
                        <AffiliationList affiliations={affiliations} compact />
                      )}

                      {item.redactedFields && item.redactedFields.length > 0 && (
                        <p className="font-mono-label text-[8.5px] text-[var(--muted)]">
                          Sanitized public copy — redacted: {item.redactedFields.join(', ')}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            setModalItem({
                              title: item.title,
                              subtitle: `${displayCat} · ${item.recognition} · ${item.dateLabel}`,
                              pdfUrl: item.certificate.pdf,
                              previewWebp: item.certificate.webp,
                              redactedNote: item.redactedFields?.length
                                ? `Sanitized copy — redacted: ${item.redactedFields.join(', ')}`
                                : 'Sanitized public PDF',
                            })
                          }
                          className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] px-4 py-2 text-xs text-[var(--ink)] transition-all duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.96]"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>View Certificate</span>
                        </button>
                        {item.verificationUrl && (
                          <a
                            href={item.verificationUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="font-mono-label text-[9px] text-[var(--muted)] hover:text-[var(--accent)]"
                          >
                            Verify ↗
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
