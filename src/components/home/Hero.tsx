import { ArrowUpRight } from 'lucide-react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { useRef } from 'react';
import { useMotionPreference } from '../../context/MotionContext';
import { profile, socials } from '../../data';
import { TextReveal } from '../animations/TextReveal';
import { EditorialLink } from '../shared/EditorialLink';
import { OptimizedImage } from '../shared/OptimizedImage';

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const { enabled } = useMotionPreference();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Spring-smooth scroll progress for cinematic feel & to avoid WAAPI opacity snap-back.
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.3,
    restDelta: 0.001,
  });

  const portraitY = useTransform(smoothScroll, [0, 1], [0, 76]);
  const portraitScale = useTransform(smoothScroll, [0, 1], [1, 1.07]);
  const portraitOpacity = useTransform(smoothScroll, [0, 0.92, 1], [1, 0.3, 0.22]);

  const glowY = useTransform(smoothScroll, [0, 1], [0, 96]);
  const glowScale = useTransform(smoothScroll, [0, 1], [1, 1.14]);

  const copyY = useTransform(smoothScroll, [0, 1], [0, -48]);
  const copyOpacity = useTransform(smoothScroll, [0, 0.78, 1], [1, 0.16, 0.06]);

  const asideY = useTransform(smoothScroll, [0, 1], [0, -28]);
  const asideOpacity = useTransform(smoothScroll, [0, 0.65, 1], [1, 0.15, 0]);

  const [firstName, ...restName] = profile.name.split(' ');
  const lastName = restName.join(' ');

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label="Introduction"
      className="relative isolate flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[var(--bg)] px-[var(--gutter)] pb-7 pt-28 sm:pb-8 sm:pt-32"
    >
      {/* Subtle 6-column vertical hairline grid matching primary reference */}
      <div
        aria-hidden="true"
        className="hero-grid-overlay pointer-events-none absolute inset-0 -z-20"
      />

      {/* Ambient dark radial warmth behind portrait with gentle scroll drift */}
      <motion.div
        aria-hidden="true"
        initial={enabled ? { opacity: 0, scale: 0.94 } : false}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: enabled ? 1.35 : 0, ease: EDITORIAL_EASE }}
        style={enabled ? { y: glowY, scale: glowScale } : undefined}
        className="hero-parallax-layer pointer-events-none absolute inset-0 -z-20 will-change-transform"
      >
        <div
          className="h-full w-full"
          style={{
            background:
              'radial-gradient(ellipse 52% 46% at 50% 34%, rgba(255, 140, 89, 0.1), transparent 68%)',
          }}
        />
      </motion.div>

      {/* Outer scroll-linked parallax wrapper for portrait */}
      <motion.div
        style={
          enabled ? { y: portraitY, scale: portraitScale, opacity: portraitOpacity } : undefined
        }
        className="hero-parallax-layer pointer-events-none absolute inset-x-0 top-[11%] -z-10 flex justify-center will-change-transform sm:top-[6%] md:top-[5%]"
      >
        {/* Inner initial entrance animation — separated from scroll transforms so both play cleanly */}
        <motion.div
          initial={enabled ? { opacity: 0, y: 36, scale: 1.07 } : false}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: enabled ? 1.15 : 0, ease: EDITORIAL_EASE }}
          className="motion-reveal relative aspect-[4/3] w-[min(100vw,490px)] will-change-transform sm:w-[min(86vw,700px)] lg:w-[min(68vw,840px)]"
        >
          <OptimizedImage
            avif={profile.portrait.avif}
            webp={profile.portrait.webp}
            avifSrcSet={`${profile.portrait.avif640} 640w, ${profile.portrait.avif960} 960w, ${profile.portrait.avif} 1448w`}
            webpSrcSet={`${profile.portrait.webp640} 640w, ${profile.portrait.webp960} 960w, ${profile.portrait.webp} 1448w`}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 86vw, 840px"
            fallback={profile.portrait.fallbackJpg}
            alt={profile.portrait.alt}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="h-full w-full object-contain object-top"
          />
          <div aria-hidden="true" className="portrait-halftone absolute inset-0" />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 56% 58% at 50% 42%, transparent 48%, #030303 94%), linear-gradient(180deg, rgba(3,3,3,0.12) 0%, transparent 18%, transparent 58%, #030303 99%)',
            }}
          />
        </motion.div>
      </motion.div>

      {/* Top corner monospace micro-labels */}
      <motion.div
        initial={enabled ? { opacity: 0, y: -10 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: enabled ? 0.75 : 0,
          delay: enabled ? 0.14 : 0,
          ease: EDITORIAL_EASE,
        }}
        className="motion-reveal font-mono-label relative z-10 hidden items-center justify-between gap-4 text-[9px] text-[var(--muted)] sm:flex sm:text-[10px]"
      >
        <span className="inline-flex items-center gap-2">
          <span
            className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
            aria-hidden="true"
          />
          <span>Student. Engineer. Builder.</span>
        </span>
        <span>Pune, India · AI &amp; ML</span>
      </motion.div>

      {/* Left-edge vertical discipline callout (desktop) */}
      <motion.aside
        aria-hidden="true"
        initial={enabled ? { opacity: 0, x: -16 } : false}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          duration: enabled ? 0.85 : 0,
          delay: enabled ? 0.48 : 0,
          ease: EDITORIAL_EASE,
        }}
        style={enabled ? { y: asideY, opacity: asideOpacity } : undefined}
        className="hero-parallax-layer motion-reveal font-mono-label pointer-events-none absolute left-[var(--gutter)] top-[42%] z-10 hidden -translate-y-1/2 space-y-5 text-[9px] text-[var(--muted)] will-change-transform xl:block"
      >
        <p className="text-[var(--accent)]">01 / Presence</p>
        <p className="text-sm leading-none text-[var(--accent)]">+</p>
        <ul className="space-y-1.5 text-[8.5px] leading-relaxed tracking-[0.16em]">
          <li>Artificial Intelligence</li>
          <li>Full-Stack Systems</li>
          <li>Hackathon Builder</li>
        </ul>
      </motion.aside>

      {/* Main centered editorial wordmark + tagline + CTAs */}
      <motion.div
        style={enabled ? { y: copyY, opacity: copyOpacity } : undefined}
        className="hero-parallax-layer relative z-10 mx-auto mt-auto flex w-full max-w-5xl flex-col items-center pb-8 pt-[38svh] text-center will-change-transform sm:pb-10 sm:pt-[34vh]"
      >
        <TextReveal immediate delay={0.18} y={18}>
          <p className="font-mono-label mb-3 text-[9.5px] tracking-[0.2em] text-[var(--ink-soft)]/80 sm:text-[10px]">
            {profile.tagline}
          </p>
        </TextReveal>

        <TextReveal immediate delay={0.28} y={30}>
          <h1 className="font-display text-[clamp(58px,10.5vw,148px)] leading-[0.96] tracking-[-0.055em] text-[var(--ink)]">
            <span>{firstName}</span> <em className="serif-metallic pr-1">{lastName}</em>
          </h1>
        </TextReveal>

        <TextReveal immediate delay={0.42} y={20}>
          <p className="mt-5 max-w-lg text-[14px] leading-[1.7] text-[var(--muted-strong)] sm:text-[15.5px]">
            A second-year AI &amp; ML engineering student exploring the intersection of technology,
            creativity and real-world innovation.
          </p>
        </TextReveal>

        <TextReveal immediate delay={0.54} y={18}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-5 sm:gap-7">
            <EditorialLink label="Explore my work" href="#work" variant="pill" icon="down" />
            <EditorialLink
              label="Start a conversation"
              to="/contact"
              variant="underline"
              icon="up-right"
            />
          </div>
        </TextReveal>

        <TextReveal immediate delay={0.64} y={14}>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11.5px] text-[var(--muted)]">
            {socials
              .filter((s) => s.id !== 'email')
              .map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[var(--accent)]"
                >
                  <span>{s.label}</span>
                  <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
                </a>
              ))}
            <span className="text-[var(--line-strong)]" aria-hidden="true">
              /
            </span>
            <a
              href={profile.resume.publicPdf}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[var(--ink-soft)] transition-colors hover:text-[var(--accent)]"
            >
              <span>Resume PDF</span>
              <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
            </a>
          </div>
        </TextReveal>
      </motion.div>

      {/* Bottom reference-inspired scroll cue & metadata */}
      <motion.div
        initial={enabled ? { opacity: 0, y: 12 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: enabled ? 0.75 : 0,
          delay: enabled ? 0.74 : 0,
          ease: EDITORIAL_EASE,
        }}
        className="motion-reveal font-mono-label relative z-10 flex items-center justify-between gap-4 text-[9px] text-[var(--muted)] sm:pr-28 sm:text-[9.5px]"
      >
        <a
          href="#about"
          className="inline-flex items-center gap-3 transition-colors hover:text-[var(--ink)]"
        >
          <span
            aria-hidden="true"
            className="scroll-cue-line inline-block h-7 w-[1px]"
            style={{ background: 'linear-gradient(180deg, transparent, #ff8c59)' }}
          />
          <span>Scroll to discover ↓</span>
        </a>
        <span className="hidden md:inline">B.Tech CSE (AI/ML) · MITAOE Pune</span>
        <span className="hidden sm:inline">{profile.academicDuration}</span>
      </motion.div>
    </section>
  );
}
