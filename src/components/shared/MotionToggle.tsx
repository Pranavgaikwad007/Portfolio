import { Pause, Play } from 'lucide-react';
import { useMotionPreference } from '../../context/MotionContext';

export function MotionToggle() {
  const { enabled, toggle } = useMotionPreference();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={!enabled}
      aria-label={enabled ? 'Turn motion off' : 'Turn motion on'}
      className="font-mono-label fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-[3px] border border-[var(--line)] bg-[#0e0e0e]/90 px-3 py-2 text-[9px] tracking-[0.14em] text-[var(--ink-soft)] backdrop-blur-md transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
    >
      {enabled ? (
        <Pause className="h-2.5 w-2.5 text-[var(--accent)]" aria-hidden="true" />
      ) : (
        <Play className="h-2.5 w-2.5 text-[var(--muted)]" aria-hidden="true" />
      )}
      <span>{enabled ? 'Motion on' : 'Motion off'}</span>
    </button>
  );
}
