# Zephyr Lee — Portfolio

Product design portfolio. Next.js 14 (App Router) · TypeScript · Tailwind · Framer Motion.

## Run locally

Requires Node 22+ and npm 10+.

```bash
npm install
npm run dev
```

Open http://localhost:3000

```bash
npm run build   # production build
npm start       # serve the production build
```

> On `npm install` you may see an `npm audit` notice for Next.js. The build is
> pinned to Next 14.2.x (latest patch). The remaining advisories require a major
> version jump and don't affect a static portfolio — safe to leave for now.

## Structure

```
src/
  app/                 # routes (App Router)
    page.tsx           # Home
    work/page.tsx      # Work index
    work/[slug]/       # Case study (placeholder — full MDX system comes next phase)
    about / resume / contact
    layout.tsx         # fonts + header/footer + global metadata
    globals.css        # ← design tokens live here (CSS variables)
  components/
    layout/            # Header, Footer
    primitives/        # Container, Section, Reveal, Button, Eyebrow, Tag
    work/              # ProjectCard, ProjectRow
  lib/
    projects.ts        # ← single source of truth for all projects
    fonts.ts           # Geist Sans/Mono + Newsreader (all self-hosted)
public/
  fonts/               # Newsreader woff2
```

## Design tokens

All colors / spacing / type / radius live as CSS variables in
`src/app/globals.css` and are wired into Tailwind via `tailwind.config.ts`.
Components never hard-code values — they use token classes (`bg-bg`, `text-ink`,
`max-w-read`, etc.). A dark theme can later be added as one extra block of
variables, with zero component changes.

- **Background** — Pantone 11-4201 Cloud Dancer `#F0EEE9`
- **Accent** — Pantone 19-3220 Plum `#5A315D` (ink only: links, focus, tags — never background/glow)
- **Type** — Geist Sans (body/UI) · Geist Mono (metadata) · Newsreader italic (sparing accent)

## Adding a project

1. Add an entry to `projects` in `src/lib/projects.ts`.
2. (Later) drop the case-study `.mdx` file + images.

The Home "Selected work" section and the Work index both read from that one
list — no component edits needed.
