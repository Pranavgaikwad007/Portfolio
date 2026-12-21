import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMotionPreference } from '../../context/MotionContext';
import { Reveal } from '../animations/Reveal';
import { Container } from '../shared/Container';
import { EditorialLink } from '../shared/EditorialLink';
import { SectionHeading } from '../shared/SectionHeading';
import { ImageConstellation } from './ImageConstellation';

interface PerspectiveTab {
  id: 'build' | 'compete' | 'organize';
  label: string;
  headline: string;
  copy: string;
  ctaLabel: string;
  ctaTo: string;
  meta: string;
}

const TABS: PerspectiveTab[] = [
  {
    id: 'build',
    label: 'Build',
    headline: 'Give an idea structure.',
    copy: 'Full-stack web apps, ML analytics pipelines, and privacy-first healthcare tools — built with clean architecture, honest evaluation, and working deployments.',
    ctaLabel: 'Explore projects',
    ctaTo: '/projects',
    meta: 'STRUCTURE',
  },
  {
    id: 'compete',
    label: 'Compete',
    headline: 'Ship under pressure.',
    copy: 'From national hackathons like CodersInPune (18th of 1,052 teams) and ISRO Bharatiya Antariksh Hackathon to campus competitions, rapid iteration sharpens real engineering instincts.',
    ctaLabel: 'View achievements',
    ctaTo: '/achievements',
    meta: 'MOMENTUM',
  },
  {
    id: 'organize',
    label: 'Organize',
    headline: 'Grow with a community.',
    copy: 'Core member of ASTRA Student Association, member of AlgoVeda MITAOE, and part of the AgentCraft 2026 organizing team — learning faster by building alongside peers.',
    ctaLabel: 'See experience',
    ctaTo: '/experience',
    meta: 'COMMUNITY',
  },
];

export function Perspective() {
  const { enabled } = useMotionPreference();
  const [activeId, setActiveId] = useState<PerspectiveTab['id']>('build');
  const activeIndex = TABS.findIndex((t) => t.id === activeId);
  const active = TABS[activeIndex] ?? TABS[0]!;

  return (
    <section id="about" aria-label="About and perspective" className="py-[clamp(64px,7.5vw,112px)]">
      <Container>
        <SectionHeading
          index="02"
          label="Perspective"
          rightMeta="ABOUT & APPROACH"
          title={
            <>
              Curiosity is where it begins.{' '}
              <em className="serif-metallic">Building is where it becomes real.</em>
            </>
          }
        />

        <div className="mt-10 grid min-w-0 gap-10 lg:mt-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-start lg:gap-14">
          {/* Left column: interactive 3D floating image constellation + animated perspective tabs */}
          <Reveal className="min-w-0">
            <div className="space-y-5">
              <ImageConstellation phase={activeIndex} label={active.meta} />

              <div
                role="tablist"
                aria-label="Choose a perspective"
                className="relative grid grid-cols-3 border border-[var(--line)] bg-[var(--surface)]"
              >
                {TABS.map((tab) => {
                  const selected = tab.id === active.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      onClick={() => setActiveId(tab.id)}
                      className={`group relative flex items-center justify-between border-r border-[var(--line)] px-3.5 py-3.5 text-left text-[12.5px] transition-colors last:border-r-0 active:scale-[0.985] sm:px-4 ${
                        selected
                          ? 'font-medium text-[var(--bg)]'
                          : 'bg-transparent text-[var(--ink-soft)] hover:bg-white/[0.04]'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="perspective-tab-active"
                          aria-hidden="true"
                          transition={{
                            duration: enabled ? 0.34 : 0,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="absolute inset-0 bg-[var(--ink)]"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                      <ArrowUpRight
                        className={`relative z-10 h-3 w-3 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                          selected ? 'text-[var(--bg)]' : 'text-[var(--muted)]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              <div className="min-h-[118px] pt-1">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={enabled ? { opacity: 0, y: 12 } : false}
                    animate={{ opacity: 1, y: 0 }}
                    exit={enabled ? { opacity: 0, y: -8 } : undefined}
                    transition={{ duration: enabled ? 0.28 : 0, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-2.5"
                  >
                    <h3 className="font-display text-[clamp(26px,2.5vw,36px)] leading-[1.1] tracking-[-0.025em] text-[var(--ink)]">
                      {active.headline}
                    </h3>
                    <p className="max-w-lg text-[13.5px] leading-[1.7] text-[var(--muted)]">
                      {active.copy}
                    </p>
                    <div className="pt-1">
                      <EditorialLink label={active.ctaLabel} to={active.ctaTo} />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>

          {/* Right column editorial prose — cleanly aligned with container edge */}
          <Reveal delay={0.12} className="min-w-0">
            <div className="flex h-full min-w-0 flex-col justify-between gap-7 border border-[var(--line-subtle)] bg-[var(--surface)]/55 p-6 sm:p-8 lg:p-9">
              <div className="space-y-4">
                <p className="font-mono-label text-[9.5px] text-[var(--accent)]">
                  Who I Am · Pune, India
                </p>
                <p className="text-[18px] leading-[1.52] tracking-[-0.01em] text-[var(--ink)] sm:text-[20px]">
                  I’m Pranav Gaikwad, a second-year Computer Science and Engineering student
                  specializing in Artificial Intelligence and Machine Learning at MIT Academy of
                  Engineering, Pune.
                </p>
                <p className="text-[14.5px] leading-[1.78] text-[var(--muted)]">
                  I enjoy turning ideas into practical digital solutions through artificial
                  intelligence, full-stack development and creative problem-solving.
                </p>
                <p className="text-[14.5px] leading-[1.78] text-[var(--muted)]">
                  From building healthcare platforms and intelligent applications to participating
                  in hackathons and collaborating with student communities, I am continuously
                  exploring what technology can make possible.
                </p>

                <div className="flex flex-wrap items-center gap-6 pt-3">
                  <EditorialLink label="About me" to="/about" />
                  <Link
                    to="/experience"
                    className="font-mono-label text-[10px] text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                  >
                    Cisco AI Intern · ASTRA · AlgoVeda ↗
                  </Link>
                </div>
              </div>

              <p className="font-mono-label flex flex-wrap gap-x-5 gap-y-2 border-t border-[var(--line)] pt-5 text-[9.5px] text-[var(--muted)]">
                <span>Engineering mind.</span>
                <span>Curiosity first.</span>
                <span>Always building.</span>
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
