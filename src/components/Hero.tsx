import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, Check, Copy, Mail } from 'lucide-react';
import { Lang, SITE_PROFILE, UI_COPY } from '../data/portfolioData';
import { useHcmcClock } from '../hooks/useEditorialMotion';

interface HeroProps {
  lang: Lang;
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export function Hero({ lang, onCopyEmail, emailCopied }: HeroProps) {
  const clock = useHcmcClock();
  const plateRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const clamped = Math.min(window.scrollY, 700);
        setParallaxY((clamped / 700) * -28);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !plateRef.current) return;
    const rect = plateRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -ny * 6.5,
      ry: nx * 6.5,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section
      id="about"
      className="relative min-h-[100dvh] flex flex-col justify-center pt-28 pb-16 md:pt-32 md:pb-20"
      style={{
        backgroundColor: 'var(--bg-base)',
        backgroundImage: 'var(--hero-halo)',
      }}
    >
      <div className="shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Telemetry & Availability Strip */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-7">
              <span className="eyebrow">
                <span className="relative flex h-2 w-2 mr-0.5">
                  <span
                    className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                  <span
                    className="relative inline-flex rounded-full h-2 w-2"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                </span>
                {SITE_PROFILE.availability[lang]}
              </span>

              {clock && (
                <span
                  className="font-mono-tab text-[0.72rem] tracking-widest px-2.5 py-0.5 rounded-[3px] border"
                  style={{
                    color: 'var(--ink-400)',
                    borderColor: 'var(--hairline-strong)',
                  }}
                >
                  HCMC · {clock} GMT+7
                </span>
              )}
            </div>

            {/* Colossal Stacked Editorial Headline */}
            <h1
              className="font-display display-safe m-0 select-none"
              style={{
                fontSize: 'clamp(3.6rem, 1.5rem + 7.2vw, 8.6rem)',
                lineHeight: 1.18,
                color: 'var(--ink-50)',
              }}
            >
              <span className="block">{SITE_PROFILE.fullNameLine1}</span>
              <span className="block mt-1" style={{ color: 'var(--ink-100)' }}>
                {SITE_PROFILE.fullNameLine2}
                <span style={{ color: 'var(--accent)' }}>.</span>
              </span>
            </h1>

            {/* Italic Serif Role & Location */}
            <p
              className="font-editorial mt-6 mb-3"
              style={{
                fontSize: 'clamp(1.25rem, 1.05rem + 0.5vw, 1.55rem)',
                color: 'var(--ink-300)',
              }}
            >
              {SITE_PROFILE.roleLocation[lang]}
            </p>

            {/* Ultra-crisp Statement */}
            <p
              className="text-base sm:text-lg max-w-[44ch] mb-9 font-normal"
              style={{ color: 'var(--ink-150)' }}
            >
              {SITE_PROFILE.headlineLede[lang]}
            </p>

