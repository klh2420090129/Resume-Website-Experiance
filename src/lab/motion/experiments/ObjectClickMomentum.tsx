import React, { useEffect, useRef, useState } from 'react';
import type { ExperimentProps } from '../types';

interface Body {
  id: string;
  label: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  accent: string;
}

const INITIAL_BODIES: Body[] = [
  { id: 'n1', label: '01', x: 80, y: 80, vx: 0, vy: 0, accent: 'var(--accent-electric)' },
  { id: 'n2', label: '02', x: 240, y: 90, vx: 0, vy: 0, accent: 'var(--accent-crimson)' },
  { id: 'n3', label: '03', x: 140, y: 200, vx: 0, vy: 0, accent: 'var(--accent-electric)' },
  { id: 'n4', label: '04', x: 320, y: 190, vx: 0, vy: 0, accent: 'var(--accent-crimson)' },
];

export const ObjectClickMomentum: React.FC<ExperimentProps> = ({
  resetToken,
  reducedMotion,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const bodiesRef = useRef<Body[]>(INITIAL_BODIES.map((b) => ({ ...b })));
  const [renderBodies, setRenderBodies] = useState<Body[]>(INITIAL_BODIES);
  const rafRef = useRef<number | null>(null);

  const stopLoop = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const startLoop = () => {
    if (reducedMotion || rafRef.current !== null) return;
    const step = () => {
      const stage = stageRef.current;
      const maxX = (stage?.clientWidth ?? 520) - 68;
      const maxY = (stage?.clientHeight ?? 320) - 68;
      let moving = false;

      bodiesRef.current = bodiesRef.current.map((b) => {
        let { x, y, vx, vy } = b;
        x += vx;
        y += vy;
        vx *= 0.92;
        vy *= 0.92;

        if (x < 12) {
          x = 12;
          vx = Math.abs(vx) * 0.7;
        } else if (x > maxX) {
          x = maxX;
          vx = -Math.abs(vx) * 0.7;
        }

        if (y < 12) {
          y = 12;
          vy = Math.abs(vy) * 0.7;
        } else if (y > maxY) {
          y = maxY;
          vy = -Math.abs(vy) * 0.7;
        }

        if (Math.abs(vx) > 0.15 || Math.abs(vy) > 0.15) {
          moving = true;
        } else {
          vx = 0;
          vy = 0;
        }

        return { ...b, x, y, vx, vy };
      });

      setRenderBodies([...bodiesRef.current]);
      if (moving) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = null;
      }
    };
    rafRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    stopLoop();
    bodiesRef.current = INITIAL_BODIES.map((b) => ({ ...b }));
    setRenderBodies(bodiesRef.current);
    return () => stopLoop();
  }, [resetToken]);

  const applyImpulse = (id: string, dx?: number, dy?: number) => {
    const stage = stageRef.current;
    const maxX = (stage?.clientWidth ?? 520) - 68;
    const maxY = (stage?.clientHeight ?? 320) - 68;

    bodiesRef.current = bodiesRef.current.map((b) => {
      if (b.id !== id) return b;
      const ix = dx ?? (Math.random() - 0.5) * 22;
      const iy = dy ?? (Math.random() - 0.5) * 22;
      if (reducedMotion) {
        return {
          ...b,
          x: Math.max(12, Math.min(maxX, b.x + ix * 2)),
          y: Math.max(12, Math.min(maxY, b.y + iy * 2)),
        };
      }
      return { ...b, vx: b.vx + ix, vy: b.vy + iy };
    });

    setRenderBodies([...bodiesRef.current]);
    if (!reducedMotion) startLoop();
  };

  const handleKeyDown = (id: string, e: React.KeyboardEvent<HTMLButtonElement>) => {
    const step = 10;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      applyImpulse(id, step, 0);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      applyImpulse(id, -step, 0);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      applyImpulse(id, 0, step);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      applyImpulse(id, 0, -step);
    }
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '1.5rem', gap: '1rem' }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
        CLICK OBJECTS FOR BOUNDED IMPULSE // TAB + ARROW KEYS FOR KEYBOARD CONTROL
      </div>
      <div
        ref={stageRef}
        style={{
          flex: 1,
          minHeight: '320px',
          position: 'relative',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-subtle)',
          backgroundColor: 'var(--bg-obsidian)',
          overflow: 'hidden',
        }}
      >
        {renderBodies.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => applyImpulse(b.id)}
            onKeyDown={(e) => handleKeyDown(b.id, e)}
            aria-label={`Interactive node ${b.label}`}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              transform: `translate3d(${b.x}px, ${b.y}px, 0)`,
              width: '56px',
              height: '56px',
              borderRadius: 'var(--radius-md)',
              border: `1px solid ${b.accent}`,
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              cursor: 'pointer',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            {b.label}
          </button>
        ))}
      </div>
    </div>
  );
};
