import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CORE_FOCUS, Lang, UI_COPY } from '../data/portfolioData';

interface CoreFocusBandProps {
  lang: Lang;
}

export function CoreFocusBand({ lang }: CoreFocusBandProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setScrollProgress(1);
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight;
      const p = (viewH * 0.85 - rect.top) / Math.max(1, rect.height * 0.85);
      setScrollProgress(Math.min(1, Math.max(0, p)));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="focus"
      ref={sectionRef}
      className="py-24 md:py-32 border-t"
      style={{
        backgroundColor: 'var(--bg-deepest)',
        borderColor: 'var(--hairline)',
      }}
    >
      <div className="shell">
        <div className="reveal mb-14">
          <div className="section-bar" />
          <span className="eyebrow block mb-4">{UI_COPY.focus.eyebrow[lang]}</span>
          <h2
            className="font-display display-safe m-0"
            style={{
              fontSize: 'clamp(2.8rem, 5.2vw, 4.75rem)',
              color: 'var(--ink-50)',
            }}
          >
            {UI_COPY.focus.title[lang]}
          </h2>
        </div>

        <div className="border-t" style={{ borderColor: 'var(--hairline)' }}>
          {CORE_FOCUS.map((item, idx) => {
            const thresholdStart = idx * 0.2;
            const rowProgress = Math.min(
              1,
              Math.max(0, (scrollProgress - thresholdStart) / 0.32),
            );

            return (
              <a
                key={item.index}
                href="#contact"
                className="reveal focus-row group grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 py-8 sm:py-10 px-4 sm:px-6 no-underline items-center"
                style={
                  {
                    '--row-progress': rowProgress,
                    borderLeft: item.featured ? '3px solid var(--accent)' : '3px solid transparent',
                  } as React.CSSProperties
                }
              >
                {/* Index + Title */}
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className="font-mono-tab text-xs tracking-widest"
                      style={{ color: item.featured ? 'var(--accent)' : 'var(--ink-400)' }}
                    >
                      {item.index}
                    </span>
                    {item.badge && (
                      <span
                        className="font-mono-tab text-[0.65rem] tracking-[0.16em] uppercase"
                        style={{ color: 'var(--accent)' }}
                      >
                        — {item.badge[lang]}
                      </span>
                    )}
                  </div>
                  <h3
                    className="text-xl sm:text-2xl font-bold m-0 transition-transform duration-200 group-hover:translate-x-1"
                    style={{ color: 'var(--ink-50)' }}
                  >
                    {item.title[lang]}
                  </h3>
                </div>

                {/* Description */}
                <div className="lg:col-span-5">
                  <p
                    className="text-sm sm:text-[0.95rem] m-0 leading-relaxed"
                    style={{ color: 'var(--ink-300)' }}
                  >
                    {item.description[lang]}
                  </p>
                  <span
                    className="inline-block mt-3 font-mono-tab text-[0.68rem] tracking-widest uppercase"
                    style={{ color: 'var(--ink-400)' }}
                  >
                    {item.deliverable[lang]}
                  </span>
                </div>

                {/* Hover Arrow */}
                <div className="lg:col-span-2 flex lg:justify-end">
                  <span
                    className="w-10 h-10 rounded-[4px] border inline-flex items-center justify-center transition-all duration-300 group-hover:translate-x-1 group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]"
                    style={{
                      borderColor: 'var(--hairline-strong)',
                      color: 'var(--ink-400)',
                    }}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

