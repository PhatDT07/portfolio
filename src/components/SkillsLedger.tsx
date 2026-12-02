import { useEffect, useRef, useState } from 'react';
import {
  Atom,
  Cloud,
  CloudCog,
  Code2,
  Coffee,
  Container,
  Database,
  FileCode2,
  Globe,
  Kanban,
  Languages,
  Layers,
  Layout,
  Leaf,
  Rocket,
  Send,
  Server,
  Table2,
  Terminal,
  Triangle,
  Wind,
  Workflow,
  Zap,
} from 'lucide-react';
import { Lang, SKILL_GROUPS, SkillItem, UI_COPY } from '../data/portfolioData';

interface SkillsLedgerProps {
  lang: Lang;
}

function SkillIcon({ iconKey }: { iconKey: SkillItem['iconKey'] }) {
  const cls = 'w-[18px] h-[18px] stroke-[1.6]';
  switch (iconKey) {
    case 'code':
      return <Code2 className={cls} />;
    case 'terminal':
      return <Terminal className={cls} />;
    case 'coffee':
      return <Coffee className={cls} />;
    case 'layout':
      return <Layout className={cls} />;
    case 'atom':
      return <Atom className={cls} />;
    case 'triangle':
      return <Triangle className={cls} />;
    case 'server':
      return <Server className={cls} />;
    case 'zap':
      return <Zap className={cls} />;
    case 'leaf':
      return <Leaf className={cls} />;
    case 'wind':
      return <Wind className={cls} />;
    case 'database':
      return <Database className={cls} />;
    case 'table':
      return <Table2 className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
    case 'container':
      return <Container className={cls} />;
    case 'workflow':
      return <Workflow className={cls} />;
    case 'cloud':
      return <Cloud className={cls} />;
    case 'globe':
      return <Globe className={cls} />;
    case 'rocket':
      return <Rocket className={cls} />;
    case 'send':
      return <Send className={cls} />;
    case 'fileCode':
      return <FileCode2 className={cls} />;
    case 'cloudCog':
      return <CloudCog className={cls} />;
    case 'kanban':
      return <Kanban className={cls} />;
    case 'languages':
      return <Languages className={cls} />;
  }
}

