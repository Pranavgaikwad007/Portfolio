import { ArrowUpRight } from 'lucide-react';
import { lazy, Suspense, useState } from 'react';
import { Reveal } from '../components/animations/Reveal';
import type { CertificateModalItem } from '../components/pdf/CertificatePDFViewer';
import { EditorialLink } from '../components/shared/EditorialLink';
import { PageHeader } from '../components/shared/PageHeader';
import { achievements, experience, profile } from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const CertificatePDFViewer = lazy(() =>
  import('../components/pdf/CertificatePDFViewer').then((m) => ({
    default: m.CertificatePDFViewer,
  })),
);

const EXPERIENCE_SKILLS: Record<string, string[]> = {
  'cisco-aicte-ai-internship': [
    'Artificial Intelligence',
    'Python',
    'Data Analytics',
    'Applied AI',
  ],
  'astra-core-member': ['Event Coordination', 'Community Building', 'Design'],
  'algoveda-member': ['Technical Community', 'Peer Learning'],
  'agentcraft-2026-organizer': ['Hackathon Organizing', 'Team Coordination'],
};

export function ExperiencePage() {
  useDocumentTitle(
    `${profile.name} | Experience`,
    'Verified virtual internship, student association involvement, club membership, and hackathon organizing experience of Pranav Gaikwad.',
  );
  const [modalItem, setModalItem] = useState<CertificateModalItem | null>(null);

  return (
    <div className="space-y-16 pb-8">
      <PageHeader
        index="06"
        label="Experience & Involvement"
        rightMeta="VERIFIED TIMELINE"
        title={
          <>
            Where Learning Meets <em className="serif-metallic">Real-World Experience.</em>
          </>
        }
        description="Distinguishing clearly between virtual internship completion, student association membership, technical clubs, and hackathon organizing involvement—grounded strictly in verified records."
      />

      {/* Editorial Vertical Timeline */}
      <section aria-label="Experience timeline" className="relative">
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-[7px] top-2 hidden w-[1px] bg-[var(--line)] md:left-[210px] md:block"
        />

        <ol className="space-y-10">
          {experience.map((entry, idx) => {
            const linkedAch = entry.relatedAchievementSlug
              ? achievements.find((a) => a.slug === entry.relatedAchievementSlug)
              : undefined;
            const tags = EXPERIENCE_SKILLS[entry.id] ?? [];

            return (
              <li key={entry.id} className="relative">
                <Reveal delay={idx * 0.06}>
                  <div className="grid gap-4 md:grid-cols-[190px_1fr] md:gap-12">
                    <div className="md:pt-1 md:text-right">
                      <p className="font-mono-label text-[10px] text-[var(--accent)]">
                        {entry.period}
                      </p>
                      <span className="font-mono-label mt-1.5 inline-block rounded-[3px] border border-[var(--line)] px-2 py-0.5 text-[8.5px] text-[var(--muted)]">
                        {entry.type}
                      </span>
                    </div>

                    <div className="relative border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[31px] top-7 hidden h-2.5 w-2.5 rounded-full border border-[var(--accent)] bg-[var(--bg)] md:block"
                      />

                      <div className="space-y-3">
                        <div>
                          <h2 className="font-display text-[clamp(28px,2.8vw,38px)] leading-[1.08] tracking-[-0.025em] text-[var(--ink)]">
                            {entry.role}
                          </h2>
                          <p className="mt-1 text-[14px] text-[var(--ink-soft)]">
                            {entry.organizationName}
                          </p>
                        </div>

                        <p className="text-[14px] leading-[1.75] text-[var(--muted)]">
                          {entry.summary}
                        </p>

                        <ul className="list-disc space-y-1.5 pl-5 text-[13.5px] leading-[1.65] text-[var(--muted)]">
                          {entry.highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>

                        {tags.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-2">
                            {tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-[3px] border border-[var(--line-subtle)] bg-white/[0.02] px-2.5 py-0.5 text-[11px] text-[var(--muted)]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}

                        {linkedAch && (
                          <div className="flex flex-wrap items-center gap-5 border-t border-[var(--line-subtle)] pt-4">
                            <button
                              type="button"
                              onClick={() =>
                                setModalItem({
                                  title: linkedAch.title,
                                  subtitle: `${linkedAch.recognition} · ${linkedAch.dateLabel}`,
                                  pdfUrl: linkedAch.certificate.pdf,
                                  previewWebp: linkedAch.certificate.webp,
                                  redactedNote: linkedAch.redactedFields?.length
                                    ? `Redacted: ${linkedAch.redactedFields.join(', ')}`
                                    : undefined,
                                })
                              }
                              className="inline-flex items-center gap-1.5 text-xs text-[var(--accent)] transition-colors hover:text-[var(--ink)]"
                            >
                              <span>View linked sanitized certificate</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span className="font-mono-label text-[9px] text-[var(--muted)]">
                              Counted once in the 28-certificate inventory
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-6 border-t border-[var(--line)] pt-10">
        <p className="max-w-xl text-sm text-[var(--muted)]">
          For the complete archive of hackathons, competitions, and the internship credential,
          explore the Achievements gallery.
        </p>
        <div className="flex flex-wrap gap-5">
          <EditorialLink label="View Achievements" to="/achievements" variant="pill" />
          <EditorialLink label="View Certifications" to="/certifications" />
        </div>
      </section>

      <Suspense fallback={null}>
        <CertificatePDFViewer item={modalItem} onClose={() => setModalItem(null)} />
      </Suspense>
    </div>
  );
}
