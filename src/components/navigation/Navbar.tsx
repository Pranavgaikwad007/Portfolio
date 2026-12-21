import { motion } from 'motion/react';
import { ArrowUpRight, Menu } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useMotionPreference } from '../../context/MotionContext';
import { profile } from '../../data';
import { MobileMenu, type NavDestination } from './MobileMenu';

const ALL_ROUTES: NavDestination[] = [
  { to: '/', label: 'Home', index: '01' },
  { to: '/about', label: 'About', index: '02' },
  { to: '/projects', label: 'Projects', index: '03' },
  { to: '/achievements', label: 'Achievements', index: '04' },
  { to: '/certifications', label: 'Certifications', index: '05' },
  { to: '/experience', label: 'Experience', index: '06' },
  { to: '/skills', label: 'Skills', index: '07' },
  { to: '/contact', label: 'Contact', index: '08' },
];

const PRIMARY_LINKS = [
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/certifications', label: 'Certifications' },
  { to: '/experience', label: 'Experience' },
  { to: '/skills', label: 'Skills' },
];

export function Navbar() {
  const { enabled } = useMotionPreference();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const lastScrollY = useRef(0);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (menuOpen || y < 120) {
        setHidden(false);
      } else if (y > lastScrollY.current + 12) {
        setHidden(true);
      } else if (y < lastScrollY.current - 8) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={enabled ? { opacity: 0, y: -14 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: enabled ? 0.65 : 0, ease: [0.22, 1, 0.36, 1] }}
        className={`motion-reveal fixed left-4 right-4 top-4 z-40 mx-auto max-w-[var(--nav-max)] transition-transform duration-300 ease-[var(--ease-editorial)] sm:left-8 sm:right-8 ${
          hidden ? '-translate-y-[calc(100%+24px)]' : 'translate-y-0'
        }`}
      >
        <div className="glass-nav relative flex h-[64px] items-center justify-between gap-4 rounded-[22px] pl-5 pr-3 sm:h-[68px] sm:pl-7 sm:pr-4">
          <Link
            to="/"
            className="font-display shrink-0 text-[24px] leading-none tracking-[-0.025em] text-[var(--ink)] transition-colors hover:text-[var(--accent)] active:scale-[0.98] sm:text-[26px]"
          >
            {profile.name}
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {PRIMARY_LINKS.map((link) => {
              const isActive =
                pathname === link.to || (link.to !== '/' && pathname.startsWith(`${link.to}/`));
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={`relative rounded-[10px] px-3 py-2 text-[12px] tracking-[0.01em] transition-colors active:scale-[0.97] ${
                    isActive
                      ? 'text-[var(--accent)]'
                      : 'text-[var(--ink-soft)] hover:bg-[#e9e3d5]/8 hover:text-[#fff5e5]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      aria-hidden="true"
                      transition={{ duration: enabled ? 0.32 : 0, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 rounded-[10px] border border-[var(--accent)]/25 bg-[#e9e3d5]/10"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className="glass-nav-cta hidden items-center gap-2 rounded-[13px] px-4 py-2.5 text-[12px] font-medium active:scale-[0.97] sm:inline-flex"
            >
              <span>Let’s talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-label="Open menu"
              className="inline-flex h-10 items-center gap-2 rounded-[13px] border border-[var(--line-strong)] bg-[#0d0d0d]/70 px-3 text-[12px] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.96] lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono-label text-[10px]">Menu</span>
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        items={ALL_ROUTES}
        returnFocusRef={menuBtnRef}
      />
    </>
  );
}
