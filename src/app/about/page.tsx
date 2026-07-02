import type { Metadata } from 'next';
import { Container } from '@/components/primitives/Layout';
import { Reveal } from '@/components/primitives/Reveal';
import { Eyebrow } from '@/components/primitives/Text';
import { Button } from '@/components/primitives/Button';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Product designer focused on the first screens — onboarding, empty states, and the moments where software earns trust.',
};

const timeline = [
  { year: '2024 —', role: 'Product Designer', org: 'Aura' },
  { year: '2022 — 24', role: 'Product Designer', org: 'Fintech (consumer)' },
  { year: '2020 — 22', role: 'UX Designer', org: 'Early-stage startups' },
];

const tools = ['Figma', 'Framer', 'Origami', 'Swift / SwiftUI', 'React', 'Notion'];

export default function AboutPage() {
  return (
    <Container>
      <div className="py-24 md:py-32">
        {/* design philosophy — the main weight */}
        <div className="max-w-read">
          <Reveal>
            <Eyebrow className="mb-6 block">About</Eyebrow>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="text-[clamp(28px,4vw,36px)] font-normal leading-[1.4] tracking-[-0.01em] text-ink">
              I believe the best product design is{' '}
              <span className="font-serif italic">mostly invisible</span> — it
              removes friction so completely that people never notice the work
              that went in.
            </h1>
          </Reveal>

          <div className="mt-10 space-y-6 text-body-read text-ink-body">
            <Reveal delay={0.1}>
              <p>
                I work end-to-end: research, system, and the pixel-level craft
                of the final interface. What I care about most are the first few
                screens of a product — onboarding, empty states, the first real
                interaction — because that&apos;s where trust is either earned
                or quietly lost.
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <p>
                My approach leans on evidence over opinion. I&apos;d rather show
                you the trade-off I made and the path I rejected than present a
                clean story that hides the messy decisions. Good design thinking
                is visible in the dead ends, not just the destination.
              </p>
            </Reveal>
          </div>
        </div>

        {/* experience timeline */}
        <div className="mt-24 max-w-read">
          <Reveal>
            <Eyebrow className="mb-8 block">Experience</Eyebrow>
          </Reveal>
          {timeline.map((t, i) => (
            <Reveal key={t.org} delay={0.05 * i}>
              <div className="flex items-baseline gap-6 border-t border-border py-5">
                <span className="w-[88px] shrink-0 font-mono text-mono text-ink-tertiary">
                  {t.year}
                </span>
                <span className="text-body-ui font-medium text-ink">
                  {t.role}
                </span>
                <span className="text-body-ui text-ink-secondary">{t.org}</span>
              </div>
            </Reveal>
          ))}
        </div>

        {/* tools */}
        <div className="mt-24 max-w-read">
          <Reveal>
            <Eyebrow className="mb-6 block">Tools</Eyebrow>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {tools.map((tool) => (
                <span key={tool} className="text-body-ui text-ink-body">
                  {tool}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        {/* a little human texture — deliberately low weight */}
        <div className="mt-24 max-w-read">
          <Reveal>
            <p className="text-body-ui text-ink-secondary">
              Outside of work: long-distance running, film photography, and an
              ongoing attempt to make the perfect cup of pour-over coffee.
            </p>
          </Reveal>
        </div>

        <div className="mt-16">
          <Reveal>
            <Button href="/contact" arrow="right">
              Get in touch
            </Button>
          </Reveal>
        </div>
      </div>
    </Container>
  );
}
