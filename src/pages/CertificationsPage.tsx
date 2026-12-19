import { PlaceholderBadge } from '../components/ui/PlaceholderBadge';
import { certifications, getOrganizationById, profile } from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function CertificationsPage() {
  useDocumentTitle(`Certifications | ${profile.name}`);
  return (
    <div className="space-y-8">
      <PlaceholderBadge>
        Certifications · {certifications.length} Verified Certificates
      </PlaceholderBadge>
      <h1 className="font-display text-5xl">Certifications</h1>
      <div className="grid gap-6 md:grid-cols-2">
        {certifications.map((cert) => {
          const issuer = getOrganizationById(cert.issuerId);
          return (
            <article
              key={cert.id}
              className="flex flex-col overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)]"
            >
              <picture>
                <source srcSet={cert.certificate.avif} type="image/avif" />
                <source srcSet={cert.certificate.webp} type="image/webp" />
                <img
                  src={cert.certificate.webp}
                  alt={`${cert.title} sanitized certificate`}
                  width={cert.certificate.width}
                  height={cert.certificate.height}
                  loading="lazy"
                  className="aspect-[16/11] w-full border-b border-[var(--line)] bg-black object-contain"
                />
              </picture>
              <div className="space-y-2 p-5 text-sm">
                <p className="font-mono-label text-[11px] uppercase text-[var(--accent)]">
                  {cert.domain} · {issuer?.shortName ?? issuer?.name ?? cert.issuerId}
                </p>
                <h2 className="font-display text-2xl">{cert.title}</h2>
                <p className="text-xs text-[var(--muted)]">
                  {cert.dateLabel}
                  {cert.scoreLabel ? ` · ${cert.scoreLabel}` : ''}
                  {cert.durationLabel ? ` · ${cert.durationLabel}` : ''}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {cert.skillsDeveloped.map((skill) => (
                    <span
                      key={skill}
                      className="rounded border border-[var(--line)] px-2 py-0.5 text-[11px] text-[var(--muted)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                {cert.redactedFields && cert.redactedFields.length > 0 && (
                  <p className="text-[11px] text-[var(--muted)]">
                    Sanitized copy — redacted: {cert.redactedFields.join(', ')}.
                  </p>
                )}
                <div className="pt-2">
                  <a
                    href={cert.certificate.pdf}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-[var(--accent)] underline"
                  >
                    Open sanitized PDF{cert.pages > 1 ? ` (${cert.pages} pages)` : ''} ↗
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
