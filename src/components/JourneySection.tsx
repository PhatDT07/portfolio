import { useEffect, useRef, useState } from 'react';
import { Award, GraduationCap } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  Lang,
  UI_COPY,
} from '../data/portfolioData';

interface JourneySectionProps {
  lang: Lang;
}

export function JourneySection({ lang }: JourneySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [spineScale, setSpineScale] = useState(1);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setSpineScale(1);
      return;
    }

    let rafId = 0;
    const updateSpine = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight;
      const raw = (viewH * 0.78 - rect.top) / Math.max(1, rect.height * 0.78);
      setSpineScale(Math.min(1, Math.max(0.08, raw)));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateSpine);
    };

    updateSpine();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-24 md:py-32"
      style={{
        backgroundColor: 'var(--warm-ground)',
        borderTop: '2px solid var(--ember)',
      }}
    >
      <div className="shell">
        {/* Section Header */}
        <div className="reveal mb-16">
          <div className="section-bar section-bar-warm" />
          <span className="eyebrow eyebrow-warm block mb-3">
            {UI_COPY.journey.eyebrow[lang]}
          </span>
          <h2
            className="font-display display-safe m-0"
            style={{
              fontSize: 'clamp(2.8rem, 5.2vw, 4.75rem)',
              color: 'var(--ink-50)',
            }}
          >
            {UI_COPY.journey.title[lang]}
          </h2>
        </div>

        {/* 1. Work Experience — 2-Column Scroll-Drawn Ember Spine */}
        <div className="reveal relative pl-7 sm:pl-10 pb-16">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute left-[3px] top-2 bottom-4 w-[1px]"
            style={{ backgroundColor: 'var(--warm-hairline)' }}
          />
          {/* Scroll-drawn ember spine */}
          <div
            aria-hidden="true"
            className="absolute left-[3px] top-2 bottom-4 w-[1.5px] origin-top"
            style={{
              backgroundColor: 'var(--ember)',
              transform: `scaleY(${spineScale})`,
            }}
          />

          <ol className="m-0 p-0 list-none space-y-12">
            {EXPERIENCES.map((exp) => (
              <li
                key={exp.period}
                className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
              >
                {/* 7px Square Ember Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-7 sm:-left-10 top-2 w-[7px] h-[7px]"
                  style={{ backgroundColor: 'var(--ember)' }}
                />

                {/* Left Metadata */}
                <div className="lg:col-span-4 space-y-1.5">
                  <div
                    className="font-mono-tab text-sm font-medium tracking-wider"
                    style={{ color: 'var(--ember-hover)' }}
                  >
                    {exp.period}
                  </div>
                  <div
                    className="text-base font-bold"
                    style={{ color: 'var(--ink-100)' }}
                  >
                    {exp.company}
                  </div>
                  <div
                    className="font-mono-tab text-xs tracking-wider uppercase"
                    style={{ color: 'var(--ink-400)' }}
                  >
                    {exp.workType[lang]}
                  </div>
                </div>

                {/* Right Role & Impact Bullets */}
                <div className="lg:col-span-8">
                  <h3
                    className="text-2xl sm:text-[1.7rem] font-bold tracking-[-0.015em] m-0 mb-2"
                    style={{ color: 'var(--ink-50)' }}
                  >
                    {exp.role[lang]}
                  </h3>
                  <p
                    className="font-editorial text-lg mb-5"
                    style={{ color: 'var(--ember-hover)' }}
                  >
                    {exp.projectTitle[lang]}
                  </p>

                  <ul className="m-0 p-0 list-none space-y-3.5 max-w-[66ch]">
                    {exp.bullets[lang].map((bullet) => (
                      <li
                        key={bullet}
                        className="grid grid-cols-[16px_1fr] gap-2.5 text-[0.95rem] leading-relaxed"
                        style={{ color: 'var(--ink-150)' }}
                      >
                        <span
                          aria-hidden="true"
                          className="font-mono-tab select-none"
                          style={{ color: 'var(--ember)' }}
                        >
                          —
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* 2. Education & 3. Certifications — Balanced Editorial Grid */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 pt-14 border-t"
          style={{ borderColor: 'var(--warm-hairline)' }}
        >
          {/* Học vấn (Education) */}
          <div className="reveal lg:col-span-5">
            <div className="flex items-center gap-2.5 mb-7">
              <GraduationCap className="w-5 h-5" style={{ color: 'var(--ember)' }} />
              <h3
                className="font-display text-3xl sm:text-4xl m-0"
                style={{ color: 'var(--ink-50)' }}
              >
                {UI_COPY.journey.educationTitle[lang]}
              </h3>
            </div>

            <div className="relative pl-7">
              <div
                aria-hidden="true"
                className="absolute left-[3px] top-2 bottom-2 w-[1.5px] origin-top"
                style={{
                  backgroundColor: 'var(--ember)',
                  transform: `scaleY(${spineScale})`,
                }}
              />
              <span
                aria-hidden="true"
                className="absolute left-0 top-2 w-[7px] h-[7px]"
                style={{ backgroundColor: 'var(--ember)' }}
              />

              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span
                  className="font-mono-tab text-xs tracking-wider"
                  style={{ color: 'var(--ember-hover)' }}
                >
                  {EDUCATION.period}
                </span>
                <span
                  className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[2px] border font-mono-tab text-[0.64rem] tracking-widest uppercase"
                  style={{
                    borderColor: 'var(--ember-border)',
                    backgroundColor: 'var(--ember-dim)',
                    color: 'var(--ember-hover)',
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full animate-pulse"
                    style={{ backgroundColor: 'var(--ember-hover)' }}
                  />
                  {EDUCATION.status[lang]}
                </span>
              </div>

              <h4
                className="text-xl sm:text-2xl font-bold m-0 mb-1.5"
                style={{ color: 'var(--ink-50)' }}
              >
                {EDUCATION.degree[lang]}
              </h4>
              <p className="text-sm sm:text-base m-0 mb-4" style={{ color: 'var(--ink-300)' }}>
                {EDUCATION.school[lang]}
              </p>

              <div
                className="inline-flex items-center gap-4 px-4 py-2.5 border rounded-[3px]"
                style={{
                  borderColor: 'var(--warm-hairline)',
                  backgroundColor: 'var(--warm-elevated)',
                }}
              >
                <div>
                  <span
                    className="block font-mono-tab text-[0.62rem] tracking-widest uppercase"
                    style={{ color: 'var(--ink-400)' }}
                  >
                    GPA
                  </span>
                  <span className="font-display text-2xl" style={{ color: 'var(--ink-50)' }}>
                    {EDUCATION.gpa}
                  </span>
                </div>
                <div
                  className="h-8 w-[1px]"
                  style={{ backgroundColor: 'var(--warm-hairline)' }}
                />
                <div>
                  <span
                    className="block font-mono-tab text-[0.62rem] tracking-widest uppercase"
                    style={{ color: 'var(--ink-400)' }}
                  >
                    {lang === 'vi' ? 'XẾP LOẠI' : 'STANDING'}
                  </span>
                  <span
                    className="text-sm font-bold"
                    style={{ color: 'var(--ember-hover)' }}
                  >
                    {EDUCATION.honors[lang]}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Chứng chỉ (Certifications — 5 items from CV) */}
          <div className="reveal lg:col-span-7">
            <div className="flex items-center justify-between gap-4 mb-7">
              <div className="flex items-center gap-2.5">
                <Award className="w-5 h-5" style={{ color: 'var(--ember)' }} />
                <h3
                  className="font-display text-3xl sm:text-4xl m-0"
                  style={{ color: 'var(--ink-50)' }}
                >
                  {UI_COPY.journey.certificationsTitle[lang]}
                </h3>
              </div>
              <span
                className="font-mono-tab text-xs tracking-widest"
                style={{ color: 'var(--ink-400)' }}
              >
                0{CERTIFICATIONS.length} {lang === 'vi' ? 'CHỨNG CHỈ' : 'CERTS'}
              </span>
            </div>

            <ol
              className="m-0 p-0 list-none border-t"
              style={{ borderColor: 'var(--warm-hairline)' }}
            >
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={cert.title}
                  className="group grid grid-cols-[40px_1fr] sm:grid-cols-[48px_1fr_auto] items-baseline gap-3 py-4 px-2 border-b transition-colors duration-200"
                  style={{ borderColor: 'var(--warm-hairline)' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--ember-dim)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <span
                    className="font-mono-tab text-xs tracking-widest"
                    style={{ color: 'var(--ember)' }}
                  >
                    {cert.index}
                  </span>
                  <span
                    className="text-base font-bold transition-transform duration-200 group-hover:translate-x-1"
                    style={{ color: 'var(--ink-50)' }}
                  >
                    {cert.title}
                  </span>
                  <span
                    className="col-start-2 sm:col-start-3 font-mono-tab text-[0.7rem] tracking-wide"
                    style={{ color: 'var(--ink-400)' }}
                  >
                    {cert.category[lang]}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

