import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../../types/portfolio';
import { Reveal } from '../animations/Reveal';
import { EditorialLink } from '../shared/EditorialLink';

interface FeaturedProjectProps {
  project: Project;
  wide?: boolean;
  delay?: number;
}

/**
 * Editorial project composition derived strictly from verified metadata.
 * No fabricated screenshots or stock photography are used.
 */
function ProjectVisual({ project, wide }: { project: Project; wide: boolean }) {
  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden border border-[var(--line)] bg-[var(--surface)] p-6 transition-colors duration-300 group-hover:border-[var(--line-strong)] sm:p-8 ${
        wide ? 'aspect-[16/8] min-h-[290px]' : 'aspect-[16/10] min-h-[250px]'
      }`}
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #f1eee8 1px, transparent 1px), linear-gradient(to bottom, #f1eee8 1px, transparent 1px)',
          backgroundSize: wide ? '64px 64px' : '48px 48px',
        }}
      />
      {/* Restrained warm accent glow corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-35"
        style={{ background: '#ff8c59' }}
      />

      {/* Top metadata bar resembling reference browser/artwork chrome */}
      <div className="relative z-10 flex items-center justify-between gap-4 border-b border-[var(--line-subtle)] pb-4">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[var(--accent)]/80" aria-hidden="true" />
          <span className="font-mono-label text-[9.5px] text-[var(--muted)]">
            {project.liveUrl
              ? new URL(project.liveUrl).host
              : (project.repoLabel ?? project.category)}
          </span>
        </div>
        <span className="font-mono-label text-[9px] text-[var(--muted)]">
          {project.visibility === 'private' ? 'Private Repo' : project.status}
        </span>
      </div>

      {/* Center typographic centerpiece */}
      <div className="relative z-10 my-auto py-5">
        <p className="font-mono-label text-[9.5px] text-[var(--accent)]">{project.category}</p>
        <p
          className={`font-display mt-2 leading-[0.98] tracking-[-0.04em] text-[var(--ink)] transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:translate-x-1 ${
            wide ? 'text-[clamp(42px,6vw,88px)]' : 'text-[clamp(34px,3.8vw,56px)]'
          }`}
        >
          {project.title}
        </p>
        <p className="mt-2 max-w-xl text-[12.5px] text-[var(--muted)]">{project.tagline}</p>
      </div>

      {/* Bottom strip with verified stack preview & circular arrow */}
      <div className="relative z-10 flex items-end justify-between gap-4 pt-2">
        <div className="font-mono-label flex flex-wrap gap-x-3 gap-y-1 text-[9px] text-[var(--muted)]">
          <span>{project.collaborationType}</span>
          <span className="text-[var(--line-strong)]">·</span>
          <span>{project.techStack.slice(0, wide ? 5 : 3).join(' / ')}</span>
        </div>
        <span className="work-arrow shrink-0" aria-hidden="true">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </div>
  );
}

export function FeaturedProject({ project, wide = false, delay = 0 }: FeaturedProjectProps) {
  return (
    <Reveal delay={delay} className={wide ? 'md:col-span-2' : ''}>
      <article className="group">
        <Link
          to={`/projects/${project.slug}`}
          aria-label={`Explore ${project.title} case study`}
          className="block"
        >
          <ProjectVisual project={project} wide={wide} />
        </Link>

        <div className="mt-6 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="font-mono-label text-[10px] text-[var(--accent)]">
              {project.number}
            </span>
            <span className="text-[12px] text-[var(--muted)]">{project.category}</span>
          </div>

          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h3 className="font-display text-[clamp(28px,2.8vw,44px)] leading-[1.1] tracking-[-0.03em] text-[var(--ink)]">
                <Link
                  to={`/projects/${project.slug}`}
                  className="transition-colors hover:text-[var(--accent)]"
                >
                  {project.title}
                </Link>
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.7] text-[var(--muted)]">
                {project.summary}
              </p>
            </div>

            <div className="shrink-0">
              <EditorialLink label="Explore case study" to={`/projects/${project.slug}`} />
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
