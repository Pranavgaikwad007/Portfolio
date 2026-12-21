import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { useMotionPreference } from '../../context/MotionContext';
import { TextReveal } from '../animations/TextReveal';

interface SectionHeadingProps {
  index: string;
  label: string;
  rightMeta?: string;
  title: ReactNode;
  description?: string;
  className?: string;
}

export function SectionHeading({
  index,
  label,
  rightMeta,
  title,
  description,
  className = '',
}: SectionHeadingProps) {
  const { enabled } = useMotionPreference();

  return (
    <div className={className}>
      <div className="relative mb-10 pt-5">
        <motion.div
          aria-hidden="true"
          initial={enabled ? { scaleX: 0 } : false}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: enabled ? 0.85 : 0, ease: [0.22, 1, 0.36, 1] }}
          className="motion-line absolute inset-x-0 top-0 h-[1px] origin-left bg-[var(--line)]"
        />
        <motion.div
          initial={enabled ? { opacity: 0, y: 10 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{
            duration: enabled ? 0.6 : 0,
            delay: enabled ? 0.1 : 0,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="motion-reveal flex items-center justify-between gap-4"
        >
          <div className="font-mono-label flex items-center gap-2.5 text-[10px] text-[var(--muted)] sm:text-[11px]">
            <span className="inline-block h-1.5 w-1.5 bg-[var(--accent)]" aria-hidden="true" />
            <span>
              {index} / {label}
            </span>
          </div>
          {rightMeta && (
            <span className="font-mono-label hidden text-[10px] text-[var(--muted)] sm:inline">
              {rightMeta}
            </span>
          )}
        </motion.div>
      </div>
      <div className="max-w-4xl min-w-0">
        <TextReveal delay={0.08} y={30}>
          <h2 className="font-display pr-1 text-[clamp(34px,4.5vw,70px)] leading-[1.09] tracking-[-0.032em] text-[var(--ink)]">
            {title}
          </h2>
        </TextReveal>
        {description && (
          <TextReveal delay={0.18} y={18}>
            <p className="mt-5 max-w-xl text-[15px] leading-[1.75] text-[var(--muted)]">
              {description}
            </p>
          </TextReveal>
        )}
      </div>
    </div>
  );
}
