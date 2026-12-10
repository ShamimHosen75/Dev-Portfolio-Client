import { useEffect, useState } from 'react';
import { Database, Monitor, Terminal, type LucideIcon } from 'lucide-react';
import {
  averageLevel,
  categoryLabels,
  ecosystemTools,
  pillars,
  skillFilters,
  skills,
  skillsIn,
  type Pillar,
  type Skill,
  type SkillFilter,
} from '../../data/skills';
import { useInViewOnce } from '../../hooks/useInView';
import { Reveal } from '../ui/Reveal';

const pillarIcons: Record<Pillar['icon'], LucideIcon> = {
  monitor: Monitor,
  database: Database,
  terminal: Terminal,
};

const SkillCard = ({ skill, index, animate }: { skill: Skill; index: number; animate: boolean }) => {
  const [width, setWidth] = useState(0);

  // Grow the bar on the next frames after mount / when it becomes visible
  useEffect(() => {
    if (!animate) return;
    let f2 = 0;
    const f1 = requestAnimationFrame(() => {
      f2 = requestAnimationFrame(() => setWidth(skill.level));
    });
    return () => {
      cancelAnimationFrame(f1);
      cancelAnimationFrame(f2);
    };
  }, [animate, skill.level]);

  return (
    <li className="skill-card rounded-xl p-5 flex flex-col justify-between space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-lg skill-icon-box flex items-center justify-center font-mono text-xs font-bold text-accent shrink-0"
            aria-hidden="true"
          >
            {skill.code}
          </div>
          <div>
            <h4 className="text-sm font-bold text-primary leading-tight">{skill.name}</h4>
            <p className="text-[11px] font-mono text-muted mt-0.5">{categoryLabels[skill.category]}</p>
          </div>
        </div>
        <span className="font-mono text-[10px] px-2 py-0.5 rounded-md pill-neutral text-accent shrink-0">{skill.tier}</span>
      </div>

      <p className="text-xs text-secondary leading-relaxed">{skill.detail}</p>

      <div className="space-y-1.5 pt-1">
        <div className="flex items-center justify-between text-[11px] font-mono">
          <span className="text-muted">Proficiency</span>
          <span className="text-accent font-semibold">{skill.level}%</span>
        </div>
        <div
          className="h-2 rounded-full overflow-hidden skill-track"
          role="progressbar"
          aria-label={`${skill.name} proficiency`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={skill.level}
        >
          <div
            className="skill-fill h-full rounded-full"
            style={{ width: `${width}%`, transitionDelay: `${index * 35}ms` }}
          />
        </div>
      </div>
    </li>
  );
};

export const Capabilities = () => {
  const [filter, setFilter] = useState<SkillFilter>('all');
  const { ref: consoleRef, inView } = useInViewOnce<HTMLDivElement>(0.1);
  const visible = skillsIn(filter);

  const togglePillar = (id: SkillFilter) => setFilter((current) => (current === id ? 'all' : id));

  return (
    <section id="skills" className="py-20 lg:py-28">
      <div className="site-container space-y-10">
        {/* Executive header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full pill-neutral text-[11px] font-mono uppercase tracking-[0.2em] text-accent">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400" aria-hidden="true" />
              <span>CORE CAPABILITIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary">The tools behind the work.</h2>
            <p className="text-sm sm:text-base text-secondary leading-relaxed">
              A focused, production-tested engineering toolkit spanning modern web interfaces, scalable databases, and
              native desktop software.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="glass-card rounded-xl px-4 py-2.5 flex items-center gap-3">
              <span className="font-mono text-lg font-extrabold text-accent">{skills.length}</span>
              <div className="text-left">
                <p className="text-[11px] font-semibold text-primary leading-tight">Core Technologies</p>
                <p className="text-[10px] font-mono text-muted">Web · DB · Desktop</p>
              </div>
            </div>
            <div className="glass-card rounded-xl px-4 py-2.5 flex items-center gap-3">
              <span className="font-mono text-lg font-extrabold text-accent">{averageLevel('all')}%</span>
              <div className="text-left">
                <p className="text-[11px] font-semibold text-primary leading-tight">Avg. Proficiency</p>
                <p className="text-[10px] font-mono text-muted">Production Ready</p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Pillars */}
        <Reveal className="grid md:grid-cols-3 gap-5">
          {pillars.map((p) => {
            const Icon = pillarIcons[p.icon];
            const active = filter === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => togglePillar(p.id)}
                aria-pressed={active}
                className={`capability-pillar glass-card rounded-2xl p-6 text-left space-y-4 group ${active ? 'active-pillar' : ''}`}
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl skill-icon-box flex items-center justify-center text-accent">
                    <Icon className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-full pill-neutral text-accent">
                    {skillsIn(p.id).length} Tools · {averageLevel(p.id)}%
                  </span>
                </div>
                <div>
                  <h3 className="text-base font-bold text-primary group-hover:text-accent transition">{p.title}</h3>
                  <p className="text-xs sm:text-sm text-secondary mt-1 leading-relaxed">{p.description}</p>
                </div>
                <div className="pt-2 border-t border-subtle flex items-center justify-between text-[11px] font-mono text-muted">
                  <span>{p.stackLine}</span>
                  <span className="text-accent">{active ? 'Reset ↺' : 'Filter →'}</span>
                </div>
              </button>
            );
          })}
        </Reveal>

        {/* Proficiency console */}
        <div ref={consoleRef}>
          <Reveal className="glass-card rounded-2xl p-6 sm:p-8 lg:p-9 space-y-7">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-subtle">
              <div className="flex items-center gap-3">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted font-normal">
                  TECHNICAL PROFICIENCY &amp; STACK
                </h3>
                <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full pill-neutral text-accent" aria-live="polite">
                  {visible.length} {visible.length === 1 ? 'Tool' : 'Tools'}
                </span>
              </div>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter skills by category">
                {skillFilters.map((f) => {
                  const active = filter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFilter(f.id)}
                      aria-pressed={active}
                      className={`px-4 py-1.5 rounded-full text-xs font-medium ${active ? 'btn-accent' : 'pill-neutral pill-filter'}`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* key on filter remounts cards so bars re-animate from 0 like the reference */}
            <ul key={filter} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {visible.map((s, i) => (
                <SkillCard key={s.name} skill={s} index={i} animate={inView} />
              ))}
            </ul>

            <div className="pt-6 border-t border-subtle flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-2 shrink-0">
                <span className="w-2 h-2 rounded-full bg-sky-400" aria-hidden="true" />
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Ecosystem &amp; Delivery Tools</p>
              </div>
              <ul className="flex flex-wrap gap-2">
                {ecosystemTools.map((t) => (
                  <li key={t} className="px-3 py-1 rounded-lg text-xs font-mono pill-neutral text-secondary">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
