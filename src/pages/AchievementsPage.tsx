import { PlaceholderBadge } from '../components/ui/PlaceholderBadge';
import { achievements, getOrganizationById, profile } from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function AchievementsPage() {
  useDocumentTitle(`Achievements | ${profile.name}`);
  return (
    <div className="space-y-8">
      <PlaceholderBadge>
        Achievements · {achievements.length} Verified Certificates
      </PlaceholderBadge>
      <h1 className="font-display text-5xl">Achievements</h1>
      <div className="grid gap-6 md:grid-cols-2">
        {achievements.map((item) => (
          <article
            key={item.id}
            className="flex flex-col overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)]"
          >
            <picture>
              <source srcSet={item.certificate.avif} type="image/avif" />
              <source srcSet={item.certificate.webp} type="image/webp" />
              <img
                src={item.certificate.webp}
                alt={`${item.title} sanitized certificate`}
                width={item.certificate.width}
                height={item.certificate.height}
                loading="lazy"
                className="aspect-[16/11] w-full border-b border-[var(--line)] bg-black object-contain"
              />
            </picture>
            <div className="space-y-2 p-5 text-sm">
              <p className="font-mono-label text-[11px] uppercase text-[var(--accent)]">
                {item.category} · {item.recognition}
              </p>
              <h2 className="font-display text-2xl">{item.title}</h2>
              <p className="text-xs text-[var(--muted)]">
                {item.dateLabel}
                {item.team ? ` · ${item.team}` : ''}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {item.organizationIds.map((orgId) => {
                  const org = getOrganizationById(orgId);
                  return (
                    <span
                      key={orgId}
                      className="rounded border border-[var(--line)] px-2 py-0.5 text-[11px] text-[var(--muted)]"
                    >
                      {org?.shortName ?? org?.name ?? orgId}
                    </span>
                  );
                })}
              </div>
              {item.redactedFields && item.redactedFields.length > 0 && (
                <p className="text-[11px] text-[var(--muted)]">
                  Sanitized copy — redacted: {item.redactedFields.join(', ')}.
                </p>
              )}
              <div className="pt-2">
                <a
                  href={item.certificate.pdf}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-[var(--accent)] underline"
                >
                  Open sanitized PDF ↗
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
