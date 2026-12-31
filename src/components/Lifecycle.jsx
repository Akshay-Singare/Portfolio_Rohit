import { motion } from 'framer-motion';
import { Activity, Compass, GitBranch, Rocket, ShieldCheck, Workflow } from 'lucide-react';
import { profile } from '../data/profile';

const ICON_MAP = {
  Compass,
  Workflow,
  ShieldCheck,
  Rocket,
  Activity,
};

export default function Lifecycle() {
  return (
    <section id="lifecycle" className="section" style={{ paddingTop: '2.5rem' }}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-eyebrow">
            <GitBranch size={14} />
            Delivery Approach
          </span>
          <h2 className="section-title">
            End-to-end <span className="gradient-text">RPA lifecycle</span>
          </h2>
          <p className="section-subtitle">
            Every bot moves through a disciplined engineering workflow — from ROI discovery and
            Process Studio build to UAT hardening, Control Center scheduling, and SLA monitoring.
          </p>
        </motion.div>

        <div className="lifecycle-grid">
          {profile.lifecycle.map((stage, idx) => {
            const Icon = ICON_MAP[stage.icon] || Workflow;
            return (
              <motion.article
                key={stage.step}
                className="glass-card lifecycle-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
              >
                <div className="lifecycle-card__step">
                  <span className="lifecycle-card__num">{stage.step}</span>
                  <Icon size={18} className="lifecycle-card__icon" />
                </div>
                <h3 className="lifecycle-card__title">{stage.title}</h3>
                <p className="lifecycle-card__desc">{stage.desc}</p>
                <div className="lifecycle-card__artifact">{stage.artifact}</div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
