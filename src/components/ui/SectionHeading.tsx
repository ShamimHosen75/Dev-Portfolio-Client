import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
};

/** Centered eyebrow + headline + supporting line used by most sections. */
export const SectionHeading = ({ eyebrow, title, description, className = 'max-w-xl' }: SectionHeadingProps) => (
  <Reveal className={`text-center mx-auto space-y-2.5 ${className}`}>
    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">{eyebrow}</p>
    <h2 className="text-3xl sm:text-4xl font-extrabold text-primary">{title}</h2>
    {description && <p className="text-sm text-secondary">{description}</p>}
  </Reveal>
);
