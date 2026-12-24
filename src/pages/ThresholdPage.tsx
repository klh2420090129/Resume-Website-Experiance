import React, { useCallback, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PersistentNav } from '../components/navigation/PersistentNav';
import { ThresholdIdentity } from '../components/threshold/ThresholdIdentity';
import { DestinationPortals } from '../components/threshold/DestinationPortals';
import { GuidedJourney } from '../components/threshold/GuidedJourney';
import { useRouteTransition } from '../motion/routeTransitionContext';
import { assetUrl } from '../utils/assetUrl';
import styles from './ThresholdPage.module.css';

gsap.registerPlugin(ScrollTrigger);

export const ThresholdPage: React.FC = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [guidedOpen, setGuidedOpen] = useState(false);
  const { suppressArrival } = useRouteTransition();

  const handleCloseGuided = useCallback(() => {
    setGuidedOpen(false);
  }, []);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const envImage = stage.querySelector('[data-beat="env-image"]');
        const envParallax = stage.querySelector('[data-beat="env-parallax"]');
        const envScrimScroll = stage.querySelector('[data-beat="env-scrim-scroll"]');
        const identityRule = stage.querySelector('[data-beat="identity-rule"]');
        const identityMeta = stage.querySelectorAll('[data-beat="identity-meta"]');
        const headlineLines = stage.querySelectorAll('[data-beat="headline-line"]');
        const supporting = stage.querySelector('[data-beat="supporting"]');
        const actions = stage.querySelector('[data-beat="actions"]');

        // Beat 1–5 Arrival Timeline (suppressed during Stone Gate reverse landing for zero brightness jump)
        if (!suppressArrival) {
          const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

          if (envImage) {
            tl.fromTo(
              envImage,
              { opacity: 0.45, scale: 1.035 },
              { opacity: 0.84, scale: 1, duration: 1.05, ease: 'power2.out' },
              0,
            );
          }

          if (identityRule) {
            tl.fromTo(
              identityRule,
              { scaleX: 0 },
              { scaleX: 1, duration: 0.55 },
              0.15,
            );
          }

          if (identityMeta.length > 0) {
            tl.fromTo(
              identityMeta,
              { opacity: 0, y: 6 },
              { opacity: 1, y: 0, duration: 0.45, stagger: 0.06 },
              0.2,
            );
          }

          if (headlineLines.length > 0) {
            tl.fromTo(
              headlineLines,
              { yPercent: 105 },
              { yPercent: 0, duration: 0.72, stagger: 0.1 },
              0.32,
            );
          }

          if (supporting) {
            tl.fromTo(
              supporting,
              { opacity: 0, y: 12 },
              { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
              0.55,
            );
          }

          if (actions) {
            tl.fromTo(
              actions,
              { opacity: 0, y: 10 },
              { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' },
              0.68,
            );
          }
        } else {
          // Ensure clean full-brightness resting state when arriving via the closing Stone Gate.
          if (envImage) {
            gsap.set(envImage, { clearProps: 'opacity,transform' });
          }
          gsap.set([identityRule, supporting, actions, ...Array.from(identityMeta), ...Array.from(headlineLines)].filter(Boolean), {
            clearProps: 'opacity,transform',
          });
        }

        // Scroll evolution: subtle 3% drift + bottom scrim deepening
        if (envParallax) {
          gsap.fromTo(
            envParallax,
            { yPercent: 0 },
            {
              yPercent: -3,
              ease: 'none',
              scrollTrigger: {
                trigger: stage,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        }

        if (envScrimScroll) {
          gsap.fromTo(
            envScrimScroll,
            { opacity: 0 },
            {
              opacity: 0.55,
              ease: 'none',
              scrollTrigger: {
                trigger: stage,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
        }
      }, stageRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [suppressArrival]);

  const handleExploreFreely = () => {
    const target = document.getElementById('destinations');
    target?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  return (
    <div className={styles.page}>
      <PersistentNav />
      <main>
        <div ref={stageRef} className={styles.stage}>
          <div className={styles.envBackdrop} aria-hidden="true">
            <div className={styles.envParallax} data-beat="env-parallax">
              <img
                src={assetUrl('assets/threshold/threshold-env-bg.webp')}
                alt=""
                width={1920}
                height={1080}
                fetchPriority="high"
                className={styles.envImage}
                data-beat="env-image"
              />
            </div>
            <div className={styles.envScrim} />
            <div className={styles.envScrimScroll} data-beat="env-scrim-scroll" />
          </div>

          <div className={styles.stageInner}>
            <ThresholdIdentity
              onStartGuided={() => setGuidedOpen(true)}
              onExploreFreely={handleExploreFreely}
            />
          </div>
        </div>

        <DestinationPortals />
      </main>
      <GuidedJourney open={guidedOpen} onClose={handleCloseGuided} />
    </div>
  );
};
