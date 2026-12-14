import { site } from '../../data/site';

type MonogramProps = { className?: string };

/** The bold "AK." text logo: monogram + accent dot. */
export const Monogram = ({ className = '' }: MonogramProps) => (
  <span className={`font-black tracking-tighter text-primary ${className}`}>
    {site.monogram}
    <span className="text-accent">.</span>
  </span>
);
