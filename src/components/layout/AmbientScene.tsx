/** Fixed, non-interactive backdrop: two blurred sapphire orbs + four drifting glass cubes. */
export const AmbientScene = () => (
  <div className="ambient-scene" aria-hidden="true">
    <div className="ambient-orb orb-top" />
    <div className="ambient-orb orb-bottom" />
    <div className="glass-cube cube-1" />
    <div className="glass-cube cube-2" />
    <div className="glass-cube cube-3" />
    <div className="glass-cube cube-4" />
  </div>
);
