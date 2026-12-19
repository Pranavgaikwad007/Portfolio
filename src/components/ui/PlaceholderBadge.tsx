import type { ReactNode } from 'react';

interface PlaceholderBadgeProps {
  children: ReactNode;
}

export function PlaceholderBadge({ children }: PlaceholderBadgeProps) {
  return (
    <span className="font-mono-label inline-flex items-center rounded-full border border-[var(--line)] bg-[var(--surface-elevated)] px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
      {children}
    </span>
  );
}
