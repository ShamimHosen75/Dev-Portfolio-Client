import { principles } from '../../data/content';
import { Reveal } from '../ui/Reveal';

const pad = (n: number) => String(n).padStart(2, '0');

export const Principles = () => (
  <section id="principles" className="py-16 lg:py-24" aria-labelledby="principles-title">
    <div className="site-container space-y-10">
      <Reveal className="text-center">
        <h2 id="principles-title" className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent font-normal">
          WORKING TOGETHER
        </h2>
      </Reveal>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {principles.map((p, i) => (
          <Reveal key={p.title} className="glass-card glass-card-hover rounded-2xl p-7 relative overflow-hidden">
            <span
              className="absolute top-2 right-5 font-extrabold text-6xl select-none pointer-events-none"
              style={{ color: 'var(--watermark-color)' }}
              aria-hidden="true"
            >
              {pad(i + 1)}
            </span>
            <p className="font-mono text-[11px] text-accent tracking-wider">PRINCIPLE {pad(i + 1)}</p>
            <h3 className="text-lg font-bold text-primary mt-3">{p.title}</h3>
            <p className="text-sm text-secondary mt-2 leading-relaxed">{p.description}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
