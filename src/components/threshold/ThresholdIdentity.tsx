import React from 'react';
import { MagneticControl } from '../../motion/MagneticControl';
import styles from '../../pages/ThresholdPage.module.css';

interface ThresholdIdentityProps {
  onStartGuided: () => void;
  onExploreFreely: () => void;
}

export const ThresholdIdentity: React.FC<ThresholdIdentityProps> = ({
  onStartGuided,
  onExploreFreely,
}) => {
  return (
    <section className={styles.hero} data-sg-unit="threshold-hero" aria-labelledby="threshold-headline">
      <div className={styles.identityLine}>
        <span className={styles.identityName} data-beat="identity-meta">
          RUCHIT DWARA
        </span>
        <span className={styles.identityRule} data-beat="identity-rule" aria-hidden="true" />
        <span className={styles.identityTag} data-beat="identity-meta">
          THRESHOLD // 00
        </span>
      </div>

      <h1 id="threshold-headline" className={styles.headline}>
        <span className={styles.lineMask}>
          <span className={styles.lineInner} data-beat="headline-line">
            Between systems
          </span>
        </span>
        <span className={styles.lineMask}>
          <span className={styles.lineInner} data-beat="headline-line">
            and perspectives.
          </span>
        </span>
      </h1>

      <p className={styles.supporting} data-beat="supporting">
        A space exploring what I build, how I think, and the things that shape my perspective.
      </p>

      <div className={styles.entryActions} data-beat="actions">
        <MagneticControl strength={6}>
          <button type="button" className={styles.btnPrimary} onClick={onStartGuided}>
            Guided Journey
          </button>
        </MagneticControl>
        <MagneticControl strength={5}>
          <button type="button" className={styles.btnSecondary} onClick={onExploreFreely}>
            Explore Freely
          </button>
        </MagneticControl>
      </div>
    </section>
  );
};
