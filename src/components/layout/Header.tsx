'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Container } from '@/components/primitives/Layout';

const nav = [
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/resume', label: 'Resume' },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Home uses its own bottom dock so the opening can stay a clean, full-screen
  // composition. Interior pages keep the conventional sticky header.
  if (pathname === '/') return null;

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + '/');

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur-md">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="text-body-ui font-medium tracking-[-0.01em] text-ink"
            onClick={() => setOpen(false)}
          >
            Zephyr Lee
          </Link>

          {/* desktop nav */}
          <nav className="hidden items-center gap-10 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-small transition-colors duration-fast ${
                  isActive(item.href)
                    ? 'text-ink'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* mobile toggle */}
          <button
            className="flex h-9 w-9 items-center justify-center md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="font-mono text-mono text-ink">
              {open ? '✕' : '☰'}
            </span>
          </button>
        </div>
      </Container>

      {/* mobile menu */}
      {open && (
        <nav className="border-t border-border bg-bg md:hidden">
          <Container>
            <div className="flex flex-col py-2">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`py-3 text-body-ui ${
                    isActive(item.href) ? 'text-ink' : 'text-ink-secondary'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </Container>
        </nav>
      )}
    </header>
  );
}
