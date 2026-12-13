import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, User } from 'lucide-react';
import { site } from '../../data/site';
import { stats, strengths, type Stat } from '../../data/content';
import { useDownloadCv } from '../../hooks/useDownloadCv';
import { useInViewOnce } from '../../hooks/useInView';
import { Reveal } from '../ui/Reveal';

const COUNT_MS = 1000;

const useCountUp = (target: number, start: boolean): number => {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let frame = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / COUNT_MS, 1);
      setValue(p < 1 ? Math.floor((1 - Math.pow(1 - p, 3)) * target) : target);
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, target]);
  return value;
};

const StatCard = ({ stat, start }: { stat: Stat; start: boolean }) => {
  const value = useCountUp(stat.value, start);
  const Icon = stat.icon;
  return (
    <div className="glass-card rounded-2xl p-6 flex items-center gap-4">
      <div className="w-11 h-11 rounded-xl pill-neutral flex items-center justify-center text-accent shrink-0">
        <Icon className="w-5 h-5" aria-hidden="true" />
      </div>
      <div>
        <div className="text-2xl sm:text-3xl font-extrabold text-primary tabular-nums">
          <span aria-hidden="true">{value}</span>
          <span aria-hidden="true">{stat.suffix}</span>
          <span className="sr-only">
            {stat.value}
            {stat.suffix}
          </span>
        </div>
        <p className="text-xs text-muted">{stat.label}</p>
      </div>
    </div>
  );
};

export const About = () => {
  const downloadCv = useDownloadCv();
  const { ref: statsRef, inView: statsInView } = useInViewOnce<HTMLDivElement>(0.3);

  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="site-container space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
          <Reveal className="lg:col-span-4">
            <div className="relative aspect-square max-w-[330px] mx-auto">
              <div className="absolute inset-0 rounded-2xl glass-card dot-grid translate-x-3 translate-y-3" aria-hidden="true" />
              <picture>
                <source srcSet="/images/ashikur-portrait.webp" type="image/webp" />
                <img
                  src="/images/ashikur-portrait.jpg"
                  alt={`Portrait of ${site.fullName}`}
                  width={720}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="relative w-full h-full object-cover object-top rounded-2xl border border-subtle shadow-(--shadow-card)"
                />
              </picture>
              <div
                className="absolute -bottom-3 -right-3 w-12 h-12 rounded-xl glass-card flex items-center justify-center font-mono text-sm font-semibold text-accent"
                aria-hidden="true"
              >
                &lt;/&gt;
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-8 min-w-0 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full pill-neutral text-xs font-mono text-accent">
              <User className="w-3.5 h-3.5" aria-hidden="true" />
              <span>About Me</span>
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-primary">
                Hi, I&apos;m <span className="text-accent">{site.fullName}</span>
              </h2>
              <p className="text-sm sm:text-base font-medium text-secondary mt-1">{site.roleShort}</p>
            </div>

            <p className="text-sm sm:text-[15px] text-secondary leading-relaxed max-w-3xl">{site.bio}</p>

            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-1">
              {strengths.map(({ title, subtitle, icon: Icon }) => (
                <li key={title} className="glass-card glass-card-hover rounded-xl p-4 flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-lg pill-neutral flex items-center justify-center text-accent shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs sm:text-sm text-primary">{title}</h3>
                    <p className="text-xs text-muted">{subtitle}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <button
                type="button"
                onClick={downloadCv}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium btn-outline"
              >
                <span>Download CV</span>
                <ArrowDown className="w-4 h-4 text-accent" />
              </button>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-primary hover:text-accent transition"
              >
                <span>Let&apos;s Collaborate</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </Reveal>
        </div>

        <div ref={statsRef}>
          <Reveal className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {stats.map((stat) => (
              <StatCard key={stat.label} stat={stat} start={statsInView} />
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
};
