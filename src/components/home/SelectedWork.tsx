import { getPortfolioStats, projects } from '../../data';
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
            description="Four highlighted builds spanning blockchain verification, ML sports analytics, agentic AI workflows, and developer assessment tooling."
          />
          <div className="shrink-0 lg:pb-2">
            <EditorialLink
              label={`View All Projects (${stats.totalProjects})`}
              to="/projects"
              variant="pill"
            />
          </div>
        </div>

        <div className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-2">
          {featured.map((project, idx) => (
            <FeaturedProject
              key={project.slug}
              project={project}
              wide={idx === 0}
              delay={idx * 0.06}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
