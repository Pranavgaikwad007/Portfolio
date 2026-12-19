import { PlaceholderBadge } from '../components/ui/PlaceholderBadge';
import { profile, socials } from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ContactPage() {
  useDocumentTitle(`Contact | ${profile.name}`);
  return (
    <div className="space-y-8">
      <PlaceholderBadge>Contact · Placeholder Route</PlaceholderBadge>
      <h1 className="font-display text-5xl">Contact</h1>
      <p className="max-w-xl text-sm text-[var(--muted)]">
        {profile.location}. Public contact uses email and verified developer profiles — personal
        phone number is intentionally withheld from the public portfolio and sanitized resume.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {socials.map((s) => (
          <a
            key={s.id}
            href={s.url}
            target={s.external ? '_blank' : undefined}
            rel={s.external ? 'noreferrer' : undefined}
            className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent)]"
          >
            <p className="font-mono-label text-[11px] uppercase text-[var(--accent)]">{s.label}</p>
            <p className="mt-1 text-sm text-[var(--ink)]">{s.handle}</p>
          </a>
        ))}
      </div>
      <div>
        <a
          href={profile.resume.publicPdf}
          target="_blank"
          rel="noreferrer"
          className="text-sm text-[var(--accent)] underline"
        >
          Download Sanitized Public Resume (PDF) ↗
        </a>
        <p className="mt-1 text-xs text-[var(--muted)]">{profile.resume.editionNote}</p>
      </div>
    </div>
  );
}
