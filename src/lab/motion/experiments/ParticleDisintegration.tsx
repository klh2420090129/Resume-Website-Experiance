import React, { useEffect, useRef, useState } from 'react';
import type { ExperimentProps } from '../types';

interface Particle {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
}

type Density = 'low' | 'medium' | 'high';

export const ParticleDisintegration: React.FC<ExperimentProps> = ({
  playback,
  resetToken,
  reducedMotion,
  onPlaybackChange,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const phaseRef = useRef<'dissolve' | 'reform'>('dissolve');
  const progressRef = useRef(0);
  const [density, setDensity] = useState<Density>('medium');

  const buildParticles = (width: number, height: number, d: Density) => {
    const offscreen = document.createElement('canvas');
    offscreen.width = width;
    offscreen.height = height;
    const octx = offscreen.getContext('2d');
    if (!octx) return [];

    octx.clearRect(0, 0, width, height);
    octx.fillStyle = '#f2f2f5';
    octx.font = '700 44px Space Grotesk, Inter, sans-serif';
    octx.textAlign = 'center';
    octx.textBaseline = 'middle';
    octx.fillText('FRAGMENT // 04', width / 2, height / 2);

    const step = d === 'high' ? 3 : d === 'medium' ? 5 : 7;
    const data = octx.getImageData(0, 0, width, height).data;
    const list: Particle[] = [];

    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        const alpha = data[(y * width + x) * 4 + 3];
        if (alpha > 128) {
          const isAccent = (x + y) % 11 === 0;
          list.push({
            ox: x,
            oy: y,
            x,
            y,
            vx: (Math.random() - 0.5) * 3.2,
            vy: (Math.random() - 0.5) * 3.2 - 0.6,
            color: isAccent ? '#00d4ff' : '#f2f2f5',
          });
        }
      }
    }
    return list;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = 640;
    const height = 280;
    canvas.width = width;
    canvas.height = height;

    particlesRef.current = buildParticles(width, height, density);
    phaseRef.current = 'dissolve';
    progressRef.current = 0;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    for (const p of particlesRef.current) {
      ctx.fillStyle = p.color;
      ctx.fillRect(p.ox, p.oy, 2, 2);
    }
  }, [density, resetToken]);

  useEffect(() => {
    if (reducedMotion || playback !== 'playing') return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let rafId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const particles = particlesRef.current;

      if (phaseRef.current === 'dissolve') {
        progressRef.current += 0.015;
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x, p.y, 2, 2);
        }
        if (progressRef.current >= 1) {
          phaseRef.current = 'reform';
          progressRef.current = 0;
        }
      } else {
        progressRef.current += 0.04;
        for (const p of particles) {
          p.x += (p.ox - p.x) * 0.14;
          p.y += (p.oy - p.y) * 0.14;
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x, p.y, 2, 2);
        }
        if (progressRef.current >= 1.4) {
          onPlaybackChange?.('idle');
          return;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playback, reducedMotion, onPlaybackChange]);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '1.5rem', gap: '1rem' }}>
      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
          DENSITY:
        </span>
        {(['low', 'medium', 'high'] as Density[]).map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setDensity(d)}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              padding: '0.3rem 0.65rem',
              borderRadius: 'var(--radius-sm)',
              border: `1px solid ${density === d ? 'var(--accent-electric)' : 'var(--border-subtle)'}`,
              background: density === d ? 'var(--accent-electric-dim)' : 'var(--bg-elevated)',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              textTransform: 'uppercase',
            }}
          >
            {d}
          </button>
        ))}
      </div>

      <div
        style={{
          flex: 1,
          minHeight: '300px',
          display: 'grid',
          placeItems: 'center',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-subtle)',
          backgroundColor: 'var(--bg-obsidian)',
          overflow: 'hidden',
        }}
      >
        <canvas
          ref={canvasRef}
          style={{ maxWidth: '100%', height: 'auto', display: 'block' }}
        />
      </div>
    </div>
  );
};
