import { ReactNode } from 'react';

// mono eyebrow label — the Workspace texture
export function Eyebrow({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`font-mono text-mono uppercase tracking-[0.04em] text-ink-tertiary ${className}`}
    >
      {children}
    </span>
  );
}

export function Tag({
  children,
  variant = 'neutral',
}: {
  children: ReactNode;
  variant?: 'accent' | 'neutral';
}) {
  const styles =
    variant === 'accent'
      ? 'text-accent bg-accent-weak'
      : 'text-ink-secondary bg-surface-sunk border border-border';
  return (
    <span
      className={`inline-flex items-center rounded-[5px] px-2 py-1 font-mono text-[11px] uppercase tracking-[0.04em] ${styles}`}
    >
      {children}
    </span>
  );
}
