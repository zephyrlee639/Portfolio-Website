'use client';

import { useEffect, useRef } from 'react';

type ParticleDuneProps = {
  src: string;
};

type ParticleLayer = {
  canvas: HTMLCanvasElement;
  speed: number;
  phase: number;
  alpha: number;
  wobble: number;
};

function hash(seed: number) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

function coverMetrics(sourceWidth: number, sourceHeight: number, width: number, height: number) {
  const scale = Math.max(width / sourceWidth, height / sourceHeight);

  return {
    scale,
    offsetX: (width - sourceWidth * scale) / 2,
    offsetY: (height - sourceHeight * scale) / 2,
    renderWidth: sourceWidth * scale,
    renderHeight: sourceHeight * scale,
  };
}

function createSourceCanvas(width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

export function ParticleDune({ src }: ParticleDuneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const context = canvas.getContext('2d', { alpha: false });
    if (!context) return undefined;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const image = new window.Image();
    let animationFrame = 0;
    let sourceWidth = 0;
    let sourceHeight = 0;
    let displayWidth = 0;
    let displayHeight = 0;
    let deviceScale = 1;
    let baseLayer: HTMLCanvasElement | null = null;
    let windLayers: ParticleLayer[] = [];
    let isReady = false;

    const buildParticleLayers = () => {
      if (!sourceWidth || !sourceHeight) return;

      const sampler = createSourceCanvas(sourceWidth, sourceHeight);
      const samplerContext = sampler.getContext('2d', { willReadFrequently: true });
      if (!samplerContext) return;

      samplerContext.drawImage(image, 0, 0);
      const data = samplerContext.getImageData(0, 0, sourceWidth, sourceHeight).data;

      const base = createSourceCanvas(sourceWidth, sourceHeight);
      const baseContext = base.getContext('2d');
      if (!baseContext) return;

      const layerCount = 12;
      const layers = Array.from({ length: layerCount }, (_, index) => {
        const layerCanvas = createSourceCanvas(sourceWidth, sourceHeight);

        return {
          canvas: layerCanvas,
          speed: 0.032 + index * 0.006,
          phase: hash(index + 77),
          alpha: 0.38 + hash(index + 91) * 0.22,
          wobble: 1.4 + hash(index + 103) * 7,
        };
      });

      const layerContexts = layers.map((layer) => layer.canvas.getContext('2d'));

      for (let y = 0; y < sourceHeight; y += 1) {
        for (let x = 0; x < sourceWidth; x += 1) {
          const offset = (y * sourceWidth + x) * 4;
          const sourceR = data[offset];
          const sourceG = data[offset + 1];
          const sourceB = data[offset + 2];
          const brightness = sourceR * 0.299 + sourceG * 0.587 + sourceB * 0.114;

          if (brightness < 4) continue;

          const localSeed = x * 17 + y * 31;
          const density = Math.min(1, Math.max(0, (brightness - 3) / 118));
          const keep = hash(localSeed) < Math.min(0.995, 0.48 + density * 0.52);

          if (!keep) continue;

          const liftBrightness = 52 + Math.pow(brightness / 255, 0.62) * 220;
          const colorScale = liftBrightness / Math.max(1, brightness);
          const r = Math.min(255, sourceR * colorScale + 6);
          const g = Math.min(255, sourceG * colorScale + 6);
          const b = Math.min(255, sourceB * colorScale + 6);
          const alpha = Math.min(0.99, 0.5 + density * 0.48);
          const particleSize = 0.72 + hash(localSeed + 9) * 0.78;
          const jitterX = (hash(localSeed + 1) - 0.5) * 0.7;
          const jitterY = (hash(localSeed + 2) - 0.5) * 0.7;
          const px = x + jitterX;
          const py = y + jitterY;

          baseContext.globalAlpha = alpha * 0.82;
          baseContext.fillStyle = `rgb(${r},${g},${b})`;
          baseContext.fillRect(px, py, particleSize, particleSize);

          const layerIndex = Math.floor(hash(localSeed + 11) * layerCount);
          const layerContext = layerContexts[layerIndex];
          if (!layerContext) continue;

          layerContext.globalAlpha = alpha;
          layerContext.fillStyle = `rgb(${r},${g},${b})`;
          layerContext.fillRect(px, py, particleSize, particleSize);
        }
      }

      baseContext.globalAlpha = 1;
      layerContexts.forEach((layerContext) => {
        if (layerContext) layerContext.globalAlpha = 1;
      });

      baseLayer = base;
      windLayers = layers;
      isReady = true;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      displayWidth = Math.max(1, rect.width);
      displayHeight = Math.max(1, rect.height);
      deviceScale = Math.min(window.devicePixelRatio || 1, 1.35);
      canvas.width = Math.round(displayWidth * deviceScale);
      canvas.height = Math.round(displayHeight * deviceScale);
      context.setTransform(deviceScale, 0, 0, deviceScale, 0, 0);
      context.imageSmoothingEnabled = false;
    };

    const drawLayer = (layerCanvas: HTMLCanvasElement, x: number, y: number, width: number, height: number, alpha: number) => {
      context.globalAlpha = alpha;
      context.drawImage(layerCanvas, x, y, width, height);
    };

    const draw = (now = 0) => {
      if (!isReady || !baseLayer) return;

      context.setTransform(deviceScale, 0, 0, deviceScale, 0, 0);
      context.imageSmoothingEnabled = false;
      context.fillStyle = '#020202';
      context.fillRect(0, 0, displayWidth, displayHeight);

      const { scale, offsetX, offsetY, renderWidth, renderHeight } = coverMetrics(sourceWidth, sourceHeight, displayWidth, displayHeight);

      drawLayer(baseLayer, offsetX, offsetY, renderWidth, renderHeight, mediaQuery.matches ? 1 : 0.74);

      if (mediaQuery.matches) {
        windLayers.forEach((layer) => {
          drawLayer(layer.canvas, offsetX, offsetY, renderWidth, renderHeight, 0.54);
        });
        context.globalAlpha = 1;
        return;
      }

      const time = now * 0.001;

      windLayers.forEach((layer, index) => {
        const phase = (time * layer.speed + layer.phase) % 1;
        const shift = phase * renderWidth;
        const y = offsetY + Math.sin(time * (0.55 + index * 0.04) + layer.phase * Math.PI * 2) * layer.wobble;
        const alphaPulse = 0.72 + Math.sin(time * 0.8 + index) * 0.12;
        const alpha = layer.alpha * alphaPulse;

        drawLayer(layer.canvas, offsetX + shift, y, renderWidth, renderHeight, alpha);
        drawLayer(layer.canvas, offsetX + shift - renderWidth, y, renderWidth, renderHeight, alpha);

        if (shift > renderWidth - displayWidth) {
          drawLayer(layer.canvas, offsetX + shift - renderWidth * 2, y, renderWidth, renderHeight, alpha);
        }
      });

      context.globalAlpha = 1;
      animationFrame = window.requestAnimationFrame(draw);
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      draw();
    });

    image.onload = () => {
      sourceWidth = image.naturalWidth;
      sourceHeight = image.naturalHeight;
      resize();
      buildParticleLayers();
      draw();
    };

    resizeObserver.observe(canvas);
    image.src = src;

    return () => {
      window.cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
    };
  }, [src]);

  return <canvas ref={canvasRef} className="particle-dune" aria-hidden="true" />;
}
