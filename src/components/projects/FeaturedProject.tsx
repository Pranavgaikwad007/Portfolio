import { ArrowUpRight } from 'lucide-react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { useRef, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { useMotionPreference } from '../../context/MotionContext';
import type { Project } from '../../types/portfolio';
import { Reveal } from '../animations/Reveal';
import { EditorialLink } from '../shared/EditorialLink';
import { OptimizedImage } from '../shared/OptimizedImage';

interface FeaturedProjectProps {
  project: Project;
  delay?: number;
}

// eslint-disable-next-line react-refresh/only-export-components
export function updateSpotlight(event: PointerEvent<HTMLElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
}

export function ProjectMedia({
  project,
  className = '',
  parallax = false,
}: {
  project: Project;
  className?: string;
  parallax?: boolean;
}) {
  const { enabled } = useMotionPreference();
  const frameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });
  const imgY = useTransform(smooth, [0, 1], [-10, 10]);

  if (project.screenshot) {
    return (
      <div
        ref={frameRef}
        className={`project-media-frame relative aspect-[16/10] w-full overflow-hidden border border-[var(--line)] bg-[#080808] transition-colors duration-300 group-hover:border-[var(--line-strong)] ${className}`}
      >
        <motion.div
          style={parallax && enabled ? { y: imgY, scale: 1.07 } : undefined}
          className="hero-parallax-layer h-full w-full will-change-transform"
        >
          <OptimizedImage
            avif={project.screenshot.avif}
            webp={project.screenshot.webp}
            alt={project.screenshot.alt}
            width={project.screenshot.width}
            height={project.screenshot.height}
            loading="lazy"
            className={`h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:scale-[1.045] ${
              project.screenshot.objectPosition === 'center' ? 'object-center' : 'object-top'
            }`}
          />
        </motion.div>
        {/* Subtle bottom scrim to keep editorial card framing cohesive on #030303 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#030303]/72 via-[#030303]/22 to-transparent transition-opacity duration-300 group-hover:opacity-80"
        />
        <span className="font-mono-label absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#030303]/75 px-2.5 py-1 text-[8.5px] text-[var(--ink-soft)] backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
          <span>{project.visibility === 'private' ? 'Private Repo' : project.status}</span>
        </span>
        <span
          className="work-arrow !h-9 !w-9 absolute bottom-3 right-3 shrink-0"
          aria-hidden="true"
        >
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    );
  }

  // Honest fallback when no screenshot was supplied (currently SafeRide AI only)
  return (
    <div
      ref={frameRef}
      className={`project-media-frame relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border border-[var(--line)] bg-[#080808] p-5 transition-colors duration-300 group-hover:border-[var(--line-strong)] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #f1eee8 1px, transparent 1px), linear-gradient(to bottom, #f1eee8 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="font-mono-label inline-flex items-center gap-1.5 rounded-full border border-[var(--line-subtle)] bg-[#030303]/70 px-2.5 py-1 text-[8.5px] text-[var(--ink-soft)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
          <span>{project.visibility === 'private' ? 'Private Repo' : project.status}</span>
        </span>
      </div>
      <div className="relative z-10 my-auto">
        <p className="font-display text-[clamp(30px,2.8vw,44px)] leading-[1.0] tracking-[-0.03em] text-[var(--ink)] transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:translate-x-1">
          {project.title}
        </p>
        <p className="mt-1.5 line-clamp-2 text-[11.5px] text-[var(--muted)]">{project.tagline}</p>
      </div>
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="font-mono-label text-[8px] text-[var(--muted)]">
          Preview screenshot pending
        </span>
        <span className="work-arrow !h-9 !w-9 shrink-0" aria-hidden="true">
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </div>
  );
}

export function FeaturedProject({ project, delay = 0 }: FeaturedProjectProps) {
  return (
    <Reveal delay={delay} y={36} className="h-full min-w-0">
      <article
        onPointerMove={updateSpotlight}
        className="spotlight-card group flex h-full flex-col overflow-hidden border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--accent)]/45"
      >
        <Link
          to={`/projects/${project.slug}`}
          aria-label={`Explore ${project.title} case study`}
          className="relative z-10 block shrink-0"
        >
          <ProjectMedia project={project} parallax className="border-x-0 border-t-0" />
        </Link>

        <div className="relative z-10 flex flex-1 flex-col p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-label text-[9.5px] text-[var(--accent)]">
              {project.number}
            </span>
            <span className="font-mono-label truncate text-[8.5px] text-[var(--muted)]">
              {project.category}
            </span>
          </div>

          <h3 className="font-display mt-2.5 text-[clamp(24px,2vw,30px)] leading-[1.12] tracking-[-0.025em] text-[var(--ink)] transition-transform duration-300 ease-[var(--ease-editorial)] group-hover:translate-x-0.5">
            <Link
              to={`/projects/${project.slug}`}
              className="transition-colors hover:text-[var(--accent)]"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-2 line-clamp-3 text-[13px] leading-[1.65] text-[var(--muted)]">
            {project.summary}
          </p>

          <div className="mt-auto pt-5">
            <div className="flex flex-wrap gap-1.5 border-t border-[var(--line-subtle)] pt-3.5">
              {project.techStack.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="rounded-[3px] border border-[var(--line-subtle)] px-2 py-0.5 text-[10px] text-[var(--muted)] transition-colors group-hover:border-[var(--line)]"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-4">
              <EditorialLink label="Explore case study" to={`/projects/${project.slug}`} />
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
