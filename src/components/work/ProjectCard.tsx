import Link from 'next/link';
import Image from 'next/image';
import { Project } from '@/lib/projects';
import { Tag } from '@/components/primitives/Text';

// Editorial project spread — a web translation of a landscape portfolio board.
// The cover is always visible; title, context, evidence and metadata share one
// composed canvas instead of hiding behind hover.
export function ProjectSpread({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const reverse = index % 2 === 1;

  return (
    <Link
      href={`/work/${project.slug}`}
      className="group block border-t border-border py-12 last:border-b md:py-16"
    >
      <div className="mb-8 flex items-start justify-between gap-6">
        <div className="flex min-w-0 items-start gap-4 md:gap-6">
          <span className="pt-2 font-mono text-mono text-ink-tertiary md:pt-3">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div>
            <h2 className="text-[clamp(38px,6vw,72px)] font-medium leading-[0.95] tracking-[-0.035em] text-ink">
              {project.title}
            </h2>
            <p className="mt-3 max-w-[46ch] text-body-ui text-ink-secondary md:text-body-read">
              {project.tagline}.
            </p>
          </div>
        </div>
        <span className="hidden shrink-0 font-mono text-mono text-ink-tertiary sm:block">
          {project.year}
        </span>
      </div>

      <div className="grid gap-8 md:grid-cols-12 md:items-end md:gap-12">
        <div className={reverse ? 'md:order-2 md:col-span-7' : 'md:col-span-7'}>
          {project.cover ? (
            <div
              className={`overflow-hidden rounded-card ${
                project.coverBleed ? '' : 'border border-border bg-surface'
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.cover}
                alt={`${project.title} cover`}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full transition-transform duration-slow ease-out group-hover:scale-[1.01]"
              />
            </div>
          ) : (
            <div className="flex aspect-[4/3] items-center justify-center rounded-card border border-border bg-surface-sunk">
              <span className="font-mono text-mono text-ink-tertiary">
                cover · {project.slug}
              </span>
            </div>
          )}
        </div>

        <div
          className={`md:col-span-5 ${reverse ? 'md:order-1' : ''}`}
        >
          <div className="flex flex-wrap gap-2">
            {project.flagship && <Tag variant="accent">Flagship</Tag>}
            <Tag variant="neutral">{project.platform}</Tag>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-border pt-6">
            <div>
              <dt className="font-mono text-mono uppercase text-ink-tertiary">
                Role
              </dt>
              <dd className="mt-2 text-small text-ink">{project.role}</dd>
            </div>
            <div>
              <dt className="font-mono text-mono uppercase text-ink-tertiary">
                Timeline
              </dt>
              <dd className="mt-2 text-small text-ink">{project.timeline}</dd>
            </div>
          </dl>

          {project.metrics.length > 0 && (
            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-6">
              {project.metrics.slice(0, 2).map((metric) => (
                <div key={metric.label}>
                  <div className="text-h2 font-medium text-ink">
                    {metric.value}
                  </div>
                  <div className="mt-1 font-mono text-mono text-ink-tertiary">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          <span className="mt-8 inline-flex items-center gap-2 text-body-ui font-medium text-accent">
            View case study
            <span className="transition-transform duration-fast group-hover:translate-x-1">
              →
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}

// Legacy flagship-style large card, retained for possible focused placements.
export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/work/${project.slug}`} className="group block">
      <div className="grid gap-6 md:grid-cols-[1.1fr_1fr] md:items-center">
        {project.cover ? (
          <div className="relative aspect-[4/3] overflow-hidden rounded-card border border-border bg-surface-sunk transition-colors duration-base ease-out group-hover:border-border-strong">
            <Image
              src={project.cover}
              alt={`${project.title} cover`}
              fill
              sizes="(max-width: 768px) 100vw, 540px"
              className="object-cover transition-transform duration-base ease-out group-hover:scale-[1.01]"
            />
          </div>
        ) : (
          <div className="flex aspect-[4/3] items-center justify-center rounded-card border border-border bg-surface-sunk transition-colors duration-base ease-out group-hover:border-border-strong">
            <span className="font-mono text-mono text-ink-tertiary">
              cover · {project.slug}
            </span>
          </div>
        )}
        <div>
          <div className="mb-3 flex items-center gap-3">
            <h3 className="text-h3 font-medium tracking-[-0.01em] text-ink">
              {project.title}
            </h3>
            {project.flagship && <Tag variant="accent">Flagship</Tag>}
          </div>
          <p className="mb-6 max-w-[42ch] text-body-ui text-ink-secondary">
            {project.tagline}.
          </p>
          <div className="flex gap-8 border-t border-border pt-5">
            {project.metrics.slice(0, 2).map((m) => (
              <div key={m.label}>
                <div className="text-h3 font-medium text-ink">{m.value}</div>
                <div className="mt-0.5 font-mono text-mono text-ink-tertiary">
                  {m.label}
                </div>
              </div>
            ))}
            <div className="self-center font-mono text-mono text-ink-tertiary">
              {project.platform} · {project.year}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

// Collapsed-by-default list row that expands on hover to reveal a preview
// (cover + headline metrics + read affordance). Pure CSS — animates the
// grid-template-rows 0fr→1fr, so it degrades to a static row with motion off
// and on touch devices that have no hover. Used on both Home and the Work index.
export function ProjectRow({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group block border-t border-border last:border-b"
    >
      {/* Collapsed header — always visible */}
      <div className="flex items-center justify-between py-6">
        <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-4">
          <span className="flex items-center gap-3">
            <span className="text-h3 font-medium text-ink">{project.title}</span>
            {project.flagship && <Tag variant="accent">Flagship</Tag>}
          </span>
          <span className="text-body-ui text-ink-secondary transition-colors duration-fast group-hover:text-ink">
            {project.tagline}.
          </span>
        </div>
        <span className="ml-4 shrink-0 font-mono text-mono text-ink-tertiary">
          {project.platform} · {project.year}
        </span>
      </div>

      {/* Expanding preview — collapsed (0fr) by default, opens (1fr) on hover */}
      <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-base ease-out group-hover:grid-rows-[1fr] motion-reduce:transition-none">
        <div className="overflow-hidden">
          <div className="grid gap-6 pb-8 md:grid-cols-[0.65fr_1fr] md:items-center">
            {project.cover ? (
              <div className="relative aspect-[16/10] w-full max-w-[320px] overflow-hidden rounded-card border border-border bg-surface-sunk">
                <Image
                  src={project.cover}
                  alt={`${project.title} cover`}
                  fill
                  sizes="(max-width: 768px) 100vw, 320px"
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="flex aspect-[16/10] w-full max-w-[320px] items-center justify-center rounded-card border border-border bg-surface-sunk">
                <span className="font-mono text-mono text-ink-tertiary">
                  cover · {project.slug}
                </span>
              </div>
            )}
            <div>
              {project.metrics.length > 0 && (
                <div className="flex gap-8 border-t border-border pt-5">
                  {project.metrics.slice(0, 2).map((m) => (
                    <div key={m.label}>
                      <div className="text-h3 font-medium text-ink">{m.value}</div>
                      <div className="mt-0.5 font-mono text-mono text-ink-tertiary">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <span className="mt-6 inline-flex items-center gap-1.5 text-body-ui font-medium text-accent">
                Read case study
                <span className="transition-transform duration-fast group-hover:translate-x-0.5">
                  →
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
