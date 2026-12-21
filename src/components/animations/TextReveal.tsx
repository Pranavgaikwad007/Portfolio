import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { useMotionPreference } from '../../context/MotionContext';

interface TextRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
  y?: number;
}

export function TextReveal({
  children,
  delay = 0,
  className = '',
  immediate = false,
  y = 24,
}: TextRevealProps) {
  const { enabled } = useMotionPreference();

  if (immediate) {
    return (
      <motion.div
        initial={enabled ? { opacity: 0, y } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: enabled ? 0.82 : 0,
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
      initial={enabled ? { opacity: 0, y } : false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: enabled ? 0.8 : 0,
        delay: enabled ? delay : 0,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`motion-reveal ${className}`}
    >
      {children}
    </motion.div>
  );
}
