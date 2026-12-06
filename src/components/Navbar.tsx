import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Command, Menu, Search, X } from 'lucide-react';
import { Magnetic } from './Magnetic';
import { WindowsIcon } from './BrandIcons';
import { usePlatform } from '../hooks/usePlatform';
import { cn } from '../lib/utils';

export type SectionId = 'home' | 'about' | 'projects' | 'journey' | 'contact';

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeSection: SectionId;
  onOpenCommand: () => void;
}

export function Navbar({ activeSection, onOpenCommand }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const platform = usePlatform();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const scrollToSection = (id: SectionId) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-40 flex justify-center px-4">
        <motion.nav
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            'flex w-full max-w-4xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300',
            scrolled
              ? 'glass-strong shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
              : 'glass'
          )}
        >
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="group flex items-center gap-2.5 rounded-full py-0.5 pr-2 pl-1 text-left cursor-pointer"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-violet-500 to-sky-500 font-display text-sm font-bold text-white shadow-lg shadow-violet-500/25 transition-transform duration-300 group-hover:scale-105">
              A
            </span>
            <span className="font-display text-sm font-semibold tracking-tight text-zinc-100">
              Ayush<span className="text-violet-400">.</span>
            </span>
          </button>

          {/* Desktop Navigation Pills */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={cn(
                      'relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-200 cursor-pointer',
                      isActive
                        ? 'text-white'
                        : 'text-zinc-400 hover:text-zinc-100'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-white/10 ring-1 ring-white/15"
                      />
                    )}
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* OS-Aware Command Trigger + Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCommand}
              title={
                platform === 'mac'
                  ? 'Command Palette (⌘K)'
                  : platform === 'windows'
                    ? 'Command Palette (Ctrl + K)'
                    : 'Quick Search'
              }
              aria-label="Open Command Palette"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-zinc-300 transition hover:border-violet-400/40 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              {platform === 'mac' && (
                <>
                  <Command className="h-3 w-3 text-violet-400" />
                  <span>K</span>
                </>
              )}
              {platform === 'windows' && (
                <>
                  <WindowsIcon className="h-3 w-3 text-violet-400" />
                  <span>K</span>
                </>
              )}
              {(platform === 'ios' || platform === 'android') && (
                <>
                  <Search className="h-3.5 w-3.5 text-violet-400" />
                  <span>Menu</span>
                </>
              )}
              {platform === 'other' && (
                <>
                  <span className="text-violet-400">Ctrl</span>
                  <span>K</span>
                </>
              )}
            </button>

            <Magnetic strength={0.25} className="hidden md:inline-block">
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="group inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-zinc-950 transition-all hover:bg-violet-100 hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] cursor-pointer"
              >
                Let&apos;s Talk
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </Magnetic>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-200 transition hover:bg-white/10 md:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Full-Screen Animated Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#050507]/95 px-8 pt-28 pb-10 backdrop-blur-2xl md:hidden"
          >
            <nav className="flex flex-col gap-4">
              {NAV_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ x: -24, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -16, opacity: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.3 }}
                  onClick={() => scrollToSection(item.id)}
                  className={cn(
                    'flex items-center justify-between border-b border-white/10 pb-4 text-left font-display text-3xl font-semibold tracking-tight transition-colors',
                    activeSection === item.id
                      ? 'text-violet-400'
                      : 'text-zinc-200 hover:text-white'
                  )}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-zinc-500">
                    0{idx + 1}
                  </span>
                </motion.button>
              ))}
            </nav>

            <div className="flex items-center justify-between text-xs text-zinc-500">
              <span>Available for opportunities</span>
              <span className="font-mono text-violet-400">ayushashish21</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
