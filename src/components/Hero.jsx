import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from 'lucide-react';
import { profile } from '../data/profile';
import PipelineSimulator from './PipelineSimulator';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.06 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero({ onResumeClick }) {
  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item} className="hero__identity">
            {profile.avatarUrl && (
              <div className="hero__avatar-ring">
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  className="hero__avatar-img"
                />
              </div>
            )}
            <div className="hero__status" style={{ marginBottom: 0 }}>
              <span className="status-dot" aria-hidden="true" />
              <span>{profile.availability}</span>
            </div>
          </motion.div>

          <motion.h1 variants={item} className="hero__title">
            Hi, I&apos;m <span className="gradient-text">{profile.name}</span>
          </motion.h1>

          <motion.div variants={item} className="hero__role">
            <Terminal size={18} aria-hidden="true" />
            <span>{profile.tagline}</span>
          </motion.div>

          <motion.p variants={item} className="hero__bio">
            {profile.heroBio}
          </motion.p>

          <motion.div variants={item} className="hero__cta">
            <a href="#projects" className="btn btn--primary">
              Explore Automations
              <ArrowRight size={17} />
            </a>
            <button type="button" onClick={onResumeClick} className="btn btn--secondary">
              <FileText size={16} />
              View Resume
            </button>
            <a href="#contact" className="btn btn--ghost">
              Get in Touch
            </a>
          </motion.div>

          <motion.div variants={item} className="hero__meta">
            <span className="hero__meta-item">
              <MapPin size={15} />
              {profile.location}
            </span>

            <div className="hero__socials">
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="LinkedIn profile"
              >
                <Linkedin size={17} />
              </a>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="GitHub profile"
              >
                <Github size={17} />
              </a>
              <a href={profile.socials.email} className="icon-btn" aria-label="Send email">
                <Mail size={17} />
              </a>
            </div>
          </motion.div>

          <motion.a variants={item} href="#about" className="hero-scroll-cue">
            <ArrowDown size={14} />
            Scroll to explore architecture &amp; case studies
          </motion.a>
        </motion.div>

        <PipelineSimulator />
      </div>
    </section>
  );
}
