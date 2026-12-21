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
      className="font-mono-label fixed bottom-[max(0.875rem,env(safe-area-inset-bottom))] right-3.5 z-40 inline-flex items-center gap-1.5 rounded-[3px] border border-[var(--line)] bg-[#0e0e0e]/92 px-2.5 py-1.5 text-[8.5px] tracking-[0.14em] text-[var(--ink-soft)] backdrop-blur-md transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)] sm:bottom-5 sm:right-5 sm:gap-2 sm:px-3 sm:py-2 sm:text-[9px]"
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
