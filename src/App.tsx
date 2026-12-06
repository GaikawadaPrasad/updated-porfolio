import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useMotionPreference } from './hooks/useMotionPreference';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturedProjectsSection } from './components/FeaturedProjectsSection';
import { ProjectArchiveSection } from './components/ProjectArchiveSection';
import { SkillsSection } from './components/SkillsSection';
import { AboutSection } from './components/AboutSection';
import { JourneySection } from './components/JourneySection';
import {
  ContactSection,
  TOPIC_PRESETS,
  type ContactInquirySeed,
} from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { PROJECTS, type ProjectItem } from './data/projects';

function mapProjectCategoryToTopic(category: ProjectItem['category']): (typeof TOPIC_PRESETS)[number] {
  switch (category) {
    case 'Mobile & Native':
      return 'Native Kotlin / Flutter App';
    case '3D & Creative':
      return 'Three.js / WebGL Experience';
    case 'Hardware & IoT':
      return 'ESP32 / IoT Prototype';
    default:
      return 'Full-Stack Web Engineering';
  }
}

export function App() {
  const { prefersReduced, shouldAnimate, toggleMotionPaused } = useMotionPreference();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [inquirySeed, setInquirySeed] = useState<ContactInquirySeed | null>(null);

  const selectedIndex = selectedProject
    ? PROJECTS.findIndex((p) => p.id === selectedProject.id)
    : -1;

  const stepSelectedProject = (delta: number) => {
    if (selectedIndex < 0) return;
    const nextIndex = ((selectedIndex + delta) % PROJECTS.length + PROJECTS.length) % PROJECTS.length;
    setSelectedProject(PROJECTS[nextIndex]);
  };

  const handleInquireProject = (project: ProjectItem) => {
    setSelectedProject(null);
    setInquirySeed({
      id: Date.now(),
      topic: mapProjectCategoryToTopic(project.category),
      note: `Regarding ${project.title} (${project.category}): `,
    });
    window.setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({
        behavior: shouldAnimate ? 'smooth' : 'auto',
      });
    }, 60);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
        <Navbar
          shouldAnimate={shouldAnimate}
          prefersReduced={prefersReduced}
          onToggleMotion={toggleMotionPaused}
        />

        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          <HeroSection shouldAnimate={shouldAnimate} />
          <FeaturedProjectsSection
            shouldAnimate={shouldAnimate}
            onSelectProject={setSelectedProject}
          />
          <ProjectArchiveSection
            shouldAnimate={shouldAnimate}
            onSelectProject={setSelectedProject}
          />
          <SkillsSection />
          <AboutSection shouldAnimate={shouldAnimate} />
          <JourneySection />
          <ContactSection inquirySeed={inquirySeed} />
        </main>

        <Footer shouldAnimate={shouldAnimate} />

        <ProjectModal
          project={selectedProject}
          shouldAnimate={shouldAnimate}
          positionLabel={
            selectedIndex >= 0
              ? `${String(selectedIndex + 1).padStart(2, '0')} / ${String(PROJECTS.length).padStart(2, '0')}`
              : undefined
          }
          onPrevious={() => stepSelectedProject(-1)}
          onNext={() => stepSelectedProject(1)}
          onInquire={handleInquireProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
