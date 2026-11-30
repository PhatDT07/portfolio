import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { Lang, SITE_PROFILE, UI_COPY } from '../data/portfolioData';

interface ContactSectionProps {
  lang: Lang;
  onCopy: (value: string, key: 'email' | 'phone') => void;
  copiedKey: 'email' | 'phone' | null;
}

export function ContactSection({ lang, onCopy, copiedKey }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="py-24 md:py-32"
      style={{
        backgroundColor: 'var(--warm-ground)',
        borderTop: '2px solid var(--ember)',
      }}
    >
      <div className="shell-narrow">
        <div className="reveal">
          <div className="section-bar section-bar-warm" />
          <span className="eyebrow eyebrow-warm block mb-4">
            {UI_COPY.contact.eyebrow[lang]}
          </span>
          <h2
            className="font-display display-safe m-0 mb-7"
            style={{
              fontSize: 'clamp(3rem, 6vw, 5.2rem)',
              color: 'var(--ink-50)',
            }}
          >
            {UI_COPY.contact.title[lang]}
          </h2>
          <p
            className="font-editorial text-xl sm:text-2xl max-w-[46ch] mb-12"
            style={{ color: 'var(--ink-150)' }}
          >
            {UI_COPY.contact.lede[lang]}
          </p>
        </div>

        {/* Direct Contact Ruled Ledger */}
        <div
          className="reveal border-t mb-11"
          style={{ borderColor: 'var(--warm-hairline)' }}
        >
          {/* Email Row */}
          <div
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-5 border-b"
            style={{ borderColor: 'var(--warm-hairline)' }}
          >
            <div className="flex items-center gap-3.5">
              <Mail className="w-4 h-4 shrink-0" style={{ color: 'var(--ember)' }} />
              <div>
                <span
                  className="block font-mono-tab text-[0.65rem] tracking-[0.16em] uppercase"
                  style={{ color: 'var(--ink-400)' }}
                >
                  {UI_COPY.contact.emailLabel[lang]}
                </span>
                <a
                  href={`mailto:${SITE_PROFILE.contact.email}`}
                  className="text-base sm:text-lg font-bold no-underline transition-colors hover:text-[var(--ember-hover)]"
                  style={{ color: 'var(--ink-50)' }}
                >
                  {SITE_PROFILE.contact.email}
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onCopy(SITE_PROFILE.contact.email, 'email')}
              className="self-start sm:self-center inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] border text-xs font-mono-tab cursor-pointer transition-colors"
              style={{
                borderColor:
                  copiedKey === 'email' ? 'var(--ember)' : 'var(--warm-hairline)',
                backgroundColor:
                  copiedKey === 'email' ? 'var(--ember-dim)' : 'transparent',
                color:
                  copiedKey === 'email' ? 'var(--ember-hover)' : 'var(--ink-300)',
              }}
            >
              {copiedKey === 'email' ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>
                {copiedKey === 'email'
                  ? UI_COPY.hero.copied[lang]
                  : UI_COPY.contact.copyHint[lang]}
              </span>
            </button>
          </div>

          {/* Phone Row */}
          <div
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-5 border-b"
            style={{ borderColor: 'var(--warm-hairline)' }}
          >
            <div className="flex items-center gap-3.5">
              <Phone className="w-4 h-4 shrink-0" style={{ color: 'var(--ember)' }} />
              <div>
                <span
                  className="block font-mono-tab text-[0.65rem] tracking-[0.16em] uppercase"
                  style={{ color: 'var(--ink-400)' }}
                >
                  {UI_COPY.contact.phoneLabel[lang]}
                </span>
                <a
                  href={SITE_PROFILE.contact.phoneHref}
                  className="font-mono-tab text-base sm:text-lg font-medium no-underline transition-colors hover:text-[var(--ember-hover)]"
                  style={{ color: 'var(--ink-50)' }}
                >
                  {SITE_PROFILE.contact.phone}
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onCopy(SITE_PROFILE.contact.phone, 'phone')}
              className="self-start sm:self-center inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] border text-xs font-mono-tab cursor-pointer transition-colors"
              style={{
                borderColor:
                  copiedKey === 'phone' ? 'var(--ember)' : 'var(--warm-hairline)',
                backgroundColor:
                  copiedKey === 'phone' ? 'var(--ember-dim)' : 'transparent',
                color:
                  copiedKey === 'phone' ? 'var(--ember-hover)' : 'var(--ink-300)',
              }}
            >
              {copiedKey === 'phone' ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>
                {copiedKey === 'phone'
                  ? UI_COPY.hero.copied[lang]
                  : UI_COPY.contact.copyHint[lang]}
              </span>
            </button>
          </div>

          {/* Location Row */}
          <div
            className="flex items-center gap-3.5 py-5 border-b"
            style={{ borderColor: 'var(--warm-hairline)' }}
          >
            <MapPin className="w-4 h-4 shrink-0" style={{ color: 'var(--ember)' }} />
            <div>
              <span
                className="block font-mono-tab text-[0.65rem] tracking-[0.16em] uppercase"
                style={{ color: 'var(--ink-400)' }}
              >
                {UI_COPY.contact.locationLabel[lang]}
              </span>
              <span className="text-base font-medium" style={{ color: 'var(--ink-100)' }}>
                {SITE_PROFILE.contact.address[lang]}
              </span>
            </div>
          </div>
        </div>

        {/* 3-Tier Social CTA Row */}
        <div className="reveal flex flex-wrap items-center gap-4">
          <a
            href={SITE_PROFILE.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-warm-primary"
          >
            <span>{UI_COPY.contact.ctaLinkedin[lang]}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <a
            href={SITE_PROFILE.contact.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-warm-secondary"
          >
            <span>{UI_COPY.contact.ctaFacebook[lang]}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <a
            href={SITE_PROFILE.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium no-underline border-b transition-colors hover:text-[var(--ember-hover)]"
            style={{
              color: 'var(--ember-hover)',
              borderColor: 'var(--ember-border)',
            }}
          >
            <span>{UI_COPY.contact.ctaGithub[lang]}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

