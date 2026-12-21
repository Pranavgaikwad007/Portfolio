import { RotateCcw, Search, X } from 'lucide-react';
import { getOrganizationById } from '../../data';
import type { OrganizationAffiliation } from '../../data/affiliations';

interface FilterPillProps {
  label: string;
  count?: number;
  active: boolean;
  onClick: () => void;
}

export function FilterPill({ label, count, active, onClick }: FilterPillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[12px] transition-all duration-200 active:scale-[0.96] ${
        active
          ? 'border-[var(--accent)] bg-[var(--accent)] font-medium text-[var(--accent-ink)] shadow-[0_0_20px_-6px_rgba(255,140,89,0.55)]'
          : 'border-[var(--line)] bg-[var(--surface)] text-[var(--ink-soft)] hover:border-[var(--line-strong)] hover:bg-white/[0.03] hover:text-[var(--ink)]'
      }`}
    >
      <span>{label}</span>
      {typeof count === 'number' && (
        <span
          className={`font-mono-label text-[9.5px] ${
            active ? 'text-[var(--accent-ink)]/80' : 'text-[var(--muted)]'
          }`}
        >
          {count}
        </span>
      )}
    </button>
  );
}

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  ariaLabel: string;
}

export function SearchBar({ value, onChange, placeholder, ariaLabel }: SearchBarProps) {
  return (
    <div className="relative flex-1 min-w-[220px]">
      <Search
        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]"
        aria-hidden="true"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="w-full rounded-full border border-[var(--line)] bg-[var(--surface)] py-2.5 pl-10 pr-9 text-[13px] text-[var(--ink)] placeholder:text-[var(--muted)]/80 focus:border-[var(--accent)] focus:outline-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--ink)]"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

interface EmptyStateProps {
  title: string;
  description: string;
  onReset?: () => void;
  resetLabel?: string;
}

export function EmptyState({
  title,
  description,
  onReset,
  resetLabel = 'Reset filters',
}: EmptyStateProps) {
  return (
    <div
      role="status"
      className="flex flex-col items-center justify-center border border-dashed border-[var(--line-strong)] bg-[var(--surface)] px-6 py-16 text-center"
    >
      <p className="font-display text-3xl text-[var(--ink)]">{title}</p>
      <p className="mt-2 max-w-md text-sm text-[var(--muted)]">{description}</p>
      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] px-4 py-2 text-xs text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{resetLabel}</span>
        </button>
      )}
    </div>
  );
}

interface AffiliationListProps {
  affiliations: OrganizationAffiliation[];
  compact?: boolean;
}

export function AffiliationList({ affiliations, compact = false }: AffiliationListProps) {
  const grouped = new Map<string, string[]>();
  for (const item of affiliations) {
    const org = getOrganizationById(item.organizationId);
    const name = compact
      ? (org?.shortName ?? org?.name ?? item.organizationId)
      : (org?.name ?? item.organizationId);
    const existing = grouped.get(item.relationship) ?? [];
    existing.push(name);
    grouped.set(item.relationship, existing);
  }

  return (
    <dl className="space-y-1.5 text-[11.5px]">
      {Array.from(grouped.entries()).map(([relationship, names]) => (
        <div key={relationship} className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <dt className="font-mono-label text-[8.5px] text-[var(--muted)]">{relationship}:</dt>
          <dd className="text-[var(--ink-soft)]">{names.join(' · ')}</dd>
        </div>
      ))}
    </dl>
  );
}
