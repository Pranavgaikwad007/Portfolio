import { Link, NavLink, Outlet } from 'react-router-dom';
import { profile, socials } from '../../data';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/certifications', label: 'Certifications' },
  { to: '/experience', label: 'Experience' },
  { to: '/skills', label: 'Skills' },
  { to: '/contact', label: 'Contact' },
];

export function SiteShell() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[#11100f]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <Link
            to="/"
            className="font-display text-2xl tracking-tight text-[var(--ink)] hover:text-[var(--accent)]"
          >
            {profile.name}
          </Link>
          <nav aria-label="Primary" className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-xs tracking-wide transition-colors ${
                    isActive
                      ? 'text-[var(--accent)] underline underline-offset-4'
                      : 'text-[var(--muted)] hover:text-[var(--ink)]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <Outlet />
      </main>

      <footer className="border-t border-[var(--line)] py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 text-xs text-[var(--muted)]">
          <span>
            © {new Date().getFullYear()} {profile.name} · Phase 0.1 Foundation Placeholder
          </span>
          <div className="flex flex-wrap gap-4">
            {socials.map((s) => (
              <a
                key={s.id}
                href={s.url}
                target={s.external ? '_blank' : undefined}
                rel={s.external ? 'noreferrer' : undefined}
                className="hover:text-[var(--accent)]"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
