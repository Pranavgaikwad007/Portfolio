import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useMotionPreference } from '../../context/MotionContext';
import { OptimizedImage } from '../shared/OptimizedImage';

interface ConstellationItem {
  id: 'github' | 'linkedin' | 'unstop' | 'chess';
  title: string;
  tag: string;
  caption: string;
  webp: string;
  avif: string;
  width: number;
  height: number;
  alt: string;
  /** Desktop constellation anchor & 3D depth styling */
  positionClass: string;
  depth: number;
  restRotate: number;
  floatAnim: string;
  aspectClass: string;
}

const CONSTELLATION_ITEMS: ConstellationItem[] = [
  {
    id: 'github',
    title: 'GitHub',
    tag: 'CODE',
    caption: 'Pranavgaikwad007 · 11 repositories & open-source builds',
    webp: '/assets/profiles/github-profile.webp',
    avif: '/assets/profiles/github-profile.avif',
    width: 1024,
    height: 490,
    alt: 'GitHub profile screenshot of Pranavgaikwad007 showing developer banner and repositories',
    positionClass: 'left-[2%] top-[3%] w-[47%] z-20',
    depth: 1.35,
    restRotate: -3,
    floatAnim: 'constellation-float-a',
    aspectClass: 'aspect-[1024/490]',
  },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    tag: 'NETWORK',
    caption: 'CSE (AI/ML) @ MITAOE · AlgoVeda Club · 223 connections',
    webp: '/assets/profiles/linkedin-profile.webp',
    avif: '/assets/profiles/linkedin-profile.avif',
    width: 990,
    height: 607,
    alt: 'LinkedIn profile screenshot of Pranav Gaikwad showing MIT Academy of Engineering education',
    positionClass: 'right-[2%] top-[4%] w-[45%] z-10',
    depth: 0.9,
    restRotate: 3.5,
    floatAnim: 'constellation-float-b',
    aspectClass: 'aspect-[990/607]',
  },
  {
    id: 'unstop',
    title: 'Unstop',
    tag: 'ARENA',
    caption: 'Hackathons, Zen with ten badge & 90-day activity streaks (sanitized)',
    webp: '/assets/profiles/unstop-profile.webp',
    avif: '/assets/profiles/unstop-profile.avif',
    width: 1024,
    height: 435,
    alt: 'Sanitized Unstop profile screenshot of Pranav Gaikwad showing badges and activity streak heatmap',
    positionClass: 'left-[3%] bottom-[4%] w-[46%] z-10',
    depth: 0.78,
    restRotate: 2.2,
    floatAnim: 'constellation-float-c',
    aspectClass: 'aspect-[1024/435]',
  },
  {
    id: 'chess',
    title: 'Chess.com',
    tag: 'FOCUS',
    caption: 'PranavGaikwaddon · 58-day streak · Rapid, Blitz & Bullet',
    webp: '/assets/profiles/chess-profile.webp',
    avif: '/assets/profiles/chess-profile.avif',
    width: 1024,
    height: 535,
    alt: 'Chess.com profile screenshot of PranavGaikwaddon showing ratings and 58-day streak',
    positionClass: 'right-[2%] bottom-[4%] w-[45%] z-20',
    depth: 1.25,
    restRotate: -2.4,
    floatAnim: 'constellation-float-d',
    aspectClass: 'aspect-[1024/535]',
  },
];

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ImageConstellation({ phase, label }: { phase: number; label: string }) {
  const { enabled } = useMotionPreference();
  const stageRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [activeId, setActiveId] = useState<ConstellationItem['id'] | null>(null);
  const [hoveredId, setHoveredId] = useState<ConstellationItem['id'] | null>(null);

  const activeIndex = CONSTELLATION_ITEMS.findIndex((i) => i.id === activeId);
  const activeItem = activeIndex >= 0 ? CONSTELLATION_ITEMS[activeIndex] : null;

  // Spring-smoothed normalized pointer values (-1..1) for fluid 3D tilt & parallax
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 130, damping: 20, mass: 0.45 });
  const smoothY = useSpring(rawY, { stiffness: 130, damping: 20, mass: 0.45 });

  const stageRotateY = useTransform(smoothX, [-1, 1], [-8, 8]);
  const stageRotateX = useTransform(smoothY, [-1, 1], [6, -6]);

  // Pause gentle floating keyframes when scrolled outside the viewport
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((e) => e.isIntersecting));
      },
      { threshold: 0.08 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Escape closes focused card
  useEffect(() => {
    if (!activeId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveId(null);
      if (e.key === 'ArrowRight') {
        const next = (activeIndex + 1) % CONSTELLATION_ITEMS.length;
        setActiveId(CONSTELLATION_ITEMS[next]!.id);
      }
      if (e.key === 'ArrowLeft') {
        const prev = (activeIndex - 1 + CONSTELLATION_ITEMS.length) % CONSTELLATION_ITEMS.length;
        setActiveId(CONSTELLATION_ITEMS[prev]!.id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeId, activeIndex]);

  const activeOrbit = phase % CONSTELLATION_ITEMS.length;

  return (
    <div
      ref={stageRef}
      data-inview={inView ? 'true' : 'false'}
      onPointerMove={(e) => {
        if (!enabled || e.pointerType !== 'mouse' || activeId) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width;
        const ny = (e.clientY - rect.top) / rect.height;
        rawX.set((nx - 0.5) * 2);
        rawY.set((ny - 0.5) * 2);
        e.currentTarget.style.setProperty('--cx', `${nx * 100}%`);
        e.currentTarget.style.setProperty('--cy', `${ny * 100}%`);
      }}
      onPointerLeave={() => {
        rawX.set(0);
        rawY.set(0);
      }}
      className="constellation-stage relative overflow-hidden border border-[var(--line)] bg-[var(--surface)] px-4 pb-4 pt-3.5 sm:px-5 sm:pb-5"
    >
      {/* Top header */}
      <div className="relative z-30 mb-3 flex items-center justify-between gap-2 text-[9px] text-[var(--muted)]">
        <span className="font-mono-label tracking-[0.2em]">Digital Constellation · 3D</span>
        <span className="font-mono-label text-[var(--accent)]">
          0{phase + 1} / {label}
        </span>
      </div>

      {/* Desktop 3D floating stage */}
      <div
        className="relative hidden h-[332px] w-full sm:block lg:h-[348px]"
        style={{ perspective: '1100px' }}
      >
        <motion.div
          style={
            enabled && !activeId
              ? {
                  rotateX: stageRotateX,
                  rotateY: stageRotateY,
                  transformStyle: 'preserve-3d',
                }
              : { transformStyle: 'preserve-3d' }
          }
          className="relative h-full w-full"
        >
          {CONSTELLATION_ITEMS.map((item, idx) => {
            const isHovered = hoveredId === item.id;
            const isHighlighted = !activeId && idx === activeOrbit && !hoveredId;
            const isDimmed = Boolean(activeId && activeId !== item.id);

            return (
              <ConstellationCard
                key={item.id}
                item={item}
                enabled={enabled}
                inView={inView && !activeId}
                smoothX={smoothX}
                smoothY={smoothY}
                isHovered={isHovered}
                isHighlighted={isHighlighted}
                isDimmed={isDimmed}
                onHoverStart={() => setHoveredId(item.id)}
                onHoverEnd={() => setHoveredId((prev) => (prev === item.id ? null : prev))}
                onSelect={() => setActiveId(item.id)}
              />
            );
          })}
        </motion.div>
      </div>

      {/* Mobile clean 2x2 responsive grid (no excessive overlap, touch-friendly) */}
      <div className="grid grid-cols-2 gap-3 sm:hidden">
        {CONSTELLATION_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveId(item.id)}
            aria-label={`Inspect ${item.title} screenshot`}
            className="group overflow-hidden rounded-lg border border-[var(--line)] bg-[#070707] text-left transition-all duration-200 active:scale-[0.97]"
          >
            <div className="flex items-center justify-between border-b border-[var(--line-subtle)] px-2 py-1">
              <span className="font-mono-label text-[7.5px] text-[var(--ink-soft)]">
                {item.title}
              </span>
              <span className="h-1 w-1 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            </div>
            <div className={`relative w-full overflow-hidden bg-[#050505] ${item.aspectClass}`}>
              <OptimizedImage
                avif={item.avif}
                webp={item.webp}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </button>
        ))}
      </div>

      {/* Interactive click-to-focus spotlight view inside the box */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            key="constellation-focus"
            role="dialog"
            aria-modal="false"
            aria-label={`Focused preview: ${activeItem.title}`}
            initial={enabled ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            exit={enabled ? { opacity: 0 } : undefined}
            transition={{ duration: enabled ? 0.24 : 0 }}
            className="absolute inset-0 z-40 flex flex-col justify-between bg-[#050505]/92 p-4 backdrop-blur-md"
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveId(null);
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="font-mono-label text-[8.5px] text-[var(--accent)]">
                  {activeItem.tag} · {activeIndex + 1} / {CONSTELLATION_ITEMS.length}
                </p>
                <p className="font-display truncate text-xl leading-tight text-[var(--ink)]">
                  {activeItem.title}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    const prev =
                      (activeIndex - 1 + CONSTELLATION_ITEMS.length) % CONSTELLATION_ITEMS.length;
                    setActiveId(CONSTELLATION_ITEMS[prev]!.id);
                  }}
                  aria-label="Previous screenshot"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--line-strong)] bg-[#0e0e0e] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const next = (activeIndex + 1) % CONSTELLATION_ITEMS.length;
                    setActiveId(CONSTELLATION_ITEMS[next]!.id);
                  }}
                  aria-label="Next screenshot"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--line-strong)] bg-[#0e0e0e] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveId(null)}
                  aria-label="Close preview"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--line-strong)] bg-[#141414] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <motion.div
              key={activeItem.id}
              initial={enabled ? { opacity: 0, scale: 0.92, y: 12 } : false}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={enabled ? { opacity: 0, scale: 0.95 } : undefined}
              transition={{ duration: enabled ? 0.32 : 0, ease: EDITORIAL_EASE }}
              className="relative my-auto flex max-h-[260px] w-full items-center justify-center overflow-hidden rounded-lg border border-[var(--line-strong)] bg-[#080808] p-1.5 shadow-2xl"
            >
              <OptimizedImage
                avif={activeItem.avif}
                webp={activeItem.webp}
                alt={activeItem.alt}
                width={activeItem.width}
                height={activeItem.height}
                className="max-h-[244px] w-auto rounded object-contain"
              />
            </motion.div>

            <p className="truncate text-center text-[11px] text-[var(--muted)]">
              {activeItem.caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom meta bar */}
      <div className="relative z-30 mt-3 flex items-center justify-between border-t border-[var(--line-subtle)] pt-3">
        <p className="font-mono-label text-[9px] tracking-[0.26em] text-[var(--muted)]">{label}</p>
        <p className="font-mono-label text-[8px] text-[var(--muted)]/85">
          <span className="hidden sm:inline">
            {enabled ? 'Hover to tilt · Click any card' : 'Click any card to inspect'}
          </span>
          <span className="sm:hidden">Tap any card to inspect</span>
        </p>
      </div>
    </div>
  );
}

