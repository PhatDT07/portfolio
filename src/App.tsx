import { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { Lang, ProjectItem, SITE_PROFILE } from './data/portfolioData';
import { useActiveSection, useRevealOnScroll } from './hooks/useEditorialMotion';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { KineticMarquee } from './components/KineticMarquee';
import { SkillsLedger } from './components/SkillsLedger';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { ProjectDrawer } from './components/ProjectDrawer';
import { JourneySection } from './components/JourneySection';
import { CoreFocusBand } from './components/CoreFocusBand';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';

const SECTION_IDS = ['about', 'skills', 'portfolio', 'experience', 'focus', 'contact'];

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('thanhphat:theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('thanhphat:lang');
      return saved === 'en' ? 'en' : 'vi';
    } catch {
      return 'vi';
    }
  });

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const activeSection = useActiveSection(SECTION_IDS);
  useRevealOnScroll(lang);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('thanhphat:theme', theme);
    } catch {
      // ignore storage failure
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0B1217' : '#F7FAF9');
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    try {
      localStorage.setItem('thanhphat:lang', lang);
    } catch {
      // ignore storage failure
    }
  }, [lang]);

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopy = useCallback(
    (value: string, key: 'email' | 'phone') => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).catch(() => undefined);
      }
      setCopiedKey(key);
      setToastMessage(
        lang === 'vi' ? `Đã sao chép: ${value}` : `Copied to clipboard: ${value}`,
      );
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2200);
      window.setTimeout(() => {
        setToastMessage(null);
      }, 2600);
    },
    [lang],
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'vi' ? 'en' : 'vi'))}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main id="main" className="flex-1">
        <Hero
          lang={lang}
          onCopyEmail={() => handleCopy(SITE_PROFILE.contact.email, 'email')}
          emailCopied={copiedKey === 'email'}
        />

        <KineticMarquee />

        <SkillsLedger lang={lang} />

        <ProjectsShowcase
          lang={lang}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        <JourneySection lang={lang} />

        <CoreFocusBand lang={lang} />

        <FaqSection lang={lang} />

        <ContactSection
          lang={lang}
          onCopy={handleCopy}
          copiedKey={copiedKey}
        />
      </main>

      <Footer lang={lang} />

      <ProjectDrawer
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        lang={lang}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onToggleLang={() => setLang((prev) => (prev === 'vi' ? 'en' : 'vi'))}
        onCopy={handleCopy}
      />

      {/* Crisp Copy Confirmation Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-[90] flex items-center gap-2.5 px-4 py-3 rounded-[4px] border shadow-xl font-mono-tab text-xs"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--accent)',
            color: 'var(--ink-50)',
          }}
        >
          <Check className="w-4 h-4" style={{ color: 'var(--accent)' }} />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

