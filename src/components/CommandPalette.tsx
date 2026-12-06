import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Compass,
  FolderGit2,
  Mail,
  Palette,
  Search,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { PROJECTS } from '../data/projects';
import { AURORA_THEMES, type AuroraTheme } from './AuroraBackground';
import { GitHubIcon } from './BrandIcons';
import type { SectionId } from './Navbar';

interface CommandItem {
  id: string;
  group: 'Navigation' | 'Projects' | 'Aurora Theme' | 'Quick Actions';
  label: string;
  hint?: string;
  keywords: string;
  icon: 'nav' | 'project' | 'theme' | 'mail' | 'github';
  themeSwatch?: string;
  active?: boolean;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  auroraTheme: AuroraTheme;
  onChangeTheme: (theme: AuroraTheme) => void;
}

export function CommandPalette({
  open,
  onClose,
  auroraTheme,
  onChangeTheme,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const items = useMemo<CommandItem[]>(() => {
    const jumpTo = (id: SectionId) => {
      onClose();
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    };

    const navItems: CommandItem[] = [
      { id: 'nav-home', group: 'Navigation', label: 'Go to Home', hint: '#home', keywords: 'hero top start', icon: 'nav', action: () => jumpTo('home') },
      { id: 'nav-about', group: 'Navigation', label: 'Go to About & Stack', hint: '#about', keywords: 'bento skills tech', icon: 'nav', action: () => jumpTo('about') },
      { id: 'nav-projects', group: 'Navigation', label: 'Go to Flagship Projects', hint: '#projects', keywords: 'work portfolio apps', icon: 'nav', action: () => jumpTo('projects') },
      { id: 'nav-journey', group: 'Navigation', label: 'Go to Engineering Journey', hint: '#journey', keywords: 'timeline milestones', icon: 'nav', action: () => jumpTo('journey') },
      { id: 'nav-contact', group: 'Navigation', label: 'Go to Contact', hint: '#contact', keywords: 'email hire message', icon: 'nav', action: () => jumpTo('contact') },
    ];

    const projectItems: CommandItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: p.title,
      hint: p.badgeText,
      keywords: `${p.tagline} ${p.stack.join(' ')}`,
      icon: 'project',
      action: () => {
        onClose();
        window.open(p.githubUrl, '_blank', 'noopener,noreferrer');
      },
    }));

    const themeItems: CommandItem[] = (
      Object.keys(AURORA_THEMES) as AuroraTheme[]
    ).map((key) => ({
      id: `theme-${key}`,
      group: 'Aurora Theme',
      label: AURORA_THEMES[key].label,
      hint: auroraTheme === key ? 'Active' : 'Switch',
      keywords: `theme color aurora background ${key}`,
      icon: 'theme',
      themeSwatch: AURORA_THEMES[key].swatch,
      active: auroraTheme === key,
      action: () => {
        onChangeTheme(key);
        toast.success(`Theme switched to ${AURORA_THEMES[key].label}`);
        onClose();
      },
    }));

    const quickItems: CommandItem[] = [
      {
        id: 'copy-email',
        group: 'Quick Actions',
        label: 'Copy Email Address',
        hint: 'ayushashish25@gmail.com',
        keywords: 'mail contact copy gmail',
        icon: 'mail',
        action: async () => {
          try {
            await navigator.clipboard.writeText('ayushashish25@gmail.com');
            toast.success('Email copied to clipboard');
          } catch {
            toast.error('Unable to copy email');
          }
          onClose();
        },
      },
      {
        id: 'open-github',
        group: 'Quick Actions',
        label: 'Open GitHub Profile',
        hint: '@ayushashish21',
        keywords: 'code repos github profile',
        icon: 'github',
        action: () => {
          onClose();
          window.open(
            'https://github.com/ayushashish21',
            '_blank',
            'noopener,noreferrer'
          );
        },
      },
    ];

    return [...navItems, ...projectItems, ...themeItems, ...quickItems];
  }, [auroraTheme, onChangeTheme, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        (item.hint?.toLowerCase().includes(q) ?? false)
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    itemRefs.current[selectedIndex]?.scrollIntoView({ block: 'nearest' });
  }, [selectedIndex, open]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, filtered, selectedIndex, onClose]);

  const groups = ['Navigation', 'Projects', 'Aurora Theme', 'Quick Actions'] as const;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-md sm:pt-28"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-strong gradient-border w-full max-w-xl overflow-hidden rounded-3xl shadow-2xl"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <Search className="h-4 w-4 shrink-0 text-violet-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, project, or theme..."
                className="w-full bg-transparent text-sm text-white placeholder-zinc-500 outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Command Palette"
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-400 transition hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Scrollable Results List (Isolated from Lenis & Background) */}
            <div
              data-lenis-prevent
              className="max-h-96 overflow-y-auto overscroll-contain p-3"
            >
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-zinc-500">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                groups.map((group) => {
                  const groupItems = filtered.filter((i) => i.group === group);
                  if (groupItems.length === 0) return null;

                  return (
                    <div key={group} className="mb-3 last:mb-0">
                      <p className="px-3 pb-1.5 font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
                        {group}
                      </p>
                      <div className="space-y-1">
                        {groupItems.map((item) => {
                          const flatIdx = filtered.findIndex(
                            (f) => f.id === item.id
                          );
                          const isSelected = flatIdx === selectedIndex;

                          return (
                            <button
                              key={item.id}
                              ref={(el) => {
                                itemRefs.current[flatIdx] = el;
                              }}
                              type="button"
                              onMouseEnter={() => setSelectedIndex(flatIdx)}
                              onClick={item.action}
                              className={`flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-left text-sm transition cursor-pointer ${
                                isSelected
                                  ? 'bg-white/10 text-white'
                                  : 'text-zinc-300 hover:bg-white/5'
                              }`}
                            >
                              <span className="flex min-w-0 items-center gap-3">
                                {item.icon === 'theme' && item.themeSwatch ? (
                                  <span
                                    className={`h-4 w-4 shrink-0 rounded-full bg-linear-to-br ${item.themeSwatch} ring-1 ring-white/25`}
                                  />
                                ) : item.icon === 'nav' ? (
                                  <Compass className="h-4 w-4 shrink-0 text-violet-400" />
                                ) : item.icon === 'project' ? (
                                  <FolderGit2 className="h-4 w-4 shrink-0 text-sky-400" />
                                ) : item.icon === 'mail' ? (
                                  <Mail className="h-4 w-4 shrink-0 text-emerald-400" />
                                ) : (
                                  <GitHubIcon className="h-4 w-4 shrink-0 text-zinc-300" />
                                )}
                                <span className="truncate font-medium">
                                  {item.label}
                                </span>
                              </span>

                              <span className="ml-3 flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-zinc-500">
                                {item.active ? (
                                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                                ) : null}
                                {item.hint && <span>{item.hint}</span>}
                                {item.icon === 'project' && (
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                )}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-white/10 bg-black/30 px-5 py-2.5 font-mono text-[11px] text-zinc-500">
              <div className="flex items-center gap-3">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
                <span>esc close</span>
              </div>
              <span className="flex items-center gap-1 text-violet-400">
                <Palette className="h-3 w-3" />
                {AURORA_THEMES[auroraTheme].label}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
