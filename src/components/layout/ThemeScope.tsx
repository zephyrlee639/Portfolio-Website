'use client';

import { useEffect } from 'react';

/* ThemeScope — extends a case study's scoped theme to the global chrome.
   The case-study page already carries `data-theme` on its own wrapper (so the
   reading area is themed at SSR, no flash). The global Header and Footer live
   in the root layout, outside that wrapper, so this mirrors the theme onto
   <body> on mount and restores it on unmount — letting the sticky header and
   footer pick up the same product palette via the CSS-variable cascade.
   Pages with no scoped theme render this with `theme=undefined` (a no-op). */
export function ThemeScope({ theme }: { theme?: string }) {
  useEffect(() => {
    if (!theme) return;
    const el = document.body;
    const prev = el.dataset.theme;
    el.dataset.theme = theme;
    return () => {
      if (prev) el.dataset.theme = prev;
      else delete el.dataset.theme;
    };
  }, [theme]);

  return null;
}
