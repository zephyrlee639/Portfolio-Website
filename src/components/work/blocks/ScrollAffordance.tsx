'use client';

import { ReactNode, useEffect, useRef, useState } from 'react';

/* Small scroll-affordance primitives. Both are non-interactive hints layered
   over scrollable regions so the reader knows there's more to see. */

const HINT =
  'pointer-events-none absolute z-10 rounded-full border border-border bg-surface px-2 py-1 font-mono text-[11px] text-ink-secondary';

/* HScrollStrip — a horizontal scroller that starts scrolled to the far right
   and shows a "← scroll" hint while there's content to the left. */
export function HScrollStrip({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setCanLeft(el.scrollLeft > 8);
    const init = () => {
      el.scrollLeft = el.scrollWidth; // default view = rightmost
      update();
    };
    init();
    const imgs = Array.from(el.querySelectorAll('img'));
    imgs.forEach((img) => img.addEventListener('load', init));
    el.addEventListener('scroll', update);
    window.addEventListener('resize', init);
    return () => {
      imgs.forEach((img) => img.removeEventListener('load', init));
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', init);
    };
  }, []);

  return (
    <div className="relative">
      <div
        ref={ref}
        className="-mx-1 flex snap-x gap-4 overflow-x-auto px-1 pb-3"
      >
        {children}
      </div>
      {canLeft && (
        <span className={`${HINT} left-2 top-1/2 -translate-y-1/2`}>
          ← scroll
        </span>
      )}
    </div>
  );
}

/* ScrollViewport — a sized box that scrolls vertically inside, showing a
   "↓ scroll" hint while there's more below. `className` provides the box size
   (e.g. an aspect-ratio, or absolute-fill for the SplitFigure case). */
export function ScrollViewport({
  className = '',
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () =>
      setMore(el.scrollHeight - el.clientHeight - el.scrollTop > 8);
    update();
    const imgs = Array.from(el.querySelectorAll('img'));
    imgs.forEach((img) => img.addEventListener('load', update));
    el.addEventListener('scroll', update);
    window.addEventListener('resize', update);
    return () => {
      imgs.forEach((img) => img.removeEventListener('load', update));
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div
      className={`relative overflow-hidden rounded-card border border-border ${className}`}
    >
      <div ref={ref} className="absolute inset-0 overflow-y-auto">
        {children}
      </div>
      {more && (
        <span className={`${HINT} bottom-2 left-1/2 -translate-x-1/2`}>
          ↓ scroll
        </span>
      )}
    </div>
  );
}
