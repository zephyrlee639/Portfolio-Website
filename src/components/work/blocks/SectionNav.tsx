'use client';

import { useEffect, useState } from 'react';
import type { Section } from '@/lib/projects';

/* SectionNav — quiet in-page anchor nav for any case study that defines
   `sections` (decoupled from flagship status). A longer read earns the ability
   to be skimmed and located. Scroll-spy via IntersectionObserver; hidden below
   2xl so the wide editorial canvas never collides with it. Projects with no
   `sections` (truly short ones) still don't render this. */
export function SectionNav({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState(sections[0]?.id ?? '');

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.25, 0.5, 1] }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav
      aria-label="On this page"
      className="fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 2xl:block"
    >
      <ul className="space-y-3">
        {sections.map((s, i) => {
          const isActive = active === s.id;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className={`flex items-center gap-3 font-mono text-mono transition-colors duration-fast ${
                  isActive ? 'text-ink' : 'text-ink-tertiary hover:text-ink-secondary'
                }`}
              >
                <span
                  aria-hidden
                  className={`h-px transition-all duration-base ease-out ${
                    isActive ? 'w-6 bg-ink' : 'w-3 bg-border-strong'
                  }`}
                />
                <span>{String(i + 1).padStart(2, '0')} {s.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
