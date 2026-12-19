import type { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className = '' }: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-[var(--container-max)] px-[var(--gutter)] ${className}`}>
      {children}
    </div>
  );
}
