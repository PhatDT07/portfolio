import { useEffect, useRef } from 'react';

interface LivingEyeCanvasProps {
  isActive: boolean;
}

interface DustMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  warm: boolean;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function easeOutCubic(t: number): number {
  const inv = 1 - clamp(t, 0, 1);
  return 1 - inv * inv * inv;
}

export function LivingEyeCanvas({ isActive }: LivingEyeCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = container.clientWidth || 256;
    let height = container.clientHeight || 280;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const nextW = container.clientWidth;
      const nextH = container.clientHeight;
      if (nextW > 0 && nextH > 0) {
        width = nextW;
        height = nextH;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    // Deterministic radial stroma fibers for rich organic iris texture
    const fiberCount = 64;
    const fibers = Array.from({ length: fiberCount }, (_, idx) => {
      const baseAngle = (idx / fiberCount) * Math.PI * 2;
      const seedA = Math.sin(idx * 12.9898) * 43758.5453;
      const randA = seedA - Math.floor(seedA);
      const seedB = Math.cos(idx * 78.233) * 19341.123;
      const randB = seedB - Math.floor(seedB);
      return {
        angle: baseAngle + (randA - 0.5) * 0.04,
        innerRatio: 0.34 + randB * 0.1,
        outerRatio: 0.84 + randA * 0.13,
        alpha: 0.16 + randB * 0.28,
        warm: idx % 5 === 0,
        thick: idx % 3 === 0 ? 1.4 : 0.85,
      };
    });

    const motes: DustMote[] = Array.from({ length: 22 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 100) / 100,
      vx: (((i % 7) - 3) * 0.008) / 100,
      vy: (-0.015 - (i % 5) * 0.006) / 100,
      r: 0.9 + (i % 3) * 0.55,
      phase: i * 0.7,
      warm: i % 4 === 0,
    }));

    // Gaze, wake-up, and blink state
    let pointerActive = false;
    let lastPointerMove = 0;
    let pointerGx = 0;
    let pointerGy = 0;

    let idleGx = 0;
    let idleGy = 0;
    let nextIdleSwitch = performance.now() + 1800;

    let gazeX = 0;
    let gazeY = 0;

    const startTime = performance.now();
    let lastTime = startTime;

    let blinkProgress = 1; // 0..1 across blink cycle, >= 1 means idle open
    let blinkStepMs = 310;
    let nextBlinkAt = startTime + 2100;
    let pendingDoubleBlink = false;

    const handlePointerMove = (e: PointerEvent) => {
      if (!isActive) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const nx = clamp((e.clientX - cx) / Math.max(rect.width * 1.15, 180), -1, 1);
      const ny = clamp((e.clientY - cy) / Math.max(rect.height * 1.15, 180), -1, 1);
      pointerGx = nx;
      pointerGy = ny;
      pointerActive = true;
      lastPointerMove = performance.now();
    };

    if (isActive && !reducedMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
    }

    const drawFrame = (now: number) => {
      const dtMs = Math.min(34, Math.max(8, now - lastTime));
      lastTime = now;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;

      // 1. Deep obsidian cosmic backdrop + dual-hue atmospheric aura
      ctx.fillStyle = '#040911';
      ctx.fillRect(0, 0, width, height);

      const pulse = reducedMotion ? 0 : Math.sin(now * 0.0018);

      const tealAura = ctx.createRadialGradient(
        cx,
        cy,
        width * 0.04,
        cx,
        cy,
        Math.max(width, height) * 0.68,
      );
      tealAura.addColorStop(0, `rgba(20, 184, 166, ${0.2 + pulse * 0.04})`);
      tealAura.addColorStop(0.45, 'rgba(14, 165, 233, 0.08)');
      tealAura.addColorStop(1, 'rgba(4, 9, 17, 0)');
      ctx.fillStyle = tealAura;
      ctx.fillRect(0, 0, width, height);

      const amberAura = ctx.createRadialGradient(
        cx + width * 0.14,
        cy - height * 0.1,
        2,
        cx + width * 0.14,
        cy - height * 0.1,
        width * 0.55,
      );
      amberAura.addColorStop(0, `rgba(251, 191, 36, ${0.09 + pulse * 0.025})`);
      amberAura.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = amberAura;
      ctx.fillRect(0, 0, width, height);

      // Drifting bioluminescent dust motes
      for (const m of motes) {
        if (!reducedMotion && isActive) {
          m.x += m.vx * dtMs;
          m.y += m.vy * dtMs;
          if (m.y < -0.04) m.y = 1.04;
          if (m.x < -0.04) m.x = 1.04;
          if (m.x > 1.04) m.x = -0.04;
        }
        const mx = m.x * width;
        const my = m.y * height;
        const shimmer = 0.25 + 0.5 * (0.5 + 0.5 * Math.sin(now * 0.0024 + m.phase));
        ctx.fillStyle = m.warm
          ? `rgba(251, 191, 36, ${(shimmer * 0.55).toFixed(3)})`
          : `rgba(45, 212, 191, ${(shimmer * 0.6).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(mx, my, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Compute wake-up opening, blink openness, and smooth gaze coordinates
      const wakeElapsed = now - startTime;
      const wakeT = reducedMotion ? 1 : easeOutCubic(wakeElapsed / 520);

      if (!reducedMotion && isActive) {
        if (now - lastPointerMove > 2200) {
          pointerActive = false;
        }
        if (!pointerActive && now >= nextIdleSwitch) {
          const r1 = Math.sin(now * 0.013) * 0.72;
          const r2 = Math.cos(now * 0.019) * 0.45;
          idleGx = r1;
          idleGy = r2;
          nextIdleSwitch = now + 1800 + Math.abs(Math.sin(now * 0.007)) * 1400;
        }

        const targetGx = pointerActive ? pointerGx : idleGx;
        const targetGy = pointerActive ? pointerGy : idleGy;
        const smoothFactor = 1 - Math.exp(-0.011 * dtMs);
        gazeX += (targetGx - gazeX) * smoothFactor;
        gazeY += (targetGy - gazeY) * smoothFactor;

        if (now >= nextBlinkAt && blinkProgress >= 1) {
          blinkProgress = 0;
          blinkStepMs = pendingDoubleBlink ? 250 : 310;
          if (!pendingDoubleBlink && Math.sin(now * 0.17) > 0.56) {
            pendingDoubleBlink = true;
            nextBlinkAt = now + 420;
          } else {
            pendingDoubleBlink = false;
            nextBlinkAt = now + 3200 + Math.abs(Math.sin(now * 0.031)) * 2600;
          }
        }

        if (blinkProgress < 1) {
          blinkProgress = Math.min(1, blinkProgress + dtMs / blinkStepMs);
        }
      } else {
        gazeX = 0;
        gazeY = 0;
        blinkProgress = 1;
      }

      // Asymmetric realistic blink curve (fast 105ms close, 25ms shut, smooth open)
      let blinkFactor = 1;
      if (blinkProgress < 1) {
        if (blinkProgress < 0.34) {
          blinkFactor = 1 - easeOutCubic(blinkProgress / 0.34);
        } else if (blinkProgress < 0.42) {
          blinkFactor = 0.02;
        } else {
          blinkFactor = easeOutCubic((blinkProgress - 0.42) / 0.58);
        }
      }

      const openness = clamp(0.02 + 0.98 * wakeT * blinkFactor, 0.02, 1);

      const eyeW = Math.min(width * 0.84, 212);
      const maxEyeH = Math.min(height * 0.46, 118);
      const curH = maxEyeH * openness;

      // 2. Subtle rotating halo rings framing the eye
      const haloR1 = eyeW * 0.53;
      const haloR2 = eyeW * 0.58;
      const rot1 = reducedMotion ? 0 : now * 0.00028;
      const rot2 = reducedMotion ? 0 : -now * 0.0002;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot1);
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.22)';
      ctx.lineWidth = 1;
      ctx.setLineDash([14, 18, 5, 22]);
      ctx.beginPath();
      ctx.arc(0, 0, haloR1, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot2);
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.24)';
      ctx.lineWidth = 1;
      ctx.setLineDash([8, 26, 22, 16]);
      ctx.beginPath();
      ctx.arc(0, 0, haloR2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const leftX = cx - eyeW * 0.5;
      const rightX = cx + eyeW * 0.5;
      const ctrlDx = eyeW * 0.26;
      const ctrlYTop = cy - curH * 1.12;
      const ctrlYBot = cy + curH * 1.06;

      // Subtle outer ocular glow behind eyelids
      const rimGlow = ctx.createRadialGradient(cx, cy, eyeW * 0.12, cx, cy, eyeW * 0.62);
      rimGlow.addColorStop(0, `rgba(20, 184, 166, ${(0.24 * openness).toFixed(3)})`);
      rimGlow.addColorStop(0.6, `rgba(251, 191, 36, ${(0.08 * openness).toFixed(3)})`);
      rimGlow.addColorStop(1, 'rgba(4, 9, 17, 0)');
      ctx.fillStyle = rimGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, eyeW * 0.62, 0, Math.PI * 2);
      ctx.fill();

      // 3. Sculpted Almond Eye Clipping Path
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(leftX, cy);
      ctx.bezierCurveTo(leftX + ctrlDx, ctrlYTop, rightX - ctrlDx, ctrlYTop, rightX, cy);
      ctx.bezierCurveTo(rightX - ctrlDx, ctrlYBot, leftX + ctrlDx, ctrlYBot, leftX, cy);
      ctx.closePath();
      ctx.clip();

      // 4. 3D-Shaded Sclera
      const scleraGrad = ctx.createRadialGradient(
        cx + gazeX * 6,
        cy + gazeY * 4,
        eyeW * 0.08,
        cx,
        cy,
        eyeW * 0.56,
      );
      scleraGrad.addColorStop(0, '#f4fbfc');
      scleraGrad.addColorStop(0.68, '#d4e9ee');
      scleraGrad.addColorStop(1, '#799aa8');
      ctx.fillStyle = scleraGrad;
      ctx.fillRect(leftX - 8, cy - maxEyeH - 8, eyeW + 16, maxEyeH * 2 + 16);

      // 5. Vibrant Living Iris + Pupil with Gaze Parallax
      const irisR = Math.min(eyeW * 0.255, maxEyeH * 0.8);
      const maxOffsetX = eyeW * 0.165;
      const maxOffsetY = maxEyeH * 0.21;
      const irisX = cx + gazeX * maxOffsetX;
      const irisY = cy + gazeY * maxOffsetY;

      // Soft ambient shadow cast onto sclera around the iris
      const irisAmbient = ctx.createRadialGradient(irisX, irisY, irisR * 0.85, irisX, irisY, irisR * 1.24);
      irisAmbient.addColorStop(0, 'rgba(6, 36, 48, 0.28)');
      irisAmbient.addColorStop(1, 'rgba(6, 36, 48, 0)');
      ctx.fillStyle = irisAmbient;
      ctx.beginPath();
      ctx.arc(irisX, irisY, irisR * 1.24, 0, Math.PI * 2);
      ctx.fill();

      // Main iris gradient: electric cyan / turquoise / emerald inside sapphire limbal ring
      const irisGrad = ctx.createRadialGradient(
        irisX - irisR * 0.12,
        irisY - irisR * 0.14,
        irisR * 0.16,
        irisX,
        irisY,
        irisR,
      );
      irisGrad.addColorStop(0, '#5eead4');
      irisGrad.addColorStop(0.38, '#14b8a6');
      irisGrad.addColorStop(0.7, '#0284c7');
      irisGrad.addColorStop(0.88, '#0c4a6e');
      irisGrad.addColorStop(1, '#041f2d');
      ctx.fillStyle = irisGrad;
      ctx.beginPath();
      ctx.arc(irisX, irisY, irisR, 0, Math.PI * 2);
      ctx.fill();

      // Radial stroma fibers
      ctx.save();
      ctx.beginPath();
      ctx.arc(irisX, irisY, irisR * 0.96, 0, Math.PI * 2);
      ctx.clip();

      const fiberTwist = reducedMotion ? 0 : Math.sin(now * 0.0014) * 0.025;
      for (const f of fibers) {
        const a = f.angle + fiberTwist;
        const rIn = irisR * f.innerRatio;
        const rOut = irisR * f.outerRatio;
        ctx.strokeStyle = f.warm
          ? `rgba(253, 224, 71, ${(f.alpha * 0.85).toFixed(3)})`
          : `rgba(153, 246, 228, ${f.alpha.toFixed(3)})`;
        ctx.lineWidth = f.thick;
        ctx.beginPath();
        ctx.moveTo(irisX + Math.cos(a) * rIn, irisY + Math.sin(a) * rIn);
        ctx.lineTo(irisX + Math.cos(a) * rOut, irisY + Math.sin(a) * rOut);
        ctx.stroke();
      }

      // Warm golden-amber inner collarette / sunburst ring
      const amberRing = ctx.createRadialGradient(
        irisX,
        irisY,
        irisR * 0.24,
        irisX,
        irisY,
        irisR * 0.62,
      );
      amberRing.addColorStop(0, 'rgba(251, 191, 36, 0.92)');
      amberRing.addColorStop(0.32, 'rgba(245, 158, 11, 0.56)');
      amberRing.addColorStop(0.72, 'rgba(45, 212, 191, 0.12)');
      amberRing.addColorStop(1, 'rgba(20, 184, 166, 0)');
      ctx.fillStyle = amberRing;
      ctx.beginPath();
      ctx.arc(irisX, irisY, irisR * 0.62, 0, Math.PI * 2);
      ctx.fill();

      // Lower corneal bounce arc
      ctx.strokeStyle = 'rgba(103, 232, 249, 0.45)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(irisX, irisY, irisR * 0.86, 0.22 * Math.PI, 0.78 * Math.PI);
      ctx.stroke();
      ctx.restore();

      // 6. Breathing Velvet-Black Pupil
      const pupilBreath = reducedMotion ? 0 : Math.sin(now * 0.0022) * 0.03;
      const pupilR = irisR * (0.37 + pupilBreath);
      ctx.fillStyle = '#03060a';
      ctx.beginPath();
      ctx.arc(irisX, irisY, pupilR, 0, Math.PI * 2);
      ctx.fill();

      // Crisp inner pupil rim highlight
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.42)';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.arc(irisX, irisY, pupilR + 0.6, 0, Math.PI * 2);
      ctx.stroke();

      // 7. Dual Specular Catchlights
      ctx.save();
      ctx.translate(irisX - irisR * 0.34, irisY - irisR * 0.36);
      ctx.rotate(-0.48);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
      ctx.beginPath();
      ctx.ellipse(0, 0, irisR * 0.19, irisR * 0.115, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = 'rgba(165, 243, 252, 0.72)';
      ctx.beginPath();
      ctx.arc(irisX + irisR * 0.31, irisY + irisR * 0.28, irisR * 0.075, 0, Math.PI * 2);
      ctx.fill();

      // Upper eyelid inner cast shadow for depth
      const upperShadow = ctx.createLinearGradient(cx, cy - curH, cx, cy - curH * 0.15);
      upperShadow.addColorStop(0, 'rgba(3, 10, 18, 0.68)');
      upperShadow.addColorStop(1, 'rgba(3, 10, 18, 0)');
      ctx.fillStyle = upperShadow;
      ctx.fillRect(leftX - 4, cy - maxEyeH - 4, eyeW + 8, maxEyeH);

      ctx.restore(); // End Almond Clip

      // 8. Expressive Upper & Lower Eyelid Lines + Upper Lid Crease
      const lidGrad = ctx.createLinearGradient(leftX, cy, rightX, cy);
      lidGrad.addColorStop(0, 'rgba(45, 212, 191, 0.55)');
      lidGrad.addColorStop(0.5, 'rgba(226, 252, 249, 0.95)');
      lidGrad.addColorStop(1, 'rgba(251, 191, 36, 0.7)');

      ctx.strokeStyle = lidGrad;
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(leftX, cy);
      ctx.bezierCurveTo(leftX + ctrlDx, ctrlYTop, rightX - ctrlDx, ctrlYTop, rightX, cy);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(45, 212, 191, 0.48)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(leftX + 2, cy);
      ctx.bezierCurveTo(leftX + ctrlDx, ctrlYBot, rightX - ctrlDx, ctrlYBot, rightX - 2, cy);
      ctx.stroke();

      // Subtle upper eyelid crease fold above the upper rim
      const foldOffset = 10 + 10 * openness;
      ctx.strokeStyle = `rgba(148, 163, 184, ${(0.28 * openness).toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(leftX + eyeW * 0.1, cy - 6);
      ctx.bezierCurveTo(
        leftX + ctrlDx * 1.05,
        ctrlYTop - foldOffset,
        rightX - ctrlDx * 1.05,
        ctrlYTop - foldOffset,
        rightX - eyeW * 0.1,
        cy - 6,
      );
      ctx.stroke();
    };

    if (reducedMotion || !isActive) {
      drawFrame(performance.now());
      return () => {
        resizeObserver.disconnect();
      };
    }

    let rafId = 0;
    const loop = (now: number) => {
      drawFrame(now);
      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      resizeObserver.disconnect();
    };
  }, [isActive]);

  return (
    <div ref={containerRef} className="relative w-full h-full pointer-events-none select-none">
      <canvas ref={canvasRef} className="block w-full h-full pointer-events-none" />
    </div>
  );
}
