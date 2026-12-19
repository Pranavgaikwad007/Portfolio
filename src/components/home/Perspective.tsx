import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '../animations/Reveal';
import { Container } from '../shared/Container';
import { EditorialLink } from '../shared/EditorialLink';
import { SectionHeading } from '../shared/SectionHeading';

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

function DotMatrixVisual({ phase }: { phase: number }) {
  const cols = 22;
  const rows = 9;
  const dots: Array<{ x: number; y: number; o: number }> = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const wave =
        Math.sin((c / cols) * Math.PI * 2 + phase * 1.1) * (10 + phase * 2) +
        Math.cos((r / rows) * Math.PI * 1.6 + phase * 0.6) * 5;
      const opacity = 0.14 + (r / rows) * 0.32 + (Math.sin(c * 0.6 + phase) + 1) * 0.12;
      dots.push({
        x: 16 + c * 17,
        y: 28 + r * 14 + wave,
        o: Math.min(0.85, opacity),
      });
    }
  }
  return (
    <svg
      viewBox="0 0 400 176"
      className="h-auto w-full opacity-90"
      aria-hidden="true"
      focusable="false"
    >
      {dots.map((d, i) => (
        <circle
          key={i}
          cx={d.x}
          cy={d.y}
          r={d.o > 0.56 ? 1.55 : 1.05}
          fill={d.o > 0.64 ? '#ff8c59' : '#f1eee8'}
          fillOpacity={d.o}
        />
      ))}
    </svg>
  );
}

export function Perspective() {
  const [activeId, setActiveId] = useState<PerspectiveTab['id']>('build');
  const activeIndex = TABS.findIndex((t) => t.id === activeId);
  const active = TABS[activeIndex] ?? TABS[0]!;

  return (
    <section id="about" aria-label="About and perspective" className="py-[var(--section-py)]">
      <Container>
        <SectionHeading
          index="02"
          label="Perspective"
          rightMeta="ABOUT & APPROACH"
          title={
            <>
              Curiosity is where it begins.{' '}
              <em className="serif-metallic block sm:inline">Building is where it becomes real.</em>
            </>
          }
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Left column echoing reference dot lattice + interactive perspective tabs */}
          <Reveal>
            <div className="space-y-6">
              <div className="overflow-hidden border border-[var(--line)] bg-[var(--surface)] px-4 py-6 sm:px-6">
                <DotMatrixVisual phase={activeIndex} />
                <p className="font-mono-label mt-4 text-center text-[9px] tracking-[0.26em] text-[var(--muted)]">
                  {active.meta}
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Choose a perspective"
                className="grid grid-cols-3 border border-[var(--line)]"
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
                      className={`group flex items-center justify-between border-r border-[var(--line)] px-4 py-3.5 text-left text-[12.5px] transition-colors last:border-r-0 ${
                        selected
                          ? 'bg-[var(--ink)] font-medium text-[var(--bg)]'
                          : 'bg-transparent text-[var(--ink-soft)] hover:bg-white/[0.04]'
                      }`}
                    >
                      <span>{tab.label}</span>
                      <ArrowUpRight
                        className={`h-3 w-3 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          selected ? 'text-[var(--bg)]' : 'text-[var(--muted)]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              <div className="min-h-[126px] pt-1">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-3"
                  >
                    <h3 className="font-display text-[clamp(28px,2.8vw,38px)] leading-[1.1] tracking-[-0.025em] text-[var(--ink)]">
                      {active.headline}
                    </h3>
                    <p className="max-w-lg text-[13.5px] leading-[1.75] text-[var(--muted)]">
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

          {/* Right column editorial prose */}
          <Reveal delay={0.12}>
            <div className="flex h-full flex-col justify-between gap-8 lg:pl-6">
              <div className="space-y-5">
                <p className="text-[18px] leading-[1.55] tracking-[-0.01em] text-[var(--ink)] sm:text-[21px]">
                  I’m Pranav Gaikwad, a second-year Computer Science and Engineering student
                  specializing in Artificial Intelligence and Machine Learning at MIT Academy of
                  Engineering, Pune.
                </p>
                <p className="text-[14.5px] leading-[1.8] text-[var(--muted)]">
                  I enjoy turning ideas into practical digital solutions through artificial
                  intelligence, full-stack development and creative problem-solving.
                </p>
                <p className="text-[14.5px] leading-[1.8] text-[var(--muted)]">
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
