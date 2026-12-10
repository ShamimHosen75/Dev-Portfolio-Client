import { ArrowRight } from 'lucide-react';
import { site } from '../../data/site';
import { Reveal } from '../ui/Reveal';
import { PulseDot } from '../ui/PulseDot';
import { HeroIDE } from './HeroIDE';

export const Hero = () => (
  <section className="min-h-[92vh] flex items-center pt-28 pb-20" aria-label="Introduction">
    <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-center">
      <Reveal className="lg:col-span-6 min-w-0 space-y-6">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-card text-xs font-medium text-secondary">
          <PulseDot />
          <span>Available for Projects · {site.fullName}</span>
        </div>

        <div className="space-y-3">
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.16em] uppercase text-secondary">— {site.role}</p>
          <h1 className="text-4xl sm:text-5xl xl:text-[3.6rem] font-extrabold leading-[1.1] tracking-tight text-primary">
            {site.headline.firstLine}
            <br />
            {site.headline.secondLine}{' '}
            <span className="relative inline-block">
              {site.headline.highlight}
              <span
                className="block h-1 w-full rounded-full mt-1.5 bg-accent-gradient shadow-[0_0_16px_rgba(56,189,248,0.65)]"
                aria-hidden="true"
              />
            </span>
          </h1>
        </div>

        <p className="text-sm sm:text-base xl:text-lg text-secondary leading-relaxed max-w-xl">{site.tagline}</p>

        <div className="flex flex-wrap items-center gap-3.5 pt-1">
          <a href="#projects" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold btn-accent">
            <span>Explore My Work</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium btn-outline">
            <span>Let&apos;s Collaborate</span>
          </a>
        </div>

        <div className="pt-4 space-y-2.5">
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted">CORE STACK</p>
          <ul className="flex flex-wrap gap-2">
            {site.coreStack.map((tech) => (
              <li key={tech} className="px-3 py-1 rounded-md text-xs font-mono pill-neutral">
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal className="lg:col-span-6 min-w-0">
        <HeroIDE />
      </Reveal>
    </div>
  </section>
);
