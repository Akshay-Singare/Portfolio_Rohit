import { motion } from 'framer-motion';
import { Bot, Cpu, Gauge, PlugZap, ShieldCheck } from 'lucide-react';
import { profile } from '../data/profile';

const ICON_MAP = {
  Cpu,
  PlugZap,
  ShieldCheck,
  Gauge,
};

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow">
            <Bot size={14} />
            About Me
          </span>
          <h2 className="section-title">
            Engineering <span className="gradient-text">zero-touch workflows</span> built for scale
          </h2>
          <p className="section-subtitle">
            Combining AutomationEdge expertise with clean software engineering practices so every
            deployed bot stays fast, auditable, and resilient in production.
          </p>
        </motion.div>

        <div className="about-grid">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <div className="about-copy">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="about-highlights">
              {profile.aboutHighlights.map((item) => {
                const Icon = ICON_MAP[item.icon] || Cpu;
                return (
                  <div key={item.title} className="highlight-item">
                    <Icon size={20} className="highlight-item__icon" />
                    <div>
                      <div className="highlight-item__title">{item.title}</div>
                      <div className="highlight-item__desc">{item.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.aside
            className="glass-card profile-card"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            {profile.avatarUrl && (
              <div className="profile-photo-frame">
                <img
                  src={profile.avatarUrl}
                  alt={`${profile.name} — ${profile.role} at ${profile.company}`}
                  className="profile-photo-frame__img"
                />
                <div className="profile-photo-frame__overlay">
                  <div className="profile-photo-frame__name">{profile.name}</div>
                  <div className="profile-photo-frame__role">
                    {profile.role} · {profile.company}
                  </div>
                </div>
              </div>
            )}

            <dl className="profile-info-list" style={profile.avatarUrl ? { paddingTop: '0.4rem', borderTop: 'none' } : undefined}>
              {profile.quickFacts.map((fact) => (
                <div key={fact.label} className="profile-info-row">
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
