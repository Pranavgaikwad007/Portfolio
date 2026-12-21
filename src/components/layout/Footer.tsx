import { ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile } from '../../data';
import { Container } from '../shared/Container';
import { SocialLinks } from '../shared/SocialLinks';

const FOOTER_LINKS = [
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/certifications', label: 'Certifications' },
  { to: '/experience', label: 'Experience' },
  { to: '/skills', label: 'Skills' },
  { to: '/contact', label: 'Contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-[var(--line)] bg-[var(--bg)] pb-20 pt-14 sm:pb-10">
      <Container>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Link
              to="/"
              className="font-display inline-flex items-baseline text-[clamp(32px,4vw,52px)] leading-none tracking-[-0.03em] text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
            >
              <span>{profile.name}</span>
              <span className="ml-0.5 text-[var(--accent)]">.</span>
            </Link>
            <p className="mt-2.5 text-xs text-[var(--muted)]">{profile.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <SocialLinks includeEmail={false} />
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--ink)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <nav
          aria-label="Footer"
          className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[var(--muted)]"
        >
          {FOOTER_LINKS.map((link) => (
            <Link key={link.to} to={link.to} className="transition-colors hover:text-[var(--ink)]">
              {link.label}
            </Link>
          ))}
          <a
            href={profile.resume.publicPdf}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--accent)]"
          >
            Resume (PDF) ↗
          </a>
        </nav>

        <div className="font-mono-label mt-10 flex flex-col gap-3 border-t border-[var(--line)] pt-6 text-[9px] text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between sm:pr-56 sm:text-[10px]">
          <span>
            © {year} {profile.name}
          </span>
          <span>Built with intent. Always evolving.</span>
          <span>Pune, Maharashtra, India</span>
        </div>
      </Container>
    </footer>
  );
}
