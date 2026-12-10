import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { testimonialSummary, testimonials, type Testimonial } from '../../data/testimonials';
import { Reveal } from '../ui/Reveal';

const Stars = ({ className = '' }: { className?: string }) => (
  <span className={`text-amber-400 ${className}`} role="img" aria-label="5 out of 5 stars">
    ★★★★★
  </span>
);

const TestimonialCard = ({ t, hidden }: { t: Testimonial; hidden?: boolean }) => (
  <article
    aria-hidden={hidden || undefined}
    className="glass-card glass-card-hover rounded-2xl p-6 w-[340px] sm:w-[390px] shrink-0 flex flex-col justify-between space-y-5"
  >
    <div className="space-y-3.5">
      <div className="flex items-center justify-between gap-2">
        <Stars className="text-xs tracking-widest" />
        <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full pill-neutral text-accent">{t.badge}</span>
      </div>
      <blockquote className="text-sm text-secondary leading-relaxed">&ldquo;{t.quote}&rdquo;</blockquote>
    </div>
    <div className="pt-4 border-t border-subtle flex items-center gap-3">
      <div
        className="w-9 h-9 rounded-full pill-neutral flex items-center justify-center font-mono text-xs font-bold text-accent shrink-0"
        aria-hidden="true"
      >
        {t.initials}
      </div>
      <div>
        <p className="text-sm font-bold text-primary">{t.name}</p>
        <p className="text-xs text-muted">{t.role}</p>
      </div>
    </div>
  </article>
);

export const Testimonials = () => {
  const [paused, setPaused] = useState(false);

  return (
    <section id="testimonials" className="py-20 lg:py-28">
      <div className="site-container space-y-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">CLIENT VOICES</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary">Trusted by founders &amp; teams.</h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-xs font-medium text-primary">
              <Stars />
              <span>{testimonialSummary}</span>
            </div>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium btn-outline"
            >
              {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              <span>{paused ? 'Play' : 'Pause'}</span>
            </button>
          </div>
        </Reveal>

        <Reveal className="marquee-wrapper py-2">
          {/* Track holds the list twice; animating to -50% gives a seamless loop */}
          <div className={`marquee-track ${paused ? 'paused' : ''}`}>
            {testimonials.map((t) => (
              <TestimonialCard key={`a-${t.name}`} t={t} />
            ))}
            {testimonials.map((t) => (
              <TestimonialCard key={`b-${t.name}`} t={t} hidden />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
