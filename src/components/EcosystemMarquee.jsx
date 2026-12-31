import { profile } from '../data/profile';

export default function EcosystemMarquee() {
  const items = [...profile.ecosystem, ...profile.ecosystem];

  return (
    <section className="marquee-section" aria-label="AutomationEdge technology ecosystem">
      <div className="marquee-wrapper">
        <div className="marquee-track">
          {items.map((label, idx) => (
            <span
              key={`${label}-${idx}`}
              className="marquee-item"
              aria-hidden={idx >= profile.ecosystem.length}
            >
              <span className="marquee-item__dot" aria-hidden="true" />
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
