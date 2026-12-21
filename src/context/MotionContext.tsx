import { MotionConfig } from 'motion/react';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

interface MotionContextValue {
  enabled: boolean;
  setEnabled: (value: boolean) => void;
  toggle: () => void;
}

const MotionPreferenceContext = createContext<MotionContextValue>({
  enabled: true,
  setEnabled: () => {},
  toggle: () => {},
});

function getInitialMotionState(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const saved = window.localStorage.getItem('pg-motion');
    if (saved === 'on') return true;
    if (saved === 'off') return false;
  } catch {
    // Ignore storage access errors in private contexts
  }
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabledState] = useState<boolean>(getInitialMotionState);

  useEffect(() => {
    document.documentElement.setAttribute('data-motion', enabled ? 'on' : 'off');
    try {
      window.localStorage.setItem('pg-motion', enabled ? 'on' : 'off');
    } catch {
      // Ignore storage access errors
    }
  }, [enabled]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => {
      try {
        const saved = window.localStorage.getItem('pg-motion');
        if (saved === 'on' || saved === 'off') return;
      } catch {
        // Ignore storage access errors
      }
      setEnabledState(!event.matches);
    };
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const setEnabled = useCallback((value: boolean) => setEnabledState(value), []);
  const toggle = useCallback(() => setEnabledState((prev) => !prev), []);

  const value = useMemo(() => ({ enabled, setEnabled, toggle }), [enabled, setEnabled, toggle]);

  return (
    <MotionPreferenceContext.Provider value={value}>
      <MotionConfig reducedMotion={enabled ? 'never' : 'always'}>{children}</MotionConfig>
    </MotionPreferenceContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useMotionPreference() {
  return useContext(MotionPreferenceContext);
}
