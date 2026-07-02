import { Eyebrow } from '@/components/primitives/Text';

// Self-introduction as three loosely-stacked FROSTED-GLASS cards
// (location · contact · traits) on the dark atmosphere. Each card refracts the
// aurora behind it; each responds to its own hover. Two even tag columns fill
// the traits card, every tag a quiet, luminous tint.

const traits = [
  { label: 'User-centered', bg: 'rgba(111,227,180,0.16)', ink: '#9ff0cf' }, // mint
  { label: 'AI-aware', bg: 'rgba(125,180,255,0.16)', ink: '#bcd8ff' }, // sky
  { label: 'Detail-driven', bg: 'rgba(156,214,140,0.15)', ink: '#cdeec0' }, // sage
  { label: 'Analytical', bg: 'rgba(110,220,210,0.15)', ink: '#b6ece4' }, // teal
  { label: 'Tech-savvy', bg: 'rgba(232,202,140,0.15)', ink: '#f0dcae' }, // sand
  { label: 'Collaborative', bg: 'rgba(240,162,162,0.15)', ink: '#f6c9c6' }, // rose
];

// Frosted glass + its own-hover behaviour. The stacked box-shadows give depth
// (drop) and a fine top inner highlight (the lit glass edge).
const cardBase =
  'rounded-panel border border-border bg-surface backdrop-blur-xl ' +
  'shadow-[0_18px_44px_-16px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.14)] ' +
  'transition-[transform,box-shadow] duration-base ease-out ' +
  'hover:z-40 hover:-translate-y-1 hover:rotate-0 ' +
  'hover:shadow-[0_26px_56px_-18px_rgba(0,0,0,0.66),inset_0_1px_0_rgba(255,255,255,0.2)]';

function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0 text-ink-tertiary">
      <rect x="1.75" y="3.25" width="12.5" height="9.5" rx="2" stroke="currentColor" strokeWidth="1.25" />
      <path d="M2.5 4.5 8 8.5l5.5-4" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0 text-ink-tertiary">
      <path
        d="M3 2.75h2.2l1 2.5-1.5 1.1a8 8 0 0 0 3.95 3.95l1.1-1.5 2.5 1V13a1.25 1.25 0 0 1-1.36 1.24A11 11 0 0 1 1.76 4.1 1.25 1.25 0 0 1 3 2.75Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// A quiet, abstract street grid — reads as "a place" without a heavy map tile.
function MiniMap() {
  return (
    <div className="relative mt-3 h-[96px] overflow-hidden rounded-card border border-border bg-surface-sunk">
      <svg viewBox="0 0 240 96" fill="none" preserveAspectRatio="xMidYMid slice" className="h-full w-full text-border-strong" aria-hidden="true">
        <g stroke="currentColor" strokeWidth="1.25" opacity="0.6">
          <path d="M-10 30 H250" />
          <path d="M-10 64 H250" />
          <path d="M58 -10 V106" />
          <path d="M158 -10 V106" />
          <path d="M-10 4 L120 106" opacity="0.5" />
          <path d="M120 -10 L250 82" opacity="0.5" />
        </g>
        <circle cx="120" cy="48" r="13" className="fill-accent" opacity="0.18" />
        <circle cx="120" cy="48" r="4.5" className="fill-accent" />
      </svg>
    </div>
  );
}

export function IntroAside() {
  return (
    <div className="relative mx-auto w-full max-w-[340px] select-none py-2">
      {/* Card 1 — Location */}
      <div className={`${cardBase} relative z-10 w-[208px] -rotate-[5deg] p-4`}>
        <div className="flex items-baseline justify-between">
          <Eyebrow>Base</Eyebrow>
          <span className="font-mono text-mono text-ink-tertiary">UTC+8</span>
        </div>
        <p className="mt-1 text-h3 font-medium tracking-[-0.01em] text-ink">Shanghai</p>
        <MiniMap />
      </div>

      {/* Card 2 — Contact */}
      <div className={`${cardBase} relative z-20 -mt-10 ml-auto w-[230px] rotate-[4deg] space-y-3 p-4`}>
        <a
          href="mailto:zephyrlee639@gmail.com"
          className="flex items-center gap-2.5 text-body-ui text-ink-body transition-colors duration-fast hover:text-accent"
        >
          <MailIcon />
          <span className="truncate">zephyrlee639@gmail.com</span>
        </a>
        <a
          href="tel:+8615900757037"
          className="flex items-center gap-2.5 text-body-ui text-ink-body transition-colors duration-fast hover:text-accent"
        >
          <PhoneIcon />
          <span>+(86) 159 0075 7037</span>
        </a>
      </div>

      {/* Card 3 — Traits — front-most so nothing clips it; two even columns. */}
      <div className={`${cardBase} relative z-30 -mt-5 w-[284px] -rotate-[3deg] p-5`}>
        <Eyebrow className="mb-3.5 block">How I work</Eyebrow>
        <div className="grid grid-cols-2 gap-2">
          {traits.map((t) => (
            <span
              key={t.label}
              style={{ backgroundColor: t.bg, color: t.ink }}
              className="inline-flex w-full items-center justify-center rounded-full px-2 py-2 font-mono text-[11px] uppercase tracking-[0.04em]"
            >
              {t.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
