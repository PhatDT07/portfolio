import { useState } from 'react';
import { ArrowUpRight, Eye, User, Users } from 'lucide-react';
import { Lang, PROJECTS, ProjectItem, UI_COPY } from '../data/portfolioData';
import { ProjectVisualPlate } from './ProjectVisualPlate';

interface ProjectsShowcaseProps {
  lang: Lang;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsShowcase({ lang, onSelectProject }: ProjectsShowcaseProps) {
  const [scopeFilter, setScopeFilter] = useState<'all' | 'team' | 'solo'>('all');

  const teamCount = PROJECTS.filter((p) => p.scope === 'team').length;
  const soloCount = PROJECTS.filter((p) => p.scope === 'solo').length;

  const filtered =
    scopeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.scope === scopeFilter);

  return (
    <section
      id="portfolio"
      className="py-24 md:py-32 border-t"
      style={{
        backgroundColor: 'var(--bg-plate)',
        borderColor: 'var(--hairline)',
      }}
    >
      <div className="shell">
        {/* Section Header + Scope Filter */}
        <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <div className="section-bar" />
            <span className="eyebrow block mb-3">{UI_COPY.projects.eyebrow[lang]}</span>
            <h2
              className="font-display display-safe m-0"
              style={{
                fontSize: 'clamp(2.8rem, 5.2vw, 4.75rem)',
                color: 'var(--ink-50)',
              }}
            >
              {UI_COPY.projects.title[lang]}
            </h2>
          </div>

          {/* Team vs Solo Filter */}
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects by team or solo">
            {[
              { id: 'all' as const, label: `${UI_COPY.projects.filterAll[lang]} (0${PROJECTS.length})` },
              { id: 'team' as const, label: `${UI_COPY.projects.filterTeam[lang]} (0${teamCount})` },
              { id: 'solo' as const, label: `${UI_COPY.projects.filterSolo[lang]} (0${soloCount})` },
            ].map((tab) => {
              const active = scopeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setScopeFilter(tab.id)}
                  className="px-3.5 py-2 text-xs font-mono-tab tracking-wider rounded-[3px] border cursor-pointer transition-colors"
                  style={{
                    borderColor: active ? 'var(--accent)' : 'var(--hairline-strong)',
                    backgroundColor: active ? 'var(--accent-dim)' : 'transparent',
                    color: active ? 'var(--accent)' : 'var(--ink-300)',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Numbered Project Plates */}
        <div className="space-y-24 md:space-y-32">
          {filtered.map((project, idx) => {
            const isFeaturedDiptych = scopeFilter === 'all' && idx === 0;
            const flipSplit = idx % 2 === 1;

            if (isFeaturedDiptych) {
              return (
                <article key={project.id} className="reveal group">
                  {/* Full-width 2-image Diptych */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-9">
                    <ProjectVisualPlate
                      project={project}
                      variant="primary"
                      imageUrl={project.image}
                    />
                    <ProjectVisualPlate
                      project={project}
                      variant="secondary"
                      imageUrl={project.secondaryImage}
                    />
                  </div>

                  {/* Editorial 2-Column Footer */}
                  <div
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-2 items-start"
                  >
                    <div className="lg:col-span-6">
                      <div className="flex items-baseline gap-4 mb-2">
                        <span
                          aria-hidden="true"
                          className="font-display text-6xl sm:text-7xl leading-none select-none"
                          style={{ color: 'var(--bg-ghost)' }}
                        >
                          {project.number}
                        </span>
                        <ScopeBadge scope={project.scope} lang={lang} />
                      </div>
                      <h3
                        className="text-2xl sm:text-3xl font-bold tracking-[-0.015em] mb-2"
                        style={{ color: 'var(--ink-50)' }}
                      >
                        {project.title}
                      </h3>
                      <p
                        className="font-editorial text-lg mb-3"
                        style={{ color: 'var(--ink-300)' }}
                      >
                        {project.subtitle[lang]}
                      </p>
                      <p
                        className="text-[0.96rem] max-w-[48ch] mb-6"
                        style={{ color: 'var(--ink-150)' }}
                      >
                        {project.summary[lang]}
                      </p>
                      <div className="flex flex-wrap items-center gap-5">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex items-center gap-2 text-sm font-bold bg-transparent border-0 border-b pb-1 cursor-pointer transition-colors"
                          style={{
                            color: 'var(--accent)',
                            borderColor: 'var(--accent)',
                          }}
                        >
                          <Eye className="w-4 h-4" />
                          <span>{UI_COPY.projects.viewDetails[lang]}</span>
                        </button>
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-medium no-underline transition-colors hover:text-[var(--accent)]"
                            style={{ color: 'var(--ink-300)' }}
                          >
                            <span>{UI_COPY.projects.visitGithub[lang]}</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Ruled Editorial Spec Ledger */}
                    <div className="lg:col-span-6">
                      <ProjectSpecLedger project={project} lang={lang} />
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={project.id}
                className="reveal group pt-12 border-t"
                style={{ borderColor: 'var(--hairline)' }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
                  {/* Text & Spec Ledger Column */}
                  <div
                    className={`lg:col-span-6 ${
                      flipSplit ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 mb-2">
                      <span
                        aria-hidden="true"
                        className="font-display text-6xl sm:text-7xl leading-none select-none"
                        style={{ color: 'var(--bg-ghost)' }}
                      >
                        {project.number}
                      </span>
                      <ScopeBadge scope={project.scope} lang={lang} />
                    </div>

                    <h3
                      className="text-2xl sm:text-3xl font-bold tracking-[-0.015em] mb-1.5"
                      style={{ color: 'var(--ink-50)' }}
                    >
                      {project.title}
                    </h3>
                    <p
                      className="font-editorial text-lg mb-3"
                      style={{ color: 'var(--ink-300)' }}
                    >
                      {project.subtitle[lang]}
                    </p>
                    <p
                      className="text-[0.95rem] max-w-[46ch] mb-6"
                      style={{ color: 'var(--ink-150)' }}
                    >
                      {project.summary[lang]}
                    </p>

                    <ProjectSpecLedger project={project} lang={lang} />

                    <div className="flex flex-wrap items-center gap-5 mt-6">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-2 text-sm font-bold bg-transparent border-0 border-b pb-1 cursor-pointer transition-colors"
                        style={{
                          color: 'var(--accent)',
                          borderColor: 'var(--accent)',
                        }}
                      >
                        <Eye className="w-4 h-4" />
                        <span>{UI_COPY.projects.viewDetails[lang]}</span>
                      </button>
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium no-underline transition-colors hover:text-[var(--accent)]"
                          style={{ color: 'var(--ink-300)' }}
                        >
                          <span>{UI_COPY.projects.visitGithub[lang]}</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Visual Preview Plate Column */}
                  <div
                    className={`lg:col-span-6 ${
                      flipSplit ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => onSelectProject(project)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectProject(project);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                      aria-label={`Inspect ${project.title}`}
                    >
                      <ProjectVisualPlate
                        project={project}
                        variant="primary"
                        imageUrl={project.image}
                      />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Subtle Note for Future Screenshots */}
        <p
          className="reveal mt-16 pt-6 border-t font-mono-tab text-xs tracking-wide"
          style={{
            borderColor: 'var(--hairline)',
            color: 'var(--ink-400)',
          }}
        >
          — {UI_COPY.projects.photoSlotHint[lang]}
        </p>
      </div>
    </section>
  );
}

function ScopeBadge({ scope, lang }: { scope: 'team' | 'solo'; lang: Lang }) {
  const isTeam = scope === 'team';
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[3px] border font-mono-tab text-[0.68rem] tracking-[0.12em] uppercase"
      style={{
        borderColor: isTeam ? 'var(--accent-border)' : 'var(--ember-border)',
        backgroundColor: isTeam ? 'var(--accent-dim)' : 'var(--ember-dim)',
        color: isTeam ? 'var(--accent)' : 'var(--ember-hover)',
      }}
    >
      {isTeam ? <Users className="w-3 h-3" /> : <User className="w-3 h-3" />}
      <span>
        {isTeam ? UI_COPY.projects.badgeTeam[lang] : UI_COPY.projects.badgeSolo[lang]}
      </span>
    </span>
  );
}

function ProjectSpecLedger({ project, lang }: { project: ProjectItem; lang: Lang }) {
  const rows = [
    {
      key: UI_COPY.projects.specScope[lang],
      value:
        project.scope === 'team'
          ? UI_COPY.projects.badgeTeam[lang]
          : UI_COPY.projects.badgeSolo[lang],
    },
    {
      key: UI_COPY.projects.specType[lang],
      value: project.category[lang],
    },
    {
      key: UI_COPY.projects.specFocus[lang],
      value: project.focus[lang],
    },
  ];

  return (
    <dl
      className="m-0 border-t"
      style={{ borderColor: 'var(--hairline)' }}
    >
      {rows.map((row) => (
        <div
          key={row.key}
          className="grid grid-cols-[120px_1fr] sm:grid-cols-[140px_1fr] gap-4 py-3 border-b items-baseline"
          style={{ borderColor: 'var(--hairline)' }}
        >
          <dt
            className="font-mono-tab text-[0.68rem] tracking-[0.14em] uppercase"
            style={{ color: 'var(--ink-400)' }}
          >
            {row.key}
          </dt>
          <dd
            className="m-0 text-sm font-medium"
            style={{ color: 'var(--ink-100)' }}
          >
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

