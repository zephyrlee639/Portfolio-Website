# IA.md

Information architecture — how the site is structured and organized. For
philosophy see `PROJECT.md`; for visuals see `DESIGN_SYSTEM.md`.

---

## 1. Site map & routing

```
/                    Home
/work                Work index
/work/aura           Aura — flagship case study
/work/vetis          Vetis — focused case study
/work/foto-cube      Foto Cube — focused case study
/about               About
/resume              Resume (online + PDF download)
/contact             Contact
```

Two naming decisions:

- **"Work", not "Projects"** (route `/work`). The convention among senior
  designer portfolios; it signals fluency in the field's language and carries
  more weight than the list-y "Projects".
- **Contact is not in the top nav.** It exists as its own page but is reached
  only from the footer and the end-of-case-study CTA. A shorter top nav reads as
  more restrained; and "contact me" converts best at the moment a reader has just
  finished a strong story.

---

## 2. Navigation model

```
Global header (sticky, minimal)
  Zephyr Lee        Work   About   Resume
  └ Name always returns Home; current section gets a quiet highlight
  └ Responsive: collapses to a mobile menu under 768px

Global footer (every page)
  Email · LinkedIn · Resume · Contact
  © year · Designed & built by Zephyr Lee
  └ The last line deliberately states "designed + built" — a signal to
    engineering-friendly companies (Vercel / Linear / Stripe).

In-page nav (flagship Aura only)
  A quiet section/anchor nav so a 10–15 min read can be skimmed and located.
  └ Only Aura is long enough to earn this. Focused projects don't get it —
    that's "earn its place" applied to navigation itself.
```

---

## 3. The two-reader flow (core IA judgment)

The hiring scenario drives the whole architecture.

- **Reality 1:** recruiters/HMs often *don't* enter from Home. They click a link
  from a résumé or LinkedIn that points **straight at a case study**.
- **Reality 2:** the same page is read by a *skimmer* (30s–2min, scanning metrics
  and covers) and a *deep reader* (5–15min, reading for judgment).

Two ironclad consequences:

**Law A — every case study is a self-sufficient landing page.** It can't assume
Home was seen. So each carries: one-line positioning, a metadata table, and a
**TL;DR block** (problem → what I did → result). Skimmers form a judgment from
TL;DR + metrics; deep readers continue.

**Law B — evidence up front.** Real metrics, role, platform appear in the first
1–2 screens, never buried at the end.

```
Path ① Recruiter landing (deep link)
  Résumé/LinkedIn → /work/aura → TL;DR + metrics (30s judgment)
  → end CTA → Contact / Next project

Path ② Natural browse
  Home (5s: who / what / value / what I've done)
  → Selected Work → a case study → Next project → About → Contact
```

IA success = on either path, any entry point gives enough to judge within ~30s.

---

## 4. Per-page content model

What each page carries, in priority order. (Visual treatment is in
`DESIGN_SYSTEM.md`.)

**Home**
1. Hero — statement (who + what) + context line (now/before) + dual CTA
2. Selected Work — 3 projects (cover · positioning · role/year · 1 real metric)
3. About snippet → About
4. Footer

The 5-second test: who/what = Hero; value = context line + card metrics; what
I've done = three projects within one scroll. No adjectives, no atmosphere
animation.

**Work index**
1. One-line framing
2. 3 projects, generous list rows (not a dense grid): cover · title · positioning
   · role/year · one-line result

**About** (design view first, human texture deliberately low-weight)
1. A first-person point of view ("what I believe good design is")
2. Experience timeline (mono)
3. Tools / methods
4. A little human texture (interests) — controlled, low weight
5. CTA → Contact

**Resume**
1. Download PDF (top)
2. Online version, same type system as the site (itself a typography showcase)

**Contact**
1. One-line invitation
2. Email (large, clickable) · LinkedIn — no form (fewer failure points, more
   professional for these roles)

---

## 5. Case-study architecture — composable blocks, not a fixed template

This is where "every section must earn its place" becomes structural.

**Each project = one MDX file = front-matter metadata + a body assembled from
content blocks.** The author picks the blocks each story needs — never forced to
fill a checklist (a checklist is exactly what reads as templated / AI-generated).

### Front-matter schema (shared by all projects)

```yaml
slug, title, tagline, role, timeline, platform, team, cover,
tldr: [problem, what_i_did, result],
featured,   # shows on Home
flagship,   # enables in-page section nav
metrics: [{value, label}, ...],
order
```

### Block vocabulary (used as needed)

| Block            | Purpose |
|------------------|---------|
| `Beat`           | A narrative section (Context / Problem / Research / …) |
| `Prose`          | Body text, ~660px reading column |
| `PullQuote`      | A sharp statement (allows the one Newsreader accent) |
| `Figure`         | Image — lazy-load + click-to-zoom + mono caption |
| `BeforeAfter`    | Iteration comparison |
| `ProcessGallery` | Exploration / sketches / parallel options |
| `RejectedPath`   | A direction + why it was rejected ← design-thinking first-class |
| `InsightCallout` | The research climax, visually highlighted |
| `MetricGrid`     | Outcome numbers, large |
| `Reflection`     | What was learned / what I'd redo |
| `NextProject`    | Threads reading onward |

### How depth is allocated

- **Aura (flagship):** full 7-beat arc, uses `RejectedPath`, `ProcessGallery`,
  in-page nav. Deepest.
- **Vetis / Foto Cube (focused):** only the blocks carrying their strongest
  decisions. Not a full 7 beats. e.g. Foto Cube might be Context → one key
  trade-off (`BeforeAfter` + `RejectedPath`) → Outcome.

The 7-beat narrative spine the blocks map onto:

```
① Context   ② Problem   ③ Research → Insights   ④ Structure (journey / IA)
⑤ Design & iterations (+ rejected paths)   ⑥ Craft (system, hi-fi, final UI)
⑦ Impact (outcome metrics + reflection)
```

The 14 "chapters" from the original brief are a **toolbox, not a checklist** —
taking from it by story is judgment; filling it out is template.

---

## 6. Content / code boundary

```
Code (rarely changes)   components · tokens · layout · routing · motion
Content (grows)         src/lib/projects.ts today → content/work/*.mdx (phase 3)

Add a project: drop images + write one .mdx → index, featured, route all update
automatically.
```

---

## 7. Metadata & share architecture

Because of Law A — case studies get shared as direct links to recruiters — each
page's shareability is first-class, not an SEO afterthought.

- Per-page `<title>` + description
- Per-case OG image = the project cover (looks credible pasted into Slack /
  iMessage / LinkedIn)
- JSON-LD (Person + CreativeWork) for correct parsing
- `sitemap.xml` / `robots.txt` auto-generated from the projects manifest
