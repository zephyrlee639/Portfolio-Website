import type { Metadata } from 'next';
import { Container } from '@/components/primitives/Layout';
import { Reveal } from '@/components/primitives/Reveal';
import { Eyebrow } from '@/components/primitives/Text';
import { ProjectSpread } from '@/components/work/ProjectCard';
import { getProjects } from '@/lib/projects';

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Selected product design work — case studies across consumer and B2B, with an emphasis on design thinking over deliverables.',
};

export default function WorkPage() {
  const projects = getProjects();

  return (
    <Container>
      <div className="py-24 md:py-32">
        <Reveal>
          <Eyebrow className="mb-6 block">Work · {projects.length}</Eyebrow>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className="max-w-[20ch] text-[clamp(34px,5vw,44px)] font-medium leading-[1.1] tracking-[-0.015em] text-ink">
            A few problems worth designing carefully.
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-6 max-w-read text-body-read text-ink-secondary">
            Each of these is a real product problem, shown as a case study —
            the reasoning, the trade-offs, and the dead ends, not just the
            final screens.
          </p>
        </Reveal>

        <div className="mt-16">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={0.05 * i}>
              <ProjectSpread project={p} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </Container>
  );
}
