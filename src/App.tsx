import React, { useEffect, useState } from 'react';
import { BlogNote, Lang, Project, PROJECTS } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DiagonalStackSection } from './components/DiagonalStackSection';
import { SearchFanSection } from './components/SearchFanSection';
import { SelectedWorkGrid } from './components/SelectedWorkGrid';
import { PlaygroundMobileSection } from './components/PlaygroundMobileSection';
import { AboutOrbitalSection } from './components/AboutOrbitalSection';
import { CvSection } from './components/CvSection';
import { NotesSection } from './components/NotesSection';
import { ContactSection } from './components/ContactSection';
import { CaseStudyModal } from './components/CaseStudyModal';

// Strict monotonic top-to-bottom DOM order matching Navbar: Home -> Work -> Project -> About -> CV -> Notes -> Contact
const SCROLL_TARGETS: { elementId: string; navId: string }[] = [
  { elementId: 'home', navId: 'home' },
  { elementId: 'work', navId: 'work' },
  { elementId: 'work-grid', navId: 'work' },
  { elementId: 'project', navId: 'project' },
  { elementId: 'about', navId: 'about' },
  { elementId: 'cv', navId: 'cv' },
  { elementId: 'notes', navId: 'notes' },
  { elementId: 'contact', navId: 'contact' },
];

export default function App() {
  const [lang, setLang] = useState<Lang>('id');
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedNote, setSelectedNote] = useState<BlogNote | null>(null);

  useEffect(() => {
    const updateActive = () => {
      const triggerLine = window.innerHeight * 0.35;
      let current = 'home';

      for (const target of SCROLL_TARGETS) {
        const el = document.getElementById(target.elementId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerLine) {
          current = target.navId;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  const handleOpenProjectById = (projectId: string) => {
    const found = PROJECTS.find((p) => p.id === projectId);
    if (found) setSelectedProject(found);
  };

  return (
    <div className="min-h-screen bg-[#04060C] text-slate-100">
      <Navbar lang={lang} onToggleLang={setLang} activeSection={activeSection} />

      <main>
        {/* 1. Home — Hero with 60fps 3D Planetary Orbit & Kinetic Headline */}
        <HeroSection lang={lang} onSelectProject={handleOpenProjectById} />

        {/* 2. Work — 3D Diagonal Stack + Search Fan + Selected Work 2024–2026 */}
        <DiagonalStackSection lang={lang} onSelectProject={setSelectedProject} />
        <SearchFanSection
          lang={lang}
          onSelectProject={setSelectedProject}
          onSelectNote={setSelectedNote}
        />
        <SelectedWorkGrid lang={lang} onSelectProject={setSelectedProject} />

        {/* 3. Project — Interactive iPhone Showcase + Project Lab + Complete 155 Visual Archive */}
        <PlaygroundMobileSection lang={lang} onSelectProject={handleOpenProjectById} />

        {/* 4. About — Orbital Impact + Profile + MPL ID S17 vs S18 Comparison */}
        <AboutOrbitalSection lang={lang} onSelectProject={handleOpenProjectById} />

        {/* 5. CV — Interactive Verified Resume + Real PDF Download */}
        <CvSection lang={lang} />

        {/* 6. Notes — Strategy Notes & Playbook */}
        <NotesSection
          lang={lang}
          selectedNote={selectedNote}
          onSelectNote={setSelectedNote}
        />

        {/* 7. Contact / Hire Me — Radiant Blue-Black Glassmorphic Finale */}
        <ContactSection lang={lang} />
      </main>

      {/* Fullscreen Case Study Modal Lightbox with Complete Project Visual Galleries */}
      <CaseStudyModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
