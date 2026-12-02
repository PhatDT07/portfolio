import { useEffect, useState } from 'react';
import { Command, Menu, Moon, Sun, X } from 'lucide-react';
import { Lang, SITE_PROFILE, UI_COPY } from '../data/portfolioData';
import { useHeaderScrollState } from '../hooks/useEditorialMotion';

interface HeaderProps {
  activeSection: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  lang: Lang;
  onToggleLang: () => void;
  onOpenPalette: () => void;
}

const NAV_ITEMS = [
  { id: 'about', key: 'about' as const },
  { id: 'skills', key: 'skills' as const },
  { id: 'portfolio', key: 'projects' as const },
  { id: 'case-studies', key: 'caseStudies' as const },
  { id: 'experience', key: 'experience' as const },
  { id: 'contact', key: 'contact' as const },
];

export function Header({
  activeSection,
  theme,
  onToggleTheme,
  lang,
  onToggleLang,
  onOpenPalette,
}: HeaderProps) {
  const { isScrolled, isTucked, progress } = useHeaderScrollState();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  return (
    <>
      {/* Razor-thin global reading progress hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] pointer-events-none"
        style={{ backgroundColor: 'transparent' }}
      >
        <div
          className="h-full origin-left transition-transform duration-100"
          style={{
            transform: `scaleX(${progress})`,
            background: 'linear-gradient(90deg, var(--accent) 0%, var(--ember) 100%)',
          }}
        />
      </div>

      <header
        className={`site-header ${isScrolled ? 'is-scrolled' : ''} ${
          isTucked && !drawerOpen ? 'is-tucked' : ''
        }`}
      >
        <div className="header-inner">
          {/* Brand Wordmark */}
          <a
            href="#about"
            className="inline-flex items-center gap-2.5 no-underline group"
            aria-label={SITE_PROFILE.fullName}
          >
            <span
              className="w-2 h-2 inline-block transition-transform duration-300 group-hover:rotate-45"
              style={{ backgroundColor: 'var(--accent)' }}
            />
            <span
              className="font-display text-[1.25rem] tracking-[0.04em]"
              style={{ color: 'var(--ink-50)' }}
            >
              {SITE_PROFILE.brand}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 lg:gap-7">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="nav-link"
                aria-current={activeSection === item.id ? 'true' : undefined}
              >
                {UI_COPY.nav[item.key][lang]}
              </a>
            ))}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2">
            {/* Quick Command Palette Trigger */}
            <button
              type="button"
              onClick={onOpenPalette}
              title="Command Palette (Ctrl+K)"
              className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[4px] border text-[0.72rem] font-mono-tab cursor-pointer transition-colors"
              style={{
                borderColor: 'var(--hairline-strong)',
                color: 'var(--ink-300)',
                backgroundColor: 'transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent)';
                e.currentTarget.style.color = 'var(--ink-50)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--hairline-strong)';
                e.currentTarget.style.color = 'var(--ink-300)';
              }}
            >
              <Command className="w-3 h-3" />
              <span>K</span>
            </button>

            {/* VI / EN Toggle */}
            <button
              type="button"
              onClick={onToggleLang}
              aria-label="Toggle language"
              className="px-2.5 py-1.5 rounded-[4px] border text-[0.72rem] font-mono-tab tracking-wider cursor-pointer transition-colors"
              style={{
                borderColor: 'var(--hairline-strong)',
                color: 'var(--ink-100)',
                backgroundColor: 'transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent)';
                e.currentTarget.style.color = 'var(--accent)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--hairline-strong)';
                e.currentTarget.style.color = 'var(--ink-100)';
              }}
            >
              {lang === 'vi' ? 'VI' : 'EN'}
            </button>

            {/* Light / Dark Theme Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-9 h-9 inline-flex items-center justify-center rounded-[4px] border cursor-pointer transition-colors"
              style={{
                borderColor: 'var(--hairline-strong)',
                color: 'var(--ink-100)',
                backgroundColor: 'transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent)';
                e.currentTarget.style.color = 'var(--accent)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--hairline-strong)';
                e.currentTarget.style.color = 'var(--ink-100)';
              }}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Mobile Drawer Trigger */}
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-expanded={drawerOpen}
              aria-label="Toggle mobile menu"
              className="md:hidden w-9 h-9 inline-flex items-center justify-center rounded-[4px] border cursor-pointer"
              style={{
                borderColor: 'var(--hairline-strong)',
                color: 'var(--ink-100)',
              }}
            >
              {drawerOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Width Editorial Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden flex flex-col justify-between pt-24 pb-10 px-6"
          style={{
            backgroundColor: 'var(--bg-deepest)',
            borderBottom: '1px solid var(--hairline)',
          }}
        >
          <nav className="flex flex-col border-t" style={{ borderColor: 'var(--hairline)' }}>
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setDrawerOpen(false)}
                className="flex items-baseline justify-between py-5 border-b no-underline"
                style={{
                  borderColor: 'var(--hairline)',
                  color: activeSection === item.id ? 'var(--accent)' : 'var(--ink-100)',
                }}
              >
                <span className="font-display text-3xl tracking-wide">
                  {UI_COPY.nav[item.key][lang]}
                </span>
                <span className="font-mono-tab text-xs" style={{ color: 'var(--ink-400)' }}>
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-between pt-6 font-mono-tab text-xs" style={{ color: 'var(--ink-400)' }}>
            <span>{SITE_PROFILE.contact.email}</span>
            <span>{lang === 'vi' ? 'TP. HCM · VN' : 'HCMC · VN'}</span>
          </div>
        </div>
      )}
    </>
  );
}

