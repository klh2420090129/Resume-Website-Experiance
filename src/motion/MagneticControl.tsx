import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { isFinePointer, isReducedMotion } from './motionConfig';

interface MagneticControlProps {
  children: React.ReactElement;
  strength?: number;
  className?: string;
}

/**
 * Restrained, bounded pointer-attraction wrapper adapted from the MagneticButton study.
 * Active strictly on fine-pointer desktop devices when reduced motion is not requested.
 */
export const MagneticControl: React.FC<MagneticControlProps> = ({
  children,
  strength = 6,
  className,
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || !isFinePointer()) return;

    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });

    const resetTransform = () => {
      gsap.killTweensOf(el);
      gsap.set(el, { clearProps: 'transform' });
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || isReducedMotion()) return;
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      const clampedX = Math.max(-1, Math.min(1, relX));
      const clampedY = Math.max(-1, Math.min(1, relY));
      xTo(clampedX * strength);
      yTo(clampedY * (strength * 0.8));
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    const onMotionChange = () => {
      if (isReducedMotion()) resetTransform();
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    motionQuery?.addEventListener?.('change', onMotionChange);

    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      motionQuery?.removeEventListener?.('change', onMotionChange);
      gsap.set(el, { clearProps: 'transform' });
    };
  }, [strength]);

  return (
    <div
      ref={wrapperRef}
      className={className}
      style={{ display: 'inline-flex', willChange: 'transform' }}
    >
      {children}
    </div>
  );
};
