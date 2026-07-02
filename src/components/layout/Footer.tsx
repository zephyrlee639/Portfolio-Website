import Link from 'next/link';
import { Container } from '@/components/primitives/Layout';

const links = [
  { href: 'mailto:hello@zephyrlee.com', label: 'Email' },
  { href: 'https://linkedin.com', label: 'LinkedIn' },
  { href: '/resume', label: 'Resume' },
  { href: '/contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <Container>
        <div className="flex flex-col gap-6 py-16 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-6">
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="text-small text-ink-secondary transition-colors duration-fast hover:text-ink"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <p className="font-mono text-mono text-ink-tertiary">
            © {new Date().getFullYear()} · Designed &amp; built by Zephyr Lee
          </p>
        </div>
      </Container>
    </footer>
  );
}
