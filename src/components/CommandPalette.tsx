import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Copy,
  ExternalLink,
  Globe,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { Lang, SITE_PROFILE, UI_COPY } from '../data/portfolioData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onToggleLang: () => void;
  onCopy: (value: string, key: 'email' | 'phone') => void;
}

interface PaletteCommand {
  id: string;
  label: string;
  group: string;
  keywords: string;
  icon: React.ReactNode;
  action: () => void;
}

export function CommandPalette({
  open,
  onClose,
  lang,
  theme,
  onToggleTheme,
  onToggleLang,
  onCopy,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const commands = useMemo<PaletteCommand[]>(() => {
    const jump = (id: string) => {
      onClose();
      const target = document.getElementById(id);
      target?.scrollIntoView({ behavior: 'smooth' });
    };

    return [
      {
        id: 'nav-about',
        label: UI_COPY.nav.about[lang],
        group: lang === 'vi' ? 'ĐIỀU HƯỚNG' : 'NAVIGATION',
        keywords: 'about hero intro gioi thieu',
        icon: <ArrowRight className="w-4 h-4" />,
        action: () => jump('about'),
      },
      {
        id: 'nav-skills',
        label: UI_COPY.nav.skills[lang],
        group: lang === 'vi' ? 'ĐIỀU HƯỚNG' : 'NAVIGATION',
        keywords: 'skills tech stack ky nang java react spring',
        icon: <ArrowRight className="w-4 h-4" />,
        action: () => jump('skills'),
      },
      {
        id: 'nav-projects',
        label: UI_COPY.projects.title[lang],
        group: lang === 'vi' ? 'ĐIỀU HƯỚNG' : 'NAVIGATION',
        keywords: 'projects du an parking gas smart meet ngoc hien birthday',
        icon: <ArrowRight className="w-4 h-4" />,
        action: () => jump('portfolio'),
      },
      {
        id: 'nav-case-studies',
        label: UI_COPY.nav.caseStudies[lang],
        group: lang === 'vi' ? 'ĐIỀU HƯỚNG' : 'NAVIGATION',
        keywords:
          'case studies system design architecture gas parking phan tich du an bai toan yeu cau kien truc luong quyet dinh',
        icon: <ArrowRight className="w-4 h-4" />,
        action: () => jump('case-studies'),
      },
      {
        id: 'nav-journey',
        label: UI_COPY.nav.experience[lang],
        group: lang === 'vi' ? 'ĐIỀU HƯỚNG' : 'NAVIGATION',
        keywords: 'experience fpt software rbac education certs kinh nghiem hoc van',
        icon: <ArrowRight className="w-4 h-4" />,
        action: () => jump('experience'),
      },
      {
        id: 'nav-contact',
        label: UI_COPY.nav.contact[lang],
        group: lang === 'vi' ? 'ĐIỀU HƯỚNG' : 'NAVIGATION',
        keywords: 'contact lien he email phone',
        icon: <ArrowRight className="w-4 h-4" />,
        action: () => jump('contact'),
      },
      {
        id: 'act-theme',
        label:
          theme === 'dark'
            ? lang === 'vi'
              ? 'Chuyển sang giao diện Sáng'
              : 'Switch to Light Mode'
            : lang === 'vi'
            ? 'Chuyển sang giao diện Tối'
            : 'Switch to Dark Mode',
        group: lang === 'vi' ? 'TÙY CHỈNH' : 'PREFERENCES',
        keywords: 'theme dark light sang toi',
        icon: theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />,
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'act-lang',
        label:
          lang === 'vi'
            ? 'Chuyển sang Tiếng Anh (EN)'
            : 'Switch language to Vietnamese (VI)',
        group: lang === 'vi' ? 'TÙY CHỈNH' : 'PREFERENCES',
        keywords: 'language english vietnamese vi en ngon ngu',
        icon: <Globe className="w-4 h-4" />,
        action: () => {
          onToggleLang();
          onClose();
        },
      },
      {
        id: 'act-email',
        label: `${UI_COPY.hero.copyEmail[lang]} (${SITE_PROFILE.contact.email})`,
        group: lang === 'vi' ? 'LIÊN HỆ NHANH' : 'QUICK CONTACT',
        keywords: 'copy email mail shiginami',
        icon: <Copy className="w-4 h-4" />,
        action: () => {
          onCopy(SITE_PROFILE.contact.email, 'email');
          onClose();
        },
      },
      {
        id: 'act-phone',
        label: `${lang === 'vi' ? 'Sao chép SĐT' : 'Copy Phone'} (${SITE_PROFILE.contact.phone})`,
        group: lang === 'vi' ? 'LIÊN HỆ NHANH' : 'QUICK CONTACT',
        keywords: 'copy phone sdt dien thoai 847',
        icon: <Copy className="w-4 h-4" />,
        action: () => {
          onCopy(SITE_PROFILE.contact.phone, 'phone');
          onClose();
        },
      },
      {
        id: 'ext-github',
        label: 'GitHub · PhatDT07',
        group: lang === 'vi' ? 'LIÊN KẾT NGOÀI' : 'EXTERNAL LINKS',
        keywords: 'github code repo phatdt07',
        icon: <ExternalLink className="w-4 h-4" />,
        action: () => {
          window.open(SITE_PROFILE.contact.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'ext-linkedin',
        label: 'LinkedIn · Đặng Thành Phát',
        group: lang === 'vi' ? 'LIÊN KẾT NGOÀI' : 'EXTERNAL LINKS',
        keywords: 'linkedin profile work',
        icon: <ExternalLink className="w-4 h-4" />,
        action: () => {
          window.open(SITE_PROFILE.contact.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];
  }, [lang, theme, onClose, onToggleTheme, onToggleLang, onCopy]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const filtered = q
    ? commands.filter(
        (c) =>
          c.label.toLowerCase().includes(q) ||
          c.keywords.toLowerCase().includes(q) ||
          c.group.toLowerCase().includes(q),
      )
    : commands;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      className="fixed inset-0 z-[80] flex items-start justify-center pt-[12vh] px-4"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/65 backdrop-blur-[3px]"
      />

      <div
        className="relative z-10 w-full max-w-[540px] rounded-[6px] border overflow-hidden shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-base)',
          borderColor: 'var(--hairline-strong)',
        }}
      >
        {/* Search Header */}
        <div
          className="flex items-center gap-3 px-4 py-3.5 border-b"
          style={{ borderColor: 'var(--hairline)' }}
        >
          <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={UI_COPY.palette.placeholder[lang]}
            className="w-full bg-transparent border-0 outline-none text-sm"
            style={{ color: 'var(--ink-50)' }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close palette"
            className="p-1 bg-transparent border-0 cursor-pointer"
            style={{ color: 'var(--ink-400)' }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Command List */}
        <div className="max-h-[360px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-10 text-center text-sm" style={{ color: 'var(--ink-400)' }}>
              {UI_COPY.palette.empty[lang]}
            </p>
          ) : (
            filtered.map((cmd) => (
              <button
                key={cmd.id}
                type="button"
                onClick={cmd.action}
                className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-[4px] bg-transparent border-0 text-left cursor-pointer transition-colors"
                style={{ color: 'var(--ink-100)' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--accent-dim)';
                  e.currentTarget.style.color = 'var(--accent)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = 'var(--ink-100)';
                }}
              >
                <span className="inline-flex items-center gap-3 text-sm font-medium">
                  {cmd.icon}
                  <span>{cmd.label}</span>
                </span>
                <span
                  className="font-mono-tab text-[0.62rem] tracking-widest uppercase shrink-0"
                  style={{ color: 'var(--ink-400)' }}
                >
                  {cmd.group}
                </span>
              </button>
            ))
          )}
        </div>

        {/* Footer Hint */}
        <div
          className="px-4 py-2.5 border-t flex items-center justify-between font-mono-tab text-[0.65rem]"
          style={{
            borderColor: 'var(--hairline)',
            color: 'var(--ink-400)',
            backgroundColor: 'var(--bg-plate)',
          }}
        >
          <span>{UI_COPY.palette.hint[lang]}</span>
          <span>ESC</span>
        </div>
      </div>
    </div>
  );
}

