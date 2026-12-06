import { useState } from 'react';
import { Toaster } from 'sonner';
import { SmoothScroll } from './components/SmoothScroll';
import { AuroraBackground } from './components/AuroraBackground';
import { ScrollProgress } from './components/ScrollProgress';
import { CustomCursor } from './components/CustomCursor';
import { Navbar, type SectionId } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { Hero } from './sections/Hero';
import { AboutBento } from './sections/AboutBento';
import { Projects } from './sections/Projects';
import { Journey } from './sections/Journey';
import { Contact } from './sections/Contact';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');

  return (
    <SmoothScroll>
      <Preloader />
      <AuroraBackground />
      <ScrollProgress />
      <CustomCursor />
      <Navbar activeSection={activeSection} />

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
        <Contact onVisible={setActiveSection} />
      </main>
    </SmoothScroll>
  );
}
