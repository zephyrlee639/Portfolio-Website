export type Metric = {
  value: string;
  label: string;
};

export type Section = {
  id: string;
  label: string;
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  role: string;
  timeline: string;
  platform: string;
  team: string;
  year: string;
  metrics: Metric[];
  // TL;DR — problem → what I did → result (Law A: case studies are
  // self-sufficient landing pages, so this rides up front on every study).
  tldr: { problem: string; whatIDid: string; result: string };
  featured: boolean; // shows on Home
  flagship: boolean; // deepest case study, gets in-page nav
  // Flagship-only in-page section nav (anchors must match Beat ids in the MDX).
  sections?: Section[];
  order: number;
  cover?: string; // /public/work/{slug}/cover.* — placeholder until added
  coverBleed?: boolean; // cover image carries its own full scene — drop the frame
  logo?: string; // optional wordmark shown beside the case-study title
};

// ── The single source of truth for all projects ──────────────
// Adding a project = adding one entry here + one content/work/{slug}.mdx body.
// Home, the Work index, the case-study route, and the sitemap all read this.
export const projects: Project[] = [
  {
    slug: 'aura',
    title: 'Aura',
    tagline: 'AI emotional intelligence for daily check-ins',
    role: 'Project lead · research → UI/UX',
    timeline: '2023 · ~10 months',
    platform: 'iOS',
    team: 'Sole designer · cross-functional team',
    year: '2023',
    metrics: [
      { value: '2.2×', label: '30-day retention' },
      { value: '+26%', label: 'daily check-in rate' },
      { value: '4.7★', label: 'beta rating' },
    ],
    tldr: {
      problem:
        'Mood apps ask people to log how they feel and give almost nothing back — clinical trackers, manual diaries, or mood bolted onto fitness, none turning emotional data into calm, personal insight. And the audience splits in two: quick glancers and deep readers, both underserved.',
      whatIDid:
        'Led research and the full UI/UX for an AI emotional-perception app, resolving three core tensions into a layered-disclosure structure — one plain emotional state up front, depth a tap away — and built the calm dark design system from scratch.',
      result:
        'A daily emotional companion that holds a 20-second glance and a deep trend read at once: 30-day retention 2.2×, daily check-in rate +26%, 4.7★ in beta.',
    },
    featured: true,
    flagship: true,
    cover: '/work/aura/hero.png',
    sections: [
      { id: 'context', label: 'Context' },
      { id: 'problem', label: 'Problem' },
      { id: 'research', label: 'Research' },
      { id: 'structure', label: 'Structure' },
      { id: 'design', label: 'Design' },
      { id: 'craft', label: 'Craft' },
      { id: 'impact', label: 'Impact' },
    ],
    order: 2,
  },
  {
    slug: 'vetis',
    title: 'Vetis',
    tagline: 'An AI knowledge base for biopharmaceutical research labs',
    role: 'Lead Experience Designer · UI/UX',
    timeline: '2025 · ~3 months',
    platform: 'Web · desktop app',
    team: 'Lead designer · cross-functional product team',
    year: '2025',
    metrics: [
      { value: '−42%', label: 'time lost to document search' },
      { value: '3×', label: 'faster knowledge-base setup' },
      { value: '4.6★', label: 'pilot-team rating' },
    ],
    tldr: {
      problem:
        'Biopharma labs adopt research tools for rigor, then lose half their value to fragmentation — records, samples, and analysis scattered across disconnected systems, with researchers spending nearly half their day just hunting for documents.',
      whatIDid:
        'Led the UI/UX for an AI-powered B2B knowledge base that unifies experimental records, sample traceability, and data into one answer-first system — making asking the front door, with cited NLP answers, auto-tagging, and a design system built from scratch.',
      result:
        'An AI-native lab workspace that turns scattered knowledge into instant, cited answers — cutting document-search time and standardizing the research data lifecycle.',
    },
    featured: true,
    flagship: false,
    cover: '/work/vetis/cover.png',
    coverBleed: true,
    // Non-flagship, but defines sections so the in-page nav renders (the nav is
    // gated on `sections`, not `flagship` — see work/[slug]/page.tsx).
    sections: [
      { id: 'context', label: 'Context' },
      { id: 'research', label: 'Research' },
      { id: 'structure', label: 'Structure' },
      { id: 'design', label: 'Design' },
      { id: 'craft', label: 'Craft' },
      { id: 'outcome', label: 'Outcome' },
    ],
    order: 3,
  },
  {
    slug: 'foto-cube',
    title: 'Foto Cube',
    tagline: 'A glanceable smart-display assistant for the shared home',
    role: 'UI/UX & AI feature interface design',
    timeline: '2023 · concept-to-UI',
    platform: 'Hardware · smart desktop display',
    team: 'Designer · cross-functional hardware team',
    year: '2023',
    metrics: [],
    tldr: {
      problem:
        'A smart desktop display lives on a kitchen counter or shelf, read at a glance by several household members of different ages — yet the category default is to treat it like a tablet app you operate, burying the day’s essentials under chrome built for focused, one-person use.',
      whatIDid:
        'Led the UI/UX iterations and AI feature interface design for a North-American consumer hardware product — reframing it around glance-based use, building an information architecture that surfaces time-sensitive content first, and a modular, themeable design system that stays legible across the room.',
      result:
        'A context-aware home display that turns a traditional photo frame into an at-a-glance assistant — photos, calendar, and tasks resolved into one calm, always-on screen.',
    },
    featured: true,
    flagship: false,
    cover: '/work/foto-cube/cover.png',
    coverBleed: true,
    // Non-flagship, but defines sections so the in-page nav renders (gated on
    // `sections`, not `flagship` — see work/[slug]/page.tsx).
    sections: [
      { id: 'context', label: 'Context' },
      { id: 'structure', label: 'Structure' },
      { id: 'craft', label: 'Craft' },
    ],
    order: 4,
  },
  {
    slug: 'monsora',
    title: 'Monsora',
    tagline: 'A 0→1 screening-and-feedback platform for early-stage creators',
    role: 'Sole UI/UX Designer · 0→1 MVP',
    timeline: '2026 · 2 months (1 mo design)',
    platform: 'Web · responsive',
    team: 'Founder · PM · eng · me (sole designer)',
    year: '2026',
    metrics: [
      { value: '0→1', label: 'MVP as sole designer' },
      { value: '3', label: 'design iterations' },
    ],
    tldr: {
      problem:
        'AI-video and IP-prototype creators sit on half-finished work they won\'t post publicly — and any feedback platform hits a cold-start trap: everyone wants feedback, almost no one volunteers to give it.',
      whatIDid:
        'As the only designer, I took the MVP from product definition to dev handoff — designing a reciprocity mechanism and a "seed → growth guide" product language that fix review supply and lower the fear of exposing unfinished work, and building the design system from scratch.',
      result:
        'A low-pressure, creator-friendly screening MVP that reframes "being judged" as "being helped." Shipped 0→1; V2 in progress.',
    },
    featured: true,
    flagship: true,
    cover: '/work/monsora/hero.png',
    coverBleed: true,
    logo: '/work/monsora/logo.png',
    sections: [
      { id: 'context', label: 'Context' },
      { id: 'problem', label: 'Problem' },
      { id: 'research', label: 'Research' },
      { id: 'structure', label: 'Structure' },
      { id: 'design', label: 'Design' },
      { id: 'craft', label: 'Craft' },
      { id: 'impact', label: 'Impact' },
    ],
    order: 1,
  },
  {
    slug: 'humidity',
    title: 'Humidity App',
    tagline: 'Making an invisible number something you act on',
    role: 'Designer & iOS engineer · solo',
    timeline: '2025 · 3 weeks',
    platform: 'iOS · SwiftUI',
    team: 'solo · design + build',
    year: '2025',
    metrics: [
      { value: '1', label: 'number that matters' },
      { value: '3 wk', label: 'design to build, solo' },
    ],
    tldr: {
      problem:
        'Humidity is a number most people ignore because no app tells them what to do about it — 47% reads the same as 60% if neither means anything.',
      whatIDid:
        'Designed a single-number interface that translates raw humidity into a plain-language comfort state and one suggested action, then built it in SwiftUI.',
      result:
        'An everyday utility that turns an ignored sensor reading into a glanceable, actionable comfort cue.',
    },
    featured: true,
    flagship: false,
    order: 5,
  },
];

export const getProjects = () =>
  [...projects].sort((a, b) => a.order - b.order);

export const getFeaturedProjects = () =>
  getProjects().filter((p) => p.featured);

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);

export const getProjectSlugs = () => projects.map((p) => p.slug);

// Next project in reading order (wraps around) — powers the NextProject block.
export const getNextProject = (slug: string) => {
  const ordered = getProjects();
  const i = ordered.findIndex((p) => p.slug === slug);
  if (i === -1) return undefined;
  return ordered[(i + 1) % ordered.length];
};
