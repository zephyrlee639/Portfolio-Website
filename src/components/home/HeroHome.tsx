'use client';

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useEffect, useRef } from 'react';
import { Container } from '@/components/primitives/Layout';
import { Reveal } from '@/components/primitives/Reveal';
import { Eyebrow } from '@/components/primitives/Text';
import { IntroAside } from './IntroAside';
import { MagneticButton } from './MagneticButton';

// The home hero: an oversized outlined PORTFOLIO wordmark drifting behind the
// statement (scroll + pointer parallax), a display headline with mint + serif
// accents, magnetic glass CTAs, and the frosted intro cards floating with a
// little extra depth. All motion is gated on prefers-reduced-motion.
export function HeroHome() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  // scroll-linked drift for the ghost wordmark
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const ghostScrollY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 150]);
  const ghostOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.15]);

  // pointer parallax — centre-relative, smoothed
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const psx = useSpring(mx, { stiffness: 55, damping: 18, mass: 0.6 });
  const psy = useSpring(my, { stiffness: 55, damping: 18, mass: 0.6 });
  const ghostX = useTransform(psx, (v) => v * -22);
  const asideX = useTransform(psx, (v) => v * 30);
  const asideY = useTransform(psy, (v) => v * 22);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reduce, mx, my]);

  return (
    <div ref={ref} className="relative">
      <Container>
        <div className="relative grid items-center gap-12 py-28 md:py-36 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-16">
          {/* oversized outlined wordmark — the editorial "personality" cue */}
          <motion.span
            aria-hidden
            style={{ y: ghostScrollY, x: ghostX, opacity: ghostOpacity }}
            className="pointer-events-none absolute -top-10 left-[-1%] z-0 select-none whitespace-nowrap font-sans text-[clamp(76px,17vw,210px)] font-semibold uppercase leading-none tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_rgba(238,244,240,0.12)]"
          >
            Portfolio
          </motion.span>

          {/* left — statement */}
          <div className="relative z-10 max-w-[600px]">
            <Reveal>
              <Eyebrow className="mb-6 block">UI · UX Designer — Portfolio</Eyebrow>
            </Reveal>
            <Reveal delay={0.06}>
              <h1 className="text-[clamp(40px,7vw,68px)] font-medium leading-[1.04] tracking-[-0.02em] text-ink">
                I design <span className="text-accent">calm</span>, useful
                interfaces for{' '}
                <span className="font-serif italic font-normal">people</span>,
                not metrics.
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-7 max-w-[52ch] text-body-read text-ink-secondary">
                UX/UI designer working across research, design systems, and
                high-fidelity interface craft — with a soft spot for
                glassmorphism and motion. Focused on building AI-driven
                products.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-10 flex flex-wrap gap-3">
                <MagneticButton href="/work" arrow="down">
                  View work
                </MagneticButton>
                <MagneticButton href="/resume" variant="secondary">
                  Resume
                </MagneticButton>
              </div>
            </Reveal>
          </div>

          {/* right — frosted intro cards with extra parallax depth */}
          <Reveal
            delay={0.24}
            className="relative z-10 w-full lg:justify-self-end lg:max-w-[360px]"
          >
            <motion.div style={{ x: asideX, y: asideY }}>
              <IntroAside />
            </motion.div>
          </Reveal>
        </div>
      </Container>
    </div>
  );
}
