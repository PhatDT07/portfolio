import { useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Cpu,
  GitBranch,
  Layers,
  Target,
} from 'lucide-react';
import { CASE_STUDIES, Lang, UI_COPY } from '../data/portfolioData';

interface CaseStudiesSectionProps {
  lang: Lang;
}

type CasePartId = 'problem' | 'requirements' | 'architecture' | 'flow' | 'decisions';

const CASE_PARTS: {
  id: CasePartId;
  num: string;
  labelKey: 'tabProblem' | 'tabRequirements' | 'tabArchitecture' | 'tabFlow' | 'tabDecisions';
}[] = [
  { id: 'problem', num: '01', labelKey: 'tabProblem' },
  { id: 'requirements', num: '02', labelKey: 'tabRequirements' },
  { id: 'architecture', num: '03', labelKey: 'tabArchitecture' },
  { id: 'flow', num: '04', labelKey: 'tabFlow' },
  { id: 'decisions', num: '05', labelKey: 'tabDecisions' },
];

export function CaseStudiesSection({ lang }: CaseStudiesSectionProps) {
  const [activeId, setActiveId] = useState<string>(CASE_STUDIES[0].id);
  const [activePart, setActivePart] = useState<CasePartId>('problem');

  const current = CASE_STUDIES.find((c) => c.id === activeId) ?? CASE_STUDIES[0];
  const partIndex = CASE_PARTS.findIndex((p) => p.id === activePart);
  const prevPart = partIndex > 0 ? CASE_PARTS[partIndex - 1] : null;
  const nextPart = partIndex < CASE_PARTS.length - 1 ? CASE_PARTS[partIndex + 1] : null;

  return (
    <section
      id="case-studies"
      className="py-24 md:py-32 border-t"
      style={{
        backgroundColor: 'var(--bg-deepest)',
        borderColor: 'var(--hairline)',
      }}
    >
      <div className="shell">
        {/* Section Header + Top Project Tabs */}
        <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <div className="section-bar" />
            <span className="eyebrow block mb-4">{UI_COPY.caseStudies.eyebrow[lang]}</span>
            <h2
              className="font-display display-safe m-0 mb-3"
              style={{
                fontSize: 'clamp(2.8rem, 5.2vw, 4.75rem)',
                color: 'var(--ink-50)',
              }}
            >
              {UI_COPY.caseStudies.title[lang]}
            </h2>
            <p
              className="font-editorial text-lg sm:text-xl max-w-[54ch] m-0"
              style={{ color: 'var(--ink-300)' }}
            >
              {UI_COPY.caseStudies.subtitle[lang]}
            </p>
          </div>

          {/* 2 Project Selector Tabs: Gas Thành Nam & Web Parking */}
          <div
            role="tablist"
            aria-label={UI_COPY.caseStudies.title[lang]}
            className="flex flex-wrap gap-2"
          >
            {CASE_STUDIES.map((cs) => {
              const active = cs.id === current.id;
              return (
                <button
                  key={cs.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveId(cs.id)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono-tab tracking-wider rounded-[4px] border cursor-pointer transition-colors"
                  style={{
                    borderColor: active ? 'var(--accent)' : 'var(--hairline-strong)',
                    backgroundColor: active ? 'var(--accent-dim)' : 'var(--bg-base)',
                    color: active ? 'var(--accent)' : 'var(--ink-300)',
                  }}
                >
                  <span style={{ opacity: 0.7 }}>{cs.index}</span>
                  <span>{cs.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Project Panel */}
        <div
          className="reveal border rounded-[4px] p-6 sm:p-8 lg:p-10"
          style={{
            borderColor: 'var(--hairline-strong)',
            backgroundColor: 'var(--bg-base)',
          }}
        >
          {/* Compact Project Header Strip */}
          <div
            className="pb-6 mb-6 border-b flex flex-col lg:flex-row lg:items-end justify-between gap-4"
            style={{ borderColor: 'var(--hairline)' }}
          >
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span
                  className="font-mono-tab text-xs tracking-widest px-2.5 py-0.5 rounded-[3px] border"
                  style={{
                    borderColor: 'var(--accent-border)',
                    backgroundColor: 'var(--accent-dim)',
                    color: 'var(--accent)',
                  }}
                >
                  {UI_COPY.caseStudies.caseBadge[lang]} {current.index}
                </span>
                <span
                  className="font-mono-tab text-xs tracking-wider"
                  style={{ color: 'var(--ink-400)' }}
                >
                  {current.context[lang]}
                </span>
              </div>
              <h3
                className="text-xl sm:text-2xl lg:text-[1.75rem] font-bold tracking-[-0.015em] m-0"
                style={{ color: 'var(--ink-50)' }}
              >
                {current.title[lang]}
              </h3>
            </div>

            <div
              className="font-mono-tab text-xs tracking-wide px-3 py-2 rounded-[3px] border shrink-0"
              style={{
                borderColor: 'var(--hairline-strong)',
                backgroundColor: 'var(--bg-plate)',
                color: 'var(--ink-300)',
              }}
            >
              {current.stackSummary}
            </div>
          </div>

          {/* 5-Pill Interactive Section Sub-Tabs (Click to Reveal) */}
          <div
            role="tablist"
            aria-label={UI_COPY.caseStudies.title[lang]}
            className="flex flex-wrap gap-2 pb-7 mb-7 border-b"
            style={{ borderColor: 'var(--hairline)' }}
          >
            {CASE_PARTS.map((part) => {
              const active = part.id === activePart;
              return (
                <button
                  key={part.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActivePart(part.id)}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-mono-tab tracking-wider rounded-[4px] border cursor-pointer transition-colors"
                  style={{
                    borderColor: active ? 'var(--accent)' : 'var(--hairline-strong)',
                    backgroundColor: active ? 'var(--accent-dim)' : 'var(--bg-plate)',
                    color: active ? 'var(--accent)' : 'var(--ink-300)',
                  }}
                >
                  <span style={{ opacity: 0.72 }}>{part.num}</span>
                  <span>{UI_COPY.caseStudies[part.labelKey][lang]}</span>
                </button>
              );
            })}
          </div>

          {/* Single-View Content Area for the Selected Sub-Tab */}
          <div key={`${current.id}-${activePart}`} className="min-h-[260px]">
            {activePart === 'problem' && (
              <div className="space-y-6">
                <p
                  className="text-base sm:text-[1.02rem] leading-relaxed max-w-[74ch] m-0"
                  style={{ color: 'var(--ink-150)' }}
                >
                  {current.problem.intro[lang]}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {current.problem.points[lang].map((point, idx) => (
                    <div
                      key={point}
                      className="rounded-[4px] border p-4 sm:p-5 flex items-start gap-3.5"
                      style={{
                        borderColor: 'var(--hairline-strong)',
                        backgroundColor: 'var(--bg-plate)',
                      }}
                    >
                      <span
                        className="font-mono-tab text-xs tracking-widest px-2 py-0.5 rounded-[2px] border shrink-0 mt-0.5"
                        style={{
                          borderColor: 'var(--ember-border)',
                          backgroundColor: 'var(--ember-dim)',
                          color: 'var(--ember-hover)',
                        }}
                      >
                        0{idx + 1}
                      </span>
                      <p
                        className="text-sm sm:text-[0.94rem] leading-relaxed m-0"
                        style={{ color: 'var(--ink-100)' }}
                      >
                        {point}
                      </p>
                    </div>
                  ))}
                </div>

                <div
                  className="rounded-[4px] border p-4 sm:p-5 flex items-start gap-3.5"
                  style={{
                    borderColor: 'var(--accent-border)',
                    backgroundColor: 'var(--accent-dim)',
                  }}
                >
                  <Target className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--accent)' }} />
                  <div>
                    <span
                      className="block font-mono-tab text-[0.66rem] tracking-[0.16em] uppercase mb-1"
                      style={{ color: 'var(--accent)' }}
                    >
                      {UI_COPY.caseStudies.problemGoal[lang]}
                    </span>
                    <p
                      className="text-sm sm:text-[0.95rem] font-medium leading-relaxed m-0"
                      style={{ color: 'var(--ink-50)' }}
                    >
                      {current.problem.goal[lang]}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activePart === 'requirements' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
                {/* Left 7 cols: Actor -> Functions Matrix */}
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-2 mb-3.5">
                    <ClipboardList className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                    <span
                      className="font-mono-tab text-xs tracking-[0.15em] uppercase"
                      style={{ color: 'var(--accent)' }}
                    >
                      {UI_COPY.caseStudies.rolesHeading[lang]}
                    </span>
                  </div>

                  <div
                    className="rounded-[4px] border overflow-hidden"
                    style={{
                      borderColor: 'var(--hairline-strong)',
                      backgroundColor: 'var(--bg-plate)',
                    }}
                  >
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr
                          className="border-b"
                          style={{
                            borderColor: 'var(--hairline-strong)',
                            backgroundColor: 'var(--bg-deepest)',
                          }}
                        >
                          <th
                            className="py-3 px-4 font-mono-tab text-[0.7rem] tracking-[0.14em] uppercase w-[150px] sm:w-[175px]"
                            style={{ color: 'var(--ink-300)' }}
                          >
                            {UI_COPY.caseStudies.colActor[lang]}
                          </th>
                          <th
                            className="py-3 px-4 font-mono-tab text-[0.7rem] tracking-[0.14em] uppercase"
                            style={{ color: 'var(--ink-300)' }}
                          >
                            {UI_COPY.caseStudies.colFunctions[lang]}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {current.requirements.roles.map((row, idx) => (
                          <tr
                            key={row.actor.vi}
                            className={idx < current.requirements.roles.length - 1 ? 'border-b' : ''}
                            style={{ borderColor: 'var(--hairline)' }}
                          >
                            <td className="py-3.5 px-4 align-top">
                              <span
                                className="inline-block font-mono-tab text-xs font-medium px-2.5 py-1 rounded-[3px] border"
                                style={{
                                  borderColor: 'var(--accent-border)',
                                  backgroundColor: 'var(--accent-dim)',
                                  color: 'var(--accent)',
                                }}
                              >
                                {row.actor[lang]}
                              </span>
                            </td>
                            <td
                              className="py-3.5 px-4 text-sm leading-relaxed"
                              style={{ color: 'var(--ink-100)' }}
                            >
                              {row.functions[lang]}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Right 5 cols: Business Rules Checklist */}
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-2 mb-3.5">
                    <CheckCircle2 className="w-4 h-4" style={{ color: 'var(--ember-hover)' }} />
                    <span
                      className="font-mono-tab text-xs tracking-[0.15em] uppercase"
                      style={{ color: 'var(--ember-hover)' }}
                    >
                      {UI_COPY.caseStudies.businessRules[lang]}
                    </span>
                  </div>

                  <div
                    className="rounded-[4px] border p-5 space-y-3.5"
                    style={{
                      borderColor: 'var(--hairline-strong)',
                      backgroundColor: 'var(--bg-plate)',
                    }}
                  >
                    {current.requirements.rules[lang].map((rule, idx) => (
                      <div
                        key={rule}
                        className={`flex items-start gap-3 ${
                          idx < current.requirements.rules[lang].length - 1 ? 'pb-3.5 border-b' : ''
                        }`}
                        style={{ borderColor: 'var(--hairline)' }}
                      >
                        <span
                          className="font-mono-tab text-xs mt-0.5 shrink-0"
                          style={{ color: 'var(--ember-hover)' }}
                        >
                          0{idx + 1}.
                        </span>
                        <p
                          className="text-sm leading-relaxed m-0"
                          style={{ color: 'var(--ink-150)' }}
                        >
                          {rule}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activePart === 'architecture' && (
              <div className="space-y-7">
                <p
                  className="text-base sm:text-[1.02rem] leading-relaxed max-w-[76ch] m-0"
                  style={{ color: 'var(--ink-150)' }}
                >
                  {current.architecture.overview[lang]}
                </p>

                {/* 4-Node System Pipeline */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-stretch">
                  {current.architecture.nodes.map((node, i) => (
                    <div key={node.title.vi} className="relative flex flex-col md:flex-row items-stretch">
                      <div
                        className="flex-1 rounded-[4px] border p-4 flex flex-col justify-between"
                        style={{
                          borderColor: i === 2 ? 'var(--accent-border)' : 'var(--hairline-strong)',
                          backgroundColor: i === 2 ? 'var(--accent-dim)' : 'var(--bg-plate)',
                        }}
                      >
                        <span
                          className="font-mono-tab text-[0.62rem] tracking-[0.14em] uppercase mb-2"
                          style={{ color: i === 2 ? 'var(--accent)' : 'var(--ink-400)' }}
                        >
                          {node.layer[lang]}
                        </span>
                        <div
                          className="text-sm sm:text-base font-bold mb-1"
                          style={{ color: 'var(--ink-50)' }}
                        >
                          {node.title[lang]}
                        </div>
                        <div
                          className="text-xs leading-relaxed"
                          style={{ color: 'var(--ink-300)' }}
                        >
                          {node.detail[lang]}
                        </div>
                      </div>

                      {i < current.architecture.nodes.length - 1 && (
                        <div
                          aria-hidden="true"
                          className="flex items-center justify-center py-1.5 md:py-0 md:px-1.5 shrink-0"
                          style={{ color: 'var(--accent)' }}
                        >
                          <ArrowRight className="w-4 h-4 hidden md:block" />
                          <ArrowDown className="w-4 h-4 md:hidden" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Component Communication Summary */}
                <div
                  className="rounded-[4px] border p-5"
                  style={{
                    borderColor: 'var(--hairline-strong)',
                    backgroundColor: 'var(--bg-plate)',
                  }}
                >
                  <div className="flex items-center gap-2 mb-3.5">
                    <Layers className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                    <span
                      className="font-mono-tab text-xs tracking-[0.15em] uppercase"
                      style={{ color: 'var(--accent)' }}
                    >
                      {UI_COPY.caseStudies.commTitle[lang]}
                    </span>
                  </div>

                  <ul className="m-0 p-0 list-none space-y-2.5">
                    {current.architecture.communication[lang].map((line, idx) => (
                      <li
                        key={line}
                        className="flex items-start gap-3 text-sm leading-relaxed"
                        style={{ color: 'var(--ink-150)' }}
                      >
                        <span
                          className="font-mono-tab text-xs mt-0.5 shrink-0"
                          style={{ color: 'var(--accent)' }}
                        >
                          0{idx + 1}.
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activePart === 'flow' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className="inline-flex items-center gap-2 font-mono-tab text-xs tracking-[0.14em] uppercase px-3 py-1.5 rounded-[3px] border"
                    style={{
                      borderColor: 'var(--accent-border)',
                      backgroundColor: 'var(--accent-dim)',
                      color: 'var(--accent)',
                    }}
                  >
                    <GitBranch className="w-3.5 h-3.5" />
                    <span>{UI_COPY.caseStudies.scenarioLabel[lang]}</span>
                  </span>
                  <span
                    className="text-base sm:text-lg font-bold"
                    style={{ color: 'var(--ink-50)' }}
                  >
                    {current.businessFlow.scenario[lang]}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-stretch">
                  {current.businessFlow.steps.map((step, i) => {
                    const isLast = i === current.businessFlow.steps.length - 1;
                    return (
                      <div key={step.actor.vi} className="relative flex flex-col md:flex-row items-stretch">
                        <div
                          className="flex-1 rounded-[4px] border p-5 flex flex-col justify-between"
                          style={{
                            borderColor: isLast ? 'var(--accent-border)' : 'var(--hairline-strong)',
                            backgroundColor: isLast ? 'var(--accent-dim)' : 'var(--bg-plate)',
                          }}
                        >
                          <div>
                            <span
                              className="inline-block font-mono-tab text-xs tracking-widest px-2 py-0.5 rounded-[2px] border mb-3"
                              style={{
                                borderColor: isLast ? 'var(--accent-border)' : 'var(--hairline-strong)',
                                backgroundColor: 'var(--bg-base)',
                                color: isLast ? 'var(--accent)' : 'var(--ink-300)',
                              }}
                            >
                              0{i + 1}
                            </span>
                            <h4
                              className="text-base font-bold m-0 mb-2"
                              style={{ color: 'var(--ink-50)' }}
                            >
                              {step.actor[lang]}
                            </h4>
                          </div>
                          <p
                            className="text-sm leading-relaxed m-0"
                            style={{ color: 'var(--ink-150)' }}
                          >
                            {step.action[lang]}
                          </p>
                        </div>

                        {!isLast && (
                          <div
                            aria-hidden="true"
                            className="flex items-center justify-center py-1.5 md:py-0 md:px-1.5 shrink-0"
                            style={{ color: 'var(--accent)' }}
                          >
                            <ArrowRight className="w-4 h-4 hidden md:block" />
                            <ArrowDown className="w-4 h-4 md:hidden" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activePart === 'decisions' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4" style={{ color: 'var(--ember-hover)' }} />
                  <span
                    className="font-mono-tab text-xs tracking-[0.15em] uppercase"
                    style={{ color: 'var(--ember-hover)' }}
                  >
                    {UI_COPY.caseStudies.tabDecisions[lang]}
                  </span>
                </div>

                <div
                  className="rounded-[4px] border overflow-x-auto"
                  style={{
                    borderColor: 'var(--hairline-strong)',
                    backgroundColor: 'var(--bg-plate)',
                  }}
                >
                  <table className="w-full min-w-[600px] border-collapse text-left">
                    <thead>
                      <tr
                        className="border-b"
                        style={{
                          borderColor: 'var(--hairline-strong)',
                          backgroundColor: 'var(--bg-deepest)',
                        }}
                      >
                        <th
                          className="py-3.5 px-4 font-mono-tab text-[0.7rem] tracking-[0.14em] uppercase w-[22%]"
                          style={{ color: 'var(--ink-300)' }}
                        >
                          {UI_COPY.caseStudies.colTopic[lang]}
                        </th>
                        <th
                          className="py-3.5 px-4 font-mono-tab text-[0.7rem] tracking-[0.14em] uppercase w-[28%]"
                          style={{ color: 'var(--ink-300)' }}
                        >
                          {UI_COPY.caseStudies.colDecision[lang]}
                        </th>
                        <th
                          className="py-3.5 px-4 font-mono-tab text-[0.7rem] tracking-[0.14em] uppercase"
                          style={{ color: 'var(--ink-300)' }}
                        >
                          {UI_COPY.caseStudies.colReason[lang]}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {current.decisions.map((row, idx) => (
                        <tr
                          key={row.topic.vi}
                          className={idx < current.decisions.length - 1 ? 'border-b' : ''}
                          style={{ borderColor: 'var(--hairline)' }}
                        >
                          <td
                            className="py-4 px-4 text-sm font-bold align-top"
                            style={{ color: 'var(--ink-50)' }}
                          >
                            {row.topic[lang]}
                          </td>
                          <td className="py-4 px-4 align-top">
                            <span
                              className="inline-block font-mono-tab text-xs font-medium px-2.5 py-1 rounded-[3px] border"
                              style={{
                                borderColor: 'var(--accent-border)',
                                backgroundColor: 'var(--accent-dim)',
                                color: 'var(--accent)',
                              }}
                            >
                              {row.decision[lang]}
                            </span>
                          </td>
                          <td
                            className="py-4 px-4 text-sm leading-relaxed"
                            style={{ color: 'var(--ink-150)' }}
                          >
                            {row.reason[lang]}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Step Footer Navigation */}
          <div
            className="mt-8 pt-5 border-t flex items-center justify-between gap-4"
            style={{ borderColor: 'var(--hairline)' }}
          >
            <button
              type="button"
              disabled={!prevPart}
              onClick={() => prevPart && setActivePart(prevPart.id)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[4px] border text-xs font-mono-tab transition-colors disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              style={{
                borderColor: 'var(--hairline-strong)',
                backgroundColor: 'var(--bg-plate)',
                color: 'var(--ink-150)',
              }}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{UI_COPY.caseStudies.prevPart[lang]}</span>
            </button>

            <span
              className="font-mono-tab text-xs tracking-widest"
              style={{ color: 'var(--ink-400)' }}
            >
              0{partIndex + 1} / 0{CASE_PARTS.length}
            </span>

            <button
              type="button"
              disabled={!nextPart}
              onClick={() => nextPart && setActivePart(nextPart.id)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[4px] border text-xs font-mono-tab transition-colors disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              style={{
                borderColor: nextPart ? 'var(--accent-border)' : 'var(--hairline-strong)',
                backgroundColor: nextPart ? 'var(--accent-dim)' : 'var(--bg-plate)',
                color: nextPart ? 'var(--accent)' : 'var(--ink-300)',
              }}
            >
              <span>{UI_COPY.caseStudies.nextPart[lang]}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
