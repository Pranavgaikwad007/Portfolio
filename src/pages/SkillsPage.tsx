import { PlaceholderBadge } from '../components/ui/PlaceholderBadge';
import { profile, skillGroups } from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function SkillsPage() {
  useDocumentTitle(`Skills | ${profile.name}`);
  return (
    <div className="space-y-8">
      <PlaceholderBadge>Technical Skills · Placeholder Route</PlaceholderBadge>
      <h1 className="font-display text-5xl">Skills</h1>
      <div className="grid gap-5 md:grid-cols-2">
        {skillGroups.map((group) => (
          <section
            key={group.id}
            className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-6"
          >
            <h2 className="font-display text-2xl">{group.label}</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-[var(--line)] bg-[var(--surface-elevated)] px-3 py-1 text-xs text-[var(--ink)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
