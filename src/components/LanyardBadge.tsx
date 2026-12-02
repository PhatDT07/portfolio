import { useEffect, useRef, useState } from 'react';
import { RotateCw } from 'lucide-react';
import { Lang, SITE_PROFILE, UI_COPY } from '../data/portfolioData';
import { PortfolioParticleText, StagePointer } from './PortfolioParticleText';

interface LanyardBadgeProps {
  lang: Lang;
}

interface VerletNode {
  x: number;
  y: number;
  oldX: number;
  oldY: number;
}

const NODE_COUNT = 8;
const SEG_LEN = 14;
const RELAX_ITERS = 14;
const CARD_WIDTH = 288;
const PUNCH_OFFSET_Y = 14;
const ANCHOR_Y = 58;
const MAX_CLAMP_RADIUS = 220;
const DRAG_START_THRESHOLD = 6;
const TAP_MAX_MOVE = 12;
const TAP_MAX_MS = 350;

function buildSmoothRibbonPath(nodes: VerletNode[]): string {
  if (nodes.length < 2) return '';
  let d = `M ${nodes[0].x.toFixed(1)} ${nodes[0].y.toFixed(1)}`;
  for (let i = 1; i < nodes.length - 1; i++) {
    const curr = nodes[i];
    const next = nodes[i + 1];
    const midX = (curr.x + next.x) * 0.5;
    const midY = (curr.y + next.y) * 0.5;
    d += ` Q ${curr.x.toFixed(1)} ${curr.y.toFixed(1)} ${midX.toFixed(1)} ${midY.toFixed(1)}`;
  }
  const last = nodes[nodes.length - 1];
  d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  return d;
}

