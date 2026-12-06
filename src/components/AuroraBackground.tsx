export function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Primary violet aurora orb */}
      <div className="animate-aurora-1 absolute -top-36 left-1/4 h-130 w-130 rounded-full bg-violet-600/25 blur-[130px]" />

      {/* Secondary sky/cyan aurora orb */}
      <div className="animate-aurora-2 absolute top-1/3 -right-28 h-120 w-120 rounded-full bg-sky-500/20 blur-[130px]" />

      {/* Deep emerald bottom ambient glow */}
      <div className="animate-aurora-1 absolute -bottom-44 left-1/3 h-115 w-115 rounded-full bg-emerald-500/15 blur-[140px]" />

      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Film grain texture */}
      <div className="noise-overlay absolute inset-0 opacity-[0.04] mix-blend-overlay" />
    </div>
  );
}
