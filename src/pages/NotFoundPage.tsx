import { EditorialLink } from '../components/shared/EditorialLink';
import { PageHeader } from '../components/shared/PageHeader';
import { profile } from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle(
    `404 — Page Not Found | ${profile.name}`,
    'The requested route could not be found in this portfolio.',
    { noIndex: true },
  );

  return (
    <div className="space-y-12 pb-12">
      <PageHeader
        index="404"
        label="Route Not Found"
        rightMeta="MISSING PAGE"
        title={
          <>
            Page <em className="serif-metallic">not found.</em>
          </>
        }
        description="The address you opened doesn’t match any route in this portfolio. Head back home or explore the verified project archive."
      >
        <div className="flex flex-wrap items-center gap-5">
          <EditorialLink label="Return Home" to="/" variant="pill" />
          <EditorialLink label="Explore Projects" to="/projects" />
          <EditorialLink label="View Achievements" to="/achievements" />
        </div>
      </PageHeader>
    </div>
  );
}
