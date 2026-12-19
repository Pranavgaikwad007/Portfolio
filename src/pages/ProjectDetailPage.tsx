import { Link, useParams } from 'react-router-dom';
import { PlaceholderBadge } from '../components/ui/PlaceholderBadge';
import { profile, projects } from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  useDocumentTitle(
    project ? `${project.title} | ${profile.name}` : `Project Not Found | ${profile.name}`,
  );

  if (!project) {
    return (
      <div className="space-y-4">
        <PlaceholderBadge>404 · Unknown Project Slug</PlaceholderBadge>
        <h1 className="font-display text-4xl">Project not found</h1>
        <Link to="/projects" className="text-sm text-[var(--accent)] underline">
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <article className="space-y-8">
      <div className="space-y-3">
        <Link to="/projects" className="text-xs text-[var(--muted)] hover:text-[var(--accent)]">
          ← All Projects
        </Link>
        <div>
          <PlaceholderBadge>
            {project.number} · {project.category} · {project.status}
          </PlaceholderBadge>
        </div>
        <h1 className="font-display text-5xl">{project.title}</h1>
        <p className="text-base text-[var(--muted)]">{project.tagline}</p>
        <div className="flex flex-wrap gap-4 pt-2 text-sm">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--accent)] underline"
            >
              Live Deployment ↗
            </a>
          )}
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--ink)] underline"
            >
              GitHub Repository ↗
            </a>
          ) : (
            <span className="text-[var(--muted)]">{project.repoLabel}</span>
          )}
        </div>
      </div>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6">
          <h2 className="font-display text-2xl">Problem</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">{project.problemStatement}</p>
        </div>
        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6">
          <h2 className="font-display text-2xl">Solution</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">{project.solution}</p>
        </div>
      </section>

      <section className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6">
        <h2 className="font-display text-2xl">Core Features</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[var(--muted)]">
          {project.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </section>

      <section className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6">
        <h2 className="font-display text-2xl">Architecture & Stack</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[var(--muted)]">
          {project.architectureHighlights.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[var(--line)] px-2.5 py-1 text-xs text-[var(--ink)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>
    </article>
  );
}
