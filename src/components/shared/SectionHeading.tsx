import type { ReactNode } from 'react';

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
  return (
    <div className={className}>
      <div className="mb-10 flex items-center justify-between gap-4 border-t border-[var(--line)] pt-5">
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
      <div className="max-w-4xl">
        <h2 className="font-display text-[clamp(38px,4.8vw,76px)] leading-[1.06] tracking-[-0.045em] text-[var(--ink)]">
          {title}
        </h2>
        {description && (
          <p className="mt-5 max-w-xl text-[15px] leading-[1.75] text-[var(--muted)]">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
