import { site } from '../../data/site';

type MonogramProps = { className?: string };

/** The "A." wordmark: monogram + accent dot. */
export const Monogram = ({ className = '' }: MonogramProps) => (
  <span className={`font-extrabold tracking-tight text-primary ${className}`}>
    {site.monogram}
    <span className="text-accent">.</span>
  </span>
);
