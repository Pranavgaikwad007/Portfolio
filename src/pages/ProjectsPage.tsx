import { Link } from 'react-router-dom';
import { PlaceholderBadge } from '../components/ui/PlaceholderBadge';
import { profile, projects } from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ProjectsPage() {
  useDocumentTitle(`Projects | ${profile.name}`);
  return (
    <div className="space-y-8">
      <PlaceholderBadge>Projects · {projects.length} Approved Entries</PlaceholderBadge>
      <h1 className="font-display text-5xl">Projects</h1>
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="flex flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6"
          >
            <div className="space-y-2">
              <p className="font-mono-label text-xs text-[var(--accent)]">
                {project.number} · {project.category} · {project.visibility.toUpperCase()}
              </p>
              <h2 className="font-display text-3xl">
                <Link to={`/projects/${project.slug}`} className="hover:text-[var(--accent)]">
                  {project.title}
                </Link>
              </h2>
              <p className="text-sm text-[var(--muted)]">{project.summary}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-3 text-xs">
              <Link to={`/projects/${project.slug}`} className="text-[var(--accent)] underline">
                View Details
              </Link>
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--muted)] hover:text-[var(--ink)]"
                >
                  GitHub ↗
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--muted)] hover:text-[var(--ink)]"
                >
                  Live Demo ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
