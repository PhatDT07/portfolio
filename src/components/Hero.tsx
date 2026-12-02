import { ArrowDownRight, Check, Copy, Mail } from 'lucide-react';
import { Lang, SITE_PROFILE, UI_COPY } from '../data/portfolioData';
import { useHcmcClock } from '../hooks/useEditorialMotion';
import { LanyardBadge } from './LanyardBadge';

interface HeroProps {
  lang: Lang;
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export function Hero({ lang, onCopyEmail, emailCopied }: HeroProps) {
  const clock = useHcmcClock();

  return (
    <section
      id="about"
      className="relative min-h-[100dvh] flex flex-col justify-center overflow-x-clip pt-24 pb-12 md:pt-20 md:pb-14"
      style={{
        backgroundColor: 'var(--bg-base)',
        backgroundImage: 'var(--hero-halo)',
      }}
    >
      <div className="shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Telemetry Strip */}
            {clock && (
              <div className="mb-5">
                <span
                  className="inline-flex items-center gap-2 font-mono-tab text-[0.72rem] tracking-widest px-2.5 py-1 rounded-[3px] border"
                  style={{
                    color: 'var(--ink-400)',
                    borderColor: 'var(--hairline-strong)',
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full animate-pulse"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                  {lang === 'vi' ? 'TP. HCM' : 'HCMC'} · {clock} GMT+7
                </span>
              </div>
            )}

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
              className="font-editorial mt-4 mb-2"
              style={{
                fontSize: 'clamp(1.25rem, 1.05rem + 0.5vw, 1.55rem)',
                color: 'var(--ink-300)',
              }}
            >
              {SITE_PROFILE.roleLocation[lang]}
            </p>

            {/* Ultra-crisp Statement */}
            <p
              className="text-base sm:text-lg max-w-[44ch] mb-7 font-normal"
              style={{ color: 'var(--ink-150)' }}
            >
              {SITE_PROFILE.headlineLede[lang]}
            </p>

            {/* Action Row */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8">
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
              className="w-full max-w-[540px] grid grid-cols-3 pt-5 border-t"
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

          {/* Right Column — Interactive "Portfolio" Particle Wordmark & Hanging 3D ID Badge */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <LanyardBadge lang={lang} />
          </div>
        </div>
      </div>
    </section>
  );
}

