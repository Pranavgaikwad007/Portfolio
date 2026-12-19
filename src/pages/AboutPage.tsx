import { PlaceholderBadge } from '../components/ui/PlaceholderBadge';
import { education, profile } from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function AboutPage() {
  useDocumentTitle(`About | ${profile.name}`);
  return (
    <div className="space-y-8">
      <PlaceholderBadge>About · Placeholder Route</PlaceholderBadge>
      <h1 className="font-display text-5xl">About {profile.name}</h1>
      <p className="max-w-2xl text-sm leading-relaxed text-[var(--muted)]">{profile.summary}</p>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6 text-sm">
          <h2 className="font-display text-2xl text-[var(--ink)]">Profile</h2>
          <dl className="mt-3 space-y-2 text-[var(--muted)]">
            <div>
              <dt className="text-xs uppercase text-[var(--accent)]">Institution</dt>
              <dd>{profile.institution}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-[var(--accent)]">Degree</dt>
              <dd>
                {profile.degree} — {profile.specialization} ({profile.currentYear})
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-[var(--accent)]">Location</dt>
              <dd>{profile.location}</dd>
            </div>
          </dl>
        </div>
        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6 text-sm">
          <h2 className="font-display text-2xl text-[var(--ink)]">Education</h2>
          <ul className="mt-3 space-y-3 text-[var(--muted)]">
            {education.map((edu) => (
              <li key={edu.id}>
                <p className="text-[var(--ink)]">{edu.institution}</p>
                <p>
                  {edu.degree} · {edu.period}
                  {edu.score ? ` · ${edu.score}` : ''}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
