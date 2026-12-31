import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Bot, Clock, PlugZap, ShieldCheck } from 'lucide-react';
import { profile } from '../data/profile';

const ICON_MAP = {
  Bot,
  Clock,
  ShieldCheck,
  PlugZap,
};

function AnimatedCounter({ value, decimals = 0, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1150;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(eased * value);
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [inView, value]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString();

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}

export default function Metrics() {
  return (
    <section className="section" style={{ paddingTop: '1.25rem', paddingBottom: '2.5rem' }}>
      <div className="container">
        <div className="metrics-grid">
          {profile.metrics.map((metric, idx) => {
            const Icon = ICON_MAP[metric.icon] || Bot;
            return (
              <motion.article
                key={metric.label}
                className="glass-card metric-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.75rem',
                  }}
                >
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 11,
                      display: 'grid',
                      placeItems: 'center',
                      background: 'var(--accent-soft)',
                      border: '1px solid rgba(34, 211, 238, 0.22)',
                      color: 'var(--accent)',
                    }}
                  >
                    <Icon size={18} />
                  </div>
                </div>
                <div className="metric-card__value gradient-text">
                  <AnimatedCounter
                    value={metric.value}
                    decimals={metric.decimals || 0}
                    suffix={metric.suffix}
                  />
                </div>
                <div className="metric-card__label">{metric.label}</div>
                <div className="metric-card__note">{metric.note}</div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
