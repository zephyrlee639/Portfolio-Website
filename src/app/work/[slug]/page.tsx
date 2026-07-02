import type { ComponentType } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Container } from '@/components/primitives/Layout';
import { Reveal } from '@/components/primitives/Reveal';
import { Tag } from '@/components/primitives/Text';
import { Button } from '@/components/primitives/Button';
import { SectionNav, NextProject } from '@/components/work/blocks';
import { ThemeScope } from '@/components/layout/ThemeScope';
import {
  getProject,
  getProjectSlugs,
  getNextProject,
} from '@/lib/projects';

// Case studies that carry the product's own scoped palette (see globals.css
// [data-theme='…']). The theme is a token block only — no component changes.
const THEMED_SLUGS = new Set(['aura', 'monsora', 'vetis', 'foto-cube']);

// Static import map — each case study is one MDX body. Adding a project =
// add an entry to projects.ts + one line here + the .mdx file.
const bodies: Record<string, () => Promise<{ default: ComponentType }>> = {
  aura: () => import('@/content/work/aura.mdx'),
  vetis: () => import('@/content/work/vetis.mdx'),
  'foto-cube': () => import('@/content/work/foto-cube.mdx'),
  monsora: () => import('@/content/work/monsora.mdx'),
  humidity: () => import('@/content/work/humidity.mdx'),
};

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const project = getProject(params.slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.tagline,
    openGraph: {
      title: `${project.title} — Zephyr Lee`,
      description: project.tagline,
      images: project.cover ? [project.cover] : undefined,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = getProject(params.slug);
  const load = bodies[params.slug];
  if (!project || !load) notFound();

  const { default: Body } = await load();
  const next = getNextProject(project.slug);

  const meta = [
    { k: 'Role', v: project.role },
    { k: 'Timeline', v: project.timeline },
    { k: 'Platform', v: project.platform },
    { k: 'Team', v: project.team },
  ];

  const tldr = [
    { k: 'Problem', v: project.tldr.problem },
    { k: 'What I did', v: project.tldr.whatIDid },
    { k: 'Result', v: project.tldr.result },
  ];

  // Per-project scoped palette: the token block in globals.css
  // ([data-theme='{slug}']) recolors every component with no edits. The wrapper
  // themes the reading area at SSR; ThemeScope mirrors it onto <body> so the
  // global header/footer match too.
  const themed = THEMED_SLUGS.has(project.slug) ? project.slug : undefined;

  return (
    <div data-theme={themed}>
      <ThemeScope theme={themed} />
      {project.sections && <SectionNav sections={project.sections} />}

      <Container>
        <article className="py-12 md:py-16">
          {/* back link */}
          <Reveal>
            <Link
              href="/work"
              className="font-mono text-mono text-ink-tertiary transition-colors hover:text-ink"
            >
              ← Work
            </Link>
          </Reveal>

          {/* ── EDITORIAL PROJECT OPENING ── */}
          <header className="mt-8 border-b border-border pb-12 md:pb-16">
            <Reveal>
              <div className="flex items-start justify-between gap-6 border-t border-border pt-6">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-mono text-ink-tertiary">
                    CASE {String(project.order).padStart(2, '0')}
                  </span>
                  {project.flagship && <Tag variant="accent">Flagship</Tag>}
                </div>
                <span className="font-mono text-mono text-ink-tertiary">
                  {project.year}
                </span>
              </div>
              <div className="mt-6 flex items-end justify-between gap-8">
                <h1 className="text-[clamp(56px,10vw,112px)] font-medium leading-[0.86] tracking-[-0.055em] text-ink">
                  {project.title}
                </h1>
                {project.logo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.logo}
                    alt=""
                    aria-hidden
                    className="hidden h-9 w-auto shrink-0 object-contain md:block lg:h-12"
                  />
                )}
              </div>
            </Reveal>

            <div className="mt-10 grid gap-10 md:grid-cols-12 md:items-start md:gap-12">
              <Reveal className="md:col-span-4">
                <p className="text-h3 font-normal leading-[1.4] text-ink">
                  {project.tagline}.
                </p>
                <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-border pt-6 md:grid-cols-1 lg:grid-cols-2">
                  {meta.map((m) => (
                    <div key={m.k}>
                      <dt className="mb-1.5 font-mono text-mono uppercase text-ink-tertiary">
                        {m.k}
                      </dt>
                      <dd className="text-small leading-snug text-ink">{m.v}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>

              <Reveal delay={0.06} className="md:col-span-8">
                {project.cover ? (
                  <div
                    className={`overflow-hidden rounded-card ${
                      project.coverBleed
                        ? ''
                        : 'border border-border bg-surface-sunk'
                    }`}
                  >
                    {/* Natural ratio keeps the project board intact. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.cover}
                      alt={`${project.title} cover`}
                      decoding="async"
                      className="block h-auto w-full"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[4/3] items-center justify-center rounded-card border border-border bg-surface-sunk">
                    <span className="font-mono text-mono text-ink-tertiary">
                      cover · {project.slug}
                    </span>
                  </div>
                )}
              </Reveal>
            </div>

            {/* TL;DR remains evidence-first, now as a landscape information board. */}
            <Reveal delay={0.12}>
              <section className="mt-12 border-t border-border pt-6">
                <div className="flex items-center justify-between gap-4">
                  <Tag variant="accent">TL;DR</Tag>
                  <span className="hidden font-mono text-mono uppercase tracking-[0.04em] text-ink-tertiary md:inline">
                    Problem · Action · Result
                  </span>
                </div>
                <dl className="mt-6 grid gap-6 md:grid-cols-3 md:gap-8">
                  {tldr.map((t, i) => (
                    <div
                      key={t.k}
                      className="border-t border-border pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0 md:first:border-l-0 md:first:pl-0"
                    >
                      <dt className="font-mono text-mono uppercase tracking-[0.04em] text-ink-tertiary">
                        {String(i + 1).padStart(2, '0')} · {t.k}
                      </dt>
                      <dd className="mt-3 text-small leading-[1.6] text-ink-body">
                        {t.v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            </Reveal>
          </header>

          {/* ── NARRATIVE BODY (Journal voice, composable blocks) ── */}
          <div className="relative mt-20 space-y-20 md:mt-24 md:space-y-24">
            <Body />
          </div>

          {/* ── END CTA + NEXT (IA: convert at the end of a strong story) ── */}
          <div className="mt-24 space-y-12 md:mt-32">
            <Reveal className="mx-auto w-full max-w-wide">
              <div className="flex flex-col gap-4 border-t border-border pt-10 md:flex-row md:items-center md:justify-between">
                <p className="max-w-[40ch] text-h3 font-normal leading-snug text-ink">
                  If this way of thinking fits your team, I&apos;d love to talk.
                </p>
                <Button href="/contact" arrow="right">
                  Get in touch
                </Button>
              </div>
            </Reveal>
            {next && <NextProject slug={next.slug} />}
          </div>
        </article>
      </Container>
    </div>
  );
}
