import { useEffect, useRef, useState } from 'react';

export default function AmbientBackground() {
  const [pos, setPos] = useState({ x: 50, y: 25 });
  const rafRef = useRef(null);

  useEffect(() => {
    const handleMove = (e) => {
      if (rafRef.current) return;
      rafRef.current = window.requestAnimationFrame(() => {
        setPos({
          x: (e.clientX / window.innerWidth) * 100,
          y: (e.clientY / window.innerHeight) * 100,
        });
        rafRef.current = null;
      });
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handleMove);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <div className="ambient-bg" aria-hidden="true">
        <div className="ambient-bg__grid" />
        <div className="ambient-bg__orb ambient-bg__orb--1" />
        <div className="ambient-bg__orb ambient-bg__orb--2" />
        <div className="ambient-bg__orb ambient-bg__orb--3" />
      </div>
      <div
        className="ambient-bg__spotlight"
        aria-hidden="true"
        style={{
          background: `radial-gradient(620px circle at ${pos.x}% ${pos.y}%, rgba(34, 211, 238, 0.075), transparent 60%)`,
        }}
      />
    </>
  );
}
