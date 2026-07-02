'use client';

import { useEffect, useRef } from 'react';

const tunnelRings = Array.from({ length: 14 }, (_, index) => index);
const coreLayers = Array.from({ length: 7 }, (_, index) => index);

const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

export function SpatialHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const copy = copyRef.current;
    const cue = cueRef.current;
    if (!section || !stage || !copy || !cue) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) return;

    let frame = 0;
    let pointerTargetX = 0;
    let pointerTargetY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let scrollTarget = 0;
    let scrollProgress = 0;

    const updateScrollTarget = () => {
      const travel = Math.max(section.offsetHeight - window.innerHeight, 1);
      scrollTarget = clamp((window.scrollY - section.offsetTop) / travel);
      if (!frame) frame = requestAnimationFrame(render);
    };

    const render = () => {
      pointerX += (pointerTargetX - pointerX) * 0.09;
      pointerY += (pointerTargetY - pointerY) * 0.09;
      scrollProgress += (scrollTarget - scrollProgress) * 0.085;

      const rotateY = -18 + scrollProgress * 104 + pointerX * 6;
      const rotateX = 8 - scrollProgress * 20 - pointerY * 4;
      const translateY = -scrollProgress * 90 + pointerY * 12;
      const translateX = pointerX * 18;
      const translateZ = scrollProgress * 390;
      const scale = 1 + scrollProgress * 0.2;

      stage.style.transform =
        `translate3d(${translateX}px, ${translateY}px, ${translateZ}px) ` +
        `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`;

      const copyOpacity = 1 - clamp(scrollProgress * 1.7);
      copy.style.opacity = String(copyOpacity);
      copy.style.transform = `translate3d(0, ${-scrollProgress * 56}px, 80px)`;
      cue.style.opacity = String(1 - clamp(scrollProgress * 4));

      const settled =
        Math.abs(pointerTargetX - pointerX) < 0.001 &&
        Math.abs(pointerTargetY - pointerY) < 0.001 &&
        Math.abs(scrollTarget - scrollProgress) < 0.001;
      frame = settled ? 0 : requestAnimationFrame(render);
    };

    const onPointerMove = (event: PointerEvent) => {
      pointerTargetX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerTargetY = (event.clientY / window.innerHeight - 0.5) * 2;
      if (!frame) frame = requestAnimationFrame(render);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('resize', updateScrollTarget);
    updateScrollTarget();

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('resize', updateScrollTarget);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} className="spatial-hero" aria-labelledby="hero-title">
      <div className="spatial-hero__sticky">
        <div className="spatial-hero__grid" aria-hidden />

        <div className="spatial-world" aria-hidden>
          <div ref={stageRef} className="spatial-stage">
            <div className="spatial-word spatial-word--top">ZEPHYR</div>
            <div className="spatial-word spatial-word--bottom">PORTFOLIO</div>

            <div className="spatial-tunnel">
              {tunnelRings.map((index) => (
                <div
                  key={index}
                  className="spatial-tunnel__ring"
                  style={{
                    transform: `translate3d(-50%, -50%, ${-index * 82}px) rotateZ(${index * 11}deg) scale(${1 + index * 0.075})`,
                    opacity: Math.max(0.2, 1 - index * 0.052),
                  }}
                />
              ))}

              <div className="spatial-core">
                {coreLayers.map((index) => (
                  <span
                    key={index}
                    className="spatial-core__layer"
                    style={{ transform: `translate3d(${index * -4}px, ${index * 3}px, ${index * -14}px)` }}
                  >
                    Z
                  </span>
                ))}
                <span className="spatial-core__label">Designing clarity</span>
              </div>

              <div className="spatial-vanishing-point" />
              <div className="spatial-speed spatial-speed--one" />
              <div className="spatial-speed spatial-speed--two" />
              <div className="spatial-speed spatial-speed--three" />
              <div className="spatial-speed spatial-speed--four" />
            </div>

            <div className="spatial-orbit spatial-orbit--one" />
            <div className="spatial-orbit spatial-orbit--two" />
          </div>
        </div>

        <div ref={copyRef} className="spatial-copy">
          <span className="spatial-copy__eyebrow">Product designer · Shanghai</span>
          <h1 id="hero-title">
            Hi, I&apos;m Zephyr Lee.
            <span>I make complex products feel clear.</span>
          </h1>
          <p>AI products, systems, and interface craft.</p>
          <a href="#selected-work" className="spatial-copy__link">
            Enter selected work <span aria-hidden>↘</span>
          </a>
        </div>

        <div ref={cueRef} className="spatial-scroll-cue" aria-hidden>
          <span>Scroll to move through the work</span>
          <span>↓</span>
        </div>
      </div>
    </section>
  );
}
