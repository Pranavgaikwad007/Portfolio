import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { useRef, type ReactNode } from 'react';
import { useMotionPreference } from '../../context/MotionContext';

interface ScrollChapterProps {
  children: ReactNode;
  className?: string;
  /** Optional scroll end offset so short bottom chapters finish cleanly at opacity 1. */
  endOffset?: 'start 50%' | 'start 66%' | 'start 76%';
}

/**
 * Spring-smoothed GPU-composited scroll-linked editorial transition.
 * Connects consecutive homepage chapters fluidly without scroll-jacking,
 * pinning, or hiding content on reduced-motion / Motion OFF states.
 */
export function ScrollChapter({
  children,
  className = '',
  endOffset = 'start 50%',
}: ScrollChapterProps) {
  const { enabled } = useMotionPreference();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 96%', endOffset],
  });

  // useSpring smooths scroll motion like inertial editorial scroll AND avoids WAAPI opacity snap-back.
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
    restDelta: 0.001,
  });

  const y = useTransform(smoothProgress, [0, 1], [52, 0]);
  const scale = useTransform(smoothProgress, [0, 1], [0.974, 1]);
  const opacity = useTransform(smoothProgress, [0, 0.55, 1], [0.26, 0.85, 1]);

  if (!enabled) {
    return <div className={`motion-chapter ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ y, scale, opacity }}
      className={`motion-chapter will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
