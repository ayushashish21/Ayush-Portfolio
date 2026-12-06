import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    document.body.style.overflow = 'hidden';

    const counter = { value: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        window.setTimeout(() => {
          setVisible(false);
          document.body.style.overflow = '';
        }, 280);
      },
    });

    tl.to(counter, {
      value: 38,
      duration: 0.55,
      ease: 'power2.out',
      onUpdate: () => setProgress(Math.round(counter.value)),
    })
      .to(counter, {
        value: 76,
        duration: 0.5,
        ease: 'power1.inOut',
        onUpdate: () => setProgress(Math.round(counter.value)),
      })
      .to(counter, {
        value: 94,
        duration: 0.4,
        ease: 'power2.out',
        onUpdate: () => setProgress(Math.round(counter.value)),
      })
      .to(counter, {
        value: 100,
        duration: 0.35,
        ease: 'power3.out',
        onUpdate: () => setProgress(Math.round(counter.value)),
      });

    return () => {
      tl.kill();
      document.body.style.overflow = '';
    };
  }, []);

  const showGreeting = progress >= 12;
  const statusLabel =
    progress < 40
      ? 'Initializing Workspace'
      : progress < 80
        ? 'Loading Flagship Projects'
        : progress < 100
          ? 'Polishing Interactions'
          : 'Welcome In';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-[#050507] px-6 py-7 sm:px-12 sm:py-10"
        >
          {/* Ambient glow behind character */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/20 blur-3xl"
          />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-violet-500 to-sky-500 font-display text-sm font-bold text-white shadow-lg shadow-violet-500/30">
                A
              </span>
              <span className="font-mono text-xs tracking-[0.25em] text-zinc-400 uppercase">
                Ayush // Portfolio
              </span>
            </div>
            <span className="hidden font-mono text-xs text-zinc-500 sm:inline">
              {statusLabel}
            </span>
          </div>

          {/* Centerpiece: Animated Waving Character */}
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.84, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col items-center"
            >
              {/* Orbiting ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute -inset-7 rounded-full border border-dashed border-violet-400/20"
              />

              {/* High-Energy Glowing "Hi!" Speech Pill */}
              <AnimatePresence>
                {showGreeting && (
                  <motion.div
                    initial={{ opacity: 0, y: 16, scale: 0.65, rotate: -8 }}
                    animate={{
                      opacity: 1,
                      y: [0, -4, 0],
                      scale: 1,
                      rotate: [-3, 3, -3],
                    }}
                    exit={{ opacity: 0, scale: 0.8, y: -6 }}
                    transition={{
                      opacity: { duration: 0.25 },
                      scale: { type: 'spring', stiffness: 420, damping: 18 },
                      y: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' },
                      rotate: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' },
                    }}
                    className="relative mb-4"
                  >
                    {/* Pulsing Neon Aura */}
                    <motion.div
                      aria-hidden="true"
                      animate={{ opacity: [0.45, 0.9, 0.45], scale: [0.96, 1.08, 0.96] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                      className="pointer-events-none absolute -inset-1 rounded-full bg-linear-to-r from-violet-500 via-sky-400 to-emerald-400 blur-md"
                    />

                    {/* Pill Body with Sweeping Shimmer */}
                    <div className="relative overflow-hidden rounded-full border border-white/25 bg-[#12121c]/90 px-4 py-1.5 shadow-[0_0_24px_rgba(139,92,246,0.45)] backdrop-blur-xl">
                      <motion.span
                        aria-hidden="true"
                        animate={{ x: ['-140%', '220%'] }}
                        transition={{
                          duration: 1.4,
                          repeat: Infinity,
                          repeatDelay: 0.4,
                          ease: 'easeInOut',
                        }}
                        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-20 bg-linear-to-r from-transparent via-white/30 to-transparent"
                      />

                      <span className="relative z-10 flex items-center gap-2 font-display text-sm font-bold tracking-wide">
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                        </span>
                        <span className="bg-linear-to-r from-white via-violet-200 to-sky-300 bg-clip-text text-transparent">
                          Hi there!
                        </span>
                      </span>
                    </div>

                    {/* Speech Bubble Pointer */}
                    <div
                      aria-hidden="true"
                      className="mx-auto -mt-1.5 h-3 w-3 rotate-45 border-r border-b border-white/25 bg-[#12121c]"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Stylized Animated Developer Character SVG */}
              <motion.svg
                viewBox="0 0 200 210"
                className="h-44 w-48 drop-shadow-[0_20px_45px_rgba(139,92,246,0.28)] sm:h-52 sm:w-56"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="hoodieGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#38bdf8" />
                  </linearGradient>
                  <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f5c9a6" />
                    <stop offset="100%" stopColor="#e2aa82" />
                  </linearGradient>
                </defs>

                {/* Floor shadow */}
                <ellipse cx="95" cy="196" rx="44" ry="8" fill="rgba(139,92,246,0.25)" />

                {/* Legs & Sneakers */}
                <rect x="73" y="148" width="16" height="36" rx="8" fill="#18181b" />
                <rect x="101" y="148" width="16" height="36" rx="8" fill="#18181b" />
                <rect x="69" y="178" width="24" height="12" rx="6" fill="#f4f4f5" />
                <rect x="97" y="178" width="24" height="12" rx="6" fill="#f4f4f5" />

                {/* Left Arm (Relaxed at side) */}
                <path
                  d="M63 108 C50 120 49 138 57 150"
                  stroke="url(#hoodieGrad)"
                  strokeWidth="16"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx="58" cy="152" r="7.5" fill="url(#skinGrad)" />

                {/* Right Upper Arm (Locked from shoulder to elbow 147, 104) */}
                <path
                  d="M123 110 L147 104"
                  stroke="url(#hoodieGrad)"
                  strokeWidth="15"
                  strokeLinecap="round"
                  fill="none"
                />

                {/* Right Forearm + Open Hand (Pivots cleanly around exact SVG elbow 147, 104) */}
                <g>
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    values="-18 147 104; 18 147 104; -18 147 104"
                    keyTimes="0; 0.5; 1"
                    keySplines="0.45 0 0.55 1; 0.45 0 0.55 1"
                    calcMode="spline"
                    dur="0.75s"
                    repeatCount="indefinite"
                  />

                  {/* Forearm starting directly at elbow (147, 104) */}
                  <path
                    d="M147 104 L152 68"
                    stroke="url(#hoodieGrad)"
                    strokeWidth="14"
                    strokeLinecap="round"
                    fill="none"
                  />

                  {/* Open Hand connected directly to wrist */}
                  <g>
                    <line x1="146" y1="59" x2="144" y2="49" stroke="url(#skinGrad)" strokeWidth="3.6" strokeLinecap="round" />
                    <line x1="150.5" y1="58" x2="150" y2="46.5" stroke="url(#skinGrad)" strokeWidth="3.6" strokeLinecap="round" />
                    <line x1="155" y1="58.5" x2="156" y2="48" stroke="url(#skinGrad)" strokeWidth="3.6" strokeLinecap="round" />
                    <line x1="159" y1="61" x2="161.5" y2="52.5" stroke="url(#skinGrad)" strokeWidth="3.4" strokeLinecap="round" />
                    <line x1="144" y1="65" x2="138" y2="60" stroke="url(#skinGrad)" strokeWidth="3.8" strokeLinecap="round" />
                    <rect x="143" y="57" width="17" height="14" rx="7" fill="url(#skinGrad)" />
                  </g>

                  {/* Motion wave arcs */}
                  <path
                    d="M167 48 Q173 55 169 63"
                    stroke="#38bdf8"
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.8"
                  />
                  <path
                    d="M133 51 Q128 57 132 64"
                    stroke="#a78bfa"
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.8"
                  />
                </g>

                {/* Hoodie Torso */}
                <rect x="61" y="96" width="68" height="60" rx="22" fill="url(#hoodieGrad)" />
                {/* Hoodie Pocket */}
                <rect x="75" y="128" width="40" height="16" rx="8" fill="rgba(5,5,7,0.22)" />
                {/* Hoodie Strings */}
                <line x1="87" y1="100" x2="87" y2="118" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
                <line x1="103" y1="100" x2="103" y2="118" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />

                {/* Neck */}
                <rect x="87" y="84" width="16" height="16" rx="6" fill="url(#skinGrad)" />

                {/* Head */}
                <circle cx="95" cy="60" r="28" fill="url(#skinGrad)" />

                {/* Textured Hair */}
                <path
                  d="M66 56 C66 32 81 24 97 25 C114 26 126 37 124 56 C118 46 109 42 95 42 C82 42 73 46 66 56 Z"
                  fill="#18181b"
                />
                <path
                  d="M70 44 C77 32 93 28 109 33"
                  stroke="#27272a"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />

                {/* Eyeglasses */}
                <rect x="75" y="54" width="16" height="12" rx="4" fill="rgba(255,255,255,0.14)" stroke="#18181b" strokeWidth="2.4" />
                <rect x="99" y="54" width="16" height="12" rx="4" fill="rgba(255,255,255,0.14)" stroke="#18181b" strokeWidth="2.4" />
                <line x1="91" y1="60" x2="99" y2="60" stroke="#18181b" strokeWidth="2.4" />

                {/* Eyes */}
                <circle cx="83" cy="60" r="2.4" fill="#18181b" />
                <circle cx="107" cy="60" r="2.4" fill="#18181b" />

                {/* Smile */}
                <path
                  d="M87 72 Q95 79 103 72"
                  stroke="#18181b"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  fill="none"
                />
              </motion.svg>
            </motion.div>
          </div>

          {/* Bottom Bar with Giant Editorial Counter */}
          <div className="relative z-10 flex items-end justify-between gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase">
                {statusLabel}
              </span>
              <div className="h-1 w-36 overflow-hidden rounded-full bg-white/10 sm:w-56">
                <div
                  className="h-full rounded-full bg-linear-to-r from-violet-500 via-sky-400 to-emerald-400 transition-[width] duration-150 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="flex items-baseline gap-1 select-none">
              <span className="font-display text-7xl leading-none font-bold tracking-tighter text-white tabular-nums sm:text-8xl md:text-9xl">
                {String(progress).padStart(2, '0')}
              </span>
              <span className="font-display text-2xl font-semibold text-violet-400 sm:text-3xl">
                %
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
