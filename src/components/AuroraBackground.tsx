export type AuroraTheme = 'violet' | 'emerald' | 'amber' | 'cyan';

export const AURORA_THEMES: Record<
  AuroraTheme,
  {
    label: string;
    swatch: string;
    orb1: string;
    orb2: string;
    orb3: string;
  }
> = {
  violet: {
    label: 'Obsidian Violet',
    swatch: 'from-violet-500 to-sky-400',
    orb1: 'bg-violet-600/25',
    orb2: 'bg-sky-500/20',
    orb3: 'bg-emerald-500/15',
  },
  emerald: {
    label: 'Emerald Matrix',
    swatch: 'from-emerald-400 to-teal-500',
    orb1: 'bg-emerald-500/25',
    orb2: 'bg-teal-400/20',
    orb3: 'bg-cyan-500/15',
  },
  amber: {
    label: 'Solar Amber',
    swatch: 'from-amber-400 to-rose-500',
    orb1: 'bg-amber-500/22',
    orb2: 'bg-rose-500/18',
    orb3: 'bg-violet-500/15',
  },
  cyan: {
    label: 'Arctic Cyan',
    swatch: 'from-cyan-400 to-blue-500',
    orb1: 'bg-cyan-500/25',
    orb2: 'bg-blue-600/20',
    orb3: 'bg-indigo-500/15',
  },
};

interface AuroraBackgroundProps {
  theme: AuroraTheme;
}

export function AuroraBackground({ theme }: AuroraBackgroundProps) {
  const palette = AURORA_THEMES[theme];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Primary aurora orb (static & lighter blur on mobile for 60 FPS) */}
      <div
        className={`md:animate-aurora-1 absolute -top-36 left-1/4 h-72 w-72 rounded-full blur-[64px] transition-colors duration-700 md:h-130 md:w-130 md:blur-[130px] ${palette.orb1}`}
      />

      {/* Secondary aurora orb */}
      <div
        className={`md:animate-aurora-2 absolute top-1/3 -right-28 h-64 w-64 rounded-full blur-[64px] transition-colors duration-700 md:h-120 md:w-120 md:blur-[130px] ${palette.orb2}`}
      />

      {/* Bottom ambient glow (desktop only) */}
      <div
        className={`animate-aurora-1 absolute -bottom-44 left-1/3 hidden h-115 w-115 rounded-full blur-[140px] transition-colors duration-700 md:block ${palette.orb3}`}
      />

      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Film grain texture (desktop only to prevent mobile compositing lag) */}
      <div className="noise-overlay absolute inset-0 hidden opacity-[0.04] mix-blend-overlay md:block" />
    </div>
  );
}
