import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { useMotionPreference } from '../../context/MotionContext';
import { profile, socials } from '../../data';

export interface NavDestination {
  to: string;
  label: string;
  index: string;
}

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  items: NavDestination[];
  returnFocusRef?: React.RefObject<HTMLButtonElement | null>;
}

export function MobileMenu({ open, onClose, items, returnFocusRef }: MobileMenuProps) {
  const { enabled } = useMotionPreference();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const triggerEl = returnFocusRef?.current ?? null;
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      triggerEl?.focus();
    };
  }, [open, onClose, returnFocusRef]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
          initial={enabled ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          exit={enabled ? { opacity: 0 } : undefined}
          transition={{ duration: enabled ? 0.24 : 0, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#030303]/96 px-[var(--gutter)] py-6 backdrop-blur-2xl"
        >
          <div className="flex items-center justify-between border-b border-[var(--line)] pb-5">
            <span className="font-display text-2xl tracking-[-0.02em] text-[var(--ink)]">
              {profile.name}
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="glass-nav-cta inline-flex h-10 w-10 items-center justify-center rounded-xl"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Full navigation" className="my-auto py-8">
            <ul className="grid gap-1 sm:grid-cols-2 sm:gap-x-10">
              {items.map((item, idx) => (
                <motion.li
                  key={item.to}
                  initial={enabled ? { opacity: 0, y: 14 } : false}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: enabled ? 0.36 : 0,
                    delay: enabled ? idx * 0.035 : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `group flex items-baseline justify-between border-b border-[var(--line-subtle)] py-3.5 transition-colors ${
                        isActive
                          ? 'text-[var(--accent)]'
                          : 'text-[var(--ink)] hover:text-[var(--accent)]'
                      }`
                    }
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono-label text-[10px] text-[var(--muted)]">
                        {item.index}
                      </span>
                      <span className="font-display text-3xl tracking-[-0.02em] sm:text-4xl">
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </NavLink>
                </motion.li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-5 text-xs text-[var(--muted)]">
            <span className="font-mono-label text-[10px]">{profile.location}</span>
            <div className="flex flex-wrap gap-5">
              {socials
                .filter((s) => s.id !== 'email')
                .map((s) => (
                  <a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[var(--accent)]"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
