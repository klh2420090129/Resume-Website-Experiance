import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../../pages/PerspectivesPage.module.css';

interface BeyondFrameProps {
  chapterIndex: string;
}

export const BeyondFrame: React.FC<BeyondFrameProps> = ({ chapterIndex }) => {
  return (
    <section id="beyond" className={styles.beyondSection} aria-labelledby="beyond-heading">
      <div className={styles.beyondInner}>
        <span className={styles.eyebrow}>{chapterIndex} // BEYOND THE FRAME</span>
        <h2 id="beyond-heading" className={styles.beyondTitle}>
          Continue exploring at your own pace.
        </h2>
        <div className={styles.beyondActions}>
          <Link to="/" className={styles.navPill}>
            Return to Threshold
          </Link>
          <Link to="/systems" className={`${styles.navPill} ${styles.navPillSystems}`}>
            Enter Systems →
          </Link>
        </div>
      </div>
    </section>
  );
};
