import { useEffect, useRef, useState } from 'react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectVisualPlateProps {
  project: ProjectItem;
  variant?: 'primary' | 'secondary';
  imageUrl?: string;
  unfoldDelayMs?: number;
  disableUnfold?: boolean;
}

const GLOW_RGB_BY_THEME: Record<ProjectItem['visualTheme'], string> = {
  parking: '45, 212, 191',
  gas: '245, 166, 74',
  smartmeet: '56, 189, 248',
  gallery: '244, 114, 182',
  birthday: '251, 191, 36',
};

export function ProjectVisualPlate({
  project,
  variant = 'primary',
  imageUrl,
  unfoldDelayMs = 0,
  disableUnfold = false,
}: ProjectVisualPlateProps) {
  const plateRef = useRef<HTMLDivElement>(null);
  const [unfolded, setUnfolded] = useState(disableUnfold);

  useEffect(() => {
    if (disableUnfold) {
      setUnfolded(true);
      return;
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      setUnfolded(true);
      return;
    }

    const el = plateRef.current;
    if (!el) return;

    let timeoutId: number | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.unobserve(el);
            if (unfoldDelayMs > 0) {
              timeoutId = window.setTimeout(() => setUnfolded(true), unfoldDelayMs);
            } else {
              setUnfolded(true);
            }
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -48px 0px' },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [disableUnfold, unfoldDelayMs]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = plateRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--mx', `${x.toFixed(1)}px`);
    el.style.setProperty('--my', `${y.toFixed(1)}px`);
  };

  const glowRgb = GLOW_RGB_BY_THEME[project.visualTheme];
  const imgFitClass = project.imageFit === 'contain' ? 'object-contain' : 'object-cover';
  const imgPositionClass =
    project.imagePosition === 'bottom'
      ? 'object-bottom'
      : project.imagePosition === 'center'
      ? 'object-center'
      : 'object-top';

  return (
    <div
      ref={plateRef}
      onPointerMove={handlePointerMove}
      className={`project-plate-unfold ${
        unfolded ? 'is-unfolded' : ''
      } project-plate-glow relative aspect-[16/10] w-full overflow-hidden border rounded-[4px] select-none`}
      style={
        {
          borderColor: 'var(--hairline-strong)',
          backgroundColor: imageUrl && project.imageBg ? project.imageBg : 'var(--bg-deepest)',
          '--glow-rgb': glowRgb,
        } as React.CSSProperties
      }
    >
      <div className="project-plate-media relative w-full h-full">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={project.title}
            loading="lazy"
            className={`w-full h-full ${imgFitClass} ${imgPositionClass}`}
          />
        ) : (
          <>
            {/* Subtle architectural blueprint lines */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-25 pointer-events-none"
              style={{
                backgroundImage:
                  'linear-gradient(to right, var(--hairline) 1px, transparent 1px), linear-gradient(to bottom, var(--hairline) 1px, transparent 1px)',
                backgroundSize: '36px 36px',
              }}
            />

            {project.visualTheme === 'parking' && variant === 'primary' && (
              <div className="relative z-10 h-full p-5 sm:p-7 flex flex-col justify-between">
                <div className="flex items-center justify-between font-mono-tab text-[0.65rem] tracking-[0.15em]">
                  <span className="inline-flex items-center gap-2" style={{ color: 'var(--accent)' }}>
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
                    SMART PARKING · LIVE ZONE MAP
                  </span>
                  <span style={{ color: 'var(--ink-400)' }}>ZONE A / B</span>
                </div>

                <div className="grid grid-cols-4 gap-2.5 sm:gap-3 my-auto py-3">
                  {[
                    { id: 'A-01', open: true },
                    { id: 'A-02', open: false },
                    { id: 'A-03', open: true },
                    { id: 'A-04', open: true, active: true },
                    { id: 'B-01', open: false },
                    { id: 'B-02', open: false },
                    { id: 'B-03', open: true },
                    { id: 'B-04', open: false },
                  ].map((slot) => (
                    <div
                      key={slot.id}
                      className="rounded-[3px] border px-2.5 py-3 flex flex-col justify-between transition-transform duration-300 group-hover:-translate-y-0.5"
                      style={{
                        borderColor: slot.active
                          ? 'var(--accent)'
                          : slot.open
                          ? 'var(--accent-border)'
                          : 'var(--hairline-strong)',
                        backgroundColor: slot.active
                          ? 'var(--accent-dim)'
                          : slot.open
                          ? 'rgba(45, 212, 191, 0.04)'
                          : 'var(--bg-plate)',
                      }}
                    >
                      <span
                        className="font-mono-tab text-[0.65rem] font-medium"
                        style={{ color: slot.open ? 'var(--ink-100)' : 'var(--ink-400)' }}
                      >
                        {slot.id}
                      </span>
                      <span
                        className="font-mono-tab text-[0.58rem] mt-2 uppercase tracking-wider"
                        style={{ color: slot.open ? 'var(--accent)' : 'var(--ink-400)' }}
                      >
                        {slot.active ? 'BOOKED' : slot.open ? 'FREE' : 'IN USE'}
                      </span>
                    </div>
                  ))}
                </div>

                <div
                  className="flex items-center justify-between pt-3 border-t font-mono-tab text-[0.64rem]"
                  style={{ borderColor: 'var(--hairline)', color: 'var(--ink-400)' }}
                >
                  <span>CAPACITY: 48 / 64 SLOTS</span>
                  <span style={{ color: 'var(--accent)' }}>REAL-TIME SYNC</span>
                </div>
              </div>
            )}

            {project.visualTheme === 'parking' && variant === 'secondary' && (
              <div className="relative z-10 h-full p-5 sm:p-7 flex flex-col justify-between">
                <div className="flex items-center justify-between font-mono-tab text-[0.65rem] tracking-[0.15em]">
                  <span style={{ color: 'var(--ember-hover)' }}>RESERVATION RECEIPT</span>
                  <span style={{ color: 'var(--ink-400)' }}>#PK-2026</span>
                </div>

                <div
                  className="my-auto rounded-[3px] border p-4 sm:p-5 space-y-3"
                  style={{
                    borderColor: 'var(--hairline-strong)',
                    backgroundColor: 'var(--bg-base)',
                  }}
                >
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-2xl" style={{ color: 'var(--ink-50)' }}>
                      BAY A-04
                    </span>
                    <span
                      className="font-mono-tab text-[0.65rem] px-2 py-0.5 border rounded-[2px]"
                      style={{
                        borderColor: 'var(--accent-border)',
                        color: 'var(--accent)',
                      }}
                    >
                      CONFIRMED
                    </span>
                  </div>
                  <div className="space-y-1.5 pt-2 border-t font-mono-tab text-xs" style={{ borderColor: 'var(--hairline)' }}>
                    <div className="flex justify-between">
                      <span style={{ color: 'var(--ink-400)' }}>DURATION</span>
                      <span style={{ color: 'var(--ink-150)' }}>08:30 — 12:30</span>
                    </div>
                    <div className="flex justify-between">
                      <span style={{ color: 'var(--ink-400)' }}>ESTIMATED FEE</span>
                      <span style={{ color: 'var(--ink-100)' }}>50,000 VND</span>
                    </div>
                    <div className="flex justify-between">
                      <span style={{ color: 'var(--ink-400)' }}>DEPOSIT (50%)</span>
                      <span style={{ color: 'var(--accent)' }}>25,000 VND</span>
                    </div>
                  </div>
                </div>

                <div
                  className="flex items-center justify-between pt-3 border-t font-mono-tab text-[0.64rem]"
                  style={{ borderColor: 'var(--hairline)', color: 'var(--ink-400)' }}
                >
                  <span>CHECK-IN · QR PASS</span>
                  <span>01 / DIPTYCH B</span>
                </div>
              </div>
            )}

            {project.visualTheme === 'gas' && (
              <div className="relative z-10 h-full p-5 sm:p-7 flex flex-col justify-between">
                <div className="flex items-center justify-between font-mono-tab text-[0.65rem] tracking-[0.15em]">
                  <span style={{ color: 'var(--ember-hover)' }}>GAS THÀNH NAM · COMMERCE & OPS</span>
                  <span style={{ color: 'var(--ink-400)' }}>4 PORTALS</span>
                </div>

                <div className="my-auto grid grid-cols-12 gap-3 items-stretch">
                  <div
                    className="col-span-7 rounded-[3px] border p-4 flex flex-col justify-between"
                    style={{
                      borderColor: 'var(--hairline-strong)',
                      backgroundColor: 'var(--bg-base)',
                    }}
                  >
                    <span className="font-mono-tab text-[0.62rem]" style={{ color: 'var(--ink-400)' }}>
                      DELIVERY PIPELINE
                    </span>
                    <div className="space-y-2.5 my-3">
                      {[
                        { label: '01 · Đặt bình & Thanh toán' },
                        { label: '02 · Duyệt đơn & Điều phối' },
                        { label: '03 · Shipper giao & Đổi vỏ' },
                      ].map((step) => (
                        <div key={step.label} className="flex items-center gap-2.5">
                          <span
                            className="w-2 h-2 shrink-0"
                            style={{ backgroundColor: 'var(--ember)' }}
                          />
                          <span className="text-xs font-medium" style={{ color: 'var(--ink-100)' }}>
                            {step.label}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-1.5 font-mono-tab text-[0.58rem]" style={{ color: 'var(--ink-400)' }}>
                      <span className="px-1.5 py-0.5 border" style={{ borderColor: 'var(--hairline-strong)' }}>CUSTOMER</span>
                      <span className="px-1.5 py-0.5 border" style={{ borderColor: 'var(--hairline-strong)' }}>SHIPPER</span>
                      <span className="px-1.5 py-0.5 border" style={{ borderColor: 'var(--hairline-strong)' }}>ADMIN</span>
                    </div>
                  </div>

                  <div
                    className="col-span-5 rounded-[3px] border p-4 flex flex-col justify-between"
                    style={{
                      borderColor: 'var(--ember-border)',
                      background: 'linear-gradient(160deg, var(--ember-dim), transparent 75%)',
                    }}
                  >
                    <span className="font-mono-tab text-[0.62rem]" style={{ color: 'var(--ember-hover)' }}>
                      INVENTORY
                    </span>
                    <div>
                      <div className="font-display text-3xl" style={{ color: 'var(--ink-50)' }}>
                        12KG
                      </div>
                      <div className="font-mono-tab text-[0.62rem] mt-1" style={{ color: 'var(--ink-300)' }}>
                        FULL / EMPTY SYNC
                      </div>
                    </div>
                    <span className="font-mono-tab text-[0.6rem]" style={{ color: 'var(--accent)' }}>
                      ONLINE PAY READY
                    </span>
                  </div>
                </div>

                <div
                  className="flex items-center justify-between pt-3 border-t font-mono-tab text-[0.64rem]"
                  style={{ borderColor: 'var(--hairline)', color: 'var(--ink-400)' }}
                >
                  <span>ORDER · INVENTORY · DISPATCH</span>
                  <span>PLATE 02</span>
                </div>
              </div>
            )}

            {project.visualTheme === 'smartmeet' && (
              <div className="relative z-10 h-full p-5 sm:p-7 flex flex-col justify-between">
                <div className="flex items-center justify-between font-mono-tab text-[0.65rem] tracking-[0.15em]">
                  <span style={{ color: 'var(--accent)' }}>SMART MEET · SCHEDULE BOARD</span>
                  <span style={{ color: 'var(--ink-400)' }}>LIVE SYNC</span>
                </div>

                <div className="my-auto space-y-2.5">
                  {[
                    { time: '09:00', title: 'Sprint Planning · Product Core', room: 'Room A', active: true },
                    { time: '11:00', title: 'Architecture & API Review', room: 'Online', active: false },
                    { time: '14:30', title: 'UI/UX Feedback Session', room: 'Room B', active: false },
                  ].map((row) => (
                    <div
                      key={row.time}
                      className="grid grid-cols-[54px_1fr_auto] items-center gap-3 px-3.5 py-2.5 border rounded-[3px]"
                      style={{
                        borderColor: row.active ? 'var(--accent-border)' : 'var(--hairline-strong)',
                        backgroundColor: row.active ? 'var(--accent-dim)' : 'var(--bg-base)',
                      }}
                    >
                      <span
                        className="font-mono-tab text-xs"
                        style={{ color: row.active ? 'var(--accent)' : 'var(--ink-400)' }}
                      >
                        {row.time}
                      </span>
                      <span className="text-xs sm:text-sm font-medium truncate" style={{ color: 'var(--ink-100)' }}>
                        {row.title}
                      </span>
                      <span
                        className="font-mono-tab text-[0.62rem] px-2 py-0.5 border rounded-[2px]"
                        style={{
                          borderColor: 'var(--hairline-strong)',
                          color: 'var(--ink-300)',
                        }}
                      >
                        {row.room}
                      </span>
                    </div>
                  ))}
                </div>

                <div
                  className="flex items-center justify-between pt-3 border-t font-mono-tab text-[0.64rem]"
                  style={{ borderColor: 'var(--hairline)', color: 'var(--ink-400)' }}
                >
                  <span>CONFLICT-FREE BOOKING · TEAM AGENDA</span>
                  <span>PLATE 03</span>
                </div>
              </div>
            )}

            {project.visualTheme === 'gallery' && (
              <div
                className="relative z-10 h-full p-5 sm:p-7 flex flex-col justify-between overflow-hidden"
                style={{
                  background:
                    'radial-gradient(ellipse 65% 60% at 50% 48%, rgba(244, 114, 182, 0.14), transparent 72%)',
                }}
              >
                <div className="flex items-center justify-between font-mono-tab text-[0.65rem] tracking-[0.15em]">
                  <span style={{ color: '#f472b6' }}>VISUAL ARCHIVE · 3D EXHIBITION</span>
                  <span style={{ color: 'var(--ink-400)' }}>CURTAIN REVEAL</span>
                </div>

                <div className="my-auto flex items-center justify-center gap-3 sm:gap-4 py-2">
                  <div
                    className="w-20 sm:w-24 aspect-[3/4] border rounded-[3px] flex items-end p-2 opacity-75 -rotate-6 translate-y-2 transition-transform duration-500 group-hover:-rotate-12"
                    style={{
                      borderColor: 'rgba(244, 114, 182, 0.35)',
                      backgroundColor: 'var(--bg-base)',
                    }}
                  >
                    <span className="font-mono-tab text-[0.55rem]" style={{ color: 'var(--ink-400)' }}>
                      01 / WING
                    </span>
                  </div>

                  <div
                    className="w-28 sm:w-36 aspect-[3/4] border rounded-[3px] flex flex-col items-center justify-center p-3 text-center shadow-lg transition-transform duration-500 group-hover:scale-105"
                    style={{
                      borderColor: 'rgba(244, 114, 182, 0.55)',
                      backgroundColor: 'var(--bg-plate)',
                    }}
                  >
                    <span className="font-editorial text-xl sm:text-2xl leading-tight" style={{ color: 'var(--ink-50)' }}>
                      Ngoc Hien
                    </span>
                    <span
                      className="font-mono-tab text-[0.58rem] tracking-[0.2em] uppercase mt-1.5"
                      style={{ color: '#f472b6' }}
                    >
                      GALLERY
                    </span>
                  </div>

                  <div
                    className="w-20 sm:w-24 aspect-[3/4] border rounded-[3px] flex items-end p-2 opacity-75 rotate-6 translate-y-2 transition-transform duration-500 group-hover:rotate-12"
                    style={{
                      borderColor: 'rgba(244, 114, 182, 0.35)',
                      backgroundColor: 'var(--bg-base)',
                    }}
                  >
                    <span className="font-mono-tab text-[0.55rem]" style={{ color: 'var(--ink-400)' }}>
                      3D / ORBIT
                    </span>
                  </div>
                </div>

                <div
                  className="flex items-center justify-between pt-3 border-t font-mono-tab text-[0.64rem]"
                  style={{ borderColor: 'var(--hairline)', color: 'var(--ink-400)' }}
                >
                  <span>SCROLL CURTAIN · 3D CAROUSEL · LIGHTBOX</span>
                  <span>PLATE 04</span>
                </div>
              </div>
            )}

            {project.visualTheme === 'birthday' && (
              <div
                className="relative z-10 h-full p-5 sm:p-7 flex flex-col justify-between overflow-hidden"
                style={{
                  background:
                    'radial-gradient(ellipse 60% 60% at 50% 45%, rgba(245, 166, 74, 0.16), transparent 72%)',
                }}
              >
                <div className="flex items-center justify-between font-mono-tab text-[0.65rem] tracking-[0.15em]">
                  <span style={{ color: 'var(--ember-hover)' }}>INTERACTIVE CELEBRATION · 4 SCENES</span>
                  <span style={{ color: 'var(--ink-400)' }}>FX READY</span>
                </div>

                <div className="my-auto flex flex-col items-center justify-center py-2">
                  <div className="flex flex-col items-center mb-1">
                    <div
                      className="w-2.5 h-4 rounded-full animate-pulse"
                      style={{
                        background: 'radial-gradient(circle, #fff3c4 15%, #f59e0b 70%, transparent 100%)',
                        boxShadow: '0 0 14px rgba(245, 158, 11, 0.8)',
                      }}
                    />
                    <div className="w-1 h-5 rounded-t-[1px]" style={{ backgroundColor: 'var(--ember-hover)' }} />
                  </div>
                  <div
                    className="w-24 h-7 border rounded-t-[3px]"
                    style={{
                      borderColor: 'var(--ember-border)',
                      backgroundColor: 'var(--bg-base)',
                    }}
                  />
                  <div
                    className="w-36 h-9 border border-t-0 rounded-b-[3px] flex items-center justify-center"
                    style={{
                      borderColor: 'var(--ember-border)',
                      backgroundColor: 'var(--bg-plate)',
                    }}
                  >
                    <span className="font-editorial text-sm" style={{ color: 'var(--ember-hover)' }}>
                      Make a Wish
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mt-4">
                    <span
                      className="px-2.5 py-1 rounded-[3px] font-mono-tab text-[0.62rem] border"
                      style={{
                        borderColor: 'var(--ember-border)',
                        backgroundColor: 'var(--ember-dim)',
                        color: 'var(--ember-hover)',
                      }}
                    >
                      BLOW CANDLES
                    </span>
                    <span
                      className="px-2.5 py-1 rounded-[3px] font-mono-tab text-[0.62rem] border"
                      style={{
                        borderColor: 'var(--hairline-strong)',
                        color: 'var(--ink-300)',
                      }}
                    >
                      OPEN GIFT
                    </span>
                  </div>
                </div>

                <div
                  className="flex items-center justify-between pt-3 border-t font-mono-tab text-[0.64rem]"
                  style={{ borderColor: 'var(--hairline)', color: 'var(--ink-400)' }}
                >
                  <span>CAKE MOTION · WISH CARDS · FIREWORKS</span>
                  <span>PLATE 05</span>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Pure Luminous Color Radiance Bloom Overlay */}
      <div aria-hidden="true" className="project-plate-radiance" />
    </div>
  );
}
