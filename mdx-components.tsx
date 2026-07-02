import type { MDXComponents } from 'mdx/types';
import Link from 'next/link';
import {
  Beat,
  Prose,
  PullQuote,
  Figure,
  SplitFigure,
  ScrollFigure,
  BeforeAfter,
  ImageRow,
  ProcessGallery,
  RejectedPath,
  InsightCallout,
  MetricGrid,
  Reflection,
  NextProject,
  ScatterField,
} from '@/components/work/blocks';

/* Global MDX component map (Next.js App Router convention).
   - Base markdown elements get the Narrative (Journal) reading styles.
   - Case-study blocks are exposed by name, so .mdx files use <Beat>,
     <PullQuote>, etc. with no per-file imports. */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    // Markdown prose — these render inside a Beat's reading column.
    p: ({ children }) => <p className="leading-[1.7]">{children}</p>,
    h3: ({ children }) => (
      <h3 className="pt-2 text-h3 font-medium text-ink">{children}</h3>
    ),
    ul: ({ children }) => (
      <ul className="list-disc space-y-2 pl-5 marker:text-ink-tertiary">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="list-decimal space-y-2 pl-5 marker:text-ink-tertiary">
        {children}
      </ol>
    ),
    li: ({ children }) => <li className="pl-1 leading-[1.6]">{children}</li>,
    strong: ({ children }) => (
      <strong className="font-medium text-ink">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    a: ({ href = '#', children }) => (
      <Link
        href={href}
        className="text-accent underline decoration-border-strong underline-offset-2 transition-colors hover:text-accent-hover hover:decoration-accent-hover"
      >
        {children}
      </Link>
    ),
    hr: () => <hr className="border-0 border-t border-border" />,
    blockquote: ({ children }) => <PullQuote>{children}</PullQuote>,

    // Composable case-study blocks.
    Beat,
    Prose,
    PullQuote,
    Figure,
    SplitFigure,
    ScrollFigure,
    BeforeAfter,
    ImageRow,
    ProcessGallery,
    RejectedPath,
    InsightCallout,
    MetricGrid,
    Reflection,
    NextProject,
    ScatterField,

    ...components,
  };
}
