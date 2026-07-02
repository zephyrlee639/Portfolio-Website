import Link from 'next/link';
import { ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';

const base =
  'group inline-flex items-center gap-2 rounded-button text-small font-medium transition-all duration-fast ease-out';

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-bg px-[18px] py-[11px] hover:bg-black',
  secondary:
    'border border-border-strong px-[18px] py-[11px] text-ink hover:bg-surface-sunk hover:border-ink-tertiary',
  ghost: 'text-ink-secondary hover:text-ink',
};

export function Button({
  children,
  href,
  variant = 'primary',
  arrow,
}: {
  children: ReactNode;
  href: string;
  variant?: Variant;
  arrow?: 'right' | 'down';
}) {
  return (
    <Link href={href} className={`${base} ${variants[variant]}`}>
      {children}
      {arrow && (
        <span
          aria-hidden
          className={`transition-transform duration-fast ease-out ${
            arrow === 'right'
              ? 'group-hover:translate-x-[2px]'
              : 'group-hover:translate-y-[2px]'
          }`}
        >
          {arrow === 'right' ? '→' : '↓'}
        </span>
      )}
    </Link>
  );
}
