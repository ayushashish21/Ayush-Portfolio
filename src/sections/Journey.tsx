import { useEffect } from 'react';
import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Code2, Cpu, Rocket, Sparkles } from 'lucide-react';
import type { SectionId } from '../components/Navbar';

interface Milestone {
  phase: string;
  title: string;
  subtitle: string;
  description: string;
  icon: typeof Rocket;
  badge: string;
}

const MILESTONES: Milestone[] = [
  {
    phase: '01',
    title: 'Algorithmic & Systems Foundations',
    subtitle: 'Data Structures, Java, C & Software Architecture',
    description:
      'Built strong problem-solving fundamentals across number theory, combinatorics, trees, C compilation stages, UML design, and Java multithreading.',
    icon: Cpu,
    badge: 'Core CS',
  },
  {
    phase: '02',
    title: 'UI Craft & Cross-Platform Web Engineering',
    subtitle: 'React, Vite, Tailwind CSS & Responsive Ergonomics',
    description:
      'Crafted interactive frontends with smooth scroll ergonomics, independent panel scrolling, and responsive layouts across macOS, Windows, iOS, Android, and Linux.',
    icon: Code2,
    badge: 'Frontend',
  },
  {
    phase: '03',
    title: 'FinTech & Real-Time Full-Stack Systems',
    subtitle: 'AlphaDesk, VeloRide & GreenCart',
    description:
      'Engineered an INR paper trading terminal with split-panel scrolling and auth gating, real-time ride-booking flows with Mapbox & Socket.IO, and full-stack e-commerce with verified Razorpay payments.',
    icon: Sparkles,
    badge: 'Full-Stack',
  },
  {
    phase: '04',
    title: 'Multi-Role Production Deployment',
    subtitle: 'Tulsi & Clay (MERN + Socket.IO + Razorpay)',
    description:
      'Delivered a live restaurant table-ordering, reception approval, and kitchen display platform with QR check-in, OTP verification, role PIN isolation, and cloud deployment on Vercel & Render.',
    icon: Rocket,
    badge: 'Production',
  },
];

interface JourneyProps {
  onVisible: (id: SectionId) => void;
}

export function Journey({ onVisible }: JourneyProps) {
  const { ref, inView } = useInView({ threshold: 0.25 });

  useEffect(() => {
    if (inView) onVisible('journey');
  }, [inView, onVisible]);

  return (
    <section id="journey" ref={ref} className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="mb-16 text-center"
        >
          <p className="font-mono text-xs tracking-[0.25em] text-violet-400 uppercase">
            03 // Engineering Journey
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            From core logic to live systems.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Every milestone stacked practical engineering depth—moving from
            low-level problem solving to multi-role, payment-enabled web
            applications.
          </p>
        </motion.div>

        {/* Timeline Track */}
        <div className="relative space-y-8 before:absolute before:top-2 before:left-5 before:h-[calc(100%-16px)] before:w-px before:bg-linear-to-b before:from-violet-500/60 before:via-sky-400/40 before:to-emerald-400/30 md:before:left-1/2 md:before:-translate-x-px">
          {MILESTONES.map((item, idx) => {
            const Icon = item.icon;
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={item.phase}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className={`relative flex flex-col md:flex-row md:items-center ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Node Marker */}
                <div className="absolute left-0 flex h-10 w-10 items-center justify-center rounded-full border border-violet-400/40 bg-[#09090f] text-violet-300 shadow-[0_0_24px_rgba(139,92,246,0.3)] md:left-1/2 md:-translate-x-1/2">
                  <Icon className="h-4 w-4" />
                </div>

                {/* Spacer for desktop alternating sides */}
                <div className="hidden md:block md:w-1/2" />

                {/* Card */}
                <div
                  className={`w-full pl-16 md:w-1/2 md:pl-0 ${
                    isEven ? 'md:pr-10' : 'md:pl-10'
                  }`}
                >
                  <div className="glass gradient-border rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-violet-400">
                        PHASE {item.phase}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-zinc-300">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-sky-300">
                      {item.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
