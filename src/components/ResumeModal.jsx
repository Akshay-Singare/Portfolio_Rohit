import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Download,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  Printer,
  X,
} from 'lucide-react';
import { profile } from '../data/profile';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop resume-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            className="modal-panel resume-modal-panel"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="resume-modal__header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <div className="resume-modal__badge">
                  <FileText size={17} />
                </div>
                <div>
                  <h2 id="resume-modal-title" className="resume-modal__title">
                    {profile.name} — Resume
                  </h2>
                  <p className="resume-modal__subtitle">
                    {profile.resumeAvailable
                      ? 'Embedded PDF Preview'
                      : 'Interactive Preview (Replace public/Rohit_Borade_Resume.pdf to show PDF)'}
                  </p>
                </div>
              </div>

              <div className="resume-modal__actions">
                {profile.resumeAvailable ? (
                  <>
                    <a
                      href={profile.resumeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn--secondary"
                      style={{ padding: '0.48rem 0.9rem', fontSize: '0.8rem' }}
                    >
                      <ExternalLink size={14} />
                      Open Tab
                    </a>
                    <a
                      href={profile.resumeUrl}
                      download="Rohit_Borade_Resume.pdf"
                      className="btn btn--primary"
                      style={{ padding: '0.48rem 0.95rem', fontSize: '0.8rem' }}
                    >
                      <Download size={14} />
                      Download
                    </a>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="btn btn--primary"
                    style={{ padding: '0.48rem 0.95rem', fontSize: '0.8rem' }}
                  >
                    <Printer size={14} />
                    Print / Save PDF
                  </button>
                )}

                <button
                  type="button"
                  className="icon-btn"
                  onClick={onClose}
                  aria-label="Close resume viewer"
                  style={{ width: 36, height: 36 }}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {profile.resumeAvailable ? (
              <div className="resume-pdf-frame">
                <iframe
                  src={`${profile.resumeUrl}#toolbar=1&view=FitH`}
                  title={`${profile.name} Resume PDF`}
                  className="resume-pdf-iframe"
                />
              </div>
            ) : (
              <div className="resume-sheet-wrap">
                <div className="resume-empty-notice">
                  <strong>Note:</strong> <code>public/Rohit_Borade_Resume.pdf</code> is currently
                  empty (0 bytes). Showing a live formatted resume preview below — once you drop the
                  real PDF into <code>public/</code> and set <code>resumeAvailable: true</code> in{' '}
                  <code>src/data/profile.js</code>, this viewer will embed the PDF directly.
                </div>

                <article className="resume-sheet" id="printable-resume">
                  <header className="resume-sheet__top">
                    <div className="resume-sheet__identity">
                      {profile.avatarUrl && (
                        <img
                          src={profile.avatarUrl}
                          alt={profile.name}
                          className="resume-sheet__photo"
                        />
                      )}
                      <div>
                        <h3 className="resume-sheet__name">{profile.name}</h3>
                        <p className="resume-sheet__role">{profile.tagline}</p>
                        <div className="resume-sheet__contacts">
                          <span>
                            <Mail size={13} /> {profile.email}
                          </span>
                          {profile.phone && (
                            <span>
                              <Phone size={13} /> {profile.phone}
                            </span>
                          )}
                          <span>
                            <MapPin size={13} /> {profile.location}
                          </span>
                        </div>
                      </div>
                    </div>
                  </header>

                  <section className="resume-sheet__section">
                    <h4>Professional Summary</h4>
                    <p>{profile.heroBio}</p>
                  </section>

                  <section className="resume-sheet__section">
                    <h4>Core Skills</h4>
                    <div className="resume-sheet__tags">
                      {profile.skills.map((skill) => (
                        <span key={skill.name} className="resume-sheet__tag">
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </section>

                  <section className="resume-sheet__section">
                    <h4>Experience</h4>
                    {profile.experience.map((job, idx) => (
                      <div key={idx} className="resume-sheet__item">
                        <div className="resume-sheet__item-head">
                          <div>
                            <strong>{job.role}</strong>
                            <span className="resume-sheet__muted"> · {job.company}</span>
                          </div>
                          <span className="resume-sheet__date">{job.period}</span>
                        </div>
                        <ul>
                          {job.bullets.map((bullet, bIdx) => (
                            <li key={bIdx}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </section>

                  <section className="resume-sheet__section">
                    <h4>Key Automation Projects</h4>
                    {profile.projects.slice(0, 3).map((proj) => (
                      <div key={proj.id} className="resume-sheet__item">
                        <div className="resume-sheet__item-head">
                          <strong>{proj.title}</strong>
                          <span className="resume-sheet__date">{proj.impact}</span>
                        </div>
                        <p>{proj.summary}</p>
                      </div>
                    ))}
                  </section>

                  <div className="resume-sheet__two-col">
                    <section className="resume-sheet__section">
                      <h4>Certifications</h4>
                      {profile.certifications.map((cert, idx) => (
                        <div key={idx} className="resume-sheet__item">
                          <strong>{cert.title}</strong>
                          <p className="resume-sheet__muted">
                            {cert.issuer} · {cert.year}
                          </p>
                        </div>
                      ))}
                    </section>

                    <section className="resume-sheet__section">
                      <h4>Education</h4>
                      {profile.education.map((edu, idx) => (
                        <div key={idx} className="resume-sheet__item">
                          <strong>{edu.degree}</strong>
                          <p className="resume-sheet__muted">
                            {edu.institution} · {edu.period}
                          </p>
                        </div>
                      ))}
                    </section>
                  </div>
                </article>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
