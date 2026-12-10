import type { CSSProperties, ReactNode } from 'react';
import { useInViewOnce } from '../../hooks/useInView';

type RevealProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  id?: string;
};

/** Fades + lifts its content in the first time it scrolls into view. */
export const Reveal = ({ children, className = '', style, id }: RevealProps) => {
  const { ref, inView } = useInViewOnce<HTMLDivElement>(0.08);
  return (
    <div ref={ref} id={id} style={style} className={`reveal ${inView ? 'visible' : ''} ${className}`.trim()}>
      {children}
    </div>
  );
};
