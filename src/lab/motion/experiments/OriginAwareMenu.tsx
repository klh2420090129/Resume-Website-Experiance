import React, { useEffect, useRef, useState } from 'react';
import type { ExperimentProps } from '../types';

const MENU_ITEMS = ['Threshold', 'Systems', 'Perspectives', 'Resume'];
const TRIGGERS = ['Left', 'Centre', 'Right'] as const;

export const OriginAwareMenu: React.FC<ExperimentProps> = ({ reducedMotion }) => {
  const [open, setOpen] = useState(false);
  const [origin, setOrigin] = useState('50% 0%');
  const stageRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const activeTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const firstItem = menuRef.current?.querySelector<HTMLButtonElement>('button');
    firstItem?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        activeTriggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleTriggerClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const trigger = e.currentTarget;
    const stage = stageRef.current;
    activeTriggerRef.current = trigger;

    if (stage) {
      const tRect = trigger.getBoundingClientRect();
      const sRect = stage.getBoundingClientRect();
      const ox = Math.round(tRect.left + tRect.width / 2 - sRect.left);
      const oy = Math.round(tRect.top + tRect.height / 2 - sRect.top);
      setOrigin(`${ox}px ${oy}px`);
    }

    setOpen((prev) => !prev);
  };

  return (
    <div
      ref={stageRef}
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '1.5rem',
        gap: '1rem',
        position: 'relative',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
        {TRIGGERS.map((label) => (
          <button
            key={label}
            type="button"
            aria-expanded={open}
            aria-haspopup="menu"
            onClick={handleTriggerClick}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              padding: '0.45rem 0.85rem',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--accent-electric)',
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-primary)',
              cursor: 'pointer',
            }}
          >
            {label} Trigger
          </button>
        ))}
      </div>

      <div
        ref={menuRef}
        role="menu"
        aria-hidden={!open}
        style={{
          alignSelf: 'center',
          width: 'min(260px, 100%)',
          padding: '0.6rem',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-strong)',
          backgroundColor: 'var(--bg-elevated)',
          transformOrigin: origin,
          transform: open ? 'scale(1)' : 'scale(0.15)',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transition: reducedMotion
            ? 'none'
            : 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.25rem',
        }}
      >
        {MENU_ITEMS.map((item) => (
          <button
            key={item}
            type="button"
            role="menuitem"
            tabIndex={open ? 0 : -1}
            onClick={() => {
              setOpen(false);
              activeTriggerRef.current?.focus();
            }}
            style={{
              textAlign: 'left',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              padding: '0.5rem 0.75rem',
              borderRadius: 'var(--radius-sm)',
              border: 'none',
              background: 'transparent',
              color: 'var(--text-primary)',
              cursor: 'pointer',
            }}
          >
            {item}
          </button>
        ))}
      </div>

      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)', textAlign: 'center' }}>
        TRANSFORM ORIGIN: {origin}
      </div>
    </div>
  );
};
