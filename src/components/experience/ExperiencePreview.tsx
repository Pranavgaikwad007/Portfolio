import { experience } from '../../data';
import { Reveal } from '../animations/Reveal';
import { Container } from '../shared/Container';
import { EditorialLink } from '../shared/EditorialLink';
import { SectionHeading } from '../shared/SectionHeading';

export function ExperiencePreview() {
  return (
    <section
      id="experience"
      aria-label="Experience and leadership"
      className="py-[var(--section-py)]"
    >
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="06"
            label="Experience"
            rightMeta="INTERNSHIP & COMMUNITIES"
            title={
              <>
                Learning in public.{' '}
                <em className="serif-metallic block sm:inline">Building with teams.</em>
              </>
            }
          />
          <Reveal delay={0.18} y={18} className="shrink-0 lg:pb-2">
            <EditorialLink label="View full experience" to="/experience" />
          </Reveal>
        </div>

        <ol className="mt-14 divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {experience.map((entry, idx) => (
            <li key={entry.id}>
              <Reveal delay={idx * 0.05}>
                <div className="grid gap-4 py-7 md:grid-cols-[180px_1fr_auto] md:items-baseline md:gap-8">
                  <div className="font-mono-label text-[10px] text-[var(--accent)]">
                    {entry.period}
                  </div>
                  <div>
                    <h3 className="font-display text-[clamp(24px,2.4vw,32px)] leading-[1.12] tracking-[-0.02em] text-[var(--ink)]">
                      {entry.role}
                    </h3>
                    <p className="mt-1 text-[13px] text-[var(--ink-soft)]">
                      {entry.organizationName}
                    </p>
                    <p className="mt-2 max-w-2xl text-[13.5px] leading-[1.7] text-[var(--muted)]">
                      {entry.summary}
                    </p>
                  </div>
                  <span className="font-mono-label w-fit rounded-[3px] border border-[var(--line)] px-2.5 py-1 text-[9px] text-[var(--muted)]">
                    {entry.type}
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
