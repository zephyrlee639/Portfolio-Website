import { Media } from './Media';

/* Figure — a single piece of media in the reading flow: lazy image +
   click-to-zoom + mono caption (via the shared Media primitive). Until real
   media exists at /public/work/..., Media renders a labeled placeholder. */
export function Figure({
  src,
  alt = '',
  caption,
  label,
  wide = false,
  ratio = 'aspect-[16/9]',
}: {
  src?: string;
  alt?: string;
  caption?: string;
  label?: string;
  wide?: boolean;
  ratio?: string;
}) {
  return (
    <figure className={`mx-auto w-full ${wide ? 'max-w-wide' : 'max-w-read'}`}>
      <Media src={src} alt={alt} label={label} ratio={ratio} />
      {caption && (
        <figcaption className="mt-4 font-mono text-mono text-ink-tertiary">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
