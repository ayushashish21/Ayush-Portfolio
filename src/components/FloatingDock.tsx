import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, Check, Copy, Palette } from 'lucide-react';
import { toast } from 'sonner';
import { AURORA_THEMES, type AuroraTheme } from './AuroraBackground';

const THEME_ORDER: AuroraTheme[] = ['violet', 'emerald', 'amber', 'cyan'];
const RING_RADIUS = 15;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

interface FloatingDockProps {
  auroraTheme: AuroraTheme;
  onChangeTheme: (theme: AuroraTheme) => void;
}

function getISTTime() {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(new Date());
}

export function FloatingDock({ auroraTheme, onChangeTheme }: FloatingDockProps) {
  const [visible, setVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [istTime, setIstTime] = useState(getISTTime);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const updateClock = () => setIstTime(getISTTime());
    const interval = window.setInterval(updateClock, 15000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
      setScrollProgress(progress);
      setVisible(scrollTop > 260);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const cycleTheme = () => {
    const nextIdx = (THEME_ORDER.indexOf(auroraTheme) + 1) % THEME_ORDER.length;
    const nextTheme = THEME_ORDER[nextIdx];
    onChangeTheme(nextTheme);
    toast.success(`Theme: ${AURORA_THEMES[nextTheme].label}`);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('ayushashish25@gmail.com');
      setCopied(true);
      toast.success('Email copied to clipboard');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error('Unable to copy email');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - scrollProgress);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 32, opacity: 0, scale: 0.94 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 24, opacity: 0, scale: 0.94 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="glass-strong fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 px-3 py-2 shadow-[0_14px_40px_rgba(0,0,0,0.55)]"
        >
          {/* Live IST Clock & Availability */}
          <div className="flex items-center gap-2 rounded-full bg-white/4 px-3 py-1.5 font-mono text-[11px] text-zinc-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="whitespace-nowrap">{istTime} IST</span>
          </div>

          <span className="h-4 w-px bg-white/10" aria-hidden="true" />

          {/* Quick Theme Cycler */}
          <button
            type="button"
            onClick={cycleTheme}
            title={`Switch Aurora Theme (${AURORA_THEMES[auroraTheme].label})`}
            aria-label="Switch Aurora Theme"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-violet-400/40 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <Palette className="h-3.5 w-3.5 text-violet-400" />
          </button>

          {/* Quick Copy Email */}
          <button
            type="button"
            onClick={handleCopyEmail}
            title="Copy ayushashish25@gmail.com"
            aria-label="Copy Email"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-sky-400/40 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>

          {/* Back to Top with Circular Scroll Progress Ring */}
          <button
            type="button"
            onClick={scrollToTop}
            title="Back to top"
            aria-label="Back to top"
            className="group relative flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-zinc-200 transition hover:bg-white/12 hover:text-white cursor-pointer"
          >
            <svg
              className="pointer-events-none absolute inset-0 h-9 w-9 -rotate-90"
              viewBox="0 0 36 36"
              aria-hidden="true"
            >
              <circle
                cx="18"
                cy="18"
                r={RING_RADIUS}
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="2"
              />
              <circle
                cx="18"
                cy="18"
                r={RING_RADIUS}
                fill="none"
                stroke="url(#dockProgressGrad)"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={strokeDashoffset}
              />
              <defs>
                <linearGradient id="dockProgressGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#a78bfa" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
              </defs>
            </svg>
            <ArrowUp className="relative z-10 h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
