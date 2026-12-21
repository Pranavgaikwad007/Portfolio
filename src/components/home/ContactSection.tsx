import { Check, Copy } from 'lucide-react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { useMotionPreference } from '../../context/MotionContext';
import { profile } from '../../data';
import { Reveal } from '../animations/Reveal';
import { TextReveal } from '../animations/TextReveal';
import { Container } from '../shared/Container';
import { EditorialLink } from '../shared/EditorialLink';
import { SocialLinks } from '../shared/SocialLinks';

export function ContactSection() {
  const { enabled } = useMotionPreference();
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.3 });
  const glowY = useTransform(smooth, [0, 1], [-40, 40]);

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
      ref={sectionRef}
      id="contact"
      aria-label="Contact"
      className="relative overflow-hidden border-t border-[var(--line)] py-[clamp(88px,11vw,156px)]"
    >
      <motion.div
        aria-hidden="true"
        style={enabled ? { y: glowY } : undefined}
        className="hero-parallax-layer pointer-events-none absolute inset-0 -z-10 will-change-transform"
      >
        <div
          className="h-full w-full"
          style={{
            background:
              'radial-gradient(ellipse 46% 52% at 62% 52%, rgba(255, 140, 89, 0.08), transparent 70%)',
          }}
        />
      </motion.div>

      <Container>
        <Reveal y={14}>
          <div className="mb-12 flex items-center justify-between gap-4">
            <span className="font-mono-label inline-flex items-center gap-2.5 text-[10px] text-[var(--muted)]">
              <span className="inline-block h-1.5 w-1.5 bg-[var(--accent)]" aria-hidden="true" />
              <span>07 / The Next Chapter</span>
            </span>
            <span className="font-mono-label hidden text-[10px] text-[var(--muted)] sm:inline">
              Let’s make it matter
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.06} y={20}>
          <p className="font-mono-label mb-5 inline-flex items-center gap-2 text-[9.5px] text-[var(--muted)]">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
              aria-hidden="true"
            />
            <span>Open to meaningful collaborations</span>
          </p>
        </Reveal>

        <TextReveal delay={0.12} y={32}>
          <h2 className="font-display max-w-4xl text-[clamp(44px,7vw,96px)] leading-[0.98] tracking-[-0.045em] text-[var(--ink)]">
            Let’s build something <em className="serif-metallic block sm:inline">meaningful.</em>
          </h2>
        </TextReveal>

        <Reveal delay={0.2} y={24}>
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
