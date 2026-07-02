import { ReactNode } from 'react';
import Link from 'next/link';
import { Reveal } from '@/components/primitives/Reveal';
import { Media } from './Media';
import { HScrollStrip, ScrollViewport } from './ScrollAffordance';
import { getProject, type Metric } from '@/lib/projects';

export { Figure } from './Figure';
export { SectionNav } from './SectionNav';

/* ============================================================
   Composable case-study blocks (Narrative / Journal voice).
   Authors assemble only the blocks a story needs — never a
   fixed template. Styling references design tokens only.
   ============================================================ */

const READ = 'mx-auto w-full max-w-read';
const MEDIA = 'mx-auto w-full max-w-wide';
const WIDE = 'mx-auto w-full max-w-wide';

/* ── Beat ──────────────────────────────────────────────────
   A narrative section: mono number + label, optional title,
   then prose. Carries the anchor id used by the flagship nav. */
export function Beat({
  n,
  label,
  title,
  id,
  mark,
  children,
}: {
  n?: string;
  label: string;
  title?: string;
  id?: string;
  /* Optional small IP/character image shown beside the section label. */
  mark?: string;
  children: ReactNode;
}) {
  return (
    <Reveal as="section" className={WIDE}>
      <div
        id={id}
        className="scroll-mt-28 border-t border-border pt-6 md:grid md:grid-cols-[minmax(180px,0.8fr)_minmax(0,2.2fr)] md:gap-12"
      >
        <div>
          <div className="flex items-center gap-3">
            {mark && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={mark}
                alt=""
                aria-hidden
                className="h-7 w-7 shrink-0 object-contain"
              />
            )}
            <div className="flex items-baseline gap-4">
              {n && (
                <span className="font-mono text-mono text-ink-tertiary">
                  {n}
                </span>
              )}
              <span className="font-mono text-mono uppercase tracking-[0.04em] text-ink-tertiary">
                {label}
              </span>
            </div>
          </div>
          {title && (
            <h2 className="mt-5 text-h2 font-medium tracking-[-0.02em] text-ink">
              {title}
            </h2>
          )}
        </div>
        <div className="mt-8 min-w-0 space-y-6 text-body-read text-ink-body md:mt-0">
          {children}
        </div>
      </div>
    </Reveal>
  );
}

/* ── Prose ──── stand-alone reading-column text (when not in a Beat) */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <Reveal className={`${READ} space-y-6 text-body-read text-ink-body`}>
      {children}
    </Reveal>
  );
}

/* ── PullQuote ──── the one Newsreader serif accent */
export function PullQuote({ children }: { children: ReactNode }) {
  return (
    <Reveal className={READ}>
      <blockquote className="border-l-2 border-accent pl-6 font-serif text-[clamp(21px,3vw,25px)] italic leading-[1.4] text-ink">
        {children}
      </blockquote>
    </Reveal>
  );
}

/* ── InsightCallout ──── the research climax, highlighted */
export function InsightCallout({
  label = 'Insight',
  children,
}: {
  label?: string;
  children: ReactNode;
}) {
  return (
    <Reveal className={READ}>
      <div className="rounded-panel border border-border bg-surface-sunk p-7 md:p-8">
        <span className="font-mono text-mono uppercase tracking-[0.04em] text-accent">
          {label}
        </span>
        <div className="mt-3 text-h3 font-normal leading-[1.45] text-ink">
          {children}
        </div>
      </div>
    </Reveal>
  );
}

/* ── RejectedPath ──── a direction + why it was rejected (first-class) */
export function RejectedPath({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <Reveal className={READ}>
      <div className="rounded-panel bg-surface-sunk p-7 md:p-8">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center rounded-[5px] border border-border bg-surface px-2 py-1 font-mono text-[11px] uppercase tracking-[0.04em] text-ink-secondary">
            Rejected
          </span>
          <h3 className="text-h3 font-medium text-ink">{title}</h3>
        </div>
        <div className="mt-4 space-y-4 text-body-ui text-ink-body">
          {children}
        </div>
      </div>
    </Reveal>
  );
}

/* ── Reflection ──── what was learned / what I'd redo */
export function Reflection({ children }: { children: ReactNode }) {
  return (
    <Reveal as="section" className={READ}>
      <div className="border-t border-border pt-6">
        <span className="font-mono text-mono uppercase tracking-[0.04em] text-ink-tertiary">
          Reflection
        </span>
        <div className="mt-6 space-y-6 text-body-read text-ink-body">
          {children}
        </div>
      </div>
    </Reveal>
  );
}

/* ── BeforeAfter ──── iteration comparison.
   Renders real images when *Src props are supplied, else labeled placeholders
   (via the shared Media primitive). `ratio` overrides the default per pair. */
