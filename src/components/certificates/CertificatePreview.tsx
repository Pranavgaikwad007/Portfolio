import { ArrowUpRight } from 'lucide-react';
import { getOrganizationById } from '../../data';
import type { Certification } from '../../types/portfolio';
import { Reveal } from '../animations/Reveal';
import { updateSpotlight } from '../projects/FeaturedProject';
import { OptimizedImage } from '../shared/OptimizedImage';

interface CertificatePreviewProps {
  certification: Certification;
  delay?: number;
}

export function CertificatePreview({ certification, delay = 0 }: CertificatePreviewProps) {
  const issuer = getOrganizationById(certification.issuerId);

  return (
    <Reveal delay={delay} className="h-full min-w-0">
      <article
        onPointerMove={updateSpotlight}
        className="spotlight-card group flex h-full flex-col overflow-hidden border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--accent)]/40"
      >
        <a
          href={certification.certificate.pdf}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open sanitized certificate PDF for ${certification.title}`}
          className="relative block border-b border-[var(--line)] bg-[#060606]"
        >
          <OptimizedImage
            avif={certification.certificate.avif}
            webp={certification.certificate.webp}
            alt={`Sanitized certificate preview for ${certification.title}`}
            width={certification.certificate.width}
            height={certification.certificate.height}
            loading="lazy"
            className="aspect-[16/11] w-full object-contain p-2.5 transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:scale-[1.02]"
          />
        </a>

        <div className="flex flex-1 flex-col justify-between gap-3 p-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-label text-[9px] text-[var(--accent)]">
                {issuer?.shortName ?? issuer?.name ?? certification.issuerId}
              </span>
              <a
                href={certification.certificate.pdf}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                aria-label={`View ${certification.title} PDF`}
              >
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <h3 className="font-display mt-1.5 text-[22px] leading-[1.15] tracking-[-0.015em] text-[var(--ink)]">
              {certification.title}
            </h3>
            <p className="font-mono-label mt-1.5 text-[9px] text-[var(--muted)]">
              {certification.dateLabel}
              {certification.scoreLabel ? ` · ${certification.scoreLabel}` : ''}
              {certification.durationLabel ? ` · ${certification.durationLabel}` : ''}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-2">
            {certification.skillsDeveloped.map((skill) => (
              <span
                key={skill}
                className="rounded-[3px] border border-[var(--line-subtle)] bg-white/[0.02] px-2 py-0.5 text-[10.5px] text-[var(--muted)]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
