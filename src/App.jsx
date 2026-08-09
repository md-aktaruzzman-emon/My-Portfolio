import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Layout from './layout/Layout';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import GithubStats from './sections/GithubStats';
import Experience from './sections/Experience';
import Education from './sections/Education';
import Certifications from './sections/Certifications';
import Achievements from './sections/Achievements';
import LearningJourney from './sections/LearningJourney';
import ResumeSection from './sections/ResumeSection';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

import CommandPalette from './components/CommandPalette';
import ProjectModal from './components/ProjectModal';
import ResumeModal from './components/ResumeModal';
import Toast from './components/Toast';
import BackToTop from './components/BackToTop';
import LoadingScreen from './components/LoadingScreen';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [currentTheme, setCurrentTheme] = useState(() => {
    return localStorage.getItem('emon_portfolio_theme') || 'default';
  });

  const showToast = (msg) => {
    setToastMessage(msg);
  };

  const handleToggleTheme = () => {
    const nextTheme = currentTheme === 'default' ? 'terminal' : 'default';
    setCurrentTheme(nextTheme);
    localStorage.setItem('emon_portfolio_theme', nextTheme);
    showToast(`Theme switched to ${nextTheme === 'default' ? 'Developer Sky/Violet' : 'Cyber Security Emerald'}`);
  };

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen onFinished={() => setIsLoading(false)} />}
      </AnimatePresence>
      {isLoading ? null : (
    <Layout 
      currentTheme={currentTheme}
      isCommandOpen={isCommandOpen} 
      setIsCommandOpen={setIsCommandOpen}
    >
      {/* Sticky Navigation */}
      <Navbar 
        onOpenCommand={() => setIsCommandOpen(true)}
        currentTheme={currentTheme}
        onToggleTheme={handleToggleTheme}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Main Content Flow */}
      <main className="relative z-10 space-y-0">
        <Hero 
          onToast={showToast} 
          onOpenResume={() => setIsResumeOpen(true)} 
        />
        <About />
        <Skills />
        <Projects 
          onOpenCaseStudy={(project) => setSelectedProject(project)} 
        />
        <GithubStats />
        <Experience />
        <Education />
        <Certifications />
        <Achievements />
        <LearningJourney />
        <ResumeSection 
          onOpenResume={() => setIsResumeOpen(true)} 
          onToast={showToast} 
        />
        <Contact onToast={showToast} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Back to top floating shortcut */}
      <BackToTop />

      {/* Command Search Palette Overlay */}
      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onOpenCaseStudy={(project) => setSelectedProject(project)}
        onOpenResume={() => setIsResumeOpen(true)}
        onToast={showToast}
      />

      {/* Project Case Study Full Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* In-Browser Resume Viewer Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        onToast={showToast}
      />

      {/* Toast Notification Alert */}
      <Toast 
        message={toastMessage} 
        onClose={() => setToastMessage(null)} 
      />
    </Layout>
      )}
    </>
  );
}
