import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
import './index.css';
import PageLoader from './components/PageLoader';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import GitHubActivity from './components/GitHubActivity';
import Projects from './components/Projects';
import Skills from './components/Skills';
import CodingProfiles from './components/CodingProfiles';
import OpenSource from './components/OpenSource';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';

function CursorSpotlight() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [mouseX, mouseY]);

  const background = useMotionTemplate`radial-gradient(650px circle at ${springX}px ${springY}px, rgba(99, 102, 241, 0.09), transparent 80%)`;

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-30 hidden lg:block"
      style={{ background }}
    />
  );
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const handleLoaded = useCallback(() => setLoaded(true), []);

  return (
    <>
      <CustomCursor />
      <CursorSpotlight />
      <PageLoader onComplete={handleLoaded} />

      <AnimatePresence>
        {loaded && (
          <motion.div
            key="site"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100"
          >
            <ScrollProgress />
            <Navbar />
            <main>
              <Hero />
              <About />
              <Experience />
              <GitHubActivity />
              <Projects />
              <Skills />
              <CodingProfiles />
              <OpenSource />
              <Education />
              <Contact />
            </main>
            <Footer />
            <ChatWidget />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
