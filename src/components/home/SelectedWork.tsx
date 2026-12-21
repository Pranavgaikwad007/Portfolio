import { getPortfolioStats, projects } from '../../data';
import { Reveal } from '../animations/Reveal';
import { FeaturedProject } from '../projects/FeaturedProject';
import { Container } from '../shared/Container';
import { EditorialLink } from '../shared/EditorialLink';
import { SectionHeading } from '../shared/SectionHeading';

const FEATURED_SLUGS = ['pramaansetu', 'superrr-selector', 'continuum', 'proof'] as const;

export function SelectedWork() {
  const stats = getPortfolioStats();
  const featured = FEATURED_SLUGS.map((slug) => projects.find((p) => p.slug === slug)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p),
  );

  return (
    <section id="work" aria-label="Selected projects" className="py-[var(--section-py)]">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="03"
            label="Selected Work"
            rightMeta={`${stats.totalProjects} APPROVED PROJECTS`}
            title={
              <>
                Ideas are a start.{' '}
                <em className="serif-metallic block sm:inline">This is the work.</em>
              </>
            }
            description="Four featured builds presented equally across blockchain verification, ML sports analytics, agentic AI workflows, and developer assessment tooling."
          />
          <Reveal delay={0.18} y={18} className="shrink-0 lg:pb-2">
            <EditorialLink
              label={`View All Projects (${stats.totalProjects})`}
              to="/projects"
              variant="pill"
            />
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featured.map((project, idx) => (
            <FeaturedProject key={project.slug} project={project} delay={idx * 0.09} />
          ))}
        </div>
      </Container>
    </section>
  );
}