interface CardProps {
  item: ConstellationItem;
  enabled: boolean;
  inView: boolean;
  smoothX: ReturnType<typeof useSpring>;
  smoothY: ReturnType<typeof useSpring>;
  isHovered: boolean;
  isHighlighted: boolean;
  isDimmed: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onSelect: () => void;
}

function ConstellationCard({
  item,
  enabled,
  inView,
  smoothX,
  smoothY,
  isHovered,
  isHighlighted,
  isDimmed,
  onHoverStart,
  onHoverEnd,
  onSelect,
}: CardProps) {
  const px = useTransform(smoothX, [-1, 1], [-14 * item.depth, 14 * item.depth]);
  const py = useTransform(smoothY, [-1, 1], [-10 * item.depth, 10 * item.depth]);
  const cardTiltY = useTransform(smoothX, [-1, 1], [-5 * item.depth, 5 * item.depth]);
  const cardTiltX = useTransform(smoothY, [-1, 1], [4 * item.depth, -4 * item.depth]);

  return (
    <motion.div
      style={
        enabled
          ? {
              x: px,
              y: py,
              rotateX: cardTiltX,
              rotateY: cardTiltY,
              translateZ: Math.round((item.depth - 0.7) * 52),
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      className={`constellation-card-wrap absolute ${item.positionClass} will-change-transform ${
        isHovered ? '!z-30' : ''
      }`}
    >
      <div
        className={enabled && inView && !isHovered ? item.floatAnim : ''}
        style={{
          transform: `rotate(${isHovered ? 0 : item.restRotate}deg)`,
          transition: 'transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <button
          type="button"
          onClick={onSelect}
          onMouseEnter={onHoverStart}
          onMouseLeave={onHoverEnd}
          onFocus={onHoverStart}
          onBlur={onHoverEnd}
          aria-label={`Inspect ${item.title} screenshot`}
          className={`group block w-full overflow-hidden rounded-xl border bg-[#070707]/95 text-left transition-all duration-300 ease-[var(--ease-editorial)] active:scale-[0.97] ${
            isHovered
              ? 'scale-[1.08] border-[var(--accent)]/80 shadow-[0_28px_60px_-16px_rgba(0,0,0,0.95),0_0_24px_-8px_rgba(255,140,89,0.45)]'
              : isHighlighted
                ? 'border-[var(--accent)]/45 shadow-[0_24px_48px_-18px_rgba(0,0,0,0.9),0_0_20px_-10px_rgba(255,140,89,0.28)]'
                : 'border-white/15 shadow-[0_20px_44px_-16px_rgba(0,0,0,0.88)]'
          } ${isDimmed ? 'scale-95 opacity-25' : 'opacity-100'}`}
        >
          <div className="flex items-center justify-between border-b border-white/10 bg-[#0d0d0d]/95 px-2.5 py-1.5">
            <span className="inline-flex items-center gap-1.5">
              <span
                className={`h-1.5 w-1.5 rounded-full transition-colors ${
                  isHovered || isHighlighted ? 'bg-[var(--accent)]' : 'bg-white/30'
                }`}
                aria-hidden="true"
              />
              <span className="font-mono-label text-[8px] text-[var(--ink-soft)]">
                {item.title}
              </span>
            </span>
            <span className="font-mono-label text-[7px] text-[var(--muted)]">{item.tag}</span>
          </div>
          <div className={`relative w-full overflow-hidden bg-[#050505] ${item.aspectClass}`}>
            <OptimizedImage
              avif={item.avif}
              webp={item.webp}
              alt={item.alt}
              width={item.width}
              height={item.height}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:scale-[1.03]"
            />
          </div>
        </button>
      </div>
    </motion.div>
  );
}
