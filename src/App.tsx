import { useState, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { CustomCursor } from './components/layout/CustomCursor';
import { CommandPalette } from './components/layout/CommandPalette';
import { SectionIndicator } from './components/layout/SectionIndicator';
import { SectionWrapper } from './components/ui/SectionWrapper';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Experience } from './components/sections/Experience';
import { Achievements } from './components/sections/Achievements';
import { Leadership } from './components/sections/Leadership';
import { Languages } from './components/sections/Languages';
import { Contact } from './components/sections/Contact';
import { ProjectModal } from './components/ui/ProjectModal';
import { ResumeModal } from './components/ui/ResumeModal';
import type { Project } from './types/portfolio';

export function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Sync theme class on <html> element
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode((prev) => !prev);

  return (
    <div className="min-h-screen bg-dark-900 text-slate-100 selection:bg-blue-600 selection:text-white font-sans relative">
      {/* Top Scroll Progress Indicator */}
      <ScrollProgress />

      {/* Custom Interactive Follower Cursor */}
      <CustomCursor />

      {/* Side Page-to-Page Indicator Dots */}
      <SectionIndicator />

      {/* Clean Navbar Header */}
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Main Page Content wrapped in Page-to-Page Animations */}
      <main className="relative">
        <Hero onOpenResume={() => window.open('/resume.pdf', '_blank')} />

        <SectionWrapper id="about">
          <About />
        </SectionWrapper>

        <SectionWrapper id="skills">
          <Skills />
        </SectionWrapper>

        <SectionWrapper id="projects">
          <Projects onSelectProject={(project) => setSelectedProject(project)} />
        </SectionWrapper>

        <SectionWrapper id="experience">
          <Experience />
        </SectionWrapper>

        <SectionWrapper id="achievements">
          <Achievements />
        </SectionWrapper>

        <SectionWrapper id="leadership">
          <Leadership />
        </SectionWrapper>

        <SectionWrapper id="languages">
          <Languages />
        </SectionWrapper>

        <SectionWrapper id="contact">
          <Contact />
        </SectionWrapper>
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Overlays */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onOpenResume={() => window.open('/resume.pdf', '_blank')}
        onToggleTheme={toggleTheme}
        isDarkMode={isDarkMode}
      />
    </div>
  );
}

export default App;
