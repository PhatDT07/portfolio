import { useEffect } from 'react';
import { ArrowUpRight, ExternalLink, User, Users, X } from 'lucide-react';
import { Lang, ProjectItem, UI_COPY } from '../data/portfolioData';
import { ProjectVisualPlate } from './ProjectVisualPlate';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  lang: Lang;
  onClose: () => void;
}

export function ProjectDrawer({ project, lang, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const isTeam = project.scope === 'team';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-[70] flex justify-end"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/65 backdrop-blur-[3px]"
      />

      {/* Slide-Over Panel */}
      <div
        className="relative z-10 w-full max-w-[600px] h-full overflow-y-auto border-l p-6 sm:p-9 flex flex-col justify-between"
        style={{
          backgroundColor: 'var(--bg-base)',
          borderColor: 'var(--hairline-strong)',
        }}
      >
        <div>
          {/* Top Bar */}
          <div
            className="flex items-center justify-between pb-5 mb-7 border-b"
            style={{ borderColor: 'var(--hairline)' }}
          >
            <div className="flex items-center gap-3">
              <span
                className="font-mono-tab text-xs tracking-widest"
                style={{ color: 'var(--accent)' }}
              >
                {lang === 'vi' ? 'DỰ ÁN' : 'PROJECT'} {project.number}
              </span>
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[3px] border font-mono-tab text-[0.65rem] tracking-[0.12em] uppercase"
                style={{
                  borderColor: isTeam ? 'var(--accent-border)' : 'var(--ember-border)',
                  backgroundColor: isTeam ? 'var(--accent-dim)' : 'var(--ember-dim)',
                  color: isTeam ? 'var(--accent)' : 'var(--ember-hover)',
                }}
              >
                {isTeam ? <Users className="w-3 h-3" /> : <User className="w-3 h-3" />}
                {isTeam ? UI_COPY.projects.badgeTeam[lang] : UI_COPY.projects.badgeSolo[lang]}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close drawer"
              className="w-9 h-9 inline-flex items-center justify-center rounded-[4px] border cursor-pointer transition-colors"
              style={{
                borderColor: 'var(--hairline-strong)',
                color: 'var(--ink-100)',
              }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Preview Visual */}
          <div className="mb-7">
            <ProjectVisualPlate project={project} imageUrl={project.image} disableUnfold />
          </div>

          {/* Title & Description */}
          <h3
            className="font-display display-safe text-4xl sm:text-5xl m-0 mb-2"
            style={{ color: 'var(--ink-50)' }}
          >
            {project.title}
          </h3>
          <p className="font-editorial text-xl mb-5" style={{ color: 'var(--ink-300)' }}>
            {project.subtitle[lang]}
          </p>
          <p className="text-[0.96rem] leading-relaxed mb-8" style={{ color: 'var(--ink-150)' }}>
            {project.details[lang]}
          </p>

          {/* Key Highlights */}
          <div className="mb-8">
            <h4 className="eyebrow mb-4">{UI_COPY.projects.drawerHighlights[lang]}</h4>
            <ul
              className="m-0 p-0 list-none border-t"
              style={{ borderColor: 'var(--hairline)' }}
            >
              {project.highlights[lang].map((line, i) => (
                <li
                  key={line}
                  className="grid grid-cols-[36px_1fr] gap-3 py-3.5 border-b text-sm"
                  style={{
                    borderColor: 'var(--hairline)',
                    color: 'var(--ink-150)',
                  }}
                >
                  <span className="font-mono-tab text-xs" style={{ color: 'var(--accent)' }}>
                    0{i + 1}
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Actions */}
        <div
          className="pt-5 border-t flex flex-wrap items-center justify-between gap-4"
          style={{ borderColor: 'var(--hairline)' }}
        >
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <ExternalLink className="w-4 h-4" />
                <span>{UI_COPY.projects.visitLive[lang]}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <span>{UI_COPY.projects.visitGithub[lang]}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
          <span className="font-mono-tab text-xs" style={{ color: 'var(--ink-400)' }}>
            {lang === 'vi' ? 'NHẤN ESC ĐỂ ĐÓNG' : 'ESC TO CLOSE'}
          </span>
        </div>
      </div>
    </div>
  );
}

