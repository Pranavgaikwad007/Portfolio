import { getOrganizationById } from '../../data';
import { Reveal } from '../animations/Reveal';
import { Container } from '../shared/Container';

const SHOWCASE_ORG_IDS = [
  'cisco-netacad',
  'anthropic',
  'ibm-skillsbuild',
  'isro',
  'nasscom',
  'ieee-wie',
  'india-ai',
  'aicte',
  'unstop',
  'hack2skill',
  'genai-works',
  'mitaoe',
] as const;

export function OrganizationShowcase() {
  const orgs = SHOWCASE_ORG_IDS.map((id) => getOrganizationById(id)).filter(
    (o): o is NonNullable<typeof o> => Boolean(o),
  );

  return (
    <section
      aria-label="Organizations behind my journey"
      className="border-y border-[var(--line)] bg-[#0b0b0b] py-16 sm:py-20"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono-label flex items-center gap-2 text-[10px] text-[var(--muted)]">
                <span className="inline-block h-1.5 w-1.5 bg-[var(--accent)]" aria-hidden="true" />
                <span>Ecosystem &amp; Partners</span>
              </p>
              <h2 className="font-display mt-3 text-[clamp(30px,3.6vw,48px)] leading-[1.08] tracking-[-0.03em] text-[var(--ink)]">
                Organizations Behind My Journey
              </h2>
            </div>
            <p className="max-w-md text-[13.5px] leading-[1.7] text-[var(--muted)]">
              Learning, competing and growing through technology-driven communities and
              opportunities — issuers, institutions, event organizers, and program partners.
            </p>
          </div>
        </Reveal>
      </Container>

      <div className="org-marquee relative mt-12 overflow-hidden border-y border-[var(--line-subtle)] py-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#0b0b0b] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#0b0b0b] to-transparent"
        />

        <div className="org-marquee-track items-center gap-12 px-6">
          {[...orgs, ...orgs].map((org, idx) => (
            <span
              key={`${org.id}-${idx}`}
              aria-hidden={idx >= orgs.length ? true : undefined}
              title={org.name}
              className="font-display whitespace-nowrap text-[clamp(22px,2vw,30px)] tracking-[-0.02em] text-[var(--ink-soft)]/70 transition-colors hover:text-[var(--ink)]"
            >
              {org.shortName ?? org.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
