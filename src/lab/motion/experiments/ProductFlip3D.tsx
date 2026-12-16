import React, { useEffect, useState } from 'react';
import type { ExperimentProps } from '../types';

export const ProductFlip3D: React.FC<ExperimentProps> = ({
  playback,
  reducedMotion,
  onPlaybackChange,
}) => {
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (playback !== 'playing') return;
    const id = requestAnimationFrame(() => {
      setFlipped((f) => !f);
      onPlaybackChange?.('idle');
    });
    return () => cancelAnimationFrame(id);
  }, [playback, onPlaybackChange]);

  const toggleFlip = () => setFlipped((f) => !f);

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        gap: '1.25rem',
      }}
    >
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
        CLICK, TAP, OR PRESS ENTER / SPACE TO FLIP TICKET
      </div>

      <button
        type="button"
        onClick={toggleFlip}
        aria-pressed={flipped}
        aria-label={flipped ? 'Event ticket back, press to show front' : 'Event ticket front, press to show back'}
        style={{
          width: 'min(360px, 100%)',
          height: '220px',
          perspective: '1100px',
          background: 'transparent',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            transformStyle: 'preserve-3d',
            transition: reducedMotion ? 'none' : 'transform 680ms cubic-bezier(0.22, 1, 0.36, 1)',
            transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >
          {/* Front Face */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backfaceVisibility: 'hidden',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--accent-electric)',
              background:
                'radial-gradient(circle at 85% 20%, rgba(220, 20, 60, 0.24), transparent 50%), linear-gradient(135deg, #121218 0%, #0b0b0e 100%)',
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              color: 'var(--text-primary)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--accent-electric)' }}>
                MONOLITH SYMPOSIUM // 09
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--accent-crimson)' }}>
                ADMIT ONE
              </span>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontWeight: 600 }}>
                ARCHITECTURE OF LIGHT
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                DEC 16, 2026 // HALL B-04
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)' }}>
              <span>SERIES: OBSIDIAN</span>
              <span>FRONT</span>
            </div>
          </div>

          {/* Back Face */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--accent-crimson)',
              background: 'linear-gradient(135deg, #14141b 0%, #0b0b0e 100%)',
              padding: '1.25rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
              color: 'var(--text-primary)',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--accent-crimson)' }}>
                TICKET ID // TKT-8492-DEMO
              </span>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>
                A. VANCE (FICTIONAL)
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                SECTOR: NORTH GALLERY
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                GATE 04 // ROW C
              </div>
            </div>

            {/* Mock SVG QR Code */}
            <svg
              width="84"
              height="84"
              viewBox="0 0 21 21"
              aria-label="Mock QR code"
              style={{
                background: '#f2f2f5',
                padding: '6px',
                borderRadius: '4px',
                flexShrink: 0,
              }}
            >
              <rect x="1" y="1" width="5" height="5" fill="#0b0b0e" />
              <rect x="15" y="1" width="5" height="5" fill="#0b0b0e" />
              <rect x="1" y="15" width="5" height="5" fill="#0b0b0e" />
              <rect x="8" y="2" width="2" height="2" fill="#0b0b0e" />
              <rect x="11" y="5" width="2" height="3" fill="#0b0b0e" />
              <rect x="8" y="8" width="5" height="5" fill="#dc143c" />
              <rect x="2" y="9" width="3" height="2" fill="#0b0b0e" />
              <rect x="15" y="9" width="4" height="2" fill="#0b0b0e" />
              <rect x="9" y="15" width="3" height="4" fill="#0b0b0e" />
              <rect x="14" y="15" width="5" height="4" fill="#0b0b0e" />
            </svg>
          </div>
        </div>
      </button>
    </div>
  );
};
