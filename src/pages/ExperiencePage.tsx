import { PlaceholderBadge } from '../components/ui/PlaceholderBadge';
import { experience, profile } from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ExperiencePage() {
  useDocumentTitle(`Experience | ${profile.name}`);
  return (
    <div className="space-y-8">
      <PlaceholderBadge>Experience & Leadership · Placeholder Route</PlaceholderBadge>
      <h1 className="font-display text-5xl">Experience</h1>
      <div className="space-y-4">
        {experience.map((entry) => (
          <article
            key={entry.id}
            className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6"
          >
            <p className="font-mono-label text-[11px] uppercase text-[var(--accent)]">
              {entry.type} · {entry.period}
            </p>
            <h2 className="mt-1 font-display text-3xl">{entry.role}</h2>
            <p className="text-sm text-[var(--muted)]">{entry.organizationName}</p>
            <p className="mt-3 text-sm text-[var(--muted)]">{entry.summary}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[var(--muted)]">
              {entry.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
