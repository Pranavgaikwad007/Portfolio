import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '../navigation/Navbar';
import { MotionToggle } from '../shared/MotionToggle';
import { ScrollProgress } from '../shared/ScrollProgress';
import { Footer } from './Footer';

export function AppLayout() {
  const { pathname } = useLocation();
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
            : 'mx-auto min-h-[70vh] max-w-[var(--container-max)] px-[var(--gutter)] pb-20 pt-32'
        }
      >
        <Outlet />
      </main>
      <Footer />
      <MotionToggle />
    </div>
  );
}
