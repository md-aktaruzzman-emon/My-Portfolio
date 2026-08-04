import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import Layout from './layout/Layout';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import LearningJourney from './sections/LearningJourney';
import Workflow from './sections/Workflow';
import Experience from './sections/Experience';
import GithubStats from './sections/GithubStats';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

/**
 * App is the root React component. It handles initial load state (presenting the LoadingScreen)
 * and assembles the portfolio page sections into the Layout component once loading is complete.
 */
function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {/* Dynamic boot-up loading screen */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onFinished={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main Single Page Portfolio */}
      {!isLoading && (
        <Layout>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <LearningJourney />
          <Workflow />
          <Experience />
          <GithubStats />
          <Contact />
          <Footer />
        </Layout>
      )}
    </>
  );
}

export default App;
