import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, type ReactNode } from 'react';

interface ScrollChapterProps {
  children: ReactNode;
  className?: string;
}

/**
 * Restrained GPU-composited scroll-linked editorial transition.
 * Connects consecutive homepage chapters smoothly without scroll-jacking,
 * pinning, or hiding content on reduced-motion / Motion OFF states.
 */
export function ScrollChapter({ children, className = '' }: ScrollChapterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start 0.35'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [28, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.988, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.45, 1], [0.72, 0.94, 1]);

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
