import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers } from 'lucide-react';
import { profile } from '../data/profile';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? profile.skills
      : profile.skills.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow">
            <Layers size={14} />
            Skills &amp; Stack
          </span>
          <h2 className="section-title">
            Tools powering <span className="gradient-text">intelligent automation</span>
          </h2>
          <p className="section-subtitle">
            Core RPA capabilities, scripting languages, API integrations, and enterprise tools.
            Proficiency bars are sample defaults until updated from the resume.
          </p>
        </motion.div>

        <div className="filter-tabs" role="tablist" aria-label="Filter skills by category">
          {profile.skillCategories.map((category) => {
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
                    layoutId="skill-tab-pill"
                    className="filter-tab__bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  />
                )}
                {category}
              </button>
            );
          })}
        </div>

        <motion.div layout className="skills-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((skill) => (
              <motion.article
                key={skill.name}
                layout
                className="glass-card skill-card"
                initial={{ opacity: 0, scale: 0.95, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.28 }}
                whileHover={{ y: -4 }}
              >
                <div className="skill-card__top">
                  <h3 className="skill-card__name">{skill.name}</h3>
                  <span className="skill-card__level">{skill.level}%</span>
                </div>

                <div
                  className="skill-bar"
                  role="progressbar"
                  aria-label={`${skill.name} proficiency`}
                  aria-valuenow={skill.level}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <motion.div
                    className="skill-bar__fill"
                    style={{ width: '100%', transformOrigin: 'left' }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: skill.level / 100 }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>

                <p className="skill-card__desc">{skill.desc}</p>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
