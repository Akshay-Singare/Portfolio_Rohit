import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, MapPin } from 'lucide-react';
import { profile } from '../data/profile';

export default function Experience() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow">
            <Briefcase size={14} />
            Experience
          </span>
          <h2 className="section-title">
            Career <span className="gradient-text">timeline</span>
          </h2>
          <p className="section-subtitle">
            Structured timeline ready for Rohit&apos;s roles, dates, client engagements, and
            verified achievements from his resume.
          </p>
        </motion.div>

        <div className="timeline" ref={timelineRef}>
          <div className="timeline__track" aria-hidden="true">
            <motion.div className="timeline__progress" style={{ scaleY }} />
          </div>

          {profile.experience.map((job, idx) => (
            <motion.article
              key={`${job.role}-${idx}`}
              className="glass-card timeline-item"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <span className="timeline-item__dot" aria-hidden="true" />

              <div className="timeline-item__head">
                <div>
                  <h3 className="timeline-item__role">{job.role}</h3>
                  <div className="timeline-item__company">{job.company}</div>
                  {job.location && (
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        color: 'var(--text-muted)',
                        fontSize: '0.82rem',
                        marginTop: '0.25rem',
                      }}
                    >
                      <MapPin size={13} />
                      {job.location}
                    </div>
                  )}
                </div>
                <span className="timeline-item__period">{job.period}</span>
              </div>

              <ul className="timeline-item__bullets">
                {job.bullets.map((bullet, bulletIdx) => (
                  <li key={bulletIdx}>{bullet}</li>
                ))}
              </ul>

              <div className="tag-row">
                {job.tags.map((tag) => (
                  <span key={tag} className="tag tag--accent">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