export function BeforeAfter({
  before,
  after,
  beforeSrc,
  afterSrc,
  ratio = 'aspect-[4/3]',
  caption,
}: {
  before: string;
  after: string;
  beforeSrc?: string;
  afterSrc?: string;
  ratio?: string;
  caption?: string;
}) {
  const pair = [
    { tag: 'Before', label: before, src: beforeSrc },
    { tag: 'After', label: after, src: afterSrc },
  ];
  return (
    <Reveal className={MEDIA}>
      {/* Both cells share one box ratio, so the columns are equal height. Set
          `ratio` to the SHORTER image's ratio: it fits exactly while the taller
          image scrolls internally instead of stretching the row. */}
      <div className="grid gap-4 md:grid-cols-2">
        {pair.map((c) => (
          <figure key={c.tag} className="space-y-3">
            {c.src ? (
              <ScrollViewport className={ratio}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.src}
                  alt={`${c.tag}: ${c.label}`}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full"
                />
              </ScrollViewport>
            ) : (
              <div
                className={`flex ${ratio} items-center justify-center rounded-card border border-border bg-surface-sunk`}
              >
                <span className="font-mono text-mono text-ink-tertiary">
                  {c.label}
                </span>
              </div>
            )}
            <figcaption className="font-mono text-mono uppercase tracking-[0.04em] text-ink-tertiary">
              {c.tag} · {c.label}
            </figcaption>
          </figure>
        ))}
      </div>
      {caption && (
        <p className="mt-4 font-mono text-mono text-ink-tertiary">{caption}</p>
      )}
    </Reveal>
  );
}

/* ── ProcessGallery ──── exploration / parallel options.
   Each item renders a real image when `src` is supplied, else a placeholder. */
export function ProcessGallery({
  items,
  ratio = 'aspect-square',
  caption,
}: {
  items: { label: string; caption?: string; src?: string }[];
  ratio?: string;
  caption?: string;
}) {
  // Columns track the item count so the row always fills the full width
  // (two items shouldn't leave an empty third column biased to the left).
  const cols =
    items.length === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : 'grid-cols-2 md:grid-cols-3';
  return (
    <Reveal className={MEDIA}>
      {/* Shared box `ratio` keeps the cells equal height. Set it to the
          SHORTEST image's ratio so that one fits exactly and any taller image
          scrolls internally rather than stretching the row. */}
      <div className={`grid gap-4 ${cols}`}>
        {items.map((it, i) => (
          <figure key={i} className="space-y-2">
            {it.src ? (
              <ScrollViewport className={ratio}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={it.src}
                  alt={it.label}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full"
                />
              </ScrollViewport>
            ) : (
              <div
                className={`flex ${ratio} items-center justify-center rounded-card border border-border bg-surface-sunk`}
              >
                <span className="font-mono text-mono text-ink-tertiary">
                  {it.label}
                </span>
              </div>
            )}
            <figcaption className="font-mono text-mono text-ink-tertiary">
              {it.caption ?? it.label}
            </figcaption>
          </figure>
        ))}
      </div>
      {caption && (
        <p className="mt-4 font-mono text-mono text-ink-tertiary">{caption}</p>
      )}
    </Reveal>
  );
}

/* ── ScrollFigure ──── a single tall image inside a capped-height viewport
   that scrolls internally, so a long exploration board scrolls in place rather
   than dominating the page. Caption sits below the box (outside the scroller).
   `className` sets the box height (default 70vh). Non-interactive like all media. */
export function ScrollFigure({
  src,
  alt = '',
  caption,
  className = 'h-[70vh]',
}: {
  src: string;
  alt?: string;
  caption?: string;
  className?: string;
}) {
  return (
    <Reveal className={MEDIA}>
      <figure>
        <ScrollViewport className={className}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full"
          />
        </ScrollViewport>
        {caption && (
          <figcaption className="mt-4 font-mono text-mono text-ink-tertiary">
            {caption}
          </figcaption>
        )}
      </figure>
    </Reveal>
  );
}

/* ── ImageRow ──── a horizontal-scroll strip of images at the reading-column
   width. Each image keeps its natural ratio at a shared height; the row scrolls
   left/right when the images exceed the column. Non-interactive like all media. */
export function ImageRow({
  items,
  caption,
}: {
  items: { src?: string; label?: string; caption?: string }[];
  caption?: string;
}) {
  return (
    <Reveal className={WIDE}>
      <HScrollStrip>
        {items.map((it, i) => (
          <figure key={i} className="shrink-0 snap-start space-y-2">
            {it.src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={it.src}
                alt={it.label ?? ''}
                loading="lazy"
                decoding="async"
                className="block h-[300px] w-auto rounded-card border border-border sm:h-[440px]"
              />
            ) : (
              <div className="flex h-[300px] w-[280px] items-center justify-center rounded-card border border-border bg-surface-sunk sm:h-[440px]">
                <span className="font-mono text-[11px] text-ink-tertiary">
                  {it.label ?? 'figure'}
                </span>
              </div>
            )}
            {(it.caption ?? it.label) && (
              <figcaption className="font-mono text-mono text-ink-tertiary">
                {it.caption ?? it.label}
              </figcaption>
            )}
          </figure>
        ))}
      </HScrollStrip>
      {caption && (
        <p className="mt-4 font-mono text-mono text-ink-tertiary">{caption}</p>
      )}
    </Reveal>
  );
}

