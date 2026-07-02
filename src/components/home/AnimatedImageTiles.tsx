import type { CSSProperties } from 'react';

type AnimatedImageTilesProps = {
  src: string;
  variant: 'sand' | 'mountain';
  tilesX: number;
  tilesY: number;
};

type TileStyle = CSSProperties & {
  '--tile-dx-a': string;
  '--tile-dy-a': string;
  '--tile-dx-b': string;
  '--tile-dy-b': string;
  '--tile-dx-c': string;
  '--tile-dy-c': string;
  '--tile-rot-a': string;
  '--tile-rot-b': string;
  '--tile-depth': string;
  '--tile-delay': string;
  '--tile-duration': string;
};

export function AnimatedImageTiles({ src, variant, tilesX, tilesY }: AnimatedImageTilesProps) {
  const tiles = Array.from({ length: tilesX * tilesY }, (_, index) => {
    const x = index % tilesX;
    const y = Math.floor(index / tilesX);
    const xRatio = tilesX === 1 ? 0 : x / (tilesX - 1);
    const yRatio = tilesY === 1 ? 0 : y / (tilesY - 1);
    const wave = Math.sin((x + 1) * 0.91 + (y + 1) * 1.37);
    const counterWave = Math.cos((x + 1) * 1.23 - (y + 1) * 0.74);

    const sandPush = 10 + yRatio * 24 + Math.abs(wave) * 12;
    const mountainLift = 7 + Math.abs(counterWave) * 15;

    const style: TileStyle = {
      backgroundImage: `url("${src}")`,
      backgroundSize: `${tilesX * 100}% ${tilesY * 100}%`,
      backgroundPosition: `${xRatio * 100}% ${yRatio * 100}%`,
      animationDelay: `${-(x * 0.11 + y * 0.24).toFixed(2)}s`,
      '--tile-delay': `${-(x * 0.11 + y * 0.24).toFixed(2)}s`,
      '--tile-duration': variant === 'sand' ? `${(3.9 + (y % 3) * 0.45).toFixed(2)}s` : `${(4.8 + (x % 4) * 0.35).toFixed(2)}s`,
      '--tile-dx-a': variant === 'sand' ? `${(sandPush * 0.45).toFixed(2)}px` : `${(wave * 5).toFixed(2)}px`,
      '--tile-dy-a': variant === 'sand' ? `${(-4 - wave * 5).toFixed(2)}px` : `${(-mountainLift * 0.45).toFixed(2)}px`,
      '--tile-dx-b': variant === 'sand' ? `${(sandPush * 1.15).toFixed(2)}px` : `${(-counterWave * 8).toFixed(2)}px`,
      '--tile-dy-b': variant === 'sand' ? `${(-12 - yRatio * 9 + counterWave * 5).toFixed(2)}px` : `${(wave * 6).toFixed(2)}px`,
      '--tile-dx-c': variant === 'sand' ? `${(-sandPush * 0.28).toFixed(2)}px` : `${(counterWave * 5).toFixed(2)}px`,
      '--tile-dy-c': variant === 'sand' ? `${(5 + wave * 4).toFixed(2)}px` : `${(mountainLift * 0.35).toFixed(2)}px`,
      '--tile-rot-a': `${(wave * (variant === 'sand' ? 1.4 : 7)).toFixed(2)}deg`,
      '--tile-rot-b': `${(counterWave * (variant === 'sand' ? 1.8 : 9)).toFixed(2)}deg`,
      '--tile-depth': `${(mountainLift * 2.4).toFixed(2)}px`,
    };

    return (
      <span
        aria-hidden="true"
        className={`animated-image-tiles__tile animated-image-tiles__tile--${(x + y * 2) % 6}`}
        key={`${x}-${y}`}
        style={style}
      />
    );
  });

  return (
    <div
      aria-hidden="true"
      className={`animated-image-tiles animated-image-tiles--${variant}`}
      style={{ '--cols': tilesX, '--rows': tilesY } as CSSProperties}
    >
      {tiles}
    </div>
  );
}
