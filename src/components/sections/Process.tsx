import { useState } from 'react';
import { processSteps } from '../../data/process';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export const Process = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const step = processSteps[activeIndex];
  const progress = (activeIndex / (processSteps.length - 1)) * 100;

  return (
    <section id="process" className="py-20 lg:py-28">
      <div className="site-container space-y-12">
        <SectionHeading
          className="max-w-2xl"
          eyebrow="HOW WE BUILD"
          title="From concept to production."
          description="A transparent, structured software delivery and project management workflow. Click any stage to inspect deliverables."
        />

        <Reveal className="relative">
          <div className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-0.5 bg-sky-400/15 z-0" aria-hidden="true">
            <div className="h-full rounded-full bg-accent-gradient transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10" role="tablist" aria-label="Delivery stages">
            {processSteps.map((s, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={s.num}
                  type="button"
                  role="tab"
                  id={`process-tab-${s.num}`}
                  aria-selected={active}
                  aria-controls="process-detail"
                  onClick={() => setActiveIndex(idx)}
                  className={`process-step-card glass-card glass-card-hover rounded-2xl p-6 text-left space-y-3 ${active ? 'active-step' : ''}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-xl pill-neutral flex items-center justify-center font-mono text-xs font-bold text-accent">
                      {s.num}
                    </span>
                    <span className="font-mono text-[10px] text-muted">{s.timeline}</span>
                  </div>
                  <h3 className="text-base font-bold text-primary pt-1">
                    {s.num} · {s.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-secondary leading-relaxed">{s.short}</p>
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal>
          <div
            id="process-detail"
            role="tabpanel"
            aria-labelledby={`process-tab-${step.num}`}
            aria-live="polite"
            className="glass-card rounded-2xl p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full pill-neutral text-accent">STAGE {step.num}</span>
                <span className="font-mono text-xs text-muted">Typical Timeline: {step.timeline}</span>
              </div>
              <h3 className="text-lg font-bold text-primary">{step.title} — What You Get</h3>
              <p className="text-sm text-secondary leading-relaxed">{step.detail}</p>
            </div>

            <div className="space-y-2 lg:text-right shrink-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">KEY DELIVERABLES</p>
              <ul className="flex flex-wrap lg:justify-end gap-2">
                {step.deliverables.map((d) => (
                  <li key={d} className="px-3 py-1 rounded-full text-xs font-mono pill-neutral text-primary">
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
