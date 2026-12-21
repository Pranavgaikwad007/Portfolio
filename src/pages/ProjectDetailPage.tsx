import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { MaskReveal, Reveal } from '../components/animations/Reveal';
import { EditorialLink } from '../components/shared/EditorialLink';
import { OptimizedImage } from '../components/shared/OptimizedImage';
import { PageHeader } from '../components/shared/PageHeader';
import { profile, projects } from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const idx = projects.findIndex((p) => p.slug === slug);
  const project = idx >= 0 ? projects[idx] : undefined;
  const prevProject = idx > 0 ? projects[idx - 1] : undefined;
  const nextProject = idx >= 0 && idx < projects.length - 1 ? projects[idx + 1] : undefined;

  useDocumentTitle(
    project ? `${project.title} | ${profile.name}` : `Project Not Found | ${profile.name}`,
    project?.summary,
  );

  if (!project) {
    return (
      <div className="space-y-6 py-12">
        <PageHeader
          index="404"
          label="Not Found"
          title="Project not found."
          description="Only the seven approved portfolio projects have dedicated detail pages."
        />
        <EditorialLink label="Back to Projects" to="/projects" variant="pill" />
      </div>
    );
  }

  return (
    <article className="space-y-14 pb-8">
      <div>
        <Link
          to="/projects"
          className="font-mono-label mb-6 inline-flex items-center gap-2 text-[10px] text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>All Projects</span>
        </Link>

        <PageHeader
          index={project.number}
          label={project.category}
          rightMeta={`${project.collaborationType} · ${project.status}`}
          title={project.title}
          description={project.tagline}
        >
          <div className="flex flex-wrap items-center gap-4">
            {project.liveUrl && (
              <EditorialLink label="Live Demo" href={project.liveUrl} external variant="pill" />
            )}
            {project.repoUrl ? (
              <EditorialLink label="Source Code" href={project.repoUrl} external />
            ) : (
              <span className="font-mono-label inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2.5 text-[10px] text-[var(--muted)]">
                <Lock className="h-3 w-3" aria-hidden="true" />
                <span>{project.repoLabel ?? 'Private repository'}</span>
              </span>
            )}
          </div>
        </PageHeader>
      </div>

      {/* Real Application Screenshot or Honest Overview Frame */}
      <MaskReveal immediate delay={0.12}>
        {project.screenshot ? (
          <figure className="group overflow-hidden border border-[var(--line)] bg-[var(--surface)] transition-colors hover:border-[var(--line-strong)]">
            <div className="relative overflow-hidden border-b border-[var(--line)] bg-[#060606]">
              <OptimizedImage
                avif={project.screenshot.avif}
                webp={project.screenshot.webp}
                alt={project.screenshot.alt}
                width={project.screenshot.width}
                height={project.screenshot.height}
                loading="eager"
                className={`aspect-[16/8] w-full object-cover transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.02] ${
                  project.screenshot.objectPosition === 'center' ? 'object-center' : 'object-top'
                }`}
              />
            </div>
            <figcaption className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end sm:p-8">
              <div>
                <p className="font-mono-label text-[10px] text-[var(--accent)]">Project Overview</p>
                <p className="mt-2.5 max-w-3xl text-[15.5px] leading-[1.8] text-[var(--ink-soft)]">
                  {project.summary}
                </p>
              </div>
              <span className="font-mono-label shrink-0 text-[9px] text-[var(--muted)]">
                Actual interface screenshot
              </span>
            </figcaption>
          </figure>
        ) : (
          <div className="relative overflow-hidden border border-[var(--line)] bg-[var(--surface)] p-8 sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #f1eee8 1px, transparent 1px), linear-gradient(to bottom, #f1eee8 1px, transparent 1px)',
                backgroundSize: '56px 56px',
              }}
            />
            <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono-label text-[10px] text-[var(--accent)]">Project Overview</p>
                <p className="mt-3 max-w-3xl text-[16px] leading-[1.8] text-[var(--ink-soft)]">
                  {project.summary}
                </p>
              </div>
              <span className="font-mono-label shrink-0 text-[9px] text-[var(--muted)]">
                Preview screenshot pending
              </span>
            </div>
          </div>
        )}
      </MaskReveal>

      {/* Problem & Solution */}
      <section className="grid gap-6 md:grid-cols-2">
        <Reveal className="border border-[var(--line)] bg-[var(--surface)] p-7">
          <p className="font-mono-label text-[9.5px] text-[var(--accent)]">Problem Statement</p>
          <h2 className="font-display mt-2 text-3xl text-[var(--ink)]">What needed solving</h2>
          <p className="mt-3 text-[14.5px] leading-[1.75] text-[var(--muted)]">
            {project.problemStatement}
          </p>
        </Reveal>
        <Reveal delay={0.06} className="border border-[var(--line)] bg-[var(--surface)] p-7">
          <p className="font-mono-label text-[9.5px] text-[var(--accent)]">
            Approach &amp; Solution
          </p>
          <h2 className="font-display mt-2 text-3xl text-[var(--ink)]">How it works</h2>
          <p className="mt-3 text-[14.5px] leading-[1.75] text-[var(--muted)]">
            {project.solution}
          </p>
        </Reveal>
      </section>

      {/* Features & Architecture */}
      <section className="grid gap-6 md:grid-cols-2">
        <Reveal className="border border-[var(--line)] bg-[var(--surface)] p-7">
          <p className="font-mono-label text-[9.5px] text-[var(--accent)]">Key Capabilities</p>
          <h2 className="font-display mt-2 text-3xl text-[var(--ink)]">Core features</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-[14px] leading-[1.7] text-[var(--muted)]">
            {project.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.06} className="border border-[var(--line)] bg-[var(--surface)] p-7">
          <p className="font-mono-label text-[9.5px] text-[var(--accent)]">System Notes</p>
          <h2 className="font-display mt-2 text-3xl text-[var(--ink)]">Architecture</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-[14px] leading-[1.7] text-[var(--muted)]">
            {project.architectureHighlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Tech Stack & Attribution Note */}
      <Reveal className="border border-[var(--line)] bg-[var(--surface)] p-7">
        <p className="font-mono-label text-[9.5px] text-[var(--accent)]">Verified Technologies</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[var(--line-strong)] bg-white/[0.02] px-3 py-1.5 text-xs text-[var(--ink)]"
            >
              {tech}
            </span>
          ))}
        </div>
        {project.notes && (
          <p className="mt-5 border-t border-[var(--line-subtle)] pt-4 text-xs leading-relaxed text-[var(--muted)]">
            <strong className="text-[var(--ink-soft)]">Attribution &amp; scope note:</strong>{' '}
            {project.notes}
          </p>
        )}
      </Reveal>

      {/* Prev / Next Project Navigation */}
      <nav
        aria-label="Project navigation"
        className="flex flex-col justify-between gap-4 border-t border-[var(--line)] pt-8 sm:flex-row sm:items-center"
      >
        {prevProject ? (
          <Link
            to={`/projects/${prevProject.slug}`}
            className="group inline-flex items-center gap-3 text-sm text-[var(--ink-soft)] hover:text-[var(--accent)]"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>
              <span className="font-mono-label block text-[9px] text-[var(--muted)]">Previous</span>
              <span className="font-display text-2xl">{prevProject.title}</span>
            </span>
          </Link>
        ) : (
          <span />
        )}

        {nextProject ? (
          <Link
            to={`/projects/${nextProject.slug}`}
            className="group inline-flex items-center gap-3 text-right text-sm text-[var(--ink-soft)] hover:text-[var(--accent)] sm:ml-auto"
          >
            <span>
              <span className="font-mono-label block text-[9px] text-[var(--muted)]">Next</span>
              <span className="font-display text-2xl">{nextProject.title}</span>
            </span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        ) : (
          <a
            href={project.liveUrl ?? project.repoUrl ?? '/projects'}
            className="inline-flex items-center gap-1.5 text-xs text-[var(--accent)] sm:ml-auto"
          >
            <span>End of showcase</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </nav>
    </article>
  );
}
