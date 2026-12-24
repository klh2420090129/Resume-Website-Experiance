import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface RevealOptions {
  selector: string;
  y?: number;
  x?: number;
  duration?: number;
  ease?: string;
  start?: string;
  clipFrom?: string;
  clipTo?: string;
  stagger?: number;
  thresholdRatio?: number;
}

/**
 * POP-safe and hash-safe scroll reveal helper.
 * Elements already inside or above the viewport on mount remain immediately visible (opacity: 1),
 * preventing trapped invisible blocks during Back/Forward restoration or anchor jumps.
 */
export function useSafeScrollReveal(
  scopeRef: RefObject<HTMLElement | null>,
  options: RevealOptions,
): void {
  const {
    selector,
    y = 16,
    x = 0,
    duration = 0.62,
    ease = 'power3.out',
    start = 'top 88%',
    clipFrom,
    clipTo,
    thresholdRatio = 0.96,
  } = options;

  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const targets = Array.from(scope.querySelectorAll<HTMLElement>(selector));
        const cutoff = window.innerHeight * thresholdRatio;

        targets.forEach((el) => {
          if (
            el.hasAttribute('data-sg-suppressed') ||
            el.hasAttribute('data-wc-suppressed') ||
            el.hasAttribute('data-as-suppressed')
          ) {
            return;
          }
          const rect = el.getBoundingClientRect();
          // Already visible or scrolled past on mount / POP / hash jump -> keep fully revealed.
          if (rect.top <= cutoff) {
            gsap.set(el, { clearProps: 'opacity,transform,clipPath' });
            return;
          }

          const fromVars: gsap.TweenVars = { opacity: 0, y, x };
          const toVars: gsap.TweenVars = {
            opacity: 1,
            y: 0,
            x: 0,
            duration,
            ease,
            clearProps: 'transform,clipPath',
            scrollTrigger: {
              trigger: el,
              start,
              once: true,
            },
          };

          if (clipFrom && clipTo) {
            fromVars.clipPath = clipFrom;
            toVars.clipPath = clipTo;
          }

          gsap.fromTo(el, fromVars, toVars);
        });
      }, scopeRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [scopeRef, selector, y, x, duration, ease, start, clipFrom, clipTo, thresholdRatio]);
}
