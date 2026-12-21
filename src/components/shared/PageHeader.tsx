import type { ReactNode } from 'react';
import { TextReveal } from '../animations/TextReveal';

interface PageHeaderProps {
  index: string;
  label: string;
  rightMeta?: string;
  title: ReactNode;
  description?: string;
  children?: ReactNode;
}

export function PageHeader({
  index,
  label,
  rightMeta,
  title,
  description,
  children,
}: PageHeaderProps) {
  return (
    <header className="border-b border-[var(--line)] pb-12 sm:pb-16">
      <div className="mb-8 flex items-center justify-between gap-4 border-t border-[var(--line)] pt-5">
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
      </div>

      <TextReveal immediate y={28}>
        <h1 className="font-display max-w-5xl pr-1 text-[clamp(38px,6.2vw,90px)] leading-[1.04] tracking-[-0.032em] text-[var(--ink)]">
          {title}
        </h1>
      </TextReveal>

      {description && (
        <TextReveal immediate delay={0.08}>
          <p className="mt-6 max-w-2xl text-[15px] leading-[1.75] text-[var(--muted)] sm:text-[16px]">
            {description}
          </p>
        </TextReveal>
      )}

      {children && <div className="mt-8">{children}</div>}
    </header>
  );
}
