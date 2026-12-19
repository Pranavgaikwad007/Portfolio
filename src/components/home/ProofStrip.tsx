import { getPortfolioStats } from '../../data';
import { Reveal } from '../animations/Reveal';
import { Container } from '../shared/Container';

export function ProofStrip() {
  const stats = getPortfolioStats();

  const items = [
    {
      value: `${stats.totalUniqueCertificates}`,
      label: 'Verified certificates',
      sub: 'Deduplicated archive',
    },
    {
      value: '18th',
      label: 'National finalist rank',
      sub: 'CodersInPune · 1,052 teams',
    },
    {
      value: `${stats.totalProjects}`,
      label: 'Approved projects',
      sub: `${stats.liveDemosCount} live deployments`,
    },
    {
      value: `${stats.totalHackathons}`,
      label: 'Hackathons & datathons',
      sub: `${stats.totalCertifications} course certifications`,
    },
  ];

  return (
    <section
      aria-label="Portfolio highlights"
      className="border-y border-[var(--line)] bg-[#101010]/90"
    >
      <Container>
        <Reveal>
          <div className="grid grid-cols-2 gap-x-8 gap-y-8 py-9 md:grid-cols-4 md:gap-x-10">
            {items.map((item) => (
              <div key={item.label} className="space-y-1">
                <p className="font-display text-[clamp(30px,3vw,42px)] leading-none tracking-[-0.03em] text-[var(--ink)]">
                  {item.value}
                </p>
                <p className="text-[12.5px] font-medium text-[var(--ink-soft)]">{item.label}</p>
                <p className="font-mono-label text-[9px] text-[var(--muted)]">{item.sub}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
