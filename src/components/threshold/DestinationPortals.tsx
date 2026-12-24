import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useSafeScrollReveal } from '../../motion/useScrollChoreography';
import styles from '../../pages/ThresholdPage.module.css';

export const DestinationPortals: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useSafeScrollReveal(sectionRef, {
    selector: '[data-portal-reveal]',
    y: 22,
    duration: 0.68,
    ease: 'power3.out',
    start: 'top 90%',
    clipFrom: 'inset(6% 0% 0% 0%)',
    clipTo: 'inset(0% 0% 0% 0%)',
  });

  return (
    <section
      ref={sectionRef}
      id="destinations"
      className={styles.portalsSection}
      aria-label="Portfolio environments"
    >
      <div className={styles.portalsHeader} data-portal-reveal>
        <span className={styles.sectionIndex}>DESTINATIONS // 01 — 02</span>
      </div>

      <div className={styles.portalsSlabs}>
        <Link
          to="/systems"
          data-portal-reveal
          className={`${styles.portalSlab} ${styles.portalSystems}`}
        >
          <div className={styles.portalGridTexture} aria-hidden="true" />
          <div className={styles.portalContent}>
            <div className={styles.portalMeta}>
              <span className={styles.portalCode}>01 // PROFESSIONAL</span>
              <span className={styles.portalArrow} aria-hidden="true">→</span>
            </div>
            <h2 className={styles.portalTitle}>SYSTEMS</h2>
            <p className={styles.portalDesc}>
              A professional environment exploring software, engineering, projects, technical
              capabilities and professional development.
            </p>
            <p className={styles.portalScope}>5 Case Studies · 2 Compilers · Cloud Foundations</p>
            <span className={styles.portalAction}>
              Enter Systems <span aria-hidden="true">→</span>
            </span>
          </div>
        </Link>

        <Link
          to="/perspectives"
          data-portal-reveal
          className={`${styles.portalSlab} ${styles.portalPerspectives}`}
        >
          <div className={styles.portalImageTexture} aria-hidden="true" />
          <div className={styles.portalContent}>
            <div className={styles.portalMeta}>
              <span className={styles.portalCode}>02 // PERSONAL</span>
              <span className={styles.portalArrow} aria-hidden="true">→</span>
            </div>
            <h2 className={styles.portalTitle}>PERSPECTIVES</h2>
            <p className={styles.portalDesc}>
              A personal environment exploring curiosity, ideas, observations, influences and
              selected fragments of a wider perspective.
            </p>
            <p className={styles.portalScope}>Horizon · Visual Exhibition</p>
            <span className={styles.portalAction}>
              Enter Perspectives <span aria-hidden="true">→</span>
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
};
