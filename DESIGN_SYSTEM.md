# DESIGN_SYSTEM.md

The visual language. The system follows its own rules, so a page built from it is
itself evidence the language holds together. For *why* (philosophy, goals) see
`PROJECT.md`; for *structure* see `IA.md`.

Direction: **"B skeleton + A soul"** — Workspace precision for the site chrome,
Journal warmth for the case-study reading. The default surface is light (Cloud
Dancer paper); an individual case study may adopt its product's own palette as a
scoped token block (see §2 → *Per-project case-page themes*), with zero component
changes.

---

## 1. The core rule — Chrome vs. Narrative

One site, two voices, decided by region — never mixed ad hoc.

| | **Chrome region** (Workspace) | **Narrative region** (Journal) |
|---|---|---|
| Where | Header, footer, Work index, project cards, metadata, TL;DR, metrics, all UI controls | Case-study prose only (`Prose`, `PullQuote`, `Reflection`) |
| Voice | Precise, grid-aligned, mono texture, 1px hairline, restrained hover | Warm, narrow column, loose leading, one serif accent |
| Width | Up to the grid (max 1120) | ~660px reading column |

**Test:** if it's *interface*, use Chrome. If it's *reading the words Zephyr
wrote*, use Narrative.

---

## 2. Color

A near-monochrome paper-and-ink system. The interface stays almost colorless —
all real color comes from the work itself. **No gradients, no glow, no purple
atmosphere.**

| Token              | Value     | Use |
|--------------------|-----------|-----|
| `--bg`             | `#F0EEE9` | Page base. Pantone 11-4201 **Cloud Dancer** (2026 CotY). Warm near-white. |
| `--surface`        | `#FFFFFF` | Cards, raised panels |
| `--surface-sunk`   | `#F4F4F2` | Sunken areas, callouts, rejected paths |
| `--border`         | `#E6E6E3` | 1px hairline — the signature Workspace detail |
| `--border-strong`  | `#D4D4D0` | Stronger dividers |
| `--text-primary`   | `#1A1A18` | Near-black, slightly warm |
| `--text-secondary` | `#6B6B66` | Body support, captions |
| `--text-tertiary`  | `#9C9C96` | Mono metadata, weak info |
| `--text-body`      | `#3A3A36` | Narrative prose (softer than primary) |
| `--accent`         | `#5A315D` | Pantone 19-3220 **Plum** |
| `--accent-hover`   | `#7A4A7E` | Lighter Plum — hover/affordance |
| `--accent-weak`    | `#F3EEF4` | Faintest Plum tint — small tag chips only |

### The Plum rule — ink, never atmosphere

Plum is used **only as ink**: links, focus rings, small tags, hover underlines.
It **never** appears as a background, fill, gradient, or glow. That line is what
separates a confident signature color from the "too much purple" this rebuild set
out to eliminate.

### Per-project case-page themes

The global rule above ("no gradients, no purple atmosphere") governs the default
paper surface and all site chrome. A **case study page is the one sanctioned
exception**: it may carry its product's own background color so the work is shown
in its native context.

Rules for a per-project theme:

- **Sample from the product's own background**, then mute it — never too vivid,
  too bright, or too dark. (Aura's indigo UI → a deep-indigo field; Monsora's
  black UI → a muted warm charcoal, not pure black.)
- It is **a token block only** (`[data-theme='{slug}']` in `globals.css`
  overriding the same `--bg / --surface / --border / --text-* / --accent`
  variables). No component changes — this is exactly the dark-theme path §8
  describes.
- A soft top-to-bottom **background gradient is allowed here** (and only here),
  as the page field. It still carries no glow, and `--accent` becomes a single
  readable ink sampled to suit the field (e.g. light periwinkle on indigo).
- The theme applies to the whole page including the global navigation and
  footer, so the chrome matches the field rather than floating on light paper.
- Default (un-themed) case studies and every non-case page stay on Cloud Dancer.

### Accessibility (verified)

| Pair | Ratio | Standard |
|------|-------|----------|
| Plum on Cloud Dancer | 8.91:1 | AAA (needs 7) |
| Plum-hover on Cloud Dancer | 5.83:1 | AA |
| text-primary on Cloud Dancer | 15.03:1 | AAA |
| text-secondary on Cloud Dancer | 4.62:1 | AA |
| Plum tag on tag-weak | 9.03:1 | AAA |

