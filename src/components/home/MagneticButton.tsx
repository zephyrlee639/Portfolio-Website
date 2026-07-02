'use client';

import Link from 'next/link';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ReactNode, useRef, type MouseEvent as ReactMouseEvent } from 'react';

type Variant = 'primary' | 'secondary';

const base =
  'group relative inline-flex items-center gap-2 rounded-full px-5 py-3 text-small font-medium transition-colors duration-fast ease-out';

const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-[#06140f] hover:bg-accent-hover shadow-[0_10px_30px_-10px_rgba(111,227,180,0.55)]',
  secondary:
    'border border-border bg-surface text-ink backdrop-blur-md hover:bg-white/10 hover:border-border-strong shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]',
};

// A button that leans toward the cursor (magnetic) and springs back on leave.
// Wrapping the Link in the motion layer keeps Next routing intact, and the
// pull is disabled entirely under prefers-reduced-motion.
export function MagneticButton({
  href,
  children,
  variant = 'primary',
  arrow,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: 'right' | 'down';
}) {
  const reduce = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  const onMove = (e: ReactMouseEvent) => {
    if (reduce || !wrap.current) return;
    const r = wrap.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.35);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={wrap}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className="inline-block"
    >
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
    </motion.div>
  );
}
