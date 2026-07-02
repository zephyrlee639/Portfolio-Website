'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

const capabilities = ['UI / UX', 'Product design', 'Design systems', 'Research', 'Interaction', 'Prototype'];
const systemLayers = ['Systems', 'Detail', 'Motion', 'Interface', 'Experience', 'Branding'];

export function BoardHero({ flagshipSlug }: { flagshipSlug: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.985]);

  return (
    <motion.div
      ref={ref}
      className="home-board"
      style={reduce ? undefined : { opacity, scale }}
    >
      <header className="home-board__header">
        <span className="home-board__brand"><span />Zephyr Lee</span>
        <p>UI / UX Designer</p>
        <p>Portfolio 2026</p>
        <span className="home-board__cross" aria-hidden="true">＋</span>
      </header>

      <div className="home-board__canvas">
        <section className="home-board__hero">
          <div className="home-board__identity">
            <span className="home-board__index">01<br />—</span>
            <h1>Zephyr</h1>
            <span className="home-board__plus">＋</span>
            <p>Work<br />/<br />Selected</p>
            <div className="home-board__dots" aria-hidden="true">◇<br />◇<br />◇</div>
          </div>

          <div className="home-board__capabilities">
            {capabilities.map((item, index) => (
              <span key={item}><span>{item}</span><em>{String(index + 1).padStart(2, '0')}</em></span>
            ))}
            <i>—</i>
          </div>

          <div className="home-board__eye home-board__eye--top">
            <Image src="/home/eye-top.png" alt="" fill priority sizes="50vw" />
            <span className="home-board__target">◎</span>
            <span className="home-board__eye-copy"><b />Designing with clarity.<br />Building with purpose.</span>
          </div>
        </section>

        <section className="home-board__middle">
          <div className="home-board__chart" aria-hidden="true">
            <span className="home-board__chart-grid" />
            <span className="home-board__chart-line home-board__chart-line--a" />
            <span className="home-board__chart-line home-board__chart-line--b" />
            <b />
          </div>
          <div className="home-board__ui"><strong>UI/UX</strong><i /><i /><i /></div>
          <div className="home-board__lee"><strong>Lee</strong></div>
          <div className="home-board__geo"><span>31.2304° N<br />121.4737° E<br />—</span><i /></div>
          <div className="home-board__year"><small>I</small><strong>2026</strong><b>＋</b></div>
        </section>

        <section className="home-board__bottom">
          <Link href={`/work/${flagshipSlug}`} className="home-board__eye home-board__eye--bottom module-link">
            <Image src="/home/eye-bottom.png" alt="" fill sizes="40vw" />
            <span>View flagship ↗</span>
          </Link>
          <div className="home-board__systems">
            <div>{systemLayers.map((item) => <span key={item}>{item}</span>)}<i>—</i></div>
            <div className="home-board__layers" aria-hidden="true">
              <i /><i /><i /><i />
            </div>
            <div className="home-board__range"><b /><b /><b /><b /></div>
          </div>
          <Link href="/work" className="home-board__design module-link">
            <strong>Design</strong>
            <span>View portfolio <b>⟶</b></span>
          </Link>
        </section>
      </div>
    </motion.div>
  );
}
