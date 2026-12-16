import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import type { ExperimentProps } from '../types';

type MaskShape = 'diagonal' | 'inset' | 'diamond' | 'circle';

export const ClipPathReveal: React.FC<ExperimentProps> = ({
  playback,
  resetToken,
  reducedMotion,
  onPlaybackChange,
}) => {
  const maskRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const playbackRef = useRef(playback);
  const onPlaybackChangeRef = useRef(onPlaybackChange);

  useEffect(() => {
    playbackRef.current = playback;
    onPlaybackChangeRef.current = onPlaybackChange;
  }, [playback, onPlaybackChange]);

  const [shape, setShape] = useState<MaskShape>('diagonal');
  const [direction, setDirection] = useState<'forward' | 'reverse'>('forward');

  const getClipBounds = (s: MaskShape) => {
    switch (s) {
      case 'circle':
        return {
          hidden: 'circle(0% at 50% 50%)',
          shown: 'circle(75% at 50% 50%)',
        };
      case 'inset':
        return {
          hidden: 'inset(48% 48% 48% 48% round 8px)',
          shown: 'inset(0% 0% 0% 0% round 8px)',
        };
      case 'diamond':
        return {
          hidden: 'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)',
          shown: 'polygon(50% -20%, 120% 50%, 50% 120%, -20% 50%)',
        };
      case 'diagonal':
      default:
        return {
          hidden: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)',
          shown: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
        };
    }
  };

  useEffect(() => {
    const el = maskRef.current;
    if (!el) return;

    const { hidden, shown } = getClipBounds(shape);
    const fromClip = direction === 'forward' ? hidden : shown;
    const toClip = direction === 'forward' ? shown : hidden;

    if (reducedMotion) {
      tweenRef.current?.kill();
      gsap.set(el, { clipPath: toClip });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(el, { clipPath: fromClip });
      tweenRef.current = gsap.to(el, {
        clipPath: toClip,
        duration: 1.25,
        ease: 'power3.inOut',
        paused: playbackRef.current !== 'playing',
        onComplete: () => onPlaybackChangeRef.current?.('idle'),
      });
    }, maskRef);

    return () => {
      tweenRef.current?.kill();
      ctx.revert();
    };
  }, [shape, direction, resetToken, reducedMotion]);

  useEffect(() => {
    const tw = tweenRef.current;
    if (!tw || reducedMotion) return;
    if (playback === 'playing') {
      if (tw.progress() === 1) tw.restart();
      else tw.play();
    } else if (playback === 'paused') {
      tw.pause();
    }
  }, [playback, reducedMotion]);

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        padding: '1.5rem',
        gap: '1rem',
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
        {(['diagonal', 'inset', 'diamond', 'circle'] as MaskShape[]).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              setShape(item);
              onPlaybackChangeRef.current?.('idle');
            }}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              padding: '0.3rem 0.65rem',
              borderRadius: 'var(--radius-sm)',
              border: `1px solid ${shape === item ? 'var(--accent-electric)' : 'var(--border-subtle)'}`,
              background: shape === item ? 'var(--accent-electric-dim)' : 'var(--bg-elevated)',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              textTransform: 'uppercase',
            }}
          >
            {item}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setDirection((d) => (d === 'forward' ? 'reverse' : 'forward'))}
          style={{
            marginLeft: 'auto',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            padding: '0.3rem 0.65rem',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--accent-crimson)',
            background: 'var(--accent-crimson-dim)',
            color: 'var(--text-primary)',
            cursor: 'pointer',
          }}
        >
          Direction: {direction.toUpperCase()}
        </button>
      </div>

      <div
        style={{
          flex: 1,
          minHeight: '320px',
          position: 'relative',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-subtle)',
          background: 'repeating-linear-gradient(45deg, #101015, #101015 12px, #14141b 12px, #14141b 24px)',
          overflow: 'hidden',
        }}
      >
        <div
          ref={maskRef}
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 25% 30%, rgba(0, 212, 255, 0.25), transparent 55%), linear-gradient(135deg, #16161f 0%, #0b0b0e 60%, rgba(220, 20, 60, 0.35) 100%)',
            display: 'grid',
            placeItems: 'center',
            padding: '2rem',
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--accent-electric)',
                letterSpacing: '0.16em',
                marginBottom: '0.5rem',
              }}
            >
              ARCHITECTURAL PLATE // 01
            </div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                fontWeight: 600,
                letterSpacing: '-0.03em',
              }}
            >
              GEOMETRIC MASK REVEAL
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
