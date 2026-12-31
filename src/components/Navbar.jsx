import { useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { profile } from '../data/profile';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ theme, onToggleTheme, activeSection, scrolled, onResumeClick }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const handleNavClick = () => setMobileOpen(false);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a href="#top" className="navbar__brand" aria-label={`${profile.name} home`}>
            <span className="navbar__logo">{profile.initials}</span>
            <span>{profile.name}</span>
          </a>

          <nav className="navbar__links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="navbar__link-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="navbar__actions">
            <button
              type="button"
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 45, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                  style={{ display: 'grid', placeItems: 'center' }}
                >
                  {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                </motion.span>
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={onResumeClick}
              className="btn btn--secondary navbar__resume-btn"
              style={{ padding: '0.58rem 1.05rem', fontSize: '0.85rem' }}
            >
              <FileText size={15} />
              Resume
            </button>

            <button
              type="button"
              className="icon-btn mobile-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        <motion.div className="navbar__progress" style={{ scaleX }} />
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            className="mobile-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`mobile-drawer__link ${
                  activeSection === item.id ? 'mobile-drawer__link--active' : ''
                }`}
                onClick={handleNavClick}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              className="btn btn--primary"
              style={{ marginTop: '0.5rem' }}
              onClick={() => {
                handleNavClick();
                onResumeClick();
              }}
            >
              <FileText size={16} />
              View Resume
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
