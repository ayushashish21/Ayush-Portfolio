import { useEffect, useState } from 'react';
import { Toaster } from 'sonner';
import { SmoothScroll } from './components/SmoothScroll';
import { AuroraBackground, type AuroraTheme } from './components/AuroraBackground';
import { ConstellationCanvas } from './components/ConstellationCanvas';
import { ScrollProgress } from './components/ScrollProgress';
import { CustomCursor } from './components/CustomCursor';
import { Navbar, type SectionId } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { CommandPalette } from './components/CommandPalette';
import { FloatingDock } from './components/FloatingDock';
import { Hero } from './sections/Hero';
import { AboutBento } from './sections/AboutBento';
import { Projects } from './sections/Projects';
import { Journey } from './sections/Journey';
import { Faq } from './sections/Faq';
import { Contact } from './sections/Contact';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [commandOpen, setCommandOpen] = useState(false);
  const [auroraTheme, setAuroraTheme] = useState<AuroraTheme>(() => {
    const saved = window.localStorage.getItem('aurora-theme');
    if (
      saved === 'violet' ||
      saved === 'emerald' ||
      saved === 'amber' ||
      saved === 'cyan'
    ) {
      return saved;
    }
    return 'violet';
  });

  useEffect(() => {
    window.localStorage.setItem('aurora-theme', auroraTheme);
  }, [auroraTheme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <SmoothScroll>
      <Preloader />
      <AuroraBackground theme={auroraTheme} />
      <ConstellationCanvas theme={auroraTheme} />
      <ScrollProgress />
      <CustomCursor />
      <Navbar
        activeSection={activeSection}
        onOpenCommand={() => setCommandOpen(true)}
      />
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        auroraTheme={auroraTheme}
        onChangeTheme={setAuroraTheme}
      />
      <FloatingDock
        auroraTheme={auroraTheme}
        onChangeTheme={setAuroraTheme}
      />

      <Toaster
        position="bottom-right"
        theme="dark"
        toastOptions={{
          className: 'glass-strong text-zinc-100 border-white/10',
        }}
      />

      <main className="relative z-10">
        <Hero onVisible={setActiveSection} />
        <AboutBento onVisible={setActiveSection} />
        <Projects onVisible={setActiveSection} />
        <Journey onVisible={setActiveSection} />
        <Faq />
        <Contact onVisible={setActiveSection} />
      </main>
    </SmoothScroll>
  );
}
