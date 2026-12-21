import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { useMotionPreference } from '../../context/MotionContext';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  scale?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  y = 32,
  scale = 0.985,
  className = '',
}: RevealProps) {
  const { enabled } = useMotionPreference();

  return (
    <motion.div
      initial={enabled ? { opacity: 0, y, scale } : false}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: enabled ? 0.78 : 0,
        delay: enabled ? delay : 0,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`motion-reveal ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface MaskRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}

/**
 * Editorial clip-path aperture reveal for screenshots, portraits, and feature frames.
 * Renders cleanly unmasked whenever Motion is OFF or prefers-reduced-motion is active.
 */
export function MaskReveal({
  children,
  delay = 0,
  className = '',
  immediate = false,
}: MaskRevealProps) {
  const { enabled } = useMotionPreference();

  if (immediate) {
    return (
      <motion.div
        initial={enabled ? { opacity: 0, clipPath: 'inset(10% 0% 10% 0%)', scale: 1.045 } : false}
        animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
        transition={{
          duration: enabled ? 0.88 : 0,
          delay: enabled ? delay : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`motion-reveal ${className}`}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={enabled ? { opacity: 0, clipPath: 'inset(12% 0% 0% 0%)', scale: 1.035 } : false}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: enabled ? 0.85 : 0,
        delay: enabled ? delay : 0,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`motion-reveal ${className}`}
    >
      {children}
    </motion.div>
  );
}
