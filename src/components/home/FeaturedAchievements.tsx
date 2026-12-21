import { achievements, certifications, getPortfolioStats } from '../../data';
import { FeaturedAchievement } from '../achievements/FeaturedAchievement';
import { Reveal } from '../animations/Reveal';
import { Container } from '../shared/Container';
import { EditorialLink } from '../shared/EditorialLink';
import { SectionHeading } from '../shared/SectionHeading';

export function FeaturedAchievements() {
  const stats = getPortfolioStats();

  const codersInPune = achievements.find((a) => a.slug === 'codersinpune-hackathon-2026');
  const astraLogo = achievements.find((a) => a.slug === 'astra-logo-competition-winner-2025');
  const isroBah = achievements.find((a) => a.slug === 'isro-bharatiya-antariksh-hackathon-2026');
  // Explicitly preserve NASSCOM Digital 101's certification category while highlighting it.
  const nasscomGold = certifications.find((c) => c.slug === 'nasscom-digital-101-gold-2026');

  return (
    <section
      id="achievements"
      aria-label="Featured achievements"
      className="border-t border-[var(--line)] py-[var(--section-py)]"
    >
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="04"
            label="Recognition"
            rightMeta={`${stats.totalUniqueCertificates} UNIQUE CERTIFICATES`}
            title={
              <>
                Proof of work,{' '}
                <em className="serif-metallic block sm:inline">earned along the way.</em>
              </>
            }
            description="Selected highlights from national hackathons, design competitions, and verified assessments — displayed with sanitized original certificates."
          />
          <Reveal delay={0.18} y={18} className="shrink-0 lg:pb-2">
            <EditorialLink
              label={`View All Achievements (${stats.totalAchievements})`}
              to="/achievements"
              variant="pill"
            />
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {codersInPune && (
            <FeaturedAchievement
              title={codersInPune.title}
              categoryLabel="Hackathon"
              recognition={codersInPune.recognition}
              dateLabel={`${codersInPune.dateLabel} · ${codersInPune.team ?? ''}`}
              detail={codersInPune.summary}
              organizationIds={codersInPune.organizationIds}
              certificate={codersInPune.certificate}
              delay={0}
            />
          )}
          {astraLogo && (
            <FeaturedAchievement
              title={astraLogo.title}
              categoryLabel="Competition"
              recognition={astraLogo.recognition}
              dateLabel={astraLogo.dateLabel}
              detail={astraLogo.summary}
              organizationIds={astraLogo.organizationIds}
              certificate={astraLogo.certificate}
              delay={0.06}
            />
          )}
          {isroBah && (
            <FeaturedAchievement
              title={isroBah.title}
              categoryLabel="Hackathon"
              recognition={isroBah.recognition}
              dateLabel={isroBah.dateLabel}
              detail={isroBah.summary}
              organizationIds={isroBah.organizationIds}
              certificate={isroBah.certificate}
              delay={0.1}
            />
          )}
          {nasscomGold && (
            <FeaturedAchievement
              title={`NASSCOM ${nasscomGold.title}`}
              categoryLabel="Certification Highlight"
              recognition={nasscomGold.scoreLabel ?? 'Gold Category'}
              dateLabel={`${nasscomGold.dateLabel} · Course Assessment`}
              detail="Cleared the FutureSkills Prime / NASSCOM IT-ITeS SSC national assessment in the Gold Category (87.00% overall)."
              organizationIds={[nasscomGold.issuerId, ...nasscomGold.partnerOrganizationIds]}
              certificate={nasscomGold.certificate}
              delay={0.14}
            />
          )}
        </div>
      </Container>
    </section>
  );
}
