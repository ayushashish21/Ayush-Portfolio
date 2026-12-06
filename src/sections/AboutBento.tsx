import { useEffect } from 'react';
import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import {
  Cpu,
  Globe,
  Layers,
  ShieldCheck,
  Terminal,
  Zap,
} from 'lucide-react';
import { SpotlightCard } from '../components/SpotlightCard';
import type { SectionId } from '../components/Navbar';

const TECH_ROW_1 = [
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Vite',
  'Node.js',
  'Express.js',
  'MongoDB Atlas',
  'Socket.IO',
];

const TECH_ROW_2 = [
  'Razorpay',
  'GSAP',
  'Motion',
  'Lenis',
  'Java',
  'C',
  'Python',
  'Vercel & Render',
];

const PLATFORMS = ['macOS', 'Windows', 'iOS', 'Android', 'Linux'];

interface AboutBentoProps {
  onVisible: (id: SectionId) => void;
}

export function AboutBento({ onVisible }: AboutBentoProps) {
  const { ref, inView } = useInView({ threshold: 0.25 });

  useEffect(() => {
    if (inView) onVisible('about');
  }, [inView, onVisible]);

  return (
    <section
      id="about"
      ref={ref}
      className="relative px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 max-w-2xl"
        >
          <p className="font-mono text-xs tracking-[0.25em] text-violet-400 uppercase">
            01 // About &amp; Architecture
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Engineered for speed, built for real users.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
            I care about the entire vertical slice—from clean MongoDB schemas
            and real-time WebSocket rooms to 60 FPS micro-interactions and
            frictionless checkout flows.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-6">
          {/* Card 1: Full-Stack Philosophy (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="md:col-span-4"
          >
            <SpotlightCard className="flex h-full flex-col justify-between">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-300 ring-1 ring-violet-500/30">
                  <Layers className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-white">
                  End-to-End Product Engineering
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
                  From initial Vite UI prototypes to authentication gating,
                  role-isolated dashboards, Razorpay payment verification, and
                  production deployments on Vercel &amp; Render—every project is
                  built to run reliably in the real world.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  {
                    icon: Zap,
                    title: 'Real-Time Sync',
                    desc: 'Socket.IO rooms & live state',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Secure Flows',
                    desc: 'Auth gates, OTP & Razorpay',
                  },
                  {
                    icon: Terminal,
                    title: 'Clean Ergonomics',
                    desc: 'Zero-jank layouts & 60 FPS UI',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/8 bg-white/3 p-4"
                  >
                    <item.icon className="h-4 w-4 text-sky-400" />
                    <p className="mt-2.5 text-xs font-semibold text-zinc-100">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">{item.desc}</p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Card 2: Cross-Platform Precision (2 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="md:col-span-2"
          >
            <SpotlightCard className="flex h-full flex-col justify-between">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/30">
                  <Globe className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-white">
                  Cross-Platform Native Feel
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  Tested across desktop and mobile viewports so touch targets,
                  scroll physics, and layouts feel intentional everywhere.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {PLATFORMS.map((os) => (
                  <span
                    key={os}
                    className="rounded-full border border-white/10 bg-white/4 px-3 py-1 font-mono text-xs text-zinc-300"
                  >
                    {os}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Card 3: Core CS & Algorithms (2 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="md:col-span-2"
          >
            <SpotlightCard className="flex h-full flex-col justify-between">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30">
                  <Cpu className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-white">
                  Systems &amp; Algorithmic Core
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  Grounded in data structures, competitive problem-solving in
                  Java &amp; C, multithreading, and clean software design.
                </p>
              </div>

              <div className="mt-6 rounded-2xl border border-white/8 bg-black/40 p-3.5 font-mono text-xs text-zinc-400">
                <div className="flex items-center gap-1.5 pb-2 text-zinc-500">
                  <span className="h-2 w-2 rounded-full bg-rose-500/70" />
                  <span className="h-2 w-2 rounded-full bg-amber-400/70" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
                  <span className="ml-2 text-[11px]">stack.config.ts</span>
                </div>
                <p className="text-violet-300">
                  const <span className="text-sky-300">focus</span> = [
                </p>
                <p className="pl-3 text-emerald-300">
                  &apos;MERN&apos;, &apos;DSA&apos;, &apos;UI Motion&apos;
                </p>
                <p className="text-violet-300">];</p>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Card 4: Infinite Tech Stack Marquee (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="md:col-span-4"
          >
            <SpotlightCard className="flex h-full flex-col justify-between overflow-hidden">
              <div>
                <p className="font-mono text-xs tracking-widest text-violet-400 uppercase">
                  Tech Stack &amp; Tooling
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                  Tools I ship with daily
                </h3>
              </div>

              <div className="relative mt-8 flex flex-col gap-3 overflow-hidden">
                {/* Edge fades */}
                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-linear-to-r from-[#0d0d13] to-transparent" />
                <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-linear-to-l from-[#0d0d13] to-transparent" />

                {/* Row 1 */}
                <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
                  {[...TECH_ROW_1, ...TECH_ROW_1].map((tech, idx) => (
                    <span
                      key={`${tech}-${idx}`}
                      className="rounded-full border border-white/10 bg-white/5 px-4 py-2 font-mono text-xs text-zinc-200 transition hover:border-violet-400/40 hover:bg-violet-500/15"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Row 2 (offset direction/speed) */}
                <div
                  className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]"
                  style={{ animationDirection: 'reverse', animationDuration: '34s' }}
                >
                  {[...TECH_ROW_2, ...TECH_ROW_2].map((tech, idx) => (
                    <span
                      key={`${tech}-${idx}`}
                      className="rounded-full border border-white/10 bg-white/5 px-4 py-2 font-mono text-xs text-zinc-300 transition hover:border-sky-400/40 hover:bg-sky-500/15"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
