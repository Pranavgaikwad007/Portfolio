import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useMotionPreference } from '../../context/MotionContext';
import { profile } from '../../data';

const SESSION_KEY = 'pg-intro-seen';
const CURTAIN_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

/**
 * Brief (~1.15s) one-time editorial opening sequence on initial session visit to '/'.
 * Automatically skipped for returning visitors in the same session, internal route
 * navigation, and whenever Motion is OFF or prefers-reduced-motion is active.
 */
export function IntroOverlay({ onRevealStart }: { onRevealStart?: () => void }) {
  const { enabled } = useMotionPreference();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !enabled) return false;
    try {
      return window.sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!enabled) {
      setVisible(false);
      onRevealStart?.();
      return;
    }
    if (!visible) {
      onRevealStart?.();
      return;
    }

    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage access errors
    }

    // Signal hero portrait to start unfolding right before the curtain lifts
    const revealTimer = window.setTimeout(() => onRevealStart?.(), 650);
    const hideTimer = window.setTimeout(() => setVisible(false), 980);

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(hideTimer);
    };
  }, [enabled, visible, onRevealStart]);

  if (!enabled) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="editorial-intro"
          aria-hidden="true"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.62, ease: CURTAIN_EASE }}
          className="pointer-events-none fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#030303] px-6"
        >
          {/* Subtle vertical hairline framing */}
          <div
            className="hero-grid-overlay pointer-events-none absolute inset-0 opacity-20"
            aria-hidden="true"
          />

          <div className="relative flex flex-col items-center text-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono-label mb-3 text-[9.5px] tracking-[0.28em] text-[var(--accent)]"
            >
              Portfolio · 2025–2029
            </motion.p>

            <div className="overflow-hidden py-1">
              <motion.p
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.56, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[clamp(38px,6vw,74px)] leading-none tracking-[-0.04em] text-[var(--ink)]"
              >
                {profile.name.split(' ')[0]}{' '}
                <em className="serif-metallic">{profile.name.split(' ').slice(1).join(' ')}</em>
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.2 }}
              className="mt-6 h-[1px] w-[min(220px,62vw)] overflow-hidden bg-white/10"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.72, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-[var(--accent)]"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              transition={{ duration: 0.4, delay: 0.28 }}
              className="font-mono-label mt-4 text-[8.5px] tracking-[0.24em] text-[var(--muted)]"
            >
              {profile.tagline}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
