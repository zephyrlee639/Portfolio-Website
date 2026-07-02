'use client';

import { useEffect, useRef } from 'react';

type ParticleMountainProps = {
  src: string;
};

type ParticleField = {
  x: Float32Array;
  y: Float32Array;
  light: Float32Array;
  level: Float32Array;
  phase: Float32Array;
  contour: Uint8Array;
  length: number;
};

const LEVELS = 7;

function buildField(image: HTMLImageElement): ParticleField {
  const source = document.createElement('canvas');
  source.width = image.naturalWidth;
  source.height = image.naturalHeight;
  const context = source.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('Particle mountain source canvas unavailable');
  context.drawImage(image, 0, 0);
  const pixels = context.getImageData(0, 0, source.width, source.height).data;

  const xs: number[] = [];
  const ys: number[] = [];
  const lights: number[] = [];
  const levels: number[] = [];
  const phases: number[] = [];
  const contours: number[] = [];
  const step = 2;

  const luminanceAt = (x: number, y: number) => {
    const index = (Math.min(source.height - 1, y) * source.width + Math.min(source.width - 1, x)) * 4;
    return (pixels[index] * 0.2126 + pixels[index + 1] * 0.7152 + pixels[index + 2] * 0.0722) / 255;
  };

  for (let y = 0; y < source.height; y += step) {
    for (let x = 0; x < source.width; x += step) {
      const light = luminanceAt(x, y);
      if (light < 0.025) continue;

      const level = Math.min(LEVELS - 1, Math.floor(light * LEVELS));
      const rightLevel = Math.min(LEVELS - 1, Math.floor(luminanceAt(x + step, y) * LEVELS));
      const downLevel = Math.min(LEVELS - 1, Math.floor(luminanceAt(x, y + step) * LEVELS));
      const isContour = level !== rightLevel || level !== downLevel;
      const hash = (((x + 17) * 73856093) ^ ((y + 29) * 19349663)) >>> 0;
      const random = (hash % 1000) / 1000;
      const surfaceChance = 0.1 + light * 0.38;
      if (!isContour && random > surfaceChance) continue;

      xs.push(x / source.width);
      ys.push(y / source.height);
      lights.push(light);
      levels.push(level / (LEVELS - 1));
      phases.push((hash % 6283) / 1000);
      contours.push(isContour ? 1 : 0);
    }
  }

  return {
    x: new Float32Array(xs),
    y: new Float32Array(ys),
    light: new Float32Array(lights),
    level: new Float32Array(levels),
    phase: new Float32Array(phases),
    contour: new Uint8Array(contours),
    length: xs.length,
  };
}

export function ParticleMountain({ src }: ParticleMountainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d', { alpha: false });
    if (!context) return;

    let field: ParticleField | null = null;
    let frame = 0;
    let width = 1;
    let height = 1;
    let dpr = 1;
    let disposed = false;
    let pointerX = 0;
    let pointerY = 0;
    let pointerTargetX = 0;
    let pointerTargetY = 0;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.35);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.fillStyle = '#020202';
      context.fillRect(0, 0, width, height);
      if (!field) return;

      pointerX += (pointerTargetX - pointerX) * 0.075;
      pointerY += (pointerTargetY - pointerY) * 0.075;
      const drift = Math.sin(time * 0.00042) * 0.8;
      const depthX = 0.2 + drift * 0.055 + pointerX * 0.1;
      const depthY = 0.31 + Math.cos(time * 0.00031) * 0.04 - pointerY * 0.07;

      for (let index = 0; index < field.length; index += 1) {
        const nx = field.x[index];
        const ny = field.y[index];
        const level = field.level[index];
        const light = field.light[index];
        const phase = field.phase[index];
        const contour = field.contour[index] === 1;
        const wave = reduceMotion
          ? 0
          : Math.sin(nx * 22 + time * 0.00175 + phase) * Math.cos(ny * 14 - time * 0.00135) * (2.8 + level * 7.2);
        const breathingDepth = reduceMotion ? 0 : Math.sin(time * 0.00105 + level * 5.4 + phase * 0.18) * level * 5.2;
        const depth = level * 23 + breathingDepth + wave;
        const lateralShear = reduceMotion ? 0 : Math.sin(time * 0.0009 + ny * 11 + phase * 0.12) * (1.3 + level * 2.6);
        const x = nx * width + depth * depthX + lateralShear + pointerX * (ny - 0.5) * 10;
        const y = ny * height - depth * depthY + Math.sin(nx * 9 + time * 0.0007) * level * 2.2 + pointerY * (nx - 0.5) * 8;
        if (x < -2 || x > width + 2 || y < -2 || y > height + 2) continue;

        const pulse = reduceMotion ? 1 : 0.82 + Math.sin(time * 0.0022 + phase) * 0.18;
        const alpha = (contour ? 0.38 + light * 0.62 : 0.1 + light * 0.42) * pulse;
        const value = Math.round(120 + level * 122 + (contour ? 10 : 0));
        const size = contour ? 0.72 + light * 0.72 : 0.48 + light * 0.38;
        context.fillStyle = `rgba(${value},${value},${value},${alpha})`;
        context.fillRect(x, y, size, size);
      }
    };

    const animate = (time: number) => {
      if (disposed) return;
      draw(time);
      if (!reduceMotion) frame = requestAnimationFrame(animate);
    };

    const observer = new ResizeObserver(() => {
      resize();
      if (reduceMotion) draw(0);
    });
    observer.observe(canvas);
    resize();

    const module = canvas.parentElement;
    const handlePointerMove = (event: globalThis.PointerEvent) => {
      if (!module) return;
      const rect = module.getBoundingClientRect();
      pointerTargetX = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      pointerTargetY = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
    };
    const handlePointerLeave = () => {
      pointerTargetX = 0;
      pointerTargetY = 0;
    };
    module?.addEventListener('pointermove', handlePointerMove);
    module?.addEventListener('pointerleave', handlePointerLeave);

    const image = new Image();
    image.decoding = 'async';
    image.onload = () => {
      if (disposed) return;
      field = buildField(image);
      animate(0);
    };
    image.src = src;

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      module?.removeEventListener('pointermove', handlePointerMove);
      module?.removeEventListener('pointerleave', handlePointerLeave);
      image.onload = null;
    };
  }, [src]);

  return <canvas ref={canvasRef} className="particle-mountain" aria-hidden="true" />;
}
