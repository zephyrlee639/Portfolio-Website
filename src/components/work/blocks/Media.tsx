/* Media — the one image primitive shared by every case-study media block
   (Figure, SplitFigure, BeforeAfter, ProcessGallery).

   Images are non-interactive across the whole site — no click-to-zoom, no
   hover affordance. This is a fixed rule: nothing here should make an image
   clickable.

   - With `src`: a lazy image rendered at its natural aspect ratio (width fills
     the column, height follows the pixels) so nothing is cropped or stretched.
   - Without `src`: a labeled placeholder frame at the given `ratio`, so the
     layout reads correctly before real media is dropped into /public/work/. */
export function Media({
  src,
  alt = '',
  label,
  ratio = 'aspect-[16/9]',
}: {
  src?: string;
  alt?: string;
  label?: string;
  ratio?: string;
  // Accepted for backwards compatibility but intentionally ignored — images
  // never zoom and never crop, so these no longer affect rendering.
  zoomable?: boolean;
  fit?: 'cover' | 'contain';
  sizes?: string;
}) {
  if (!src) {
    // No real image yet → reserve space with the author's intended ratio.
    return (
      <div
        className={`flex ${ratio} items-center justify-center rounded-card border border-border bg-surface-sunk`}
      >
        <span className="font-mono text-mono text-ink-tertiary">
          {label ?? alt ?? 'figure'}
        </span>
      </div>
    );
  }

  return (
    <div className="block w-full overflow-hidden rounded-card border border-border">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full"
      />
    </div>
  );
}
