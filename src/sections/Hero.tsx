import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight, Check, Copy, Sparkles } from 'lucide-react';
import { GitHubIcon } from '../components/BrandIcons';
import { toast } from 'sonner';
import { GlowButton } from '../components/GlowButton';
import type { SectionId } from '../components/Navbar';

const ROLES = [
  'Real-Time Full-Stack Systems',
  'High-Craft Web Interfaces',
  'Production MERN Architecture',
  'Interactive Trading & SaaS Apps',
];

const HERO_STATS = [
  { value: '04', label: 'Flagship Full-Stack Apps' },
  { value: '60 FPS', label: 'Motion & UI Engineering' },
  { value: 'MERN', label: 'Real-Time Socket & REST' },
  { value: 'E2E', label: 'Auth, Payments & Deploy' },
];

interface HeroProps {
  onVisible: (id: SectionId) => void;
}

export function Hero({ onVisible }: HeroProps) {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const { ref: viewRef, inView } = useInView({ threshold: 0.45 });

  useEffect(() => {
    if (inView) onVisible('home');
  }, [inView, onVisible]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!headlineRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-word',
        { y: 56, opacity: 0, rotateX: -25 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.9,
          stagger: 0.065,
          delay: 2.05,
          ease: 'power4.out',
        }
      );
    }, headlineRef);

    return () => ctx.revert();
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyGithub = async () => {
    try {
      await navigator.clipboard.writeText('https://github.com/ayushashish21');
      setCopied(true);
      toast.success('GitHub profile link copied to clipboard');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Could not copy link');
    }
  };

  const line1 = ['Crafting', 'software', 'that'];
  const line2 = ['feels', 'fast,', 'fluid', '&', 'alive.'];

  return (
    <section
      id="home"
      ref={viewRef}
      className="relative flex min-h-screen flex-col justify-center px-6 pt-28 pb-16"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        {/* Live availability badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.95 }}
          className="glass mb-8 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-medium text-zinc-300"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span>Available for SWE Roles &amp; High-Impact Projects</span>
          <Sparkles className="h-3.5 w-3.5 text-violet-400" />
        </motion.div>

        {/* Split-word editorial display headline */}
        <h1
          ref={headlineRef}
          className="max-w-5xl font-display text-5xl leading-[1.05] font-bold tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
        >
          <span className="block overflow-hidden pb-1">
            {line1.map((word) => (
              <span
                key={word}
                className="hero-word mr-[0.26em] inline-block last:mr-0"
              >
                {word}
              </span>
            ))}
          </span>
          <span className="block overflow-hidden pb-2">
            {line2.map((word, idx) => (
              <span
                key={word}
                className={`hero-word mr-[0.26em] inline-block last:mr-0 ${
                  idx >= 1
                    ? 'bg-linear-to-r from-violet-400 via-sky-300 to-emerald-300 bg-clip-text text-transparent'
                    : 'text-white'
                }`}
              >
                {word}
              </span>
            ))}
          </span>
        </h1>

        {/* Rotating role ticker */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 2.25 }}
          className="mt-6 flex h-8 items-center justify-center overflow-hidden font-mono text-xs tracking-wider text-zinc-400 uppercase sm:text-sm"
        >
          <span className="mr-2 text-violet-400">//</span>
          <AnimatePresence mode="wait">
            <motion.span
              key={ROLES[roleIndex]}
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -18, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="text-zinc-200"
            >
              {ROLES[roleIndex]}
            </motion.span>
          </AnimatePresence>
        </motion.div>

        {/* Crisp subcopy */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 2.35 }}
          className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base"
        >
          I&apos;m <span className="font-medium text-zinc-100">Ayush</span>, a
          full-stack software engineer building real-time restaurant platforms,
          live paper-trading terminals, and end-to-end web products engineered
          for speed, clarity, and cross-platform precision.
        </motion.p>

        {/* Primary & Secondary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 2.45 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <GlowButton variant="primary" onClick={scrollToProjects}>
            <span>Explore Projects</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </GlowButton>

          <GlowButton
            variant="secondary"
            href="https://github.com/ayushashish21"
            target="_blank"
          >
            <GitHubIcon className="h-4 w-4 text-violet-300" />
            <span>github.com/ayushashish21</span>
          </GlowButton>

          <button
            type="button"
            onClick={handleCopyGithub}
            aria-label="Copy GitHub Link"
            className="glass flex h-12 w-12 items-center justify-center rounded-full text-zinc-300 transition hover:border-violet-400/40 hover:text-white cursor-pointer"
          >
            {copied ? (
              <Check className="h-4 w-4 text-emerald-400" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </button>
        </motion.div>

        {/* Engineering Highlights Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 2.55 }}
          className="glass gradient-border mt-16 grid w-full max-w-4xl grid-cols-2 gap-6 rounded-3xl p-6 sm:grid-cols-4"
        >
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span className="font-display text-2xl font-bold text-white sm:text-3xl">
                {stat.value}
              </span>
              <span className="mt-1 text-xs text-zinc-400">{stat.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Scroll Cue */}
        <motion.button
          type="button"
          onClick={() =>
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
          }
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.7, duration: 0.6 }}
          className="mt-12 flex flex-col items-center gap-2 text-xs font-mono tracking-widest text-zinc-500 uppercase transition hover:text-zinc-300 cursor-pointer"
        >
          <span>Scroll</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="h-4 w-4" />
          </motion.span>
        </motion.button>
      </div>
    </section>
  );
}
