type PulseDotProps = { size?: 'sm' | 'md' };

export const PulseDot = ({ size = 'sm' }: PulseDotProps) => {
  const dim = size === 'sm' ? 'h-2 w-2' : 'h-2.5 w-2.5';
  return (
    <span className={`relative flex shrink-0 ${dim}`} aria-hidden="true">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
      <span className={`relative inline-flex rounded-full bg-sky-400 ${dim}`} />
    </span>
  );
};
