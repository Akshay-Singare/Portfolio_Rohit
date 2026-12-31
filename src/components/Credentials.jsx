import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { profile } from '../data/profile';

export default function Credentials() {
  return (
    <section id="credentials" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow">
            <Award size={14} />
            Credentials
          </span>
          <h2 className="section-title">
            Certifications &amp; <span className="gradient-text">education</span>
          </h2>
        </motion.div>

        <div className="cred-group-label">Certifications</div>
        <div className="credentials-grid" style={{ marginBottom: '2rem' }}>
          {profile.certifications.map((cert, idx) => (
            <motion.article
              key={`${cert.title}-${idx}`}
              className="glass-card cred-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -3 }}
            >
              <div className="cred-card__icon">
                <Award size={22} />
              </div>
              <div>
                <h3 className="cred-card__title">{cert.title}</h3>
                <div className="cred-card__issuer">{cert.issuer}</div>
                <div className="cred-card__meta">
                  {cert.year} · {cert.credential}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="cred-group-label">Education</div>
        <div className="credentials-grid">
          {profile.education.map((edu, idx) => (
            <motion.article
              key={`${edu.degree}-${idx}`}
              className="glass-card cred-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -3 }}
              style={{ gridColumn: profile.education.length === 1 ? '1 / -1' : undefined }}
            >
              <div
                className="cred-card__icon"
                style={{
                  background: 'var(--accent-soft)',
                  borderColor: 'rgba(34, 211, 238, 0.28)',
                  color: 'var(--accent)',
                }}
              >
                <GraduationCap size={22} />
              </div>
              <div>
                <h3 className="cred-card__title">{edu.degree}</h3>
                <div className="cred-card__issuer">{edu.institution}</div>
                <div className="cred-card__meta">
                  {edu.period} {edu.score ? `· ${edu.score}` : ''}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
