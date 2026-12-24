import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Observer } from './Observer';
import { useRouteTransition } from '../../motion/routeTransitionContext';
import { assetUrl } from '../../utils/assetUrl';
import styles from '../../pages/PerspectivesPage.module.css';

gsap.registerPlugin(ScrollTrigger);

interface HorizonProps {
  chapterIndex: string;
}

export const Horizon: React.FC<HorizonProps> = ({ chapterIndex }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { suppressArrival } = useRouteTransition();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const grid = section.querySelector('[data-horizon="grid"]');
        const observer = section.querySelector('[data-horizon="observer"]');
        const eyebrow = section.querySelector('[data-horizon="eyebrow"]');
        const title = section.querySelector('[data-horizon="title"]');
        const lead = section.querySelector('[data-horizon="lead"]');

        if (!suppressArrival) {
          const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

          if (observer) {
            tl.fromTo(
              observer,
              { opacity: 0.15 },
              { opacity: 1, duration: 1.25 },
              0,
            );
          }

          if (eyebrow) {
            tl.fromTo(
              eyebrow,
              { opacity: 0, y: 8 },
              { opacity: 1, y: 0, duration: 0.65 },
              0.15,
            );
          }

          if (title) {
            tl.fromTo(
              title,
              { opacity: 0, y: 16 },
              { opacity: 1, y: 0, duration: 0.9 },
              0.28,
            );
          }

          if (lead) {
            tl.fromTo(
              lead,
              { opacity: 0, y: 12 },
              { opacity: 1, y: 0, duration: 0.75 },
              0.48,
            );
          }
        } else if (observer) {
          // Keep the Observer upright, static, and fully settled at opacity 1 during World Cross arrival.
          gsap.set(observer, { clearProps: 'opacity,transform' });
        }

        // Gentle whole-scene atmospheric release on scroll (Observer stays completely static).
        if (grid) {
          gsap.fromTo(
            grid,
            { yPercent: 0 },
            {
              yPercent: -2.2,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        }
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [suppressArrival]);

  return (
    <section
      ref={sectionRef}
      id="horizon"
      className={styles.horizonBand}
      aria-labelledby="horizon-heading"
    >
      <div className={styles.horizonGrid} data-horizon="grid">
        <div className={styles.horizonCopy} data-wc-unit="horizon-copy">
          <span className={styles.eyebrow} data-horizon="eyebrow">
            {chapterIndex} // THE HORIZON
          </span>
          <h1 id="horizon-heading" className={styles.headline} data-horizon="title">
            Perspectives
          </h1>
          <p className={styles.lead} data-horizon="lead">
            A quieter space for curiosity, uncertainty, and what remains outside the immediate frame.
          </p>
        </div>

        <Observer
          src={assetUrl('assets/perspectives/observer-horizon.webp')}
          alt="Rear-facing silhouette of The Observer contemplating the horizon"
          width={1200}
          height={900}
        />
      </div>
    </section>
  );
};
