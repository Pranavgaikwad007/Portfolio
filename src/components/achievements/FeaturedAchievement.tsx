import { ArrowUpRight } from 'lucide-react';
import { getOrganizationById } from '../../data';
import type { AssetFormatSet } from '../../types/portfolio';
import { Reveal } from '../animations/Reveal';
import { updateSpotlight } from '../projects/FeaturedProject';
import { OptimizedImage } from '../shared/OptimizedImage';

interface FeaturedAchievementProps {
  title: string;
  categoryLabel: string;
  recognition: string;
  dateLabel: string;
  detail?: string;
  organizationIds: string[];
  certificate: AssetFormatSet;
  redacted?: boolean;
  delay?: number;
}

export function FeaturedAchievement({
  title,
  categoryLabel,
  recognition,
  dateLabel,
  detail,
  organizationIds,
  certificate,
  redacted = false,
  delay = 0,
}: FeaturedAchievementProps) {
  return (
    <Reveal delay={delay} className="h-full min-w-0">
      <article
        onPointerMove={updateSpotlight}
        className="spotlight-card group flex h-full flex-col overflow-hidden border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--accent)]/40"
      >
        <a
          href={certificate.pdf}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open sanitized certificate PDF for ${title}`}
          className="relative block overflow-hidden border-b border-[var(--line)] bg-[#060606]"
        >
          <OptimizedImage
            avif={certificate.avif}
            webp={certificate.webp}
            alt={`Sanitized certificate preview for ${title}`}
            width={certificate.width}
            height={certificate.height}
            loading="lazy"
            className="aspect-[16/11] w-full object-contain p-3 transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:scale-[1.02]"
          />
          <span className="font-mono-label absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-[var(--line-strong)] bg-[#030303]/85 px-2.5 py-1 text-[8.5px] text-[var(--ink-soft)] backdrop-blur-md">
            <span>{categoryLabel}</span>
            <ArrowUpRight className="h-2.5 w-2.5 text-[var(--accent)]" aria-hidden="true" />
          </span>
        </a>

        <div className="flex flex-1 flex-col justify-between gap-4 p-6">
          <div className="space-y-2">
            <p className="font-mono-label text-[9.5px] text-[var(--accent)]">{recognition}</p>
            <h3 className="font-display text-[clamp(24px,2.2vw,32px)] leading-[1.12] tracking-[-0.02em] text-[var(--ink)]">
              {title}
            </h3>
            <p className="font-mono-label text-[9.5px] text-[var(--muted)]">{dateLabel}</p>
            {detail && (
              <p className="pt-1 text-[13px] leading-[1.65] text-[var(--muted)]">{detail}</p>
            )}
          </div>

          <div className="space-y-2 border-t border-[var(--line-subtle)] pt-4">
            <div className="flex flex-wrap gap-1.5">
              {organizationIds.map((orgId) => {
                const org = getOrganizationById(orgId);
                return (
                  <span
                    key={orgId}
                    className="rounded-[3px] border border-[var(--line)] px-2 py-0.5 text-[10.5px] text-[var(--muted)]"
                  >
                    {org?.shortName ?? org?.name ?? orgId}
                  </span>
                );
              })}
            </div>
            {redacted && (
              <p className="font-mono-label text-[8.5px] text-[var(--muted)]">
                Public sanitized copy
              </p>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
