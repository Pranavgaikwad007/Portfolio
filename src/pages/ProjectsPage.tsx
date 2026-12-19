import { ArrowUpRight, Lock } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/animations/Reveal';
import { EmptyState, FilterPill, SearchBar } from '../components/shared/FilterControls';
import { PageHeader } from '../components/shared/PageHeader';
import { profile, projects } from '../data';
import {
  getProjectCategories,
  getProjectStatuses,
  getProjectTechnologies,
} from '../data/selectors';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import type { Project } from '../types/portfolio';

const PROMINENT_SLUGS = new Set(['pramaansetu', 'superrr-selector', 'continuum', 'proof']);

function ProjectCardArtwork({ project, wide }: { project: Project; wide: boolean }) {
  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden border-b border-[var(--line)] bg-[#080808] p-6 transition-colors sm:p-7 ${
        wide ? 'aspect-[16/8] min-h-[260px]' : 'aspect-[16/10] min-h-[210px]'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #f1eee8 1px, transparent 1px), linear-gradient(to bottom, #f1eee8 1px, transparent 1px)',
          backgroundSize: wide ? '56px 56px' : '44px 44px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-35"
        style={{ background: '#ff8c59' }}
      />

      <div className="relative z-10 flex items-center justify-between gap-3 border-b border-[var(--line-subtle)] pb-3">
        <span className="font-mono-label flex items-center gap-2 text-[9px] text-[var(--muted)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
          <span>{project.liveUrl ? new URL(project.liveUrl).host : project.collaborationType}</span>
        </span>
        <span className="font-mono-label inline-flex items-center gap-1 text-[8.5px] text-[var(--muted)]">
          {project.visibility === 'private' && <Lock className="h-2.5 w-2.5" aria-hidden="true" />}
          <span>{project.visibility === 'private' ? 'Private Repo' : project.status}</span>
        </span>
      </div>

      <div className="relative z-10 my-auto py-4">
        <p className="font-mono-label text-[9px] text-[var(--accent)]">{project.category}</p>
        <p
          className={`font-display mt-1.5 leading-[1.0] tracking-[-0.035em] text-[var(--ink)] transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:translate-x-1 ${
            wide ? 'text-[clamp(36px,4.8vw,68px)]' : 'text-[clamp(30px,3.2vw,46px)]'
          }`}
        >
          {project.title}
        </p>
        <p className="mt-1.5 max-w-lg text-[12px] text-[var(--muted)]">{project.tagline}</p>
      </div>

      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="font-mono-label text-[8.5px] text-[var(--muted)]">
          Typography composition · Preview capture pending
        </span>
        <span className="work-arrow !h-10 !w-10 shrink-0" aria-hidden="true">
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </div>
  );
}

