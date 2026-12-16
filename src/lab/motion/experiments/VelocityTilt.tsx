import React, { useRef, useState } from 'react';
import type { ExperimentProps } from '../types';

export const VelocityTilt: React.FC<ExperimentProps> = ({ reducedMotion }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 50, py: 50 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType === 'touch') return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Math.max(-5, Math.min(5, -ny * 10)),
      ry: Math.max(-5, Math.min(5, nx * 10)),
      px: Math.round(((e.clientX - rect.left) / rect.width) * 100),
      py: Math.round(((e.clientY - rect.top) / rect.height) * 100),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, px: 50, py: 50 });

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', gap: '1rem' }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
        MOVE POINTER ACROSS THE CARD&apos;S CORNERS AND CENTRE
      </div>

      <div style={{ perspective: '800px', width: 'min(340px, 100%)' }}>
        <div
          ref={cardRef}
          tabIndex={0}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
          onBlur={resetTilt}
          aria-label="Velocity tilt exhibition plate"
          style={{
            padding: '1.75rem',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-strong)',
            backgroundColor: 'var(--bg-elevated)',
            backgroundImage: reducedMotion
              ? 'none'
              : `radial-gradient(circle at ${tilt.px}% ${tilt.py}%, rgba(0, 184, 230, 0.16), transparent 55%)`,
            transform: reducedMotion ? 'none' : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition: reducedMotion ? 'none' : 'transform 180ms ease-out',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.6rem',
          }}
        >
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--accent-electric)' }}>
            EXHIBITION PLATE // BOUNDED ±5°
          </span>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
            VELOCITY TILT
          </div>
          <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            Subtle pointer-driven tilt with automatic return to neutral.
          </p>
        </div>
      </div>

      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
        rotateX: {tilt.rx.toFixed(2)}° | rotateY: {tilt.ry.toFixed(2)}°
      </div>
    </div>
  );
};
