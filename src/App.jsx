import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Layout from './layout/Layout';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import About from './sections/About';
import GithubStats from './sections/GithubStats';
import ResumeSection from './sections/ResumeSection';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

import CommandPalette from './components/CommandPalette';
import ProjectModal from './components/ProjectModal';
import ResumeModal, { PrintableCVBody } from './components/ResumeModal';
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
    return localStorage.getItem('emon_portfolio_theme') || 'dark';
  });

  const showToast = (msg) => {
    setToastMessage(msg);
  };

  const handleToggleTheme = () => {
    const nextTheme = currentTheme === 'light' ? 'dark' : 'light';
    setCurrentTheme(nextTheme);
    localStorage.setItem('emon_portfolio_theme', nextTheme);
    showToast(`Switched to ${nextTheme === 'light' ? 'Light Editorial' : 'Dark Precision'} mode.`);
  };

  const handlePrintResume = () => {
    window.print();
  };

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen onFinished={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && (
        <Layout
          currentTheme={currentTheme}
          setIsCommandOpen={setIsCommandOpen}
        >
          <Navbar
            onOpenCommand={() => setIsCommandOpen(true)}
            currentTheme={currentTheme}
            onToggleTheme={handleToggleTheme}
            onOpenResume={() => setIsResumeOpen(true)}
          />

          <main className="no-print relative z-10">
            <Hero
              onToast={showToast}
              onOpenResume={() => setIsResumeOpen(true)}
            />
            <Projects onOpenCaseStudy={(project) => setSelectedProject(project)} />
            <Skills />
            <About />
            <GithubStats />
            <ResumeSection
              onOpenResume={() => setIsResumeOpen(true)}
              onPrintResume={handlePrintResume}
            />
            <Contact onToast={showToast} />
          </main>

          {/* Dedicated A4 Print-Only Sheet so PDF export works from anywhere */}
          <div className="hidden print:block print-only-sheet p-6">
            <PrintableCVBody />
          </div>

          <Footer />
          <BackToTop />

          <CommandPalette
            isOpen={isCommandOpen}
            onClose={() => setIsCommandOpen(false)}
            onOpenCaseStudy={(project) => setSelectedProject(project)}
            onOpenResume={() => setIsResumeOpen(true)}
            onToast={showToast}
          />

          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />

          <ResumeModal
            isOpen={isResumeOpen}
            onClose={() => setIsResumeOpen(false)}
            onToast={showToast}
            onPrint={handlePrintResume}
          />

          <Toast
            message={toastMessage}
            onClose={() => setToastMessage(null)}
          />
        </Layout>
      )}
    </>
  );
}
