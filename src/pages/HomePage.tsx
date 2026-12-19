import { Link } from 'react-router-dom';
import { PlaceholderBadge } from '../components/ui/PlaceholderBadge';
import { achievements, certifications, getPortfolioStats, profile, projects } from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function HomePage() {
  useDocumentTitle(`${profile.name} | ${profile.tagline}`);
  const stats = getPortfolioStats();

  return (
    <div className="space-y-12">
      <section className="space-y-4">
        <PlaceholderBadge>Phase 0.1 Placeholder · Final UI Pending Phase 1</PlaceholderBadge>
        <h1 className="font-display text-5xl tracking-tight sm:text-7xl">
          {profile.name.split(' ')[0]}{' '}
          <em className="italic text-[var(--muted)]">
            {profile.name.split(' ').slice(1).join(' ')}
          </em>
        </h1>
        <p className="text-lg text-[var(--muted)]">{profile.tagline}</p>
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--muted)]">{profile.summary}</p>
        <div className="pt-2">
          <picture>
            <source
              srcSet={`${profile.portrait.avif640} 640w, ${profile.portrait.avif960} 960w, ${profile.portrait.avif} 1448w`}
              type="image/avif"
            />
            <source
              srcSet={`${profile.portrait.webp640} 640w, ${profile.portrait.webp960} 960w, ${profile.portrait.webp} 1448w`}
              type="image/webp"
            />
            <img
              src={profile.portrait.fallbackJpg}
              alt={profile.portrait.alt}
              className="w-full max-w-md rounded-xl border border-[var(--line)] object-cover"
              loading="eager"
            />
          </picture>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5">
          <p className="font-mono-label text-xs uppercase text-[var(--muted)]">Projects</p>
          <p className="mt-2 text-3xl font-medium">{stats.totalProjects}</p>
        </div>
        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5">
          <p className="font-mono-label text-xs uppercase text-[var(--muted)]">
            Unique Certificates
          </p>
          <p className="mt-2 text-3xl font-medium">{stats.totalUniqueCertificates}</p>
        </div>
        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5">
          <p className="font-mono-label text-xs uppercase text-[var(--muted)]">Hackathons</p>
          <p className="mt-2 text-3xl font-medium">{stats.totalHackathons}</p>
        </div>
        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5">
          <p className="font-mono-label text-xs uppercase text-[var(--muted)]">Certifications</p>
          <p className="mt-2 text-3xl font-medium">{stats.totalCertifications}</p>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6">
          <h2 className="font-display text-2xl">
            Selected Projects ({projects.filter((p) => p.featured).length})
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
            {projects
              .filter((p) => p.featured)
              .map((p) => (
                <li key={p.slug}>
                  <Link to={`/projects/${p.slug}`} className="hover:text-[var(--accent)]">
                    {p.number} · {p.title}
                  </Link>
                </li>
              ))}
          </ul>
          <Link to="/projects" className="mt-4 inline-block text-xs text-[var(--accent)] underline">
            View All Projects
          </Link>
        </div>

        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6">
          <h2 className="font-display text-2xl">
            Key Achievements ({achievements.filter((a) => a.highlight).length})
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
            {achievements
              .filter((a) => a.highlight)
              .map((a) => (
                <li key={a.id}>{a.title}</li>
              ))}
          </ul>
          <Link
            to="/achievements"
            className="mt-4 inline-block text-xs text-[var(--accent)] underline"
          >
            View All Achievements
          </Link>
        </div>

        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6">
          <h2 className="font-display text-2xl">Certifications ({certifications.length})</h2>
          <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
            {certifications.slice(0, 4).map((c) => (
              <li key={c.id}>{c.title}</li>
            ))}
          </ul>
          <Link
            to="/certifications"
            className="mt-4 inline-block text-xs text-[var(--accent)] underline"
          >
            View All Certifications
          </Link>
        </div>
      </section>
    </div>
  );
}
