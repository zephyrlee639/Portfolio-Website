import type { Metadata } from 'next';
import { Container } from '@/components/primitives/Layout';
import { Reveal } from '@/components/primitives/Reveal';
import { Eyebrow } from '@/components/primitives/Text';
import { Button } from '@/components/primitives/Button';

export const metadata: Metadata = {
  title: 'Resume',
  description: 'Resume of Zephyr Lee — Product Designer.',
};

export default function ResumePage() {
  return (
    <Container>
      <div className="max-w-read py-24 md:py-32">
        <Reveal>
          <div className="mb-12 flex items-center justify-between">
            <Eyebrow>Resume</Eyebrow>
            <Button href="/resume/zephyr-lee.pdf" variant="secondary" arrow="down">
              Download PDF
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <h1 className="text-h1 font-medium tracking-[-0.015em] text-ink">
            Zephyr Lee
          </h1>
          <p className="mt-2 text-body-read text-ink-secondary">
            Product Designer · San Francisco
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mt-12 font-mono text-mono text-ink-tertiary">
            Full online resume — experience, selected work, skills, education —
            is laid out in this phase&apos;s follow-up, using the same type
            system as the rest of the site.
          </p>
        </Reveal>
      </div>
    </Container>
  );
}
