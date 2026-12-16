import React, { useRef, useState } from 'react';
import type { ExperimentProps } from '../types';

export const LiquidCursorReveal: React.FC<ExperimentProps> = ({
  reducedMotion,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState({ x: 50, y: 50, active: false });
  const [revealed, setRevealed] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || revealed) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y, active: true });
  };

  const maskStyle = revealed
    ? 'circle(150% at 50% 50%)'
    : pointer.active && !reducedMotion
      ? `circle(110px at ${pointer.x}% ${pointer.y}%)`
      : 'circle(0px at 50% 50%)';

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '1.5rem', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
          {reducedMotion ? 'REDUCED MOTION: STATIC TOGGLE' : 'MOVE POINTER OR TAP TO REVEAL'}
        </span>
        <button
          type="button"
          onClick={() => setRevealed((r) => !r)}
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            padding: '0.35rem 0.75rem',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--accent-electric)',
            background: revealed ? 'var(--accent-electric-dim)' : 'var(--bg-elevated)',
            color: 'var(--text-primary)',
            cursor: 'pointer',
          }}
        >
          {revealed ? 'Hide Alternate Layer' : 'Touch / Static Reveal'}
        </button>
      </div>

      <div
        ref={containerRef}
        onPointerDown={handlePointerMove}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setPointer((p) => ({ ...p, active: false }))}
        onClick={() => {
          if (reducedMotion) setRevealed((r) => !r);
        }}
        style={{
          flex: 1,
          minHeight: '320px',
          position: 'relative',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-subtle)',
          overflow: 'hidden',
          touchAction: 'none',
          cursor: reducedMotion ? 'pointer' : 'crosshair',
        }}
      >
        {/* Base Layer */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(135deg, #0b0b0e 0%, #15151d 100%)',
            display: 'grid',
            placeItems: 'center',
            padding: '2rem',
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              BASE LAYER // MONOLITH
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', marginTop: '0.35rem' }}>
              SURFACE STRUCTURE
            </div>
          </div>
        </div>

        {/* Alternate Layer */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 30% 30%, rgba(220, 20, 60, 0.35), transparent 60%), linear-gradient(135deg, #09131a 0%, #101018 100%)',
            display: 'grid',
            placeItems: 'center',
            padding: '2rem',
            clipPath: maskStyle,
            transition: reducedMotion ? 'none' : 'clip-path 160ms ease-out',
            pointerEvents: 'none',
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent-electric)' }}>
              ALTERNATE LAYER // WIREFRAME
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', marginTop: '0.35rem', color: '#fff' }}>
              UNDERLYING SYSTEM
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
