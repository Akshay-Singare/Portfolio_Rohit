import { ArrowUp, FileText } from 'lucide-react';
import { profile } from '../data/profile';

export default function Footer({ onResumeClick }) {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          &copy; {new Date().getFullYear()} <strong>{profile.name}</strong> · AutomationEdge RPA
          Developer. Built with React &amp; Framer Motion.
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={onResumeClick}
            style={{ padding: '0.5rem 0.95rem', fontSize: '0.82rem' }}
          >
            <FileText size={14} />
            View Resume
          </button>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={scrollToTop}
            style={{ padding: '0.5rem 0.95rem', fontSize: '0.82rem' }}
          >
            <ArrowUp size={14} />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
