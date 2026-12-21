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
