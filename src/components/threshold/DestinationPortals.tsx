import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../../pages/ThresholdPage.module.css';

export const DestinationPortals: React.FC = () => {
  return (
    <section id="destinations" className={styles.portalsSection} aria-label="Portfolio environments">
      <div className={styles.portalsHeader}>
        <span className={styles.sectionIndex}>DESTINATIONS // 01 — 02</span>
      </div>

      <div className={styles.portalsSlabs}>
        <Link to="/systems" className={`${styles.portalSlab} ${styles.portalSystems}`}>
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

        <Link to="/perspectives" className={`${styles.portalSlab} ${styles.portalPerspectives}`}>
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
