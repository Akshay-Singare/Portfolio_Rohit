import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Copy,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { profile } from '../data/profile';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!EMAIL_RE.test(form.email.trim())) next.email = 'Please enter a valid email address.';
    if (form.message.trim().length < 10) {
      next.message = 'Please share a brief message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          className="section-header section-header--center"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow">
            <Mail size={14} />
            Contact
          </span>
          <h2 className="section-title">
            Let&apos;s automate something <span className="gradient-text">impactful</span>
          </h2>
          <p className="section-subtitle">
            Reach out for RPA developer roles, AutomationEdge consulting, API integration projects,
            or collaboration opportunities.
          </p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="glass-card contact-info-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.3rem',
                  marginBottom: '0.35rem',
                }}
              >
                Direct Contact
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Update email, phone, and LinkedIn inside <code>src/data/profile.js</code>.
              </p>
            </div>

            <div className="contact-item" style={{ justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', minWidth: 0 }}>
                <div className="contact-item__icon">
                  <Mail size={18} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div className="contact-item__label">Email</div>
                  <div className="contact-item__value">{profile.email}</div>
                </div>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                title={copied ? 'Copied!' : 'Copy email'}
                style={{ width: 34, height: 34, flexShrink: 0 }}
              >
                {copied ? (
                  <Check size={15} style={{ color: 'var(--success)' }} />
                ) : (
                  <Copy size={15} />
                )}
              </button>
            </div>

            {profile.phone && (
              <div className="contact-item">
                <div className="contact-item__icon">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="contact-item__label">Phone</div>
                  <div className="contact-item__value">{profile.phone}</div>
                </div>
              </div>
            )}

            <div className="contact-item">
              <div className="contact-item__icon">
                <MapPin size={18} />
              </div>
              <div>
                <div className="contact-item__label">Location</div>
                <div className="contact-item__value">{profile.location}</div>
              </div>
            </div>

            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="contact-item"
            >
              <div className="contact-item__icon">
                <Linkedin size={18} />
              </div>
              <div>
                <div className="contact-item__label">LinkedIn</div>
                <div className="contact-item__value">Connect with {profile.firstName}</div>
              </div>
            </a>
          </motion.div>

          <motion.form
            className="glass-card contact-form"
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="form-row">
              <div className="field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Recruiter or client name"
                  value={form.name}
                  onChange={(e) => {
                    setForm({ ...form, name: e.target.value });
                    if (errors.name) setErrors({ ...errors, name: undefined });
                  }}
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>
              <div className="field">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="name@company.com"
                  value={form.email}
                  onChange={(e) => {
                    setForm({ ...form, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>
            </div>

            <div className="field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                type="text"
                placeholder="AutomationEdge RPA Opportunity"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
              />
            </div>

            <div className="field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                placeholder="Tell Rohit about the role, workflow, or project..."
                value={form.message}
                onChange={(e) => {
                  setForm({ ...form, message: e.target.value });
                  if (errors.message) setErrors({ ...errors, message: undefined });
                }}
              />
              {errors.message && <span className="field-error">{errors.message}</span>}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
              <button type="submit" className="btn btn--primary">
                <Send size={16} />
                Send Message
              </button>
              <a href={profile.socials.email} className="btn btn--ghost">
                Or open email client
              </a>
            </div>

            {submitted && (
              <motion.div
                className="form-status"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <CheckCircle2 size={17} />
                <span>
                  Demo confirmation — message captured locally. Connect Formspree/EmailJS for live
                  delivery.
                </span>
              </motion.div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
