import { services } from '../../data/content';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export const Services = () => (
  <section id="services" className="py-20">
    <div className="site-container space-y-12">
      <SectionHeading
        eyebrow="HOW I CAN HELP"
        title="Software built around your needs."
        description="Clear, stack-aligned services for useful digital products."
      />

      <div className="grid md:grid-cols-2 gap-6">
        {services.map(({ title, description, stack, icon: Icon }, i) => (
          <Reveal
            key={title}
            className="glass-card glass-card-hover rounded-2xl p-8 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl pill-neutral flex items-center justify-center text-accent">
                  <Icon className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                </div>
                <span className="font-mono text-[11px] text-muted tracking-widest">{String(i + 1).padStart(2, '0')} / SERVICE</span>
              </div>
              <h3 className="text-xl font-bold text-primary">{title}</h3>
              <p className="text-sm text-secondary leading-relaxed">{description}</p>
            </div>
            <div className="pt-4 border-t border-subtle font-mono text-xs text-muted">{stack}</div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
