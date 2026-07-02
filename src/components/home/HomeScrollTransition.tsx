'use client';

import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type HomeScrollTransitionProps = {
  dashboard: ReactNode;
  children: ReactNode;
};

const LEE_FIELD =
  'polygon(42.05% 45.6%,64.55% 45.6%,64.55% 45.6%,64.55% 45.6%,64.55% 71%,64.55% 71%,64.55% 71%,42.05% 71%,42.05% 71%,42.05% 71%,42.05% 45.6%,42.05% 45.6%)';
const FRACTURED_FIELD =
  'polygon(9% 12%,76% 12%,76% 6%,94% 6%,94% 74%,100% 74%,100% 92%,18% 92%,18% 100%,0% 100%,0% 30%,9% 30%)';
const FULL_FIELD =
  'polygon(0% 0%,100% 0%,100% 0%,100% 0%,100% 100%,100% 100%,100% 100%,0% 100%,0% 100%,0% 100%,0% 0%,0% 0%)';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function HomeScrollTransition({ dashboard, children }: HomeScrollTransitionProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduceMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const portal = root.querySelector<HTMLElement>('.home-portal-transition__portal');
        const dashboardEl = root.querySelector<HTMLElement>('.home-portal-transition__dashboard');
        const content = root.querySelector<HTMLElement>('.home-portal-transition__content');
        const slices = gsap.utils.toArray<HTMLElement>('.home-portal-transition__seed-slice');
        const register = root.querySelector<HTMLElement>('.home-portal-transition__register');
        const traces = gsap.utils.toArray<HTMLElement>('.home-portal-transition__trace');
        const signal = root.querySelector<HTMLElement>('.home-portal-transition__signal');
        if (!portal || !dashboardEl || !content || !register || !signal) return;

        gsap.set(portal, { clipPath: LEE_FIELD });
        gsap.set(content, { autoAlpha: 0, yPercent: 28, scale: 0.82, skewY: 1.8 });
        gsap.set(register, { autoAlpha: 0 });
        gsap.set(traces, { scaleX: 0, transformOrigin: 'left center' });
        gsap.set(signal, { scaleX: 0, autoAlpha: 0, transformOrigin: 'left center' });

        const timeline = gsap.timeline({
          defaults: { ease: 'power4.inOut' },
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.48,
            invalidateOnRefresh: true,
          },
        });

        timeline
          .to(portal, { clipPath: FRACTURED_FIELD, duration: 0.36, ease: 'expo.inOut' }, 0)
          .to(portal, { clipPath: FULL_FIELD, duration: 0.46, ease: 'power4.inOut' }, 0.34)
          .to(dashboardEl, { scale: 0.965, filter: 'blur(4px)', duration: 0.42 }, 0.08)
          .to(dashboardEl, { autoAlpha: 0, scale: 0.94, filter: 'blur(8px)', duration: 0.34 }, 0.43)
          .to(slices[0], { xPercent: -58, skewX: -16, scaleX: 1.14, autoAlpha: 0, duration: 0.3 }, 0.07)
          .to(slices[1], { xPercent: 76, skewX: 12, scaleX: 0.72, autoAlpha: 0, duration: 0.34 }, 0.09)
          .to(slices[2], { xPercent: -24, yPercent: 62, skewX: -8, autoAlpha: 0, duration: 0.31 }, 0.12)
          .to(register, { autoAlpha: 1, duration: 0.08, ease: 'none' }, 0.12)
          .to(traces, { scaleX: 1, duration: 0.28, stagger: 0.025, ease: 'power3.inOut' }, 0.14)
          .to(register, { autoAlpha: 0, duration: 0.18, ease: 'power2.in' }, 0.52)
          .to(content, { autoAlpha: 1, yPercent: 0, scale: 1, skewY: 0, duration: 0.48, ease: 'expo.out' }, 0.3)
          .to(signal, { autoAlpha: 1, scaleX: 1, duration: 0.32, ease: 'power3.out' }, 0.38)
          .to(signal, { autoAlpha: 0, duration: 0.13, ease: 'none' }, 0.72);
      });

      return () => media.revert();
    },
    { scope: rootRef },
  );

  if (reduceMotion) return <>{dashboard}{children}</>;

  return (
    <div ref={rootRef} className="home-portal-transition">
      <div className="home-portal-transition__sticky">
        <div className="home-portal-transition__dashboard">{dashboard}</div>

        <div className="home-portal-transition__portal">
          <div className="home-portal-transition__seed" aria-hidden="true">
            <strong className="home-portal-transition__seed-slice home-portal-transition__seed-slice--top">Lee</strong>
            <strong className="home-portal-transition__seed-slice home-portal-transition__seed-slice--middle">Lee</strong>
            <strong className="home-portal-transition__seed-slice home-portal-transition__seed-slice--bottom">Lee</strong>
          </div>
          <div className="home-portal-transition__register" aria-hidden="true">
            <span>Field / 002</span>
            <i className="home-portal-transition__trace" />
            <i className="home-portal-transition__trace" />
            <i className="home-portal-transition__trace" />
            <b>45.60 — 71.00</b>
          </div>
          <div className="home-portal-transition__content">{children}</div>
          <i className="home-portal-transition__signal" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
