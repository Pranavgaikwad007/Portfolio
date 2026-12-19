import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface EditorialLinkProps {
  label: string;
  to?: string;
  href?: string;
  external?: boolean;
  variant?: 'underline' | 'pill';
  icon?: 'up-right' | 'down';
  className?: string;
  onClick?: () => void;
}

export function EditorialLink({
  label,
  to,
  href,
  external = false,
  variant = 'underline',
  icon = 'up-right',
  className = '',
  onClick,
}: EditorialLinkProps) {
  const baseClass = variant === 'pill' ? 'pill-link' : 'editorial-link';
  const IconEl =
    icon === 'down' ? (
      <ArrowDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    ) : (
      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    );

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={`${baseClass} ${className}`}>
        <span>{label}</span>
        {IconEl}
      </Link>
    );
  }

  return (
    <a
      href={href ?? '#'}
      onClick={onClick}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className={`${baseClass} ${className}`}
    >
      <span>{label}</span>
      {IconEl}
    </a>
  );
}
