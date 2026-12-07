import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { ArrowUpRight, CheckCircle2, Globe, Layers, Pause, Play, X } from 'lucide-react';
import { PROJECTS, type Project, type ProjectCategory } from '../data/projects';
import { TiltCard } from '../components/TiltCard';
import { GitHubIcon } from '../components/BrandIcons';
import type { SectionId } from '../components/Navbar';
import { cn } from '../lib/utils';

const CATEGORIES: ProjectCategory[] = ['All', 'AI / RAG', 'Real-Time', 'FinTech', 'Commerce'];

interface ProjectsProps {
  onVisible: (id: SectionId) => void;
}

function ProjectCardContent({
  project,
  onOpenCaseStudy,
}: {
  project: Project;
  onOpenCaseStudy: (project: Project) => void;
}) {
  return (
    <TiltCard className="flex h-full flex-col justify-between transition-all duration-300 group-hover/card:border-violet-400/40 group-hover/card:shadow-[0_24px_60px_rgba(139,92,246,0.22)]">
      {/* Bespoke Visual Preview Header */}
      <div
        className={cn(
          'relative overflow-hidden border-b border-white/8 bg-linear-to-br p-6 sm:p-7',
          project.accentFrom,
          project.accentTo
        )}
      >
        <div className="flex items-center justify-between">
          <span className="rounded-full border border-white/15 bg-black/55 px-3 py-1 font-mono text-[11px] text-zinc-200 md:bg-black/40 md:backdrop-blur-md">
            {project.badgeText}
          </span>
          <span className="font-mono text-xs text-zinc-300/80">
            {project.year}
          </span>
        </div>

        {/* Mini Metric Strip */}
        <div className="mt-6 grid grid-cols-3 gap-2.5">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-white/10 bg-black/50 px-3 py-2.5 md:bg-black/35 md:backdrop-blur-md"
            >
              <p className="font-mono text-[10px] tracking-wider text-zinc-400 uppercase">
                {m.label}
              </p>
              <p className="mt-1 truncate text-xs font-semibold text-zinc-100">
                {m.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <h3 className="font-display text-2xl font-bold text-white transition-colors duration-300 group-hover/card:text-violet-200">
            {project.title}
          </h3>
          <p className="mt-1 text-xs font-medium text-violet-300">
            {project.tagline}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            {project.summary}
          </p>

          {/* Tech Stack Pills */}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/8 bg-white/4 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-5">
          <button
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            className="group inline-flex items-center gap-2 text-xs font-semibold text-white transition hover:text-violet-300 cursor-pointer"
          >
            <Layers className="h-4 w-4 text-violet-400" />
            <span>View Case Study</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <div className="flex items-center gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-violet-100"
              >
                <Globe className="h-3.5 w-3.5" />
                <span>Live</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/10"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>Code</span>
            </a>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}

export function Projects({ onVisible }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const { ref, inView } = useInView({ threshold: 0.15 });

  useEffect(() => {
    if (inView) onVisible('projects');
  }, [inView, onVisible]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    if (activeProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject]);

  const filtered =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const useMarquee = selectedCategory === 'All' && filtered.length >= 3;

  return (
    <section id="projects" ref={ref} className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header + Filter Pills */}
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs tracking-[0.25em] text-violet-400 uppercase">
              02 // Selected Work
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Flagship Full-Stack Systems
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Five production-grade applications engineered end-to-end—covering
              AI vector RAG, real-time WebSockets, financial trading ergonomics,
              live maps, and verified Razorpay checkouts.
            </p>
          </motion.div>

          {/* Animated Category Filters + Marquee Pause Toggle */}
          <div className="flex flex-wrap items-center gap-2.5 self-start">
            <div className="glass inline-flex flex-wrap rounded-full p-1">
              {CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={cn(
                      'relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                      isSelected ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-white/12 ring-1 ring-white/15"
                      />
                    )}
                    {cat}
                  </button>
                );
              })}
            </div>

            {useMarquee && (
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                title={isPaused ? 'Resume auto-scroll' : 'Pause auto-scroll'}
                aria-label={isPaused ? 'Resume auto-scroll' : 'Pause auto-scroll'}
                className="glass flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-zinc-300 transition hover:border-violet-400/40 hover:text-white cursor-pointer"
              >
                {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Automatic Horizontal Marquee (All) OR Static Grid (Filtered) */}
      {useMarquee ? (
        <div className="marquee-viewport group/marquee relative w-full overflow-hidden py-4">
          {/* Soft Left & Right Edge Fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 bg-linear-to-r from-[#050507] to-transparent sm:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 bg-linear-to-l from-[#050507] to-transparent sm:w-28"
          />

          <div
            className={cn(
              'animate-project-marquee flex w-max',
              (isPaused || Boolean(activeProject)) && 'marquee-paused'
            )}
          >
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex === 1}
                className="flex shrink-0 gap-6 pr-6"
              >
                {filtered.map((project) => (
                  <div
                    key={`${dupIndex}-${project.id}`}
                    className="group/card w-[330px] shrink-0 transition-all duration-300 ease-out sm:w-[430px] md:w-[460px] md:group-hover/marquee:opacity-55 md:hover:-translate-y-2 md:hover:scale-[1.02] md:hover:!opacity-100"
                  >
                    <ProjectCardContent
                      project={project}
                      onOpenCaseStudy={setActiveProject}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>

          <p className="mt-4 text-center font-mono text-[11px] text-zinc-500">
            Hover any project to pause &amp; inspect
          </p>
        </div>
      ) : (
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filtered.map((project) => (
              <div
                key={project.id}
                className="group/card transition-transform duration-300 hover:-translate-y-1.5"
              >
                <ProjectCardContent
                  project={project}
                  onOpenCaseStudy={setActiveProject}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Expandable Case Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            data-lenis-prevent
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong gradient-border relative max-h-[88vh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-3xl p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close Case Study"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:bg-white/15 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="rounded-full border border-violet-400/30 bg-violet-500/15 px-3 py-1 font-mono text-[11px] text-violet-300">
                {activeProject.badgeText} • {activeProject.year}
              </span>

              <h3 className="mt-4 font-display text-3xl font-bold text-white">
                {activeProject.title}
              </h3>
              <p className="mt-1 text-sm text-violet-300">
                {activeProject.tagline}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-zinc-300">
                {activeProject.summary}
              </p>

              <div className="mt-6">
                <p className="font-mono text-xs tracking-widest text-zinc-400 uppercase">
                  Architecture &amp; Key Highlights
                </p>
                <ul className="mt-3 space-y-2.5">
                  {activeProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-zinc-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {activeProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-violet-100"
                  >
                    <Globe className="h-4 w-4" />
                    <span>Open Live App</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={cn(
                    'inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition',
                    activeProject.liveUrl
                      ? 'border border-white/15 bg-white/8 text-white hover:bg-white/15'
                      : 'bg-white text-zinc-950 hover:bg-violet-100'
                  )}
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>View Repository on GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-xs font-medium text-zinc-300 transition hover:bg-white/10 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
