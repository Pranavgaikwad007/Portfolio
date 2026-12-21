import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useMotionPreference } from '../../context/MotionContext';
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

const COLS = 24;
const ROWS = 9;
const W = 440;
const H = 196;

/**
 * Living, pointer-responsive wave field rendered on a lightweight HTML5 Canvas.
 * Runs ONLY while visible in the viewport and Motion is ON; renders a crisp
 * static wave immediately when Motion is OFF or prefers-reduced-motion is active.
 */
function InteractiveWaveField({ phase, label }: { phase: number; label: string }) {
  const { enabled } = useMotionPreference();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });
  const targetPhaseRef = useRef(phase);
  const smoothPhaseRef = useRef(phase);
  const inViewRef = useRef(true);

  useEffect(() => {
    targetPhaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const draw = (timeSec: number) => {
      smoothPhaseRef.current += (targetPhaseRef.current - smoothPhaseRef.current) * 0.08;
      const p = smoothPhaseRef.current;
      ctx.clearRect(0, 0, W, H);

      // Subtle ambient glow following pointer or slow horizontal drift
      const gx = pointerRef.current.active
        ? pointerRef.current.x * W
        : W * (0.5 + Math.sin(timeSec * 0.35 + p) * 0.22);
      const gy = pointerRef.current.active ? pointerRef.current.y * H : H * 0.52;
      const grad = ctx.createRadialGradient(gx, gy, 8, gx, gy, 165);
      grad.addColorStop(0, 'rgba(255, 140, 89, 0.14)');
      grad.addColorStop(0.55, 'rgba(255, 140, 89, 0.04)');
      grad.addColorStop(1, 'rgba(3, 3, 3, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      const mx = pointerRef.current.x * W;
      const my = pointerRef.current.y * H;

      for (let r = 0; r < ROWS; r++) {
        const rn = r / (ROWS - 1);
        for (let c = 0; c < COLS; c++) {
          const cn = c / (COLS - 1);
          const baseX = 24 + cn * (W - 48);
          const wave1 = Math.sin(cn * Math.PI * 2.2 - timeSec * 1.15 + p * 1.45) * (10 + p * 1.8);
          const wave2 = Math.cos(rn * Math.PI * 1.8 + timeSec * 0.75 + cn * 2.2) * 5.5;
          let x = baseX;
          let y = 30 + rn * (H - 60) + wave1 + wave2;

          // Subtle pointer ripple on desktop
          let boost = 0;
          if (pointerRef.current.active) {
            const dx = x - mx;
            const dy = y - my;
            const dist = Math.hypot(dx, dy);
            if (dist < 110) {
              const force = (1 - dist / 110) ** 2;
              y -= force * 14;
              x += (dx / (dist + 1)) * force * 4;
              boost = force;
            }
          }

          const crest = (Math.sin(cn * Math.PI * 2.2 - timeSec * 1.15 + p * 1.45) + 1) * 0.5;
          const depth = 0.16 + rn * 0.36 + crest * 0.24 + boost * 0.35;
          const opacity = Math.min(0.95, depth);
          const radius = 1.0 + crest * 0.65 + rn * 0.4 + boost * 1.25;
          const isAccent = boost > 0.28 || (crest > 0.86 && rn > 0.55);

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle = isAccent
            ? `rgba(255, 140, 89, ${Math.min(0.95, opacity + 0.1)})`
            : `rgba(241, 238, 232, ${opacity})`;
          ctx.fill();
        }
      }
    };

    if (!enabled) {
      draw(0.8);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        inViewRef.current = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.05 },
    );
    observer.observe(canvas);

    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      if (inViewRef.current) {
        draw((now - start) / 1000);
      }
      rafId = window.requestAnimationFrame(tick);
    };
    draw(0.8);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [enabled]);

  return (
    <div
      className="spotlight-card relative overflow-hidden border border-[var(--line)] bg-[var(--surface)] px-4 pb-5 pt-4 sm:px-6"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const rx = (e.clientX - rect.left) / rect.width;
        const ry = (e.clientY - rect.top) / rect.height;
        pointerRef.current = { x: rx, y: ry, active: true };
        e.currentTarget.style.setProperty('--mx', `${rx * 100}%`);
        e.currentTarget.style.setProperty('--my', `${ry * 100}%`);
      }}
      onPointerLeave={() => {
        pointerRef.current.active = false;
      }}
    >
      <div className="mb-2 flex items-center justify-between text-[9px] text-[var(--muted)]">
        <span className="font-mono-label tracking-[0.2em]">Interactive Field</span>
        <span className="font-mono-label text-[var(--accent)]">
          0{phase + 1} / {label}
        </span>
      </div>
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        aria-hidden="true"
        className="block h-auto w-full"
      />
      <div className="mt-3 flex items-center justify-between border-t border-[var(--line-subtle)] pt-3">
        <p className="font-mono-label text-[9px] tracking-[0.26em] text-[var(--muted)]">{label}</p>
        <p className="font-mono-label hidden text-[8px] text-[var(--muted)]/80 sm:block">
          Move cursor to interact
        </p>
      </div>
    </div>
  );
}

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

        <div className="mt-10 grid min-w-0 gap-10 lg:mt-12 lg:grid-cols-[1.04fr_0.96fr] lg:items-start lg:gap-14">
          {/* Left column: living Structure wave visual + animated perspective tabs */}
          <Reveal className="min-w-0">
            <div className="space-y-5">
              <InteractiveWaveField phase={activeIndex} label={active.meta} />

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
