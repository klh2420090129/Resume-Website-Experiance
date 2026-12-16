import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import type { ExperimentProps } from '../types';

export const MagneticButton: React.FC<ExperimentProps> = ({ reducedMotion }) => {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [activatedCount, setActivatedCount] = useState(0);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reducedMotion || e.pointerType === 'touch') return;
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    const maxShift = 10;
    const tx = Math.max(-maxShift, Math.min(maxShift, dx * 0.22));
    const ty = Math.max(-maxShift, Math.min(maxShift, dy * 0.22));
    gsap.to(el, { x: tx, y: ty, duration: 0.28, ease: 'power3.out', overwrite: 'auto' });
  };

  const handlePointerLeave = () => {
    const el = btnRef.current;
    if (!el) return;
    gsap.to(el, { x: 0, y: 0, duration: 0.45, ease: 'elastic.out(1, 0.5)', overwrite: 'auto' });
  };

  return (
    <div style={{ flex: 1, display: 'grid', placeItems: 'center', padding: '2rem', gap: '1.25rem' }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
        {reducedMotion ? 'REDUCED MOTION: STATIC INTERACTION' : 'HOVER WITH POINTER FOR BOUNDED ATTRACTION'}
      </div>

      <button
        ref={btnRef}
        type="button"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={() => setActivatedCount((c) => c + 1)}
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.82rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          padding: '0.9rem 1.8rem',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid var(--accent-electric)',
          backgroundColor: 'var(--bg-elevated)',
          color: 'var(--text-primary)',
          cursor: 'pointer',
        }}
      >
        Enter Threshold ({activatedCount})
      </button>
    </div>
  );
};
