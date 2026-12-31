import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, X } from 'lucide-react';
import { profile } from './data/profile';
import AmbientBackground from './components/AmbientBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EcosystemMarquee from './components/EcosystemMarquee';
import Metrics from './components/Metrics';
import About from './components/About';
import Lifecycle from './components/Lifecycle';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Credentials from './components/Credentials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

const SECTION_IDS = ['about', 'lifecycle', 'skills', 'experience', 'projects', 'credentials', 'contact'];

const SECTION_TO_NAV = {
  about: 'about',
  lifecycle: 'about',
  skills: 'skills',
  experience: 'experience',
  projects: 'projects',
  credentials: 'projects',
  contact: 'contact',
};

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.localStorage.getItem('rohit-portfolio-theme') || 'dark';
    }
    return 'dark';
  });
  const [activeSection, setActiveSection] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [showTemplatePill, setShowTemplatePill] = useState(profile.isTemplatePreview);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('rohit-portfolio-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#050912' : '#f6f8fc');
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 160) setActiveSection('');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 160) {
          setActiveSection('');
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const topId = visible[0]?.target?.id;
        if (topId && SECTION_TO_NAV[topId]) {
          setActiveSection(SECTION_TO_NAV[topId]);
        }
      },
      { rootMargin: '-28% 0px -52% 0px', threshold: [0.1, 0.3, 0.55] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleResumeClick = () => setResumeOpen(true);
  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <>
      <AmbientBackground />

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        activeSection={activeSection}
        scrolled={scrolled}
        onResumeClick={handleResumeClick}
      />

      <main id="main-content">
        <Hero onResumeClick={handleResumeClick} />
        <EcosystemMarquee />
        <Metrics />
        <About />
        <Lifecycle />
        <Skills />
        <Experience />
        <Projects />
        <Credentials />
        <Contact />
      </main>

      <Footer onResumeClick={handleResumeClick} />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

      <AnimatePresence>
        {showTemplatePill && (
          <motion.div
            className="template-pill"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            transition={{ delay: 0.9, duration: 0.3 }}
            role="status"
          >
            <Info size={15} style={{ color: 'var(--warning)', flexShrink: 0 }} />
            <span>
              Preview data — edit <code>src/data/profile.js</code> or drop in resume
            </span>
            <button
              type="button"
              className="template-pill__close"
              onClick={() => setShowTemplatePill(false)}
              aria-label="Dismiss preview notice"
            >
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
