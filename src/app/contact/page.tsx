import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/primitives/Layout';
import { Reveal } from '@/components/primitives/Reveal';
import { Eyebrow } from '@/components/primitives/Text';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Zephyr Lee.',
};

export default function ContactPage() {
  return (
    <Container>
      <div className="max-w-read py-24 md:py-40">
        <Reveal>
          <Eyebrow className="mb-8 block">Contact</Eyebrow>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className="text-[clamp(28px,4vw,36px)] font-normal leading-[1.4] text-ink">
            I&apos;m open to product design roles and always happy to talk
            through interesting problems.
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="mt-12 space-y-4">
            <a
              href="mailto:hello@zephyrlee.com"
              className="block text-h2 font-medium tracking-[-0.01em] text-ink transition-colors duration-fast hover:text-accent"
            >
              hello@zephyrlee.com
            </a>
            <Link
              href="https://linkedin.com"
              className="inline-block text-body-read text-ink-secondary transition-colors hover:text-ink"
            >
              LinkedIn →
            </Link>
          </div>
        </Reveal>
      </div>
    </Container>
  );
}