/* ── SplitFigure ──── text on one side, a single image on the other.
   Use when a passage and its screenshot belong together and the image is
   tall enough that a full-width figure would dwarf the prose. Text takes the
   larger column; the image column is narrower so the media stays compact.
   `reverse` puts the image on the left instead. `scroll` puts a tall image in
   an internal-scroll viewport that (on md+) stretches to the text column's
   height — so a very long screenshot scrolls in place instead of dwarfing the
   prose. */
export function SplitFigure({
  src,
  alt = '',
  label,
  caption,
  ratio = 'aspect-[4/3]',
  reverse = false,
  scroll = false,
  children,
}: {
  src?: string;
  alt?: string;
  label?: string;
  caption?: string;
  ratio?: string;
  reverse?: boolean;
  scroll?: boolean;
  children: ReactNode;
}) {
  return (
    <Reveal className={WIDE}>
      <div className="grid gap-8 md:grid-cols-[1fr_1.2fr] md:items-start md:gap-12">
        <div
          className={`space-y-6 text-body-read text-ink-body ${
            reverse ? 'md:order-2' : ''
          }`}
        >
          {children}
        </div>
        <figure
          className={`${reverse ? 'md:order-1 ' : ''}${
            scroll && src ? 'md:relative md:self-stretch' : ''
          }`}
        >
          {scroll && src ? (
            <ScrollViewport className="h-[70vh] md:absolute md:inset-0 md:h-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={alt}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
            </ScrollViewport>
          ) : (
            <Media src={src} alt={alt} label={label} ratio={ratio} />
          )}
          {caption && !scroll && (
            <figcaption className="mt-4 font-mono text-mono text-ink-tertiary">
              {caption}
            </figcaption>
          )}
        </figure>
      </div>
    </Reveal>
  );
}

/* ── MetricGrid ──── outcome numbers, large */
export function MetricGrid({ metrics }: { metrics: Metric[] }) {
  return (
    <Reveal className={READ}>
      <dl className="grid grid-cols-1 gap-x-8 gap-y-8 border-t border-border pt-8 sm:grid-cols-3">
        {metrics.map((m) => (
          <div key={m.label}>
            <dt className="text-[clamp(32px,5vw,44px)] font-medium leading-none tracking-[-0.015em] text-ink">
              {m.value}
            </dt>
            <dd className="mt-2 font-mono text-mono text-ink-tertiary">
              {m.label}
            </dd>
          </div>
        ))}
      </dl>
    </Reveal>
  );
}

/* ── NextProject ──── threads the reading onward */
export function NextProject({ slug }: { slug: string }) {
  const project = getProject(slug);
  if (!project) return null;
  return (
    <Reveal className={WIDE}>
      <Link
        href={`/work/${project.slug}`}
        className="group block rounded-panel border border-border p-8 transition-colors duration-base ease-out hover:border-border-strong md:p-10"
      >
        <span className="font-mono text-mono uppercase tracking-[0.04em] text-ink-tertiary">
          Next project
        </span>
        <div className="mt-4 flex items-baseline justify-between gap-4">
          <h2 className="text-h2 font-medium tracking-[-0.01em] text-ink">
            {project.title}
          </h2>
          <span
            aria-hidden
            className="text-h3 text-ink-tertiary transition-transform duration-fast ease-out group-hover:translate-x-[2px] group-hover:text-ink"
          >
            →
          </span>
        </div>
        <p className="mt-2 max-w-[48ch] text-body-ui text-ink-secondary">
          {project.tagline}.
        </p>
      </Link>
    </Reveal>
  );
}

/* ── ScatterField ──── decorative IP characters scattered down the page
   gutters. Purely ornamental (aria-hidden, non-interactive). Hidden below lg,
   where there's no room beside the reading column. Anchors to the nearest
   positioned ancestor (the narrative body, made `relative` in the page), so
   placing it once at the top of an MDX file scatters marks the full length of
   the story without taking up any layout space. */
export function ScatterField({ srcs }: { srcs: string[] }) {
  const marks = [
    { top: '5%', side: 'left', size: 'h-9 w-9', rot: '-rotate-6' },
    { top: '19%', side: 'right', size: 'h-11 w-11', rot: 'rotate-6' },
    { top: '35%', side: 'left', size: 'h-8 w-8', rot: 'rotate-3' },
    { top: '51%', side: 'right', size: 'h-10 w-10', rot: '-rotate-6' },
    { top: '67%', side: 'left', size: 'h-11 w-11', rot: 'rotate-6' },
    { top: '82%', side: 'right', size: 'h-9 w-9', rot: '-rotate-3' },
  ] as const;
  if (!srcs.length) return null;
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 hidden select-none lg:block"
    >
      {marks.map((m, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={i}
          src={srcs[i % srcs.length]}
          alt=""
          className={`absolute ${m.size} ${m.rot} object-contain opacity-90 ${
            m.side === 'left' ? 'left-0' : 'right-0'
          }`}
          style={{ top: m.top }}
        />
      ))}
    </div>
  );
}
