import React, { useEffect, useRef, useState } from 'react';
import type { ExperimentProps } from '../types';

const EXHIBITS = [
  { id: 'EX-01', title: 'MONOLITH STUDY', medium: 'Architectural Plate', accent: 'var(--accent-electric)' },
  { id: 'EX-02', title: 'CRIMSON HORIZON', medium: 'Spatial Study', accent: 'var(--accent-crimson)' },
  { id: 'EX-03', title: 'SILENT ATRIUM', medium: 'Light & Shadow', accent: 'var(--accent-electric)' },
  { id: 'EX-04', title: 'VECTOR ARCHIVE', medium: 'Editorial Grid', accent: 'var(--accent-crimson)' },
  { id: 'EX-05', title: 'GLASS TERMINAL', medium: 'Surface Study', accent: 'var(--accent-electric)' },
  { id: 'EX-06', title: 'OBSIDIAN CORE', medium: 'Materiality', accent: 'var(--accent-crimson)' },
];

const STEP_DEG = 360 / EXHIBITS.length;
const RADIUS_PX = 210;

export const CylinderCarousel: React.FC<ExperimentProps> = ({
  playback,
  reducedMotion,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const dragStartX = useRef<number | null>(null);

  useEffect(() => {
    if (reducedMotion || playback !== 'playing') return;
    const id = window.setInterval(() => {
      setActiveIndex((i) => i + 1);
    }, 1400);
    return () => window.clearInterval(id);
  }, [playback, reducedMotion]);

  const normalizedIndex = ((activeIndex % EXHIBITS.length) + EXHIBITS.length) % EXHIBITS.length;
  const activeItem = EXHIBITS[normalizedIndex];

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(dx) > 24) {
      setActiveIndex((i) => i + (dx < 0 ? 1 : -1));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIndex((i) => i + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIndex((i) => i - 1);
    }
  };

  if (reducedMotion) {
    return (
      <div style={{ padding: '1.5rem', display: 'grid', gap: '0.75rem', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
        {EXHIBITS.map((item) => (
          <div
            key={item.id}
            style={{
              padding: '1rem',
              borderRadius: 'var(--radius-md)',
              border: `1px solid ${item.accent}`,
              backgroundColor: 'var(--bg-elevated)',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: item.accent }}>{item.id}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', marginTop: '0.25rem' }}>{item.title}</div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      aria-label="3D cylinder exhibition carousel. Use Left and Right arrow keys or drag to rotate."
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '1.25rem 1.5rem',
        gap: '1rem',
        outline: 'none',
        touchAction: 'pan-y',
        cursor: 'grab',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
        <span>DRAG, TAP ARROWS, OR USE LEFT / RIGHT KEYS</span>
        <span>SELECTED: {activeItem.id}</span>
      </div>

      {/* 3D Cylinder Stage */}
      <div
        style={{
          height: '240px',
          perspective: '1000px',
          display: 'grid',
          placeItems: 'center',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: '170px',
            height: '130px',
            position: 'relative',
            transformStyle: 'preserve-3d',
            transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
            transform: `translateZ(${-RADIUS_PX}px) rotateY(${-activeIndex * STEP_DEG}deg)`,
          }}
        >
          {EXHIBITS.map((item, idx) => {
            const isSelected = idx === normalizedIndex;
            return (
              <div
                key={item.id}
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 'var(--radius-md)',
                  border: `1px solid ${isSelected ? item.accent : 'var(--border-subtle)'}`,
                  backgroundColor: isSelected ? 'rgba(20, 20, 28, 0.96)' : 'rgba(14, 14, 18, 0.82)',
                  transform: `rotateY(${idx * STEP_DEG}deg) translateZ(${RADIUS_PX}px)`,
                  padding: '0.9rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  backfaceVisibility: 'hidden',
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: item.accent }}>
                  {item.id}
                </span>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', fontWeight: 600 }}>
                    {item.title}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'var(--text-muted)' }}>
                    {item.medium}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Item Readout & Prev/Next Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
        <button
          type="button"
          onClick={() => setActiveIndex((i) => i - 1)}
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            padding: '0.35rem 0.75rem',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-strong)',
            background: 'var(--bg-elevated)',
            color: 'var(--text-primary)',
            cursor: 'pointer',
          }}
        >
          Prev
        </button>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem' }}>{activeItem.title}</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-secondary)' }}>
            {activeItem.medium}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setActiveIndex((i) => i + 1)}
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            padding: '0.35rem 0.75rem',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-strong)',
            background: 'var(--bg-elevated)',
            color: 'var(--text-primary)',
            cursor: 'pointer',
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};
