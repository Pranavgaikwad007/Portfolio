import { Link } from 'react-router-dom';
import { PlaceholderBadge } from '../components/ui/PlaceholderBadge';
import { profile } from '../data';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle(`404 — Page Not Found | ${profile.name}`);
  return (
    <div className="space-y-4 py-12">
      <PlaceholderBadge>404 · Route Not Found</PlaceholderBadge>
      <h1 className="font-display text-6xl">Page not found.</h1>
      <p className="text-sm text-[var(--muted)]">
        The route you requested does not exist in this portfolio.
      </p>
      <Link to="/" className="inline-block text-sm text-[var(--accent)] underline">
        Return Home →
      </Link>
    </div>
  );
}
