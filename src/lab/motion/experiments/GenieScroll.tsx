import React, { useEffect, useRef, useState } from 'react';
import type { ExperimentProps } from '../types';

export const GenieScroll: React.FC<ExperimentProps> = ({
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
      el.scrollTop += 2.5;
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

  if (reducedMotion) {
    return (
      <div style={{ padding: '1.5rem', display: 'grid', gap: '1rem', placeItems: 'center', height: '100%' }}>
        <div
          style={{
            padding: '1.5rem 2rem',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--accent-electric)',
            backgroundColor: 'var(--bg-elevated)',
            textAlign: 'center',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--accent-electric)' }}>
            CONVERGED MEMORY // 100%
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginTop: '0.35rem' }}>
            SYNTHESIS: FRAGMENT A + FRAGMENT B
          </div>
        </div>
      </div>
    );
  }

  const ease = 1 - Math.pow(1 - progress, 3);
  const leftX = (1 - ease) * -140;
  const rightX = (1 - ease) * 140;
  const skew = (1 - ease) * 10;
  const scale = 0.82 + ease * 0.18;
  const sourceTextOpacity = Math.max(0, 1 - ease * 1.65);
  const sourceFrameOpacity = Math.max(0, 1 - Math.max(0, (ease - 0.65) / 0.35));
  const centerGlow = Math.max(0, Math.min(1, (ease - 0.5) / 0.4));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div
        style={{
          padding: '0.65rem 1rem',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.72rem',
          color: 'var(--text-secondary)',
          borderBottom: '1px solid var(--border-subtle)',
          backgroundColor: 'var(--bg-elevated)',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <span>GENIE CONVERGENCE (NATIVE SCROLL)</span>
        <span>CONVERGENCE: {Math.round(progress * 100)}%</span>
      </div>

      <div style={{ position: 'relative', height: '360px', overflow: 'hidden' }}>
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            display: 'grid',
            placeItems: 'center',
            pointerEvents: 'none',
            background: `radial-gradient(circle at center, rgba(0, 212, 255, ${0.06 + centerGlow * 0.16}) 0%, transparent 62%)`,
          }}
        >
          {/* Left Fragment */}
          <div
            style={{
              position: 'absolute',
              width: '220px',
              height: '150px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--accent-electric)',
              backgroundColor: 'rgba(18, 18, 23, 0.86)',
              opacity: sourceFrameOpacity,
              transform: `translate3d(${leftX}px, 0, 0) skewY(${skew}deg) scale(${scale})`,
              padding: '1rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--accent-electric)', opacity: sourceTextOpacity }}>
              PERSPECTIVE // 01
            </span>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', opacity: sourceTextOpacity }}>
              OBSIDIAN ARCHIVE
            </span>
          </div>

          {/* Right Fragment */}
          <div
            style={{
              position: 'absolute',
              width: '220px',
              height: '150px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--accent-crimson)',
              backgroundColor: 'rgba(18, 18, 23, 0.86)',
              opacity: sourceFrameOpacity,
              transform: `translate3d(${rightX}px, 0, 0) skewY(${-skew}deg) scale(${scale})`,
              padding: '1rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              textAlign: 'right',
            }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--accent-crimson)', opacity: sourceTextOpacity }}>
              PERSPECTIVE // 02
            </span>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', opacity: sourceTextOpacity }}>
              CRIMSON SIGNAL
            </span>
          </div>

          {/* Converged Focal Core */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              padding: '1rem 1.5rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--accent-electric)',
              backgroundColor: 'var(--bg-obsidian)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              letterSpacing: '0.14em',
              opacity: centerGlow,
              transform: `scale(${0.92 + centerGlow * 0.08})`,
            }}
          >
            FOCAL SYNTHESIS
          </div>
        </div>

        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          tabIndex={0}
          aria-label="Genie scroll convergence track"
          style={{
            position: 'absolute',
            inset: 0,
            overflowY: 'auto',
            overscrollBehavior: 'contain',
          }}
        >
          <div style={{ height: '1200px', width: '100%' }} />
        </div>
      </div>
    </div>
  );
};
