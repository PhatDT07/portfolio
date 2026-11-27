import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQS, Lang, UI_COPY } from '../data/portfolioData';

interface FaqSectionProps {
  lang: Lang;
}

export function FaqSection({ lang }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-24 md:py-32 border-t"
      style={{
        backgroundColor: 'var(--bg-plate)',
        borderColor: 'var(--hairline)',
      }}
    >
      <div className="shell-narrow">
        <div className="reveal mb-12">
          <div className="section-bar" />
          <span className="eyebrow block mb-3">{UI_COPY.faq.eyebrow[lang]}</span>
          <h2
            className="font-display display-safe m-0 mb-3"
            style={{
              fontSize: 'clamp(2.6rem, 5vw, 4.4rem)',
              color: 'var(--ink-50)',
            }}
          >
            {UI_COPY.faq.title[lang]}
          </h2>
          <p className="font-editorial text-lg m-0" style={{ color: 'var(--ink-300)' }}>
            {UI_COPY.faq.subtitle[lang]}
          </p>
        </div>

        <div className="reveal border-t" style={{ borderColor: 'var(--hairline)' }}>
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question.vi}
                className="border-b"
                style={{ borderColor: 'var(--hairline)' }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-6 py-6 text-left bg-transparent border-0 cursor-pointer group"
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className="font-mono-tab text-xs tracking-widest shrink-0"
                      style={{ color: isOpen ? 'var(--accent)' : 'var(--ink-400)' }}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className="text-base sm:text-lg font-bold transition-colors duration-200"
                      style={{ color: isOpen ? 'var(--accent)' : 'var(--ink-100)' }}
                    >
                      {item.question[lang]}
                    </span>
                  </div>

                  <span
                    className="shrink-0 w-7 h-7 inline-flex items-center justify-center transition-transform duration-300"
                    style={{
                      color: isOpen ? 'var(--accent)' : 'var(--ink-400)',
                      transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                    }}
                  >
                    <Plus className="w-5 h-5" />
                  </span>
                </button>

                <div className="faq-answer" data-open={isOpen ? 'true' : 'false'}>
                  <div>
                    <div
                      className="mb-6 ml-0 sm:ml-9 p-5 sm:p-6 rounded-[3px] border text-[0.95rem] leading-relaxed"
                      style={{
                        backgroundColor: 'var(--bg-base)',
                        borderColor: 'var(--hairline)',
                        color: 'var(--ink-150)',
                      }}
                    >
                      {item.answer[lang]}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