export function ProjectsPage() {
  useDocumentTitle(
    `${profile.name} | Projects`,
    'Explore all seven approved engineering projects by Pranav Gaikwad spanning AI/ML, blockchain verification, healthcare tech, and full-stack web systems.',
  );

  const [category, setCategory] = useState<string>('All');
  const [status, setStatus] = useState<string>('All');
  const [selectedTech, setSelectedTech] = useState<string>('All');
  const [query, setQuery] = useState<string>('');

  const categories = useMemo(() => ['All', ...getProjectCategories()], []);
  const statuses = useMemo(() => ['All', ...getProjectStatuses()], []);
  const topTechs = useMemo(() => getProjectTechnologies().slice(0, 12), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (status !== 'All' && p.status !== status) return false;
      if (selectedTech !== 'All' && !p.techStack.includes(selectedTech)) return false;
      if (q) {
        const hay =
          `${p.title} ${p.tagline} ${p.summary} ${p.category} ${p.techStack.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [category, status, selectedTech, query]);

  const isFiltered =
    category !== 'All' || status !== 'All' || selectedTech !== 'All' || query.trim() !== '';

  const reset = () => {
    setCategory('All');
    setStatus('All');
    setSelectedTech('All');
    setQuery('');
  };

  const prominent = filtered.filter((p) => PROMINENT_SLUGS.has(p.slug));
  const secondary = filtered.filter((p) => !PROMINENT_SLUGS.has(p.slug));

  return (
    <div className="space-y-12 pb-8">
      <PageHeader
        index="03"
        label="Projects"
        rightMeta={`${projects.length} APPROVED PROJECTS`}
        title={
          <>
            Selected Builds. <em className="serif-metallic">Real Systems.</em>
          </>
        }
        description="Strictly the seven approved portfolio projects verified against public repositories and deployments. Private repository source internals remain protected."
      />

      {/* Filter Toolbar */}
      <section
        aria-label="Filter projects"
        className="space-y-4 border border-[var(--line)] bg-[var(--surface)] p-5"
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Search projects by name, domain, or technology…"
            ariaLabel="Search projects"
          />
          <div className="flex flex-wrap items-center gap-2">
            {statuses.map((st) => (
              <FilterPill
                key={st}
                label={st}
                active={status === st}
                onClick={() => setStatus(st)}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono-label mr-1 text-[9px] text-[var(--muted)]">Category:</span>
          {categories.map((cat) => (
            <FilterPill
              key={cat}
              label={cat}
              active={category === cat}
              onClick={() => setCategory(cat)}
            />
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-[var(--line-subtle)] pt-3">
          <span className="font-mono-label mr-1 text-[9px] text-[var(--muted)]">Tech:</span>
          <FilterPill
            label="All"
            active={selectedTech === 'All'}
            onClick={() => setSelectedTech('All')}
          />
          {topTechs.map(({ tech, count }) => (
            <FilterPill
              key={tech}
              label={tech}
              count={count}
              active={selectedTech === tech}
              onClick={() => setSelectedTech(tech === selectedTech ? 'All' : tech)}
            />
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--line-subtle)] pt-3 text-xs text-[var(--muted)]">
          <span>
            Showing <strong className="text-[var(--ink)]">{filtered.length}</strong> of{' '}
            {projects.length} projects
          </span>
          {isFiltered && (
            <button
              type="button"
              onClick={reset}
              className="font-mono-label text-[9.5px] text-[var(--accent)] hover:underline"
            >
              Reset all
            </button>
          )}
        </div>
      </section>

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching projects"
          description="Try clearing a filter or searching with another keyword or technology."
          onReset={reset}
        />
      ) : (
        <div className="space-y-16">
          {/* Prominent Showcase (PramaanSetu, SupeRR Selector, Continuum, PROOF) */}
          {prominent.length > 0 && (
            <section aria-label="Featured builds" className="grid gap-8 md:grid-cols-2">
              {prominent.map((project, idx) => {
                const isLead = !isFiltered && idx === 0;
                return (
                  <Reveal
                    key={project.slug}
                    delay={idx * 0.05}
                    className={isLead ? 'md:col-span-2' : ''}
                  >
                    <article className="group flex h-full flex-col overflow-hidden border border-[var(--line)] bg-[var(--surface)] transition-colors hover:border-[var(--line-strong)]">
                      <Link
                        to={`/projects/${project.slug}`}
                        aria-label={`View ${project.title} details`}
                        className="block"
                      >
                        <ProjectCardArtwork project={project} wide={isLead} />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                        <div className="space-y-2">
                          <div className="flex items-center gap-3">
                            <span className="font-mono-label text-[10px] text-[var(--accent)]">
                              {project.number}
                            </span>
                            <span className="text-xs text-[var(--muted)]">
                              {project.collaborationType}
                            </span>
                          </div>
                          <h2 className="font-display text-3xl text-[var(--ink)]">
                            <Link
                              to={`/projects/${project.slug}`}
                              className="transition-colors hover:text-[var(--accent)]"
                            >
                              {project.title}
                            </Link>
                          </h2>
                          <p className="text-[14px] leading-[1.7] text-[var(--muted)]">
                            {project.summary}
                          </p>
                        </div>

                        <div className="space-y-4">
                          <div className="flex flex-wrap gap-1.5">
                            {project.techStack.slice(0, 6).map((tech) => (
                              <span
                                key={tech}
                                className="rounded-[3px] border border-[var(--line-subtle)] px-2 py-0.5 text-[10.5px] text-[var(--muted)]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <div className="flex flex-wrap items-center gap-5 border-t border-[var(--line-subtle)] pt-4 text-xs">
                            <Link
                              to={`/projects/${project.slug}`}
                              className="font-medium text-[var(--accent)] underline underline-offset-4"
                            >
                              View Project
                            </Link>
                            {project.repoUrl && (
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-[var(--ink-soft)] hover:text-[var(--ink)]"
                              >
                                <span>Source Code</span>
                                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                              </a>
                            )}
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-[var(--ink-soft)] hover:text-[var(--accent)]"
                              >
                                <span>Live Demo</span>
                                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </section>
          )}

          {/* Additional Approved Projects (SafeRide AI, SwasthyaNet, FoodBridge) */}
          {secondary.length > 0 && (
            <section aria-label="Additional approved projects" className="space-y-6">
              <div className="flex items-center justify-between border-t border-[var(--line)] pt-5">
                <span className="font-mono-label text-[10px] text-[var(--muted)]">
                  More Approved Work
                </span>
                <span className="font-mono-label text-[10px] text-[var(--muted)]">
                  {secondary.length} {secondary.length === 1 ? 'project' : 'projects'}
                </span>
              </div>
              <div className="grid gap-6 md:grid-cols-3">
                {secondary.map((project, idx) => (
                  <Reveal key={project.slug} delay={idx * 0.05}>
                    <article className="group flex h-full flex-col justify-between border border-[var(--line)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--line-strong)]">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-label text-[10px] text-[var(--accent)]">
                            {project.number} · {project.status}
                          </span>
                          {project.visibility === 'private' && (
                            <span className="font-mono-label inline-flex items-center gap-1 text-[8.5px] text-[var(--muted)]">
                              <Lock className="h-2.5 w-2.5" aria-hidden="true" /> Private
                            </span>
                          )}
                        </div>
                        <h2 className="font-display text-3xl text-[var(--ink)]">
                          <Link
                            to={`/projects/${project.slug}`}
                            className="hover:text-[var(--accent)]"
                          >
                            {project.title}
                          </Link>
                        </h2>
                        <p className="text-[12px] text-[var(--ink-soft)]">{project.tagline}</p>
                        <p className="text-[13.5px] leading-[1.65] text-[var(--muted)]">
                          {project.summary}
                        </p>
                      </div>
                      <div className="mt-5 space-y-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.techStack.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-[3px] border border-[var(--line-subtle)] px-2 py-0.5 text-[10px] text-[var(--muted)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="flex flex-wrap items-center gap-4 border-t border-[var(--line-subtle)] pt-3.5 text-xs">
                          <Link
                            to={`/projects/${project.slug}`}
                            className="text-[var(--accent)] underline underline-offset-4"
                          >
                            View Project
                          </Link>
                          {project.repoUrl && (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[var(--ink-soft)] hover:text-[var(--ink)]"
                            >
                              Source Code ↗
                            </a>
                          )}
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[var(--ink-soft)] hover:text-[var(--accent)]"
                            >
                              Live Demo ↗
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