            {/* Action Row */}
            <div className="flex flex-wrap items-center gap-3.5 mb-12">
              <a href="#portfolio" className="btn-primary">
                <span>{UI_COPY.hero.ctaProjects[lang]}</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <a href="#contact" className="btn-secondary">
                <Mail className="w-4 h-4" />
                <span>{UI_COPY.hero.ctaContact[lang]}</span>
              </a>
              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex items-center gap-2 px-3 py-2 text-xs font-mono-tab tracking-wider bg-transparent border-0 cursor-pointer transition-colors"
                style={{ color: emailCopied ? 'var(--accent)' : 'var(--ink-400)' }}
                onMouseEnter={(e) => {
                  if (!emailCopied) e.currentTarget.style.color = 'var(--ink-100)';
                }}
                onMouseLeave={(e) => {
                  if (!emailCopied) e.currentTarget.style.color = 'var(--ink-400)';
                }}
              >
                {emailCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>
                  {emailCopied ? UI_COPY.hero.copied[lang] : SITE_PROFILE.contact.email}
                </span>
              </button>
            </div>

            {/* Verifiable Architectural Statrail */}
            <dl
              className="w-full max-w-[540px] grid grid-cols-3 pt-6 border-t"
              style={{ borderColor: 'var(--hairline)' }}
            >
              {SITE_PROFILE.stats.map((stat, idx) => (
                <div
                  key={stat.value}
                  className={idx > 0 ? 'pl-4 sm:pl-6 border-l' : 'pr-4'}
                  style={idx > 0 ? { borderColor: 'var(--hairline)' } : undefined}
                >
                  <dt
                    className="font-mono-tab text-[0.65rem] sm:text-[0.68rem] tracking-[0.14em] uppercase mb-1"
                    style={{ color: 'var(--ink-400)' }}
                  >
                    {stat.label[lang]}
                  </dt>
                  <dd
                    className="font-display text-2xl sm:text-3xl m-0"
                    style={{ color: 'var(--ink-50)' }}
                  >
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column — 3:4 Editorial Portrait Plate */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div
              className="hero-plate-wrap w-full max-w-[385px]"
              style={{ transform: `translate3d(0, ${parallaxY}px, 0)` }}
            >
              {/* Print Registration Marks */}
              <div className="relative p-3">
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 font-mono-tab text-xs leading-none select-none"
                  style={{ color: 'var(--accent)' }}
                >
                  +
                </span>
                <span
                  aria-hidden="true"
                  className="absolute top-0 right-0 font-mono-tab text-xs leading-none select-none"
                  style={{ color: 'var(--hairline-strong)' }}
                >
                  +
                </span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 font-mono-tab text-xs leading-none select-none"
                  style={{ color: 'var(--hairline-strong)' }}
                >
                  +
                </span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 font-mono-tab text-xs leading-none select-none"
                  style={{ color: 'var(--ember)' }}
                >
                  +
                </span>

                <div
                  ref={plateRef}
                  onPointerMove={handlePointerMove}
                  onPointerLeave={handlePointerLeave}
                  className="hero-plate aspect-[3/4] w-full rounded-[3px]"
                  style={{
                    transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  }}
                >
                  <i className="hero-sheen" aria-hidden="true" />

                  {SITE_PROFILE.avatarImage ? (
                    <img
                      src={SITE_PROFILE.avatarImage}
                      alt={SITE_PROFILE.fullName}
                      className="w-full h-full object-cover block"
                    />
                  ) : (
                    /* Bespoke Architectural Portrait Studio Frame — automatically swaps once avatarImage is provided */
                    <div className="relative w-full h-full flex flex-col justify-between p-6 overflow-hidden">
                      {/* Architectural Blueprint Grid */}
                      <svg
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <defs>
                          <pattern
                            id="hero-grid"
                            width="32"
                            height="32"
                            patternUnits="userSpaceOnUse"
                          >
                            <path
                              d="M 32 0 L 0 0 0 32"
                              fill="none"
                              stroke="var(--hairline-strong)"
                              strokeWidth="0.7"
                            />
                          </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#hero-grid)" />
                        <circle
                          cx="50%"
                          cy="46%"
                          r="110"
                          fill="none"
                          stroke="var(--accent-border)"
                          strokeWidth="1"
                          strokeDasharray="4 6"
                        />
                        <circle
                          cx="50%"
                          cy="46%"
                          r="148"
                          fill="none"
                          stroke="var(--hairline-strong)"
                          strokeWidth="0.8"
                        />
                        <line
                          x1="0"
                          y1="46%"
                          x2="100%"
                          y2="46%"
                          stroke="var(--hairline)"
                          strokeWidth="0.8"
                        />
                        <line
                          x1="50%"
                          y1="0"
                          x2="50%"
                          y2="100%"
                          stroke="var(--hairline)"
                          strokeWidth="0.8"
                        />
                      </svg>

                      {/* Top Plate Header */}
                      <div className="relative z-10 flex items-center justify-between font-mono-tab text-[0.65rem] tracking-[0.16em]">
                        <span style={{ color: 'var(--accent)' }}>PLATE 00 / PORTRAIT</span>
                        <span style={{ color: 'var(--ink-400)' }}>3:4 RATIO</span>
                      </div>

                      {/* Center Architectural Monogram Emblem */}
                      <div className="relative z-10 flex flex-col items-center justify-center text-center my-auto">
                        <div
                          className="w-36 h-36 rounded-full border flex items-center justify-center mb-5 relative"
                          style={{
                            borderColor: 'var(--accent-border)',
                            background:
                              'radial-gradient(circle at 35% 30%, var(--accent-dim), transparent 72%)',
                          }}
                        >
                          <span
                            className="font-display text-6xl tracking-tight select-none"
                            style={{ color: 'var(--ink-50)' }}
                          >
                            TP
                          </span>
                          <span
                            className="absolute -bottom-2.5 px-2.5 py-0.5 text-[0.62rem] font-mono-tab tracking-[0.18em] uppercase border rounded-[2px]"
                            style={{
                              backgroundColor: 'var(--bg-base)',
                              borderColor: 'var(--ember-border)',
                              color: 'var(--ember-hover)',
                            }}
                          >
                            FULL-STACK
                          </span>
                        </div>

                        <p
                          className="font-editorial text-lg mb-1"
                          style={{ color: 'var(--ink-100)' }}
                        >
                          {SITE_PROFILE.fullName}
                        </p>
                        <p
                          className="font-mono-tab text-[0.64rem] tracking-[0.15em] uppercase"
                          style={{ color: 'var(--ink-400)' }}
                        >
                          {UI_COPY.hero.portraitCaption[lang]}
                        </p>
                      </div>

                      {/* Bottom Coordinate Bar */}
                      <div
                        className="relative z-10 pt-3 border-t flex items-center justify-between font-mono-tab text-[0.64rem] tracking-[0.12em]"
                        style={{
                          borderColor: 'var(--hairline-strong)',
                          color: 'var(--ink-400)',
                        }}
                      >
                        <span>10.8231° N · 106.6297° E</span>
                        <span style={{ color: 'var(--accent)' }}>SE · FPTU</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