export function LanyardBadge({ lang }: LanyardBadgeProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const strapShadowRef = useRef<SVGPathElement>(null);
  const strapFabricRef = useRef<SVGPathElement>(null);
  const strapStitchRef = useRef<SVGPathElement>(null);
  const claspRef = useRef<SVGGElement>(null);
  const anchorPinRef = useRef<SVGGElement>(null);
  const cardWrapRef = useRef<HTMLDivElement>(null);
  const cardInnerRef = useRef<HTMLDivElement>(null);
  const frontFaceRef = useRef<HTMLDivElement>(null);
  const backFaceRef = useRef<HTMLDivElement>(null);
  const frontGlareRef = useRef<HTMLDivElement>(null);
  const backGlareRef = useRef<HTMLDivElement>(null);

  const stagePointerRef = useRef<StagePointer>({ x: 0, y: 0, active: false });

  const [isDraggingUI, setIsDraggingUI] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  const flippedRef = useRef(false);
  flippedRef.current = isFlipped;

  const simRef = useRef({
    stageW: 400,
    anchorX: 200,
    anchorY: ANCHOR_Y,
    nodes: [] as VerletNode[],
    pointerDown: false,
    movedBeyondDeadzone: false,
    downX: 0,
    downY: 0,
    downTime: 0,
    dragging: false,
    pointerId: -1,
    grabOffsetX: 0,
    grabOffsetY: 0,
    targetX: 200,
    targetY: ANCHOR_Y + (NODE_COUNT - 1) * SEG_LEN,
    dragVx: 0,
    dragVy: 0,
    lastPointerX: 0,
    lastPointerY: 0,
    lastPointerTime: 0,
    dragDistance: 0,
    hoverActive: false,
    hoverNx: 0,
    hoverNy: 0,
    cardRotZ: 0,
    cardRotVelZ: 0,
    flipAngle: 0,
    flipVel: 0,
    smoothRotX: 0,
    smoothRotY: 0,
    lastClipX: 200,
  });

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sim = simRef.current;

    const initNodes = (centerX: number) => {
      sim.anchorX = centerX;
      sim.nodes = Array.from({ length: NODE_COUNT }, (_, idx) => {
        const y = sim.anchorY + idx * SEG_LEN;
        const offsetX = reducedMotion ? 0 : (idx / (NODE_COUNT - 1)) * 5;
        return {
          x: centerX + offsetX,
          y,
          oldX: centerX + offsetX,
          oldY: y,
        };
      });
      sim.lastClipX = sim.nodes[NODE_COUNT - 1].x;
    };

    const initialW = stage.clientWidth || 400;
    sim.stageW = initialW;
    initNodes(initialW * 0.5);

    if (anchorPinRef.current) {
      anchorPinRef.current.setAttribute(
        'transform',
        `translate(${sim.anchorX.toFixed(1)}, ${sim.anchorY.toFixed(1)})`,
      );
    }

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const nextW = entry.contentRect.width;
        if (nextW > 0 && Math.abs(nextW - sim.stageW) > 1) {
          const deltaX = nextW * 0.5 - sim.anchorX;
          sim.stageW = nextW;
          sim.anchorX = nextW * 0.5;
          for (const n of sim.nodes) {
            n.x += deltaX;
            n.oldX = n.x;
            n.oldY = n.y;
          }
          sim.targetX += deltaX;
          sim.lastClipX += deltaX;
          sim.cardRotVelZ = 0;

          if (anchorPinRef.current) {
            anchorPinRef.current.setAttribute(
              'transform',
              `translate(${sim.anchorX.toFixed(1)}, ${sim.anchorY.toFixed(1)})`,
            );
          }
        }
      }
    });
    resizeObserver.observe(stage);

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dtMs = Math.min(32, Math.max(8, now - lastTime));
      const dtScale = dtMs / 16.667;
      lastTime = now;

      const nodes = sim.nodes;
      if (nodes.length === NODE_COUNT) {
        if (!reducedMotion) {
          const gravity = 0.58 * dtScale;
          const damping = 0.962;
          const breeze = sim.dragging ? 0 : Math.sin(now * 0.00075) * 0.0045 * dtScale;

          for (let i = 1; i < NODE_COUNT; i++) {
            if (sim.dragging && i === NODE_COUNT - 1) continue;
            const n = nodes[i];
            const vx = (n.x - n.oldX) * damping;
            const vy = (n.y - n.oldY) * damping;
            n.oldX = n.x;
            n.oldY = n.y;
            n.x += vx + breeze;
            n.y += vy + gravity;
          }

          if (sim.dragging) {
            const tip = nodes[NODE_COUNT - 1];
            const dx = sim.targetX - sim.anchorX;
            const dy = sim.targetY - sim.anchorY;
            const dist = Math.hypot(dx, dy);
            let clampedX = sim.targetX;
            let clampedY = sim.targetY;
            if (dist > MAX_CLAMP_RADIUS) {
              const ratio = MAX_CLAMP_RADIUS / dist;
              clampedX = sim.anchorX + dx * ratio;
              clampedY = sim.anchorY + dy * ratio;
            }
            tip.oldX = tip.x;
            tip.oldY = tip.y;
            tip.x += (clampedX - tip.x) * 0.5;
            tip.y += (clampedY - tip.y) * 0.5;
          }

          for (let iter = 0; iter < RELAX_ITERS; iter++) {
            nodes[0].x = sim.anchorX;
            nodes[0].y = sim.anchorY;

            for (let i = 0; i < NODE_COUNT - 1; i++) {
              const a = nodes[i];
              const b = nodes[i + 1];
              const dx = b.x - a.x;
              const dy = b.y - a.y;
              const d = Math.hypot(dx, dy) || 0.0001;
              const diff = (d - SEG_LEN) / d;

              const pinA = i === 0;
              const pinB = sim.dragging && i + 1 === NODE_COUNT - 1;

              if (pinA && pinB) {
                continue;
              } else if (pinA) {
                b.x -= dx * diff;
                b.y -= dy * diff;
              } else if (pinB) {
                a.x += dx * diff;
                a.y += dy * diff;
              } else {
                a.x += dx * diff * 0.5;
                a.y += dy * diff * 0.5;
                b.x -= dx * diff * 0.5;
                b.y -= dy * diff * 0.5;
              }
            }
          }
        } else {
          for (let i = 0; i < NODE_COUNT; i++) {
            nodes[i].x = sim.anchorX;
            nodes[i].y = sim.anchorY + i * SEG_LEN;
          }
        }

        const tip = nodes[NODE_COUNT - 1];
        const prev = nodes[NODE_COUNT - 2];

        const tangentRad = Math.atan2(tip.x - prev.x, tip.y - prev.y);
        const tangentDeg = -(tangentRad * 180) / Math.PI;

        const clipVx = tip.x - sim.lastClipX;
        sim.lastClipX = tip.x;

        if (!reducedMotion) {
          const targetRotZ = Math.max(-16, Math.min(16, tangentDeg * 0.72 - clipVx * 0.24));
          const rotForce = (targetRotZ - sim.cardRotZ) * 0.11 * dtScale;
          sim.cardRotVelZ = (sim.cardRotVelZ + rotForce) * 0.8;
          sim.cardRotZ += sim.cardRotVelZ;

          const targetFlip = flippedRef.current ? 180 : 0;
          const flipForce = (targetFlip - sim.flipAngle) * 0.14 * dtScale;
          sim.flipVel = (sim.flipVel + flipForce) * 0.78;
          sim.flipAngle += sim.flipVel;

          const targetHoverY =
            (sim.hoverActive ? sim.hoverNx * 7 : 0) + Math.max(-5, Math.min(5, clipVx * 0.45));
          const targetHoverX = sim.hoverActive ? -sim.hoverNy * 6 : 0;
          sim.smoothRotY += (targetHoverY - sim.smoothRotY) * 0.12;
          sim.smoothRotX += (targetHoverX - sim.smoothRotX) * 0.12;
        } else {
          sim.cardRotZ = 0;
          sim.flipAngle = flippedRef.current ? 180 : 0;
          sim.smoothRotX = 0;
          sim.smoothRotY = 0;
        }

        // Toggle face visibility cleanly at exact 90° midpoint to avoid Chromium 3D hit-test occlusion
        const showingBack = sim.flipAngle >= 90;
        if (frontFaceRef.current) {
          frontFaceRef.current.style.visibility = showingBack ? 'hidden' : 'visible';
        }
        if (backFaceRef.current) {
          backFaceRef.current.style.visibility = showingBack ? 'visible' : 'hidden';
        }

        const pathD = buildSmoothRibbonPath(nodes);
        strapShadowRef.current?.setAttribute('d', pathD);
        strapFabricRef.current?.setAttribute('d', pathD);
        strapStitchRef.current?.setAttribute('d', pathD);

        if (claspRef.current) {
          claspRef.current.setAttribute(
            'transform',
            `translate(${tip.x.toFixed(1)}, ${tip.y.toFixed(1)}) rotate(${tangentDeg.toFixed(2)})`,
          );
        }

        if (cardWrapRef.current) {
          const xPos = tip.x - CARD_WIDTH * 0.5;
          const yPos = tip.y - PUNCH_OFFSET_Y;
          cardWrapRef.current.style.transform = `translate3d(${xPos.toFixed(1)}px, ${yPos.toFixed(1)}px, 0) rotateZ(${sim.cardRotZ.toFixed(2)}deg)`;
        }

        const totalY = sim.flipAngle + sim.smoothRotY;
        if (cardInnerRef.current) {
          cardInnerRef.current.style.transform = `rotateX(${sim.smoothRotX.toFixed(2)}deg) rotateY(${totalY.toFixed(2)}deg)`;
        }

        const glareX = 50 + (sim.hoverActive ? sim.hoverNx * 36 : sim.cardRotZ * 0.9);
        const glareY = 30 + (sim.hoverActive ? sim.hoverNy * 32 : 0);
        const holoAngle = 118 + sim.cardRotZ * 1.4 + sim.smoothRotY * 1.8;

        for (const glareEl of [frontGlareRef.current, backGlareRef.current]) {
          if (glareEl) {
            glareEl.style.setProperty('--glare-x', `${glareX.toFixed(1)}%`);
            glareEl.style.setProperty('--glare-y', `${glareY.toFixed(1)}%`);
            glareEl.style.setProperty('--holo-angle', `${holoAngle.toFixed(1)}deg`);
          }
        }
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, []);

  const toStageCoords = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return { x: 200, y: 100 };
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const pt = toStageCoords(e.clientX, e.clientY);
    stagePointerRef.current = { x: pt.x, y: pt.y, active: true };
  };

  const handleStagePointerLeave = () => {
    stagePointerRef.current.active = false;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const sim = simRef.current;
    const tip = sim.nodes[NODE_COUNT - 1];
    if (!tip) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = toStageCoords(e.clientX, e.clientY);

    sim.pointerDown = true;
    sim.movedBeyondDeadzone = false;
    sim.dragging = false;
    sim.pointerId = e.pointerId;
    sim.downX = pt.x;
    sim.downY = pt.y;
    sim.downTime = performance.now();
    sim.grabOffsetX = tip.x - pt.x;
    sim.grabOffsetY = tip.y - pt.y;
    sim.targetX = tip.x;
    sim.targetY = tip.y;
    sim.dragVx = 0;
    sim.dragVy = 0;
    sim.dragDistance = 0;
    sim.lastPointerX = pt.x;
    sim.lastPointerY = pt.y;
    sim.lastPointerTime = sim.downTime;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const sim = simRef.current;
    const pt = toStageCoords(e.clientX, e.clientY);
    stagePointerRef.current = { x: pt.x, y: pt.y, active: true };

    if (sim.pointerDown && sim.pointerId === e.pointerId) {
      const totalDisp = Math.hypot(pt.x - sim.downX, pt.y - sim.downY);

      if (!sim.movedBeyondDeadzone && totalDisp > DRAG_START_THRESHOLD) {
        sim.movedBeyondDeadzone = true;
        sim.dragging = true;
        setIsDraggingUI(true);
      }

      if (sim.dragging) {
        const now = performance.now();
        const dt = Math.max(8, now - sim.lastPointerTime);
        const dx = pt.x - sim.lastPointerX;
        const dy = pt.y - sim.lastPointerY;

        sim.dragDistance += Math.hypot(dx, dy);
        const instVx = (dx / dt) * 16.667;
        const instVy = (dy / dt) * 16.667;
        sim.dragVx = sim.dragVx * 0.55 + instVx * 0.45;
        sim.dragVy = sim.dragVy * 0.55 + instVy * 0.45;

        sim.targetX = pt.x + sim.grabOffsetX;
        sim.targetY = pt.y + sim.grabOffsetY;

        sim.lastPointerX = pt.x;
        sim.lastPointerY = pt.y;
        sim.lastPointerTime = now;
      }
    }

    if (cardWrapRef.current && e.pointerType === 'mouse') {
      const rect = cardWrapRef.current.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        sim.hoverActive = true;
        sim.hoverNx = Math.max(-1, Math.min(1, nx));
        sim.hoverNy = Math.max(-1, Math.min(1, ny));
      }
    }
  };

  const toggleFlip = () => {
    setIsFlipped((prev) => !prev);
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const sim = simRef.current;
    if (!sim.pointerDown || sim.pointerId !== e.pointerId) return;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const pt = toStageCoords(e.clientX, e.clientY);
    const distFromDown = Math.hypot(pt.x - sim.downX, pt.y - sim.downY);
    const elapsed = performance.now() - sim.downTime;
    const isInstantTap =
      e.type === 'pointerup' &&
      (!sim.movedBeyondDeadzone || (distFromDown < TAP_MAX_MOVE && elapsed < TAP_MAX_MS));

    if (!isInstantTap && sim.dragging) {
      const tip = sim.nodes[NODE_COUNT - 1];
      if (tip) {
        const flingX = Math.max(-10, Math.min(10, sim.dragVx * 0.45));
        const flingY = Math.max(-8, Math.min(8, sim.dragVy * 0.45));
        tip.oldX = tip.x - flingX;
        tip.oldY = tip.y - flingY;
      }
    }

    sim.pointerDown = false;
    sim.movedBeyondDeadzone = false;
    sim.dragging = false;
    sim.pointerId = -1;
    setIsDraggingUI(false);

    if (isInstantTap && (e.button === 0 || e.pointerType !== 'mouse')) {
      toggleFlip();
    }
  };

  const handleCardLeave = () => {
    simRef.current.hoverActive = false;
  };

  return (
    <div className="w-full max-w-[420px] flex flex-col items-center">
      <div
        ref={stageRef}
        onPointerMove={handleStagePointerMove}
        onPointerLeave={handleStagePointerLeave}
        className="lanyard-stage"
      >
        {/* Interactive Dotted "Portfolio" Wordmark Canvas */}
        <PortfolioParticleText pointerRef={stagePointerRef} />

        {/* Short Lanyard Cord + Brushed Metal Anchor Pin + Clasp attached directly onto "Portfolio" */}
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none overflow-visible z-[15]"
        >
          <defs>
            <linearGradient id="lanyard-metal" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#5a6b75" />
              <stop offset="35%" stopColor="#d0dde3" />
              <stop offset="65%" stopColor="#7a8c96" />
              <stop offset="100%" stopColor="#e5edf1" />
            </linearGradient>
          </defs>

          {/* Soft Cord Drop Shadow */}
          <path
            ref={strapShadowRef}
            d={`M 200 ${ANCHOR_Y} L 200 ${ANCHOR_Y + (NODE_COUNT - 1) * SEG_LEN}`}
            fill="none"
            stroke="rgba(0,0,0,0.45)"
            strokeWidth="22"
            strokeLinecap="round"
            style={{ filter: 'blur(4px)' }}
          />

          {/* Compact Woven Fabric Strap */}
          <path
            ref={strapFabricRef}
            d={`M 200 ${ANCHOR_Y} L 200 ${ANCHOR_Y + (NODE_COUNT - 1) * SEG_LEN}`}
            fill="none"
            stroke="var(--strap-fabric)"
            strokeWidth="16"
            strokeLinecap="round"
          />

          {/* Fine Teal Stitch Accent */}
          <path
            ref={strapStitchRef}
            d={`M 200 ${ANCHOR_Y} L 200 ${ANCHOR_Y + (NODE_COUNT - 1) * SEG_LEN}`}
            fill="none"
            stroke="var(--strap-stitch)"
            strokeWidth="11"
            strokeDasharray="1.5 4"
            opacity="0.7"
          />

          {/* Metallic Rivet Pin anchored directly onto "Portfolio" */}
          <g ref={anchorPinRef} transform={`translate(200, ${ANCHOR_Y})`}>
            <circle cx="0" cy="0" r="8" fill="#091016" stroke="url(#lanyard-metal)" strokeWidth="2" />
            <circle cx="0" cy="0" r="3" fill="var(--accent)" />
          </g>

          {/* Brushed Metal Swivel Buckle & Lobster Clasp */}
          <g ref={claspRef} transform={`translate(200, ${ANCHOR_Y + (NODE_COUNT - 1) * SEG_LEN})`}>
            <rect
              x="-10"
              y="-18"
              width="20"
              height="7"
              rx="2"
              fill="url(#lanyard-metal)"
              stroke="#243138"
              strokeWidth="0.8"
            />
            <path
              d="M -7 -11 L 7 -11 L 5 -4 L -5 -4 Z"
              fill="url(#lanyard-metal)"
              stroke="#243138"
              strokeWidth="0.8"
            />
            <circle
              cx="0"
              cy="-1"
              r="4"
              fill="none"
              stroke="url(#lanyard-metal)"
              strokeWidth="2"
            />
            <path
              d="M -3 1 C -3 6, -4 11, 0 14 C 4 11, 3 6, 3 1 Z"
              fill="url(#lanyard-metal)"
              stroke="#1e2a30"
              strokeWidth="0.8"
            />
            <circle cx="0" cy="4" r="1.4" fill="#1e2a30" />
          </g>
        </svg>

        {/* Interactive 3D PVC ID Card */}
        <div
          ref={cardWrapRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={handleCardLeave}
          className={`lanyard-card-wrap ${isDraggingUI ? 'is-dragging' : ''}`}
        >
          <div ref={cardInnerRef} className="lanyard-card-3d">
            {/* ================= FRONT FACE ================= */}
            <div
              ref={frontFaceRef}
              className={`lanyard-face flex flex-col justify-between p-4 ${
                isFlipped ? 'pointer-events-none' : 'pointer-events-auto'
              }`}
            >
              <div ref={frontGlareRef} className="lanyard-glare">
                <div className="lanyard-holo-stripe" />
              </div>

              {/* Top Die-Cut Lanyard Punch Slot */}
              <div className="relative z-10 flex justify-center pt-0.5 mb-2">
                <div
                  className="w-11 h-3 rounded-full border shadow-inner"
                  style={{
                    backgroundColor: 'var(--bg-base)',
                    borderColor: 'var(--hairline-strong)',
                  }}
                />
              </div>

              {/* Card Header Strip */}
              <div className="relative z-10 flex items-center justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-2 h-2 inline-block"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                  <span
                    className="font-display text-base tracking-[0.06em]"
                    style={{ color: 'var(--ink-50)' }}
                  >
                    {SITE_PROFILE.brand}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <span
                    className="font-mono-tab text-[0.6rem] tracking-[0.14em]"
                    style={{ color: 'var(--ink-400)' }}
                  >
                    {lang === 'vi' ? 'THẺ // 2026' : 'PASS // 2026'}
                  </span>
                  <button
                    type="button"
                    tabIndex={isFlipped ? -1 : 0}
                    aria-label={UI_COPY.hero.flipBadge[lang]}
                    title={UI_COPY.hero.flipBadge[lang]}
                    onPointerDown={(e) => e.stopPropagation()}
                    onPointerUp={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      e.currentTarget.blur();
                      toggleFlip();
                    }}
                    className="w-6 h-6 rounded-[4px] border inline-flex items-center justify-center bg-transparent cursor-pointer transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    style={{
                      borderColor: 'var(--hairline-strong)',
                      color: 'var(--ink-300)',
                    }}
                  >
                    <RotateCw className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Dedicated Portrait Frame */}
              <div
                className="relative z-10 w-full aspect-[4/3.6] rounded-[8px] overflow-hidden border mb-3"
                style={{
                  borderColor: 'var(--badge-rim-inner)',
                  backgroundColor: 'var(--bg-plate)',
                }}
              >
                {SITE_PROFILE.avatarImage ? (
                  <img
                    src={SITE_PROFILE.avatarImage}
                    alt={SITE_PROFILE.fullName}
                    draggable={false}
                    className="w-full h-full object-cover object-top block select-none"
                  />
                ) : (
                  <div className="relative w-full h-full flex flex-col items-center justify-center p-4 text-center overflow-hidden">
                    <svg
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <defs>
                        <pattern
                          id="badge-grid"
                          width="24"
                          height="24"
                          patternUnits="userSpaceOnUse"
                        >
                          <path
                            d="M 24 0 L 0 0 0 24"
                            fill="none"
                            stroke="var(--hairline-strong)"
                            strokeWidth="0.6"
                          />
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#badge-grid)" />
                      <circle
                        cx="50%"
                        cy="48%"
                        r="56"
                        fill="none"
                        stroke="var(--accent-border)"
                        strokeWidth="1"
                        strokeDasharray="3 5"
                      />
                    </svg>

                    <div
                      className="relative z-10 w-20 h-20 rounded-full border flex items-center justify-center mb-2.5"
                      style={{
                        borderColor: 'var(--accent-border)',
                        background:
                          'radial-gradient(circle at 35% 30%, var(--accent-dim), transparent 72%)',
                      }}
                    >
                      <span
                        className="font-display text-4xl tracking-tight"
                        style={{ color: 'var(--ink-50)' }}
                      >
                        TP
                      </span>
                    </div>

                    <span
                      className="relative z-10 font-mono-tab text-[0.58rem] tracking-[0.14em] uppercase"
                      style={{ color: 'var(--ink-400)' }}
                    >
                      {UI_COPY.hero.portraitCaption[lang]}
                    </span>
                  </div>
                )}
              </div>

              {/* Identity & Role Block */}
              <div className="relative z-10 mb-2">
                <div
                  className="font-display text-[1.45rem] leading-tight tracking-[-0.01em]"
                  style={{ color: 'var(--ink-50)' }}
                >
                  {SITE_PROFILE.fullName}
                </div>
                <div
                  className="font-editorial text-[0.95rem] leading-snug mb-2"
                  style={{ color: 'var(--ink-300)' }}
                >
                  {lang === 'vi'
                    ? 'Kỹ sư phần mềm Full-Stack'
                    : 'Full-Stack Software Engineer'}
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[3px] border font-mono-tab text-[0.58rem] tracking-[0.1em] uppercase"
                    style={{
                      borderColor: 'var(--accent-border)',
                      backgroundColor: 'var(--accent-dim)',
                      color: 'var(--accent)',
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                    {lang === 'vi' ? 'SẴN SÀNG · TP. HCM' : 'AVAILABLE · HCMC'}
                  </span>
                  <span
                    className="px-2 py-0.5 rounded-[3px] border font-mono-tab text-[0.58rem] tracking-[0.1em] uppercase"
                    style={{
                      borderColor: 'var(--ember-border)',
                      backgroundColor: 'var(--ember-dim)',
                      color: 'var(--ember-hover)',
                    }}
                  >
                    FPTU · SE
                  </span>
                </div>
              </div>

              {/* Security Barcode Footer Strip */}
              <div
                className="relative z-10 pt-2 border-t flex items-center justify-between gap-2"
                style={{ borderColor: 'var(--hairline)' }}
              >
                <div aria-hidden="true" className="flex items-center gap-[2px] h-4 opacity-70">
                  {[2, 1, 3, 1, 2, 1, 1, 2, 3, 1, 2, 1, 2].map((w, i) => (
                    <span
                      key={i}
                      className="h-full inline-block"
                      style={{
                        width: `${w}px`,
                        backgroundColor: i % 4 === 0 ? 'var(--accent)' : 'var(--ink-300)',
                      }}
                    />
                  ))}
                </div>

                <div
                  className="font-mono-tab text-[0.58rem] tracking-[0.1em] text-right"
                  style={{ color: 'var(--ink-400)' }}
                >
                  <div>ID: TP-2026-FSE</div>
                  <div>10.82°N · 106.63°E</div>
                </div>
              </div>
            </div>

            {/* ================= BACK FACE ================= */}
            <div
              ref={backFaceRef}
              style={{ visibility: 'hidden' }}
              className={`lanyard-face-back flex flex-col justify-between p-4 ${
                isFlipped ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              <div ref={backGlareRef} className="lanyard-glare">
                <div className="lanyard-holo-stripe" />
              </div>

              {/* Top Warm Accent Rule + Punch Slot + Bold Studio Mark */}
              <div className="relative z-10">
                <div
                  className="w-full h-[2px] mb-2"
                  style={{ backgroundColor: 'var(--ember)' }}
                />
                <div className="flex justify-center mb-2">
                  <div
                    className="w-11 h-3 rounded-full border shadow-inner"
                    style={{
                      backgroundColor: 'var(--bg-base)',
                      borderColor: 'var(--hairline-strong)',
                    }}
                  />
                </div>

                <div className="flex items-start justify-between gap-2 mb-2.5">
                  <div>
                    <div
                      className="font-display text-lg tracking-[0.04em] leading-none"
                      style={{ color: 'var(--ink-50)' }}
                    >
                      {SITE_PROFILE.brand} · STUDIO
                    </div>
                    <div
                      className="font-mono-tab text-[0.58rem] tracking-[0.16em] uppercase mt-1"
                      style={{ color: 'var(--ember-hover)' }}
                    >
                      {UI_COPY.hero.backHeadline[lang]}
                    </div>
                  </div>
                  <button
                    type="button"
                    tabIndex={isFlipped ? 0 : -1}
                    aria-label={UI_COPY.hero.flipBadge[lang]}
                    title={UI_COPY.hero.flipBadge[lang]}
                    onPointerDown={(e) => e.stopPropagation()}
                    onPointerUp={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      e.currentTarget.blur();
                      toggleFlip();
                    }}
                    className="w-6 h-6 rounded-[4px] border inline-flex items-center justify-center bg-transparent cursor-pointer transition-colors hover:border-[var(--ember)] hover:text-[var(--ember-hover)]"
                    style={{
                      borderColor: 'var(--hairline-strong)',
                      color: 'var(--ink-300)',
                    }}
                  >
                    <RotateCw className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Ruled Credential Ledger */}
              <dl
                className="relative z-10 m-0 border-t flex-1 flex flex-col justify-center"
                style={{ borderColor: 'var(--hairline)' }}
              >
                {[
                  {
                    k: lang === 'vi' ? 'VAI TRÒ' : 'ROLE',
                    v: lang === 'vi' ? 'Kỹ sư phần mềm Full-Stack' : 'Full-Stack Software Engineer',
                  },
                  {
                    k: lang === 'vi' ? 'THỰC TẬP' : 'INTERN',
                    v: 'FPT Software · RBAC v1.0',
                  },
                  {
                    k: lang === 'vi' ? 'ĐẠI HỌC' : 'UNIV',
                    v: lang === 'vi' ? 'ĐH FPT · GPA 8.1' : 'FPT University · GPA 8.1',
                  },
                  { k: 'EMAIL', v: SITE_PROFILE.contact.email },
                  {
                    k: lang === 'vi' ? 'ĐIỆN THOẠI' : 'PHONE',
                    v: SITE_PROFILE.contact.phone,
                  },
                  { k: 'GITHUB', v: SITE_PROFILE.contact.githubHandle },
                ].map((item) => (
                  <div
                    key={item.k}
                    className="grid grid-cols-[54px_1fr] gap-2 py-2 border-b items-baseline"
                    style={{ borderColor: 'var(--hairline)' }}
                  >
                    <dt
                      className="font-mono-tab text-[0.58rem] tracking-[0.14em]"
                      style={{ color: 'var(--ink-400)' }}
                    >
                      {item.k}
                    </dt>
                    <dd
                      className="m-0 font-mono-tab text-[0.68rem] font-medium truncate"
                      style={{ color: 'var(--ink-100)' }}
                    >
                      {item.v}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Geometric QR + Verification Strip */}
              <div
                className="relative z-10 pt-2.5 border-t flex items-center justify-between gap-3"
                style={{ borderColor: 'var(--hairline)' }}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 36 36"
                  className="w-11 h-11 shrink-0 p-1 rounded-[4px] border"
                  style={{
                    borderColor: 'var(--hairline-strong)',
                    backgroundColor: 'var(--bg-base)',
                  }}
                >
                  <rect x="2" y="2" width="10" height="10" fill="none" stroke="var(--ink-100)" strokeWidth="2" />
                  <rect x="5" y="5" width="4" height="4" fill="var(--accent)" />
                  <rect x="24" y="2" width="10" height="10" fill="none" stroke="var(--ink-100)" strokeWidth="2" />
                  <rect x="27" y="5" width="4" height="4" fill="var(--ember)" />
                  <rect x="2" y="24" width="10" height="10" fill="none" stroke="var(--ink-100)" strokeWidth="2" />
                  <rect x="5" y="27" width="4" height="4" fill="var(--ink-100)" />
                  <rect x="16" y="4" width="4" height="4" fill="var(--ink-300)" />
                  <rect x="15" y="14" width="6" height="6" fill="var(--accent)" />
                  <rect x="24" y="16" width="4" height="4" fill="var(--ink-100)" />
                  <rect x="16" y="25" width="5" height="5" fill="var(--ink-300)" />
                  <rect x="25" y="25" width="8" height="8" fill="var(--ink-100)" />
                </svg>

                <div className="text-right">
                  <div
                    className="font-mono-tab text-[0.6rem] tracking-[0.14em]"
                    style={{ color: 'var(--accent)' }}
                  >
                    {lang === 'vi' ? 'ĐÃ XÁC THỰC · THANHPHAT 2026' : 'VERIFIED · THANHPHAT 2026'}
                  </div>
                  <div
                    className="font-mono-tab text-[0.58rem] mt-0.5"
                    style={{ color: 'var(--ink-400)' }}
                  >
                    {lang === 'vi' ? 'TP. HỒ CHÍ MINH · VN' : 'HO CHI MINH CITY · VN'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
