import React, { useEffect, useRef, useState } from 'react';
import type { ExperimentProps } from '../types';

const PANELS = [
  { id: '01', title: 'FOYER // ENTRY', accent: 'var(--accent-electric)' },
  { id: '02', title: 'ATRIUM // STRUCTURE', accent: 'var(--accent-crimson)' },
  { id: '03', title: 'GALLERY // ARCHIVE', accent: 'var(--accent-electric)' },
  { id: '04', title: 'TERMINUS // EXIT', accent: 'var(--accent-crimson)' },
];

const PANEL_SPACING = 300;
const TOTAL_TRAVEL = (PANELS.length - 1) * PANEL_SPACING;

export const PageFlythrough3D: React.FC<ExperimentProps> = ({
  playback,
  resetToken,
  reducedMotion,
  onPlaybackChange,
}) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = scrollerRef.current;
    if (el) el.scrollTop = 0;
  }, [resetToken]);

  useEffect(() => {
    if (reducedMotion || playback !== 'playing') return;
    const el = scrollerRef.current;
    if (!el) return;

    let rafId = 0;
    const step = () => {
      const maxScroll = el.scrollHeight - el.clientHeight;
      if (maxScroll <= 0) return;
      if (el.scrollTop >= maxScroll - 1) {
        onPlaybackChange?.('idle');
        return;
      }
      el.scrollTop += 3;
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [playback, reducedMotion, onPlaybackChange]);

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollTop / maxScroll)) : 0);
  };

  const handleScrub = (pct: number) => {
    const next = Math.min(1, Math.max(0, pct / 100));
    setProgress(next);
    const el = scrollerRef.current;
    if (el) {
      const maxScroll = el.scrollHeight - el.clientHeight;
      el.scrollTop = next * maxScroll;
    }
  };

  if (reducedMotion) {
    return (
      <div
        style={{
          padding: '1.5rem',
          display: 'grid',
          gap: '0.75rem',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        }}
      >
        {PANELS.map((panel) => (
          <div
            key={panel.id}
            style={{
              padding: '1.25rem',
              borderRadius: 'var(--radius-md)',
              border: `1px solid ${panel.accent}`,
              backgroundColor: 'var(--bg-elevated)',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: panel.accent }}>
              PANEL {panel.id}
            </div>
            <div style={{ fontFamily: 'var(--font-display)', marginTop: '0.35rem' }}>{panel.title}</div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Corridor HUD + Deterministic Depth Scrubber */}
      <div
        style={{
          padding: '0.65rem 1rem',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.72rem',
          color: 'var(--text-secondary)',
          borderBottom: '1px solid var(--border-subtle)',
          backgroundColor: 'var(--bg-elevated)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
        }}
      >
        <span>SCROLL CORRIDOR (NATIVE SCROLL)</span>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
          <span>DEPTH: {Math.round(progress * 100)}%</span>
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(progress * 100)}
            onChange={(e) => handleScrub(Number(e.target.value))}
            aria-label="Corridor depth scrubber"
            style={{ accentColor: 'var(--accent-electric)', cursor: 'pointer' }}
          />
        </label>
      </div>

      {/* Fixed-height persistent 3D viewport + dedicated native scroll track */}
      <div style={{ position: 'relative', height: '360px', overflow: 'hidden' }}>
        {/* Persistent 3D Stage */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            perspective: '900px',
            display: 'grid',
            placeItems: 'center',
            pointerEvents: 'none',
            background:
              'radial-gradient(circle at center, rgba(0, 212, 255, 0.1) 0%, transparent 65%)',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              transformStyle: 'preserve-3d',
              position: 'relative',
            }}
          >
            {PANELS.map((panel, index) => {
              const rawZ = progress * TOTAL_TRAVEL - index * PANEL_SPACING;
              const zOffset = Math.min(340, rawZ);
              // Receding panels fade out decisively; distant incoming panels stay visible as depth frames
              const panelOpacity =
                rawZ >= 0
                  ? Math.max(0, 1 - rawZ / 180)
                  : Math.max(0.15, 1 + rawZ / 520);
              // Keep distant panel text subtle until it approaches the focal area
              const textOpacity =
                rawZ >= 0
                  ? Math.max(0, 1 - rawZ / 130)
                  : Math.max(0, Math.min(1, 1 + rawZ / 210));
              return (
                <div
                  key={panel.id}
                  style={{
                    position: 'absolute',
                    inset: '16% 18%',
                    borderRadius: 'var(--radius-md)',
                    border: `1px solid ${panel.accent}`,
                    backgroundColor: 'rgba(18, 18, 23, 0.9)',
                    transform: `translate3d(0, 0, ${zOffset}px)`,
                    opacity: panelOpacity,
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <div style={{ textAlign: 'center', opacity: textOpacity }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: panel.accent }}>
                      CORRIDOR // {panel.id}
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginTop: '0.25rem' }}>
                      {panel.title}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dedicated Native Scroll Track */}
        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          tabIndex={0}
          aria-label="3D corridor scroll track"
          style={{
            position: 'absolute',
            inset: 0,
            overflowY: 'auto',
            overscrollBehavior: 'contain',
          }}
        >
          <div style={{ height: '1600px', width: '100%' }} />
        </div>
      </div>
    </div>
  );
};
