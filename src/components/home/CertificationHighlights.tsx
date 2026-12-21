import { certifications, getPortfolioStats } from '../../data';
import { Reveal } from '../animations/Reveal';
import { CertificatePreview } from '../certificates/CertificatePreview';
import { Container } from '../shared/Container';
import { EditorialLink } from '../shared/EditorialLink';
import { SectionHeading } from '../shared/SectionHeading';

const HIGHLIGHT_SLUGS = [
  'cisco-intro-modern-ai-2026',
  'anthropic-claude-101-2026',
  'ibm-learn-javascript-2026',
  'nasscom-digital-101-gold-2026',
  'cii-applied-ml-ai-2026',
] as const;

export function CertificationHighlights() {
  const stats = getPortfolioStats();
  const highlights = HIGHLIGHT_SLUGS.map((slug) =>
    certifications.find((c) => c.slug === slug),
  ).filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <section
      id="certifications"
      aria-label="Certifications preview"
      className="py-[var(--section-py)]"
    >
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="05"
            label="Certifications"
            rightMeta={`${stats.totalCertifications} VERIFIED COURSES`}
            title={
              <>
                Structured learning,{' '}
                <em className="serif-metallic block sm:inline">verified in practice.</em>
              </>
            }
            description="Selected coursework and assessments from Cisco Networking Academy, Anthropic, IBM SkillsBuild, NASSCOM, and CII. Sensitive personal fields are permanently redacted on public copies."
          />
          <Reveal delay={0.18} y={18} className="shrink-0 lg:pb-2">
            <EditorialLink
              label={`View All Certifications (${stats.totalCertifications})`}
              to="/certifications"
              variant="pill"
            />
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((cert, idx) => (
            <CertificatePreview key={cert.id} certification={cert} delay={idx * 0.05} />
          ))}
        </div>
      </Container>
    </section>
  );
}
