'use client';

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useEffect } from 'react';

// Full-viewport atmosphere behind the home page: a few slowly-drifting aurora
// blobs (mint · teal · indigo) on the deep teal-black field, plus a soft glow
// that tracks the pointer so the frosted glass above it has something live to
// refract. Fixed + pointer-events-none, so it never interferes with content.
// Fully static when prefers-reduced-motion is set.
export function AtmosphereHome() {
  const reduce = useReducedMotion();

  // pointer position 0..1, smoothed
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.22);
  const sx = useSpring(px, { stiffness: 40, damping: 22, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 40, damping: 22, mass: 0.6 });
  const glowLeft = useTransform(sx, (v) => `${v * 100}%`);
  const glowTop = useTransform(sy, (v) => `${v * 100}%`);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      px.set(e.clientX / window.innerWidth);
      py.set(e.clientY / window.innerHeight);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reduce, px, py]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* drifting aurora blobs */}
      <div
        className="absolute left-[-12%] top-[-14%] h-[62vh] w-[62vh] rounded-full blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(111,227,180,0.32), transparent 70%)',
          animation: reduce ? undefined : 'drift-a 22s ease-in-out infinite',
        }}
      />
      <div
        className="absolute right-[-10%] top-[2%] h-[56vh] w-[56vh] rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(64,150,200,0.30), transparent 70%)',
          animation: reduce ? undefined : 'drift-b 26s ease-in-out infinite',
        }}
      />
      <div
        className="absolute bottom-[-18%] left-[24%] h-[58vh] w-[58vh] rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(120,110,235,0.22), transparent 70%)',
          animation: reduce ? undefined : 'drift-a 30s ease-in-out infinite',
        }}
      />

      {/* pointer-following glow */}
      <motion.div
        className="absolute h-[44vh] w-[44vh] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px]"
        style={{
          left: glowLeft,
          top: glowTop,
          background:
            'radial-gradient(circle, rgba(150,200,255,0.16), transparent 70%)',
        }}
      />

      {/* fine grid texture — the editorial "structure" cue, very faint */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* top + bottom vignette to seat the content */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(130% 90% at 50% -10%, transparent 55%, rgba(0,0,0,0.42))',
        }}
      />
    </div>
  );
}
