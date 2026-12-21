import { getPortfolioStats } from '../../data';
import { Reveal } from '../animations/Reveal';
import { Container } from '../shared/Container';

interface StatItem {
  value: string;
  suffix?: string;
  label: string;
  sub: string;
}

export function ProofStrip() {
  const stats = getPortfolioStats();

  const items: StatItem[] = [
    {
      value: `${stats.totalUniqueCertificates}`,
      suffix: '+',
      label: 'Verified certificates',
      sub: 'DEDUPLICATED ARCHIVE',
    },
    {
      value: '18th',
      label: 'National finalist rank',
      sub: 'CODERSINPUNE · 1,052 TEAMS',
    },
    {
      value: `${stats.totalProjects}`,
      suffix: '+',
      label: 'Approved projects',
      sub: `${stats.liveDemosCount} LIVE DEPLOYMENTS`,
    },
    {
      value: `${stats.totalHackathons}`,
      suffix: '+',
      label: 'Hackathons & datathons',
      sub: `${stats.totalCertifications} COURSE CERTIFICATIONS`,
    },
  ];

  return (
    <section
      aria-label="Portfolio highlights"
      className="border-y border-[var(--line)] bg-[#101010]/90"
    >
      <Container>
        <div className="grid grid-cols-2 gap-x-8 gap-y-8 py-9 md:grid-cols-4 md:gap-x-10">
          {items.map((item, idx) => (
            <Reveal key={item.label} delay={idx * 0.08} y={24} scale={0.96}>
              <div className="space-y-1">
                <p className="font-display inline-flex items-baseline text-[clamp(32px,3.2vw,46px)] leading-none tracking-[-0.03em] text-[var(--ink)] tabular-nums">
                  <span>{item.value}</span>
                  {item.suffix && (
                    <span
                      aria-hidden="true"
                      className="ml-[0.03em] text-[0.76em] leading-none text-[var(--accent)]"
                    >
                      {item.suffix}
                    </span>
                  )}
                </p>
                <p className="text-[12.5px] font-medium text-[var(--ink-soft)]">{item.label}</p>
                <p className="font-mono-label text-[9px] text-[var(--muted)]">{item.sub}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
