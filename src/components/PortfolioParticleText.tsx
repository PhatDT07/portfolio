import { useEffect, useRef } from 'react';

export interface StagePointer {
  x: number;
  y: number;
  active: boolean;
}

interface PortfolioParticleTextProps {
  pointerRef: React.MutableRefObject<StagePointer>;
}

interface DotParticle {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  heat: number;
  rgb: [number, number, number];
  phase: number;
}

const SPARKLE_PALETTE: [number, number, number][] = [
  [255, 107, 107], // #FF6B6B
  [245, 166, 74],  // #F5A64A
  [45, 212, 191],  // #2DD4BF
  [56, 189, 248],  // #38BDF8
  [255, 241, 193], // #FFF1C1
];

const CANVAS_HEIGHT = 128;
const GRID_STEP = 4.2;
const BASE_RADIUS = 1.55;
const HOVER_RADIUS = 66;

export function PortfolioParticleText({ pointerRef }: PortfolioParticleTextProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isLight = document.documentElement.getAttribute('data-theme') === 'light';
    let dots: DotParticle[] = [];
    let width = canvas.parentElement?.clientWidth || 380;
    let dpr = Math.min(2, window.devicePixelRatio || 1);
    let rafId = 0;

    const buildDots = () => {
      width = canvas.parentElement?.clientWidth || 380;
      dpr = Math.min(2, window.devicePixelRatio || 1);

      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.round(CANVAS_HEIGHT * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${CANVAS_HEIGHT}px`;

      const off = document.createElement('canvas');
      off.width = Math.max(1, Math.round(width));
      off.height = CANVAS_HEIGHT;
      const octx = off.getContext('2d');
      if (!octx) return;

      // Auto-scale font size cleanly so "Portfolio" fits inside width with >=10px margin each side
      let fontSize = 84;
      octx.font = `800 ${fontSize}px "Be Vietnam Pro", "Inter", system-ui, sans-serif`;
      const measured = octx.measureText('Portfolio').width;
      const maxTextWidth = Math.max(180, width - 20);
      if (measured > maxTextWidth) {
        fontSize = Math.floor((fontSize * maxTextWidth) / measured);
      }

      octx.clearRect(0, 0, off.width, off.height);
      octx.font = `800 ${fontSize}px "Be Vietnam Pro", "Inter", system-ui, sans-serif`;
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.fillStyle = '#ffffff';
      octx.fillText('Portfolio', width * 0.5, CANVAS_HEIGHT * 0.54);

      const img = octx.getImageData(0, 0, off.width, off.height).data;
      const nextDots: DotParticle[] = [];

      for (let y = 4; y < CANVAS_HEIGHT - 4; y += GRID_STEP) {
        const py = Math.round(y);
        for (let x = 4; x < width - 4; x += GRID_STEP) {
          const px = Math.round(x);
          const alpha = img[(py * off.width + px) * 4 + 3];
          if (alpha > 110) {
            const paletteIdx = (px + py) % SPARKLE_PALETTE.length;
            nextDots.push({
              ox: x,
              oy: y,
              x,
              y,
              vx: 0,
              vy: 0,
              heat: 0,
              rgb: SPARKLE_PALETTE[paletteIdx],
              phase: (px * 0.13 + py * 0.07) % (Math.PI * 2),
            });
          }
        }
      }

      dots = nextDots;
    };

    const drawStatic = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, CANVAS_HEIGHT);
      ctx.fillStyle = isLight ? 'rgba(55, 75, 86, 0.34)' : 'rgba(151, 170, 181, 0.46)';
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        ctx.beginPath();
        ctx.arc(d.ox, d.oy, BASE_RADIUS, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    buildDots();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        buildDots();
        if (reducedMotion) drawStatic();
      });
    }

    const themeObserver = new MutationObserver(() => {
      isLight = document.documentElement.getAttribute('data-theme') === 'light';
      if (reducedMotion) drawStatic();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    const resizeObserver = new ResizeObserver(() => {
      buildDots();
      if (reducedMotion) drawStatic();
    });
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    if (reducedMotion) {
      drawStatic();
      return () => {
        themeObserver.disconnect();
        resizeObserver.disconnect();
      };
    }

    const animate = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, CANVAS_HEIGHT);

      const ptr = pointerRef.current;
      const baseRgb = isLight ? [55, 75, 86] : [151, 170, 181];
      const baseAlpha = isLight ? 0.34 : 0.46;
      const t = now * 0.004;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];

        if (ptr.active) {
          const dx = d.x - ptr.x;
          const dy = d.y - ptr.y;
          const dist = Math.hypot(dx, dy);

          if (dist < HOVER_RADIUS) {
            const strength = 1 - dist / HOVER_RADIUS;
            const nx = dist > 0.001 ? dx / dist : Math.cos(d.phase);
            const ny = dist > 0.001 ? dy / dist : Math.sin(d.phase);
            const push = strength * strength * 4.4;
            const jitterX = Math.sin(t * 2.2 + d.phase) * strength * 0.65;
            const jitterY = Math.cos(t * 2.5 + d.phase) * strength * 0.65;

            d.vx += nx * push + jitterX;
            d.vy += ny * push + jitterY;
            d.heat = Math.min(1, Math.max(d.heat, 0.45 + strength * 0.55));
          }
        }

        // Spring back to origin
        d.vx += (d.ox - d.x) * 0.11;
        d.vy += (d.oy - d.y) * 0.11;
        d.vx *= 0.82;
        d.vy *= 0.82;
        d.x += d.vx;
        d.y += d.vy;
        d.heat *= 0.92;
        if (d.heat < 0.005) d.heat = 0;

        const h = d.heat;
        const r = Math.round(baseRgb[0] + (d.rgb[0] - baseRgb[0]) * h);
        const g = Math.round(baseRgb[1] + (d.rgb[1] - baseRgb[1]) * h);
        const b = Math.round(baseRgb[2] + (d.rgb[2] - baseRgb[2]) * h);
        const a = baseAlpha + (1 - baseAlpha) * Math.min(1, h * 1.15);
        const radius = BASE_RADIUS + h * 1.05;

        // Cheap translucent outer halo on excited dots for crisp 60fps bloom
        if (h > 0.08) {
          ctx.fillStyle = `rgba(${d.rgb[0]}, ${d.rgb[1]}, ${d.rgb[2]}, ${(h * 0.28).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(d.x, d.y, radius * 2.25, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      resizeObserver.disconnect();
    };
  }, [pointerRef]);

  return (
    <div
      aria-label="Portfolio"
      className="relative w-full h-[128px] pointer-events-none select-none z-[2]"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
