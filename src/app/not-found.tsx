import Link from 'next/link';
import { Container } from '@/components/primitives/Layout';
import { Eyebrow } from '@/components/primitives/Text';

export default function NotFound() {
  return (
    <Container>
      <div className="max-w-read py-40">
        <Eyebrow className="mb-6 block">404</Eyebrow>
        <h1 className="text-h1 font-medium tracking-[-0.015em] text-ink">
          This page wandered off.
        </h1>
        <p className="mt-6 text-body-read text-ink-secondary">
          The page you&apos;re looking for doesn&apos;t exist.{' '}
          <Link href="/" className="text-accent hover:text-accent-hover">
            Back home →
          </Link>
        </p>
      </div>
    </Container>
  );
}
