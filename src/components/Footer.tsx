import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Github, Linkedin, Mail, Facebook } from 'lucide-react';
import { Lang, SITE_PROFILE, UI_COPY } from '../data/portfolioData';

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const [wipePercent, setWipePercent] = useState(100);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setWipePercent(100);
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = footerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight;
      const p = (viewH - rect.top) / Math.max(1, rect.height * 0.85);
      setWipePercent(Math.round(Math.min(100, Math.max(12, p * 100))));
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
    <footer
      ref={footerRef}
      className="pt-16 pb-10 border-t overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-deepest)',
        borderColor: 'var(--hairline)',
      }}
    >
      <div className="shell">
        {/* Monumental Scroll-Revealed Wordmark */}
        <div className="pb-10 sm:pb-14">
          <p
            aria-hidden="true"
            className="font-display footer-watermark m-0 text-center lg:text-left"
            style={{
              clipPath: `inset(0 ${100 - wipePercent}% 0 0)`,
            }}
          >
            {SITE_PROFILE.brand}
          </p>
        </div>

        {/* Colophon Bar */}
        <div
          className="pt-7 border-t flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
          style={{ borderColor: 'var(--hairline)' }}
        >
          {/* Quick Nav */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium">
            {[
              { href: '#about', label: UI_COPY.nav.about[lang] },
              { href: '#skills', label: UI_COPY.nav.skills[lang] },
              { href: '#portfolio', label: UI_COPY.nav.projects[lang] },
              { href: '#case-studies', label: UI_COPY.nav.caseStudies[lang] },
              { href: '#experience', label: UI_COPY.nav.experience[lang] },
              { href: '#contact', label: UI_COPY.nav.contact[lang] },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="no-underline transition-colors hover:text-[var(--accent)]"
                style={{ color: 'var(--ink-300)' }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Monochrome Icons */}
          <div className="flex items-center gap-3">
            {[
              {
                href: SITE_PROFILE.contact.github,
                label: 'GitHub',
                icon: <Github className="w-4 h-4" />,
              },
              {
                href: SITE_PROFILE.contact.linkedin,
                label: 'LinkedIn',
                icon: <Linkedin className="w-4 h-4" />,
              },
              {
                href: SITE_PROFILE.contact.facebook,
                label: 'Facebook',
                icon: <Facebook className="w-4 h-4" />,
              },
              {
                href: `mailto:${SITE_PROFILE.contact.email}`,
                label: 'Email',
                icon: <Mail className="w-4 h-4" />,
              },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={social.label}
                className="w-8 h-8 rounded-[4px] border inline-flex items-center justify-center transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{
                  borderColor: 'var(--hairline-strong)',
                  color: 'var(--ink-300)',
                }}
              >
                {social.icon}
              </a>
            ))}

            <a
              href="#about"
              aria-label="Back to top"
              className="w-8 h-8 rounded-[4px] border inline-flex items-center justify-center transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] ml-1"
              style={{
                borderColor: 'var(--hairline-strong)',
                color: 'var(--ink-300)',
              }}
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>

          {/* Monospace Colophon */}
          <p
            className="font-mono-tab text-[0.7rem] m-0 tracking-wide"
            style={{ color: 'var(--ink-400)' }}
          >
            © 2026 {SITE_PROFILE.fullName} ({SITE_PROFILE.brand}) · Hồ Chí Minh, VN
          </p>
        </div>
      </div>
    </footer>
  );
}

