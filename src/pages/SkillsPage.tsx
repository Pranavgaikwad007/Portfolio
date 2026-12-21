import { ArrowUpRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/animations/Reveal';
import { PageHeader } from '../components/shared/PageHeader';
import { profile, skillGroups } from '../data';
import { getSkillRelations } from '../data/selectors';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function SkillsPage() {
  useDocumentTitle(
    `${profile.name} | Technical Skills`,
    'Technical skills of Pranav Gaikwad mapped directly to verified projects, certifications, and practical experience—no fabricated proficiency scores.',
  );

  const [selectedSkill, setSelectedSkill] = useState<string>('Python');
  const relations = useMemo(() => getSkillRelations(selectedSkill), [selectedSkill]);
  const evidenceLookup = useMemo(() => {
    const map = new Map<string, boolean>();
    for (const group of skillGroups) {
      for (const skill of group.skills) {
        const rel = getSkillRelations(skill);
        map.set(
          skill,
          rel.projects.length > 0 || rel.certifications.length > 0 || rel.experience.length > 0,
        );
      }
    }
    return map;
  }, []);

  const linkedCount = useMemo(
    () => Array.from(evidenceLookup.values()).filter(Boolean).length,
    [evidenceLookup],
  );
  const totalSkills = evidenceLookup.size;

  return (
    <div className="space-y-14 pb-8">
      <PageHeader
        index="07"
        label="Technical Skills"
        rightMeta={`${linkedCount} OF ${totalSkills} DIRECTLY LINKED`}
        title={
          <>
            Tools I Use. Skills I Build.
            <br className="hidden sm:block" /> <em className="serif-metallic">Ideas I Explore.</em>
          </>
        }
        description="Select any skill below to inspect the exact verified projects, certifications, and experience records connected to it—or see where it comes from academic coursework and self-study."
      >
        <div className="flex flex-wrap items-center gap-5 text-[11px] text-[var(--muted)]">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            <span>Linked to project, certificate, or experience ({linkedCount})</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--muted)]/50" aria-hidden="true" />
            <span>Academic / self-study ({totalSkills - linkedCount})</span>
          </span>
        </div>
      </PageHeader>

      {/* Interactive Relationship Panel */}
      <section
        aria-label="Selected skill relationships"
        className="border border-[var(--line-strong)] bg-[var(--surface)] p-6 sm:p-8"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--line-subtle)] pb-5 md:flex-row md:items-end">
          <div>
            <p className="font-mono-label text-[9.5px] text-[var(--accent)]">Selected Skill</p>
            <h2 className="font-display mt-1 text-4xl text-[var(--ink)]">{selectedSkill}</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {relations.evidenceTags.map((tag) => (
              <span
                key={tag}
                className="font-mono-label rounded-full border border-[var(--line)] px-3 py-1 text-[9px] text-[var(--ink-soft)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div>
            <p className="font-mono-label mb-3 text-[9px] text-[var(--muted)]">
              Related Projects ({relations.projects.length})
            </p>
            {relations.projects.length === 0 ? (
              <p className="text-xs text-[var(--muted)]">
                No approved project record currently tags this skill directly.
              </p>
            ) : (
              <ul className="space-y-2 text-sm">
                {relations.projects.map((p) => (
                  <li key={p.slug}>
                    <Link
                      to={`/projects/${p.slug}`}
                      className="inline-flex items-center gap-1.5 text-[var(--ink-soft)] hover:text-[var(--accent)]"
                    >
                      <span>{p.title}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <p className="font-mono-label mb-3 text-[9px] text-[var(--muted)]">
              Related Certifications ({relations.certifications.length})
            </p>
            {relations.certifications.length === 0 ? (
              <p className="text-xs text-[var(--muted)]">
                No verified certificate currently lists this skill directly.
              </p>
            ) : (
              <ul className="space-y-2 text-sm">
                {relations.certifications.map((c) => (
                  <li key={c.id}>
                    <Link
                      to="/certifications"
                      className="text-[var(--ink-soft)] hover:text-[var(--accent)]"
                    >
                      {c.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <p className="font-mono-label mb-3 text-[9px] text-[var(--muted)]">
              Related Experience ({relations.experience.length})
            </p>
            {relations.experience.length === 0 ? (
              <p className="text-xs text-[var(--muted)]">
                Developed primarily through projects and self-directed study.
              </p>
            ) : (
              <ul className="space-y-2 text-sm">
                {relations.experience.map((e) => (
                  <li key={e.id}>
                    <Link
                      to="/experience"
                      className="text-[var(--ink-soft)] hover:text-[var(--accent)]"
                    >
                      {e.role} · {e.organizationName}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* Skill Categories Grid */}
      <section aria-label="Skill categories" className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((group, idx) => (
          <Reveal key={group.id} delay={idx * 0.05}>
            <div className="h-full border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-7">
              <div className="flex items-baseline justify-between gap-4 border-b border-[var(--line-subtle)] pb-4">
                <h2 className="font-display text-3xl text-[var(--ink)]">{group.label}</h2>
                <span className="font-mono-label text-[9.5px] text-[var(--muted)]">
                  {group.skills.length} skills
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const active = selectedSkill === skill;
                  const hasEvidence = evidenceLookup.get(skill) ?? false;
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => setSelectedSkill(skill)}
                      aria-pressed={active}
                      title={
                        hasEvidence
                          ? `${skill} — linked to verified portfolio evidence`
                          : `${skill} — academic coursework / self-study`
                      }
                      className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs transition-colors ${
                        active
                          ? 'border-[var(--accent)] bg-[var(--accent)] font-medium text-[var(--accent-ink)]'
                          : 'border-[var(--line)] bg-white/[0.02] text-[var(--ink-soft)] hover:border-[var(--accent)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${
                          active
                            ? 'bg-[var(--accent-ink)]'
                            : hasEvidence
                              ? 'bg-[var(--accent)]'
                              : 'bg-[var(--muted)]/45'
                        }`}
                      />
                      <span>{skill}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        ))}
      </section>
    </div>
  );
}
