import { motion } from 'motion/react';
import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useMotionPreference } from '../../context/MotionContext';
import { Navbar } from '../navigation/Navbar';
import { MotionToggle } from '../shared/MotionToggle';
import { MusicToggle } from '../shared/MusicToggle';
import { ScrollProgress } from '../shared/ScrollProgress';
import { Footer } from './Footer';

export function AppLayout() {
  const { pathname } = useLocation();
  const { enabled } = useMotionPreference();
  const isHome = pathname === '/';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[var(--accent-ink)]"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <main
        id="main-content"
        className={
          isHome
            ? 'relative'
            : 'mx-auto min-h-[70vh] max-w-[var(--container-max)] px-[var(--gutter)] pb-24 pt-28 sm:pb-20 sm:pt-32'
        }
      >
        <motion.div
          key={pathname}
          initial={enabled && !isHome ? { opacity: 0, y: 14 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: enabled ? 0.48 : 0, ease: [0.22, 1, 0.36, 1] }}
          className="motion-reveal"
        >
          <Outlet />
        </motion.div>
      </main>
      <Footer />
      <div className="fixed bottom-[max(0.875rem,env(safe-area-inset-bottom))] right-3.5 z-40 flex items-center gap-1.5 sm:bottom-5 sm:right-5 sm:gap-2">
        <MusicToggle />
        <MotionToggle />
      </div>
    </div>
  );
}
