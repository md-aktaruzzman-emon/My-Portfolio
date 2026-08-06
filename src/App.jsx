import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import Layout from './layout/Layout';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import AIShowcase from './sections/AIShowcase';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Education from './sections/Education';
import Certifications from './sections/Certifications';
import Achievements from './sections/Achievements';
import Learning from './sections/Learning';
import Workflow from './sections/Workflow';
import GithubStats from './sections/GithubStats';
import Resume from './sections/Resume';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {/* Boot-up loading screen */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onFinished={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main Portfolio Layout */}
      {!isLoading && (
        <Layout>
          <Hero />
          <About />
          <Skills />
          <AIShowcase />
          <Projects />
          <Experience />
          <Education />
          <Certifications />
          <Achievements />
          <Learning />
          <Workflow />
          <GithubStats />
          <Resume />
          <Contact />
          <Footer />
        </Layout>
      )}
    </>
  );
}

export default App;
