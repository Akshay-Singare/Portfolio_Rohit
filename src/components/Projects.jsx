import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Database,
  FileSpreadsheet,
  Sparkles,
  Terminal,
  TrendingUp,
  UserCheck,
  X,
} from 'lucide-react';
import { profile } from '../data/profile';

const ICON_MAP = {
  FileSpreadsheet,
  UserCheck,
  Terminal,
  Database,
};

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered =
    activeCategory === 'All'
      ? profile.projects
      : profile.projects.filter((project) => project.category === activeCategory);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow">
            <Sparkles size={14} />
            Case Studies
          </span>
          <h2 className="section-title">
            Featured <span className="gradient-text">automation projects</span>
          </h2>
          <p className="section-subtitle">
            Click any card to inspect the end-to-end workflow architecture. Currently populated
            with sample AutomationEdge use-case templates until replaced with resume projects.
          </p>
        </motion.div>

        <div className="filter-tabs" role="tablist" aria-label="Filter projects by domain">
          {profile.projectCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-tab ${isActive ? 'filter-tab--active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-tab-pill"
                    className="filter-tab__bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  />
                )}
                {category}
              </button>
            );
          })}
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => {
              const Icon = ICON_MAP[project.icon] || Terminal;
              return (
                <motion.article
                  key={project.id}
                  layout
                  className="glass-card project-card"
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.32 }}
                  whileHover={{ y: -5 }}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                >
                  <div className="project-card__top">
                    <div className="project-card__icon">
                      <Icon size={21} />
                    </div>
                    <span className="tag">{project.category}</span>
                  </div>

                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__summary">{project.summary}</p>

                  <div className="project-card__impact">
                    <TrendingUp size={15} />
                    <span>{project.impact}</span>
                  </div>

                  <div className="project-card__footer">
                    <div className="tag-row">
                      {project.tools.slice(0, 3).map((tool) => (
                        <span key={tool} className="tag">
                          {tool}
                        </span>
                      ))}
                    </div>
                    <span className="project-card__cta">
                      Inspect <ArrowUpRight size={15} />
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              className="modal-panel"
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="icon-btn modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study details"
              >
                <X size={18} />
              </button>

              <span className="tag tag--accent" style={{ marginBottom: '0.8rem' }}>
                {selectedProject.category}
              </span>
              <h3
                id="project-modal-title"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.65rem',
                  lineHeight: 1.2,
                  paddingRight: '2.5rem',
                }}
              >
                {selectedProject.title}
              </h3>

              <div className="modal-section">
                <h4>Workflow Architecture</h4>
                <div className="modal-flow">
                  {selectedProject.workflowSteps.map((step, idx) => (
                    <div
                      key={step}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                      <span className="modal-flow__step">{step}</span>
                      {idx < selectedProject.workflowSteps.length - 1 && (
                        <ArrowRight size={14} style={{ color: 'var(--text-muted)' }} />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="modal-section">
                <h4>Business Problem</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                  {selectedProject.problem}
                </p>
              </div>

              <div className="modal-section">
                <h4>Automation Solution</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                  {selectedProject.solution}
                </p>
              </div>

              <div className="modal-section">
                <h4>Key Highlights</h4>
                <ul className="timeline-item__bullets" style={{ marginBottom: 0 }}>
                  {selectedProject.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="modal-section">
                <h4>Tools &amp; Technologies</h4>
                <div className="tag-row">
                  {selectedProject.tools.map((tool) => (
                    <span key={tool} className="tag tag--accent">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