---

## 3. Typography

Three voices, strictly zoned. All self-hosted.

- **Geist Sans** — primary. UI, headings, most body. Carries the whole site.
- **Geist Mono** — metadata, labels, section numbers, captions, metrics. The
  engineering texture of the Chrome region.
- **Newsreader Italic** — accent only. One emotional beat per screen — a Hero
  word, a pull quote, a reflection. Never body.

### Scale

| Token       | Size / line-height        | Use |
|-------------|---------------------------|-----|
| Display     | 64 / 1.05 · -0.02em · 500 | Hero (responsive via clamp) |
| H1          | 44 / 1.1 · -0.015em · 500 | Page titles |
| H2          | 30 / 1.18 · -0.01em · 500 | Section titles |
| H3          | 21 / 1.35 · 500           | Sub-sections |
| Body-read   | 18 / 1.7                  | Narrative prose (loose, slow read) |
| Body-ui     | 16 / 1.55                 | Chrome copy (tighter, efficient) |
| Small       | 14 / 1.5                  | Supporting copy |
| Mono        | 13 · 0.02em               | Metadata |
| Serif accent| 25 / 1.4 · italic · 400   | Pull quotes |

**Measure:** narrative prose is fixed to ~660px (~68 chars/line). The fix for
"low information density" was never to cram more in — it was to give the writing
a column worth reading slowly.

---

## 4. Spacing

8-point scale across the whole site:

```
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 160
```

The large steps matter most. Section vertical rhythm: Chrome 64–96px, Narrative
96–128px (more breathing room). Generous rhythm is where the calm, unhurried
feeling comes from — whitespace is not waste, it tells the reader to slow down.

---

## 5. Grid & layout

| | |
|---|---|
| Container | max **1120px**, desktop padding 32px (20 on mobile) |
| Grid | 12 columns · 24px gutter |
| Reading column | ~660px centered (narrative breaks out of the grid into this) |
| Wide media | ~1000px |

### Breakpoints

Each breakpoint is a *re-layout* (columns, sizes, whitespace, media width all
change), not a proportional scale.

```
mobile   < 640
tablet   640–1024
laptop   1024–1280
desktop  > 1280
```

---

## 6. Radius & border

| Element | Radius |
|---------|--------|
| Button / input | 8px |
| Card / media | 10px |
| Panel | 12px |
| Pill / avatar | full |

The 1px hairline (`--border`) is the signature detail that makes the Chrome feel
like a precise, well-built product.

---

## 7. Motion

All Framer Motion. Motion serves understanding and rhythm — it never performs.
(Detailed refinement is Phase 5; these are the standing principles.)

```
Easing    cubic-bezier(0.16, 1, 0.3, 1)   ("Linear ease", site-wide)
Duration  fast 200ms · base 350ms · slow 500ms

Scroll reveal   opacity 0→1 + y 12→0, fires once
List stagger    child delay 40–60ms
Hover           link underline grows · card border darkens + image scale 1.01 · arrow +2px
```

**Red lines:** no parallax, no scroll-hijacking, no autoplay spectacle. Full
`prefers-reduced-motion` support — with motion off, the site is complete.

The shared `Reveal` primitive implements scroll-reveal and respects reduced
motion automatically.

---

## 8. Token implementation

Tokens are the single source of truth. They live as CSS variables in
`src/app/globals.css` and are wired into Tailwind in `tailwind.config.ts`.
Components reference token classes (`bg-bg`, `text-ink`, `max-w-read`,
`ease-out`) and **never hard-code raw values**. This guarantees one consistent
system, zero duplication, and a trivial future path to a dark theme.

---

## 9. Component inventory

**Chrome (Workspace voice)**
`Container` · `Section` · `HomeDock` · `Footer` · `Button`
(primary/secondary/ghost) · `Eyebrow` · `Tag` (accent/neutral) · `ProjectSpread`
· meta table · metric grid

**Narrative (Journal voice)**
`Prose` · `PullQuote` · `InsightCallout` · `Reflection`
(plus case-study blocks built in Phase 3: `Figure`, `BeforeAfter`,
`ProcessGallery`, `RejectedPath`, `MetricGrid`, `NextProject`)

**Motion**
`Reveal` — the one scroll-reveal primitive, used everywhere.
