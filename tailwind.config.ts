import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    // ---- Color: reference CSS variables so a dark theme can be added later
    // without touching any component (tokens defined in globals.css) ----
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      bg: 'var(--bg)',
      surface: 'var(--surface)',
      'surface-sunk': 'var(--surface-sunk)',
      border: 'var(--border)',
      'border-strong': 'var(--border-strong)',
      ink: 'var(--text-primary)',
      'ink-secondary': 'var(--text-secondary)',
      'ink-tertiary': 'var(--text-tertiary)',
      'ink-body': 'var(--text-body)',
      accent: 'var(--accent)',
      'accent-hover': 'var(--accent-hover)',
      'accent-weak': 'var(--accent-weak)',
    },
    // ---- Type scale (from Design System) ----
    fontSize: {
      mono: ['13px', { lineHeight: '1.5', letterSpacing: '0.02em' }],
      small: ['14px', { lineHeight: '1.5' }],
      'body-ui': ['16px', { lineHeight: '1.55' }],
      'body-read': ['18px', { lineHeight: '1.7' }],
      h3: ['21px', { lineHeight: '1.35' }],
      h2: ['30px', { lineHeight: '1.18', letterSpacing: '-0.01em' }],
      h1: ['44px', { lineHeight: '1.1', letterSpacing: '-0.015em' }],
      display: ['64px', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
      // responsive display handled with clamp in components
    },
    // ---- 8pt spacing scale ----
    spacing: {
      '0': '0',
      '1': '4px',
      '2': '8px',
      '3': '12px',
      '4': '16px',
      '6': '24px',
      '8': '32px',
      '12': '48px',
      '16': '64px',
      '24': '96px',
      '32': '128px',
      '40': '160px',
    },
    borderRadius: {
      none: '0',
      button: '8px',
      card: '10px',
      panel: '12px',
      full: '9999px',
    },
    extend: {
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'monospace'],
        serif: ['var(--font-newsreader)', 'Georgia', 'serif'],
      },
      maxWidth: {
        container: '1120px',
        read: '760px',
        media: '800px',
        wide: '1000px',
      },
      transitionTimingFunction: {
        // "Linear ease" — the single easing used site-wide
        out: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      transitionDuration: {
        fast: '200ms',
        base: '350ms',
        slow: '500ms',
      },
    },
  },
  plugins: [],
};

export default config;
