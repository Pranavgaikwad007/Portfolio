import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { useState } from 'react';
import { Reveal } from '../components/animations/Reveal';
import { EditorialLink } from '../components/shared/EditorialLink';
import { PageHeader } from '../components/shared/PageHeader';
import { profile, socials } from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ContactPage() {
  useDocumentTitle(
    `${profile.name} | Contact`,
    'Connect with Pranav Gaikwad via email, GitHub, LinkedIn, or Instagram.',
  );

  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-16 pb-12">
      <PageHeader
        index="08"
        label="Contact"
        rightMeta={profile.location}
        title={
          <>
            Have an Idea? <em className="serif-metallic">Let’s Make It Happen.</em>
          </>
        }
        description="I’m always open to connecting with people who enjoy building meaningful technology, exploring ideas, and collaborating on interesting projects."
      />

      <Reveal>
        <section
          aria-label="Direct email"
          className="border border-[var(--line)] bg-[var(--surface)] p-8 sm:p-12"
        >
          <p className="font-mono-label text-[10px] text-[var(--accent)]">Direct Email</p>
          <a
            href={`mailto:${profile.email}`}
            className="font-display mt-3 inline-flex items-center gap-3 break-all text-[clamp(26px,4.5vw,56px)] leading-[1.08] tracking-[-0.03em] text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
          >
            <Mail
              className="hidden h-8 w-8 shrink-0 text-[var(--accent)] sm:block"
              aria-hidden="true"
            />
            <span>{profile.email}</span>
          </a>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <EditorialLink
              label="Open in email client"
              href={`mailto:${profile.email}`}
              variant="pill"
            />
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy email address"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] px-5 py-3 text-[12.5px] text-[var(--ink-soft)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>Copied {profile.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>
        </section>
      </Reveal>

      <section aria-label="Social profiles" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {socials.map((s, idx) => (
          <Reveal key={s.id} delay={idx * 0.05}>
            <a
              href={s.url}
              target={s.external ? '_blank' : undefined}
              rel={s.external ? 'noreferrer' : undefined}
              className="group flex h-full flex-col justify-between border border-[var(--line)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--accent)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-label text-[10px] text-[var(--accent)]">{s.label}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-6 break-all text-sm text-[var(--ink)]">{s.handle}</p>
            </a>
          </Reveal>
        ))}
      </section>

      <section className="flex flex-col justify-between gap-6 border-t border-[var(--line)] pt-10 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-2xl text-[var(--ink)]">Sanitized Public Resume</p>
          <p className="mt-1 text-xs text-[var(--muted)]">{profile.resume.editionNote}</p>
        </div>
        <EditorialLink
          label="Download Resume (PDF)"
          href={profile.resume.publicPdf}
          external
          variant="pill"
        />
      </section>
    </div>
  );
}
