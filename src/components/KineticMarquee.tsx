import { useEffect, useRef } from 'react';
import { MARQUEE_KEYWORDS } from '../data/portfolioData';

export function KineticMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || typeof el.getAnimations !== 'function') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let lastY = window.scrollY;
    let lastTime = performance.now();
    let idleTimer: number | undefined;

    const setRate = (rate: number) => {
      const animations = el.getAnimations();
      animations.forEach((anim) => {
        try {
          anim.playbackRate = rate;
        } catch {
          // Ignore unsupported browser quirks
        }
      });
    };

    const onScroll = () => {
      const now = performance.now();
      const dt = Math.max(16, now - lastTime);
      const dy = Math.abs(window.scrollY - lastY);
      const velocity = dy / dt; // px per ms
      const targetRate = Math.min(2.8, Math.max(1, 1 + velocity * 1.15));

      setRate(targetRate);
      lastY = window.scrollY;
      lastTime = now;

      if (idleTimer) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => setRate(1), 160);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (idleTimer) window.clearTimeout(idleTimer);
    };
  }, []);

  const repeated = [...MARQUEE_KEYWORDS, ...MARQUEE_KEYWORDS];

  return (
    <div
      aria-label="Core technologies ticker"
      className="marquee-wrapper border-y py-6 overflow-hidden select-none"
      style={{
        backgroundColor: 'var(--bg-deepest)',
        borderColor: 'var(--hairline)',
      }}
    >
      <div className="marquee-mask">
        <div ref={trackRef} className="marquee-track items-center">
          {repeated.map((keyword, idx) => (
            <span key={`${keyword}-${idx}`} className="inline-flex items-center">
              <span
                className="font-display text-3xl sm:text-4xl tracking-[0.04em] px-6 transition-colors duration-200 hover:text-[var(--accent)]"
                style={{ color: 'var(--ink-400)' }}
              >
                {keyword}
              </span>
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 inline-block rotate-45"
                style={{ backgroundColor: 'var(--accent)', opacity: 0.65 }}
              />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

