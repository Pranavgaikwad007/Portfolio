import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { profile } from '../../data';
import { Reveal } from '../animations/Reveal';
import { Container } from '../shared/Container';
import { EditorialLink } from '../shared/EditorialLink';
import { SocialLinks } from '../shared/SocialLinks';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative overflow-hidden border-t border-[var(--line)] py-[clamp(88px,11vw,156px)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 46% 52% at 62% 52%, rgba(255, 140, 89, 0.06), transparent 70%)',
        }}
      />

      <Container>
        <div className="mb-12 flex items-center justify-between gap-4">
          <span className="font-mono-label inline-flex items-center gap-2.5 text-[10px] text-[var(--muted)]">
            <span className="inline-block h-1.5 w-1.5 bg-[var(--accent)]" aria-hidden="true" />
            <span>07 / The Next Chapter</span>
          </span>
          <span className="font-mono-label hidden text-[10px] text-[var(--muted)] sm:inline">
            Let’s make it matter
          </span>
        </div>

        <Reveal>
          <p className="font-mono-label mb-5 inline-flex items-center gap-2 text-[9.5px] text-[var(--muted)]">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
              aria-hidden="true"
            />
            <span>Open to meaningful collaborations</span>
          </p>

          <h2 className="font-display max-w-4xl text-[clamp(44px,7vw,96px)] leading-[0.98] tracking-[-0.045em] text-[var(--ink)]">
            Let’s build something <em className="serif-metallic block sm:inline">meaningful.</em>
          </h2>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <EditorialLink
              label="Say hello"
              href={`mailto:${profile.email}`}
              className="text-[18px] sm:text-[22px]"
            />
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--surface)] px-4 py-2.5 text-[12px] text-[var(--ink-soft)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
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

          <p className="mt-7 max-w-lg text-[14.5px] leading-[1.75] text-[var(--muted)]">
            I’m always interested in exploring new ideas, collaborating on meaningful projects and
            connecting with people who share a passion for technology and innovation.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-[var(--line-subtle)] pt-6">
            <SocialLinks size="md" />
            <a
              href={profile.resume.publicPdf}
              target="_blank"
              rel="noreferrer"
              className="font-mono-label text-[10px] text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
            >
              Sanitized Resume PDF ↗
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