export function SkillsLedger({ lang }: SkillsLedgerProps) {
  const [selectedGroup, setSelectedGroup] = useState<string>('all');
  const ledgerRef = useRef<HTMLDivElement>(null);
  const [scanTop, setScanTop] = useState<number | null>(null);
  const [hoveredRowIndex, setHoveredRowIndex] = useState<string | null>(null);

  const totalCount = SKILL_GROUPS.reduce((sum, g) => sum + g.items.length, 0);
  const visibleGroups =
    selectedGroup === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === selectedGroup);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;
    const updateScan = () => {
      rafId = 0;
      const el = ledgerRef.current;
      if (!el) return;
      const containerRect = el.getBoundingClientRect();
      const pivot = window.innerHeight * 0.52;

      if (pivot < containerRect.top || pivot > containerRect.bottom) {
        setScanTop(null);
        return;
      }

      // Snap the gliding accent hairline cleanly onto the bottom rule of the nearest skill row
      // so it NEVER slices through text.
      const rows = Array.from(el.querySelectorAll<HTMLLIElement>('[data-skill-row]'));
      if (!rows.length) {
        setScanTop(null);
        return;
      }

      let bestRow: HTMLLIElement | null = null;
      let bestDist = Infinity;
      for (const row of rows) {
        const r = row.getBoundingClientRect();
        const mid = (r.top + r.bottom) / 2;
        const dist = Math.abs(mid - pivot);
        if (dist < bestDist) {
          bestDist = dist;
          bestRow = row;
        }
      }

      if (bestRow) {
        const br = bestRow.getBoundingClientRect();
        setScanTop(br.bottom - containerRect.top - 1);
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScan);
    };

    updateScan();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [selectedGroup]);

  // Row-by-row staggered scroll reveal as each individual skill enters viewport
  useEffect(() => {
    const rows = Array.from(document.querySelectorAll<HTMLLIElement>('[data-skill-row]'));
    if (!rows.length) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      rows.forEach((r) => r.classList.add('is-visible'));
      return;
    }

    const timeouts: number[] = [];

    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => {
            const idxA = Number((a.target as HTMLElement).dataset.skillRow ?? 0);
            const idxB = Number((b.target as HTMLElement).dataset.skillRow ?? 0);
            return idxA - idxB;
          });

        entering.forEach((entry, order) => {
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          const id = window.setTimeout(() => {
            el.classList.add('is-visible');
          }, order * 55);
          timeouts.push(id);
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -48px 0px' },
    );

    rows.forEach((row) => {
      if (!row.classList.contains('is-visible')) {
        observer.observe(row);
      }
    });

    return () => {
      observer.disconnect();
      timeouts.forEach((id) => window.clearTimeout(id));
    };
  }, [selectedGroup]);

  return (
    <section
      id="skills"
      className="py-24 md:py-32"
      style={{ backgroundColor: 'var(--bg-base)' }}
    >
      <div className="shell">
        {/* Header Row */}
        <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <div className="section-bar" />
            <span className="eyebrow block mb-3">{UI_COPY.skills.eyebrow[lang]}</span>
            <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
              <h2
                className="font-display display-safe m-0"
                style={{
                  fontSize: 'clamp(2.8rem, 5.2vw, 4.75rem)',
                  color: 'var(--ink-50)',
                }}
              >
                {UI_COPY.skills.title[lang]}
              </h2>
              <span
                className="font-mono-tab text-xs tracking-[0.14em] uppercase"
                style={{ color: 'var(--ink-400)' }}
              >
                {totalCount} {UI_COPY.skills.summaryUnit[lang]}
              </span>
            </div>
          </div>

          {/* Crisp Hairline Category Filter */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedGroup === 'all'}
              onClick={() => setSelectedGroup('all')}
              className="px-3 py-1.5 text-xs font-mono-tab tracking-wider rounded-[3px] border cursor-pointer transition-colors"
              style={{
                borderColor:
                  selectedGroup === 'all' ? 'var(--accent)' : 'var(--hairline-strong)',
                backgroundColor:
                  selectedGroup === 'all' ? 'var(--accent-dim)' : 'transparent',
                color: selectedGroup === 'all' ? 'var(--accent)' : 'var(--ink-300)',
              }}
            >
              {UI_COPY.skills.allFilter[lang]} ({totalCount})
            </button>
            {SKILL_GROUPS.map((group) => {
              const active = selectedGroup === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGroup(group.id)}
                  className="px-3 py-1.5 text-xs font-mono-tab tracking-wider rounded-[3px] border cursor-pointer transition-colors"
                  style={{
                    borderColor: active ? 'var(--accent)' : 'var(--hairline-strong)',
                    backgroundColor: active ? 'var(--accent-dim)' : 'transparent',
                    color: active ? 'var(--accent)' : 'var(--ink-300)',
                  }}
                >
                  {group.shortLabel[lang]} ({group.items.length})
                </button>
              );
            })}
          </div>
        </div>

        {/* Ruled Technical Ledger with Scroll-Driven Scanline */}
        <div ref={ledgerRef} className="relative space-y-14">
          {scanTop !== null && (
            <div
              aria-hidden="true"
              className="skills-scanline hidden md:block"
              style={{ top: `${scanTop}px` }}
            />
          )}

          {visibleGroups.map((group) => (
            <div key={group.id}>
              <div className="reveal flex items-center justify-between mb-4">
                <h3 className="eyebrow m-0">{group.title[lang]}</h3>
                <span
                  className="font-mono-tab text-[0.7rem] tracking-widest"
                  style={{ color: 'var(--ink-400)' }}
                >
                  {String(group.items.length).padStart(2, '0')} {lang === 'vi' ? 'MỤC' : 'ITEMS'}
                </span>
              </div>

              <ol
                className="m-0 p-0 list-none border-t"
                style={{ borderColor: 'var(--hairline)' }}
              >
                {group.items.map((item) => {
                  const isHovered = hoveredRowIndex === item.index;
                  return (
                  <li
                    key={item.index}
                    data-skill-row={item.index}
                    className="skill-row-reveal group relative grid grid-cols-[52px_1fr_auto] sm:grid-cols-[64px_minmax(0,1fr)_auto_44px] items-center gap-4 py-4 sm:py-5 px-2 sm:px-3 border-b"
                    style={{
                      borderColor: isHovered ? 'var(--accent)' : 'var(--hairline)',
                      backgroundColor: isHovered ? 'var(--accent-dim)' : 'transparent',
                    }}
                    onMouseEnter={(e) => {
                      setHoveredRowIndex(item.index);
                      if (ledgerRef.current) {
                        const cr = ledgerRef.current.getBoundingClientRect();
                        const rr = e.currentTarget.getBoundingClientRect();
                        setScanTop(rr.bottom - cr.top - 1);
                      }
                    }}
                    onMouseLeave={() => {
                      setHoveredRowIndex(null);
                    }}
                  >
                    {/* Index */}
                    <span
                      className="font-mono-tab text-xs tracking-widest transition-colors duration-200 group-hover:text-[var(--accent)]"
                      style={{ color: 'var(--ink-400)' }}
                    >
                      {item.index}
                    </span>

                    {/* Skill Name */}
                    <span
                      className="text-lg sm:text-[1.22rem] font-bold tracking-[-0.01em] transition-transform duration-200 group-hover:translate-x-1"
                      style={{ color: 'var(--ink-50)' }}
                    >
                      {item.name}
                    </span>

                    {/* Subtle Architectural Note */}
                    <span
                      className="hidden sm:inline-block font-mono-tab text-[0.72rem] tracking-wide text-right"
                      style={{ color: 'var(--ink-400)' }}
                    >
                      {item.note ? item.note[lang] : ''}
                    </span>

                    {/* Monochrome Outline Icon */}
                    <span
                      className="flex justify-end transition-colors duration-200 group-hover:text-[var(--accent)]"
                      style={{ color: 'var(--ink-400)' }}
                    >
                      <SkillIcon iconKey={item.iconKey} />
                    </span>
                  </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

