# PROJECT.md

Project charter for Zephyr Lee's product design portfolio. This is the top-level
document — read it first. Visual rules live in `DESIGN_SYSTEM.md`; structure and
navigation live in `IA.md`.

---

## 1. What this is

A personal portfolio for applying to senior/staff **Product Designer / UX
Designer** roles at top product companies (Apple, Google, Meta, Airbnb, Stripe,
Linear, Vercel, Notion, Anthropic, OpenAI).

**The single goal is to get interviews.** Every decision is judged against that,
not against looking impressive. The portfolio is itself the first design artifact
a hiring manager evaluates, so the site's own craft, restraint, and information
hierarchy are part of the argument.

---

## 2. Guiding philosophy — "Editorial Restraint"

1. **The portfolio is the work.** Its typography, whitespace, density, and
   reading rhythm prove design ability more than any adjective could.
2. **Content density over visual density.** No gradient, glow, or ornament that
   isn't carrying information or serving readability. A senior reviewer reads
   decoration as "hiding empty content."
3. **Show the middle, not just the result.** Rejected directions, iteration dead
   ends, and the reasoning behind trade-offs are what separate a product designer
   from a Dribbble shot. Judgment only lives in the process.
4. **Read like a magazine, not a landing page.** Tension → analysis → research →
   design → validation → outcome → reflection. Make the reader want to keep going.

---

## 3. Two standing rules (apply to every phase)

These override convenience. If a section or feature can't satisfy both, it's cut.

**Rule 1 — Every section must earn its place.**
If a block doesn't help tell the design story, demonstrate judgment, or provide
evidence, delete it. Don't keep it for completeness. (This is why case studies
are composable blocks, not a fixed 14-chapter template — see `IA.md` §5.)

**Rule 2 — Design thinking over deliverables.**
Prefer showing *why* a decision was made, what was traded off, and what failed,
over showing more finished UI.

---

## 4. Tech stack

| Concern        | Choice                                  |
|----------------|-----------------------------------------|
| Framework      | Next.js 14 (App Router)                 |
| Language       | TypeScript (strict)                     |
| Styling        | Tailwind CSS (token-driven)             |
| Animation      | Framer Motion                           |
| Fonts          | Geist Sans / Geist Mono / Newsreader — all self-hosted |
| Content (next) | MDX (case studies, phase 3)             |

Self-hosted fonts mean the build never depends on a network fetch. Static-first:
every page prerenders to static HTML/SSG for performance.

> **npm audit note:** pinned to Next 14.2.x (latest patch). Remaining advisories
> need a major version jump and don't affect a static portfolio — safe to leave.

---

## 5. Project structure

```
portfolio/
├── PROJECT.md            ← this file
├── DESIGN_SYSTEM.md      ← visual language spec
├── IA.md                 ← information architecture
├── README.md             ← how to run locally
├── src/
│   ├── app/              # routes (App Router)
│   │   ├── page.tsx              Home
│   │   ├── work/page.tsx         Work index
│   │   ├── work/[slug]/page.tsx  Case study (placeholder → MDX in phase 3)
│   │   ├── about / resume / contact
│   │   ├── layout.tsx            fonts + header/footer + global metadata
│   │   ├── globals.css           ← design tokens (CSS variables)
│   │   ├── sitemap.ts / robots.ts
│   │   └── not-found.tsx
│   ├── components/
│   │   ├── layout/      Header, Footer
│   │   ├── primitives/  Container, Section, Reveal, Button, Eyebrow, Tag
│   │   └── work/        ProjectCard, ProjectRow
│   └── lib/
│       ├── projects.ts  ← single source of truth for all projects
│       └── fonts.ts     font loading
└── public/fonts/        Newsreader woff2
```

---

## 6. Content vs. code boundary (scalability)

The code layer changes rarely; the content layer grows often.

- **Code:** components, design tokens, layout, routing, motion.
- **Content:** `src/lib/projects.ts` today; `content/work/*.mdx` from phase 3.

**Adding a project** = add one entry to `projects.ts` (later: one `.mdx` file +
images). Home "Selected work" and the Work index both read from that one list —
no component edits. This is how "组件化 / 可扩展 / 统一系统 / 不重复代码" is satisfied.

---

## 7. The projects

A **1 deep + 2 focused** structure.

| Project    | Role         | Depth                                    |
|------------|--------------|------------------------------------------|
| **Aura**   | Flagship     | Full 7-beat narrative, deepest study     |
| Vetis      | Focused      | Same quality, tighter — strongest decisions only |
| Foto Cube  | Focused      | Same quality, tighter — one bold constraint |

Hiring managers fully read 1, maybe 2 case studies. Concentrating firepower on
the strongest (Aura) beats three medium studies. Focused projects deliberately
do **not** fill every chapter — they show their most valuable design decisions.

---

## 8. Build process (staged, review-gated)

We move like a real product team: each phase is reviewed before the next starts.

| Phase | Output                                          | Mode |
|-------|-------------------------------------------------|------|
| 1     | Design System (visual language proof)           | static preview |
| 2 ✓   | Full pages — Home / Work / About / Resume / Contact + nav + responsive | real Next.js |
| 3     | Case studies — Aura (flagship) + Vetis + Foto Cube, MDX block system | real Next.js |
| 4     | Remaining page polish                           | real Next.js |
| 5     | Motion refinement                               | real Next.js |
| 6     | Performance (Lighthouse >95 across the board)   | real Next.js |

**Current status: Phase 3 in progress.** The MDX composable-block case-study
system is built (all blocks from `IA.md` §5, flagship in-page nav, click-to-zoom
`Figure`) and all five case studies are authored. Two real shipped apps —
**Monsora** and **Humidity App** — were added as projects per the owner's
direction, so the set is now 5 (this departs from the "1 deep + 2 focused"
shape in §7). Order: Monsora · Aura · Vetis · Foto Cube · Humidity App.

Implementation note (for review): per-project metadata (incl. `tldr`) stays in
`src/lib/projects.ts` as the single manifest that Home / Work / sitemap /
`generateStaticParams` all read; each `content/work/{slug}.mdx` carries only the
narrative body. This keeps every index working while satisfying the MDX
direction. **Monsora** is written from the real project (PRD + visual brief): a 0→1
screening-and-feedback platform for AI-video / IP creators, sole UI/UX designer,
~1 month, web. **Humidity App** copy is still realistic *sample* content to be
replaced with real details. Media are still placeholder frames (no
`public/work/*` images yet). Not yet run: `npm install && npm run build`.

---

## 9. Performance & quality targets

- Lighthouse Performance / Accessibility / SEO / Best Practices all **> 95**.
- Images: lazy-loaded, click-to-zoom, AVIF/WebP, modern formats.
- Full `prefers-reduced-motion` support — the site works completely with
  animation off.
- WCAG: body and links meet AA+ contrast on Cloud Dancer (verified — see
  `DESIGN_SYSTEM.md`).

---

## 10. Run locally

Requires Node 22+, npm 10+.

```bash
npm install
npm run dev      # → http://localhost:3000
npm run build    # production build
npm start        # serve production build
```
