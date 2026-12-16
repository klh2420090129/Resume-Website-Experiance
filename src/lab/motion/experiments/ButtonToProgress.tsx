import React, { useEffect, useRef, useState } from 'react';
import type { ExperimentProps } from '../types';

type TaskState = 'idle' | 'in_progress' | 'completed';

export const ButtonToProgress: React.FC<ExperimentProps> = ({ reducedMotion }) => {
  const [state, setState] = useState<TaskState>('idle');
  const [pct, setPct] = useState(0);
  const timerRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => () => clearTimer(), []);

  const handleActivate = () => {
    if (state !== 'idle') return;
    if (reducedMotion) {
      setPct(100);
      setState('completed');
      return;
    }
    setState('in_progress');
    setPct(10);
    timerRef.current = window.setInterval(() => {
      setPct((prev) => {
        if (prev >= 100) {
          clearTimer();
          setState('completed');
          return 100;
        }
        return prev + 15;
      });
    }, 180);
  };

  const handleReset = () => {
    clearTimer();
    setState('idle');
    setPct(0);
  };

  return (
    <div style={{ flex: 1, display: 'grid', placeItems: 'center', padding: '2rem', gap: '1rem' }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
        SIMULATED TASK STATE MACHINE (NO NETWORK REQUEST)
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={handleActivate}
          disabled={state !== 'idle'}
          style={{
            minWidth: '220px',
            position: 'relative',
            overflow: 'hidden',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.78rem',
            padding: '0.75rem 1.25rem',
            borderRadius: 'var(--radius-sm)',
            border: `1px solid ${state === 'completed' ? 'var(--accent-electric)' : 'var(--accent-crimson)'}`,
            backgroundColor: 'var(--bg-elevated)',
            color: 'var(--text-primary)',
            cursor: state === 'idle' ? 'pointer' : 'default',
          }}
        >
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              width: `${pct}%`,
              backgroundColor: state === 'completed' ? 'var(--accent-electric-dim)' : 'var(--accent-crimson-dim)',
              transition: reducedMotion ? 'none' : 'width 160ms linear',
            }}
          />
          <span style={{ position: 'relative', zIndex: 1 }}>
            {state === 'idle' && 'Run Simulated Task'}
            {state === 'in_progress' && `Processing… ${Math.min(100, pct)}%`}
            {state === 'completed' && 'Completed'}
          </span>
        </button>

        {state === 'completed' && (
          <button
            type="button"
            onClick={handleReset}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-strong)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-primary)',
              cursor: 'pointer',
            }}
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
};
