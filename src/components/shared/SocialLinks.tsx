import { ArrowUpRight } from 'lucide-react';
import { socials } from '../../data';

interface SocialLinksProps {
  className?: string;
  includeEmail?: boolean;
  size?: 'sm' | 'md';
}

export function SocialLinks({
  className = '',
  includeEmail = true,
  size = 'sm',
}: SocialLinksProps) {
  const items = includeEmail ? socials : socials.filter((s) => s.id !== 'email');
  const textClass = size === 'md' ? 'text-[13px]' : 'text-[12px]';

  return (
    <ul className={`flex flex-wrap items-center gap-x-6 gap-y-3 ${className}`}>
      {items.map((social) => (
        <li key={social.id}>
          <a
            href={social.url}
            target={social.external ? '_blank' : undefined}
            rel={social.external ? 'noreferrer' : undefined}
            aria-label={social.external ? `${social.label} (opens in new tab)` : social.label}
            className={`inline-flex items-center gap-1.5 ${textClass} text-[var(--ink-soft)] transition-colors hover:text-[var(--accent)]`}
          >
            <span>{social.label}</span>
            <ArrowUpRight className="h-3 w-3 opacity-75" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
