'use client';

import { useEffect, useRef, type PointerEvent, type ReactNode } from 'react';
import { gsap } from 'gsap';

export function ChromaGrid({
  children,
  className = '',
  radius = 320,
  damping = 0.45,
  fadeOut = 0.6,
  ease = 'power3.out',
}: {
  children: ReactNode;
  className?: string;
  radius?: number;
  damping?: number;
  fadeOut?: number;
  ease?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const setX = useRef<ReturnType<typeof gsap.quickSetter> | null>(null);
  const setY = useRef<ReturnType<typeof gsap.quickSetter> | null>(null);
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    setX.current = gsap.quickSetter(el, '--chroma-x', 'px');
    setY.current = gsap.quickSetter(el, '--chroma-y', 'px');
    const { width, height } = el.getBoundingClientRect();
    pos.current = { x: width / 2, y: Math.min(height / 2, window.innerHeight / 2) };
    setX.current(pos.current.x);
    setY.current(pos.current.y);
  }, []);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const root = rootRef.current;
    if (!root) return;
    const rect = root.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setX.current?.(x);
      setY.current?.(y);
    } else {
      gsap.to(pos.current, {
        x,
        y,
        duration: damping,
        ease,
        overwrite: true,
        onUpdate: () => {
          setX.current?.(pos.current.x);
          setY.current?.(pos.current.y);
        },
      });
    }

    gsap.to(fadeRef.current, { opacity: 0, duration: 0.25, overwrite: true });
  };

  const handleLeave = () => {
    gsap.to(fadeRef.current, { opacity: 1, duration: fadeOut, overwrite: true });
  };

  return (
    <div
      ref={rootRef}
      className={`chroma-grid ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ '--chroma-r': `${radius}px` } as React.CSSProperties}
    >
      {children}
      <div className="chroma-grid__spotlight" aria-hidden="true" />
      <div ref={fadeRef} className="chroma-grid__fade" aria-hidden="true" />
    </div>
  );
}
