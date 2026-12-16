import React, { useEffect, useRef, useState } from 'react';
import type { ExperimentProps } from '../types';

const OPTIONS = ['Understand', 'Explore', 'Investigate', 'Archive'];

export const TapPillGlide: React.FC<ExperimentProps> = ({ reducedMotion }) => {
  const [selected, setSelected] = useState(0);
  const [pillStyle, setPillStyle] = useState({ left: 4, width: 100 });
  const containerRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const btn = btnRefs.current[selected];
    if (!btn) return;
    setPillStyle({ left: btn.offsetLeft, width: btn.offsetWidth });
  }, [selected]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSelected((s) => (s + 1) % OPTIONS.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSelected((s) => (s - 1 + OPTIONS.length) % OPTIONS.length);
    }
  };

  return (
    <div style={{ flex: 1, display: 'grid', placeItems: 'center', padding: '2rem', gap: '1.25rem' }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
        CLICK OR USE LEFT / RIGHT ARROW KEYS
      </div>

      <div
        ref={containerRef}
        role="tablist"
        aria-label="Depth selector"
        onKeyDown={handleKeyDown}
        style={{
          position: 'relative',
          display: 'inline-flex',
          padding: '4px',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-strong)',
          backgroundColor: 'var(--bg-obsidian)',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '4px',
            bottom: '4px',
            left: `${pillStyle.left}px`,
            width: `${pillStyle.width}px`,
            borderRadius: 'var(--radius-sm)',
            backgroundColor: 'var(--accent-crimson-dim)',
            border: '1px solid var(--accent-crimson)',
            transition: reducedMotion ? 'none' : 'left 280ms cubic-bezier(0.22, 1, 0.36, 1), width 280ms cubic-bezier(0.22, 1, 0.36, 1)',
            pointerEvents: 'none',
          }}
        />
        {OPTIONS.map((label, idx) => (
          <button
            key={label}
            ref={(el) => {
              btnRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            aria-selected={selected === idx}
            onClick={() => setSelected(idx)}
            style={{
              position: 'relative',
              zIndex: 1,
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              padding: '0.5rem 0.9rem',
              background: 'transparent',
              border: 'none',
              color: selected === idx ? 'var(--text-primary)' : 'var(--text-secondary)',
              cursor: 'pointer',
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};
