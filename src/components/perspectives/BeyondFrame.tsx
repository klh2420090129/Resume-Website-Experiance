import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useSafeScrollReveal } from '../../motion/useScrollChoreography';
import styles from '../../pages/PerspectivesPage.module.css';

interface BeyondFrameProps {
  chapterIndex: string;
}

export const BeyondFrame: React.FC<BeyondFrameProps> = ({ chapterIndex }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useSafeScrollReveal(sectionRef, {
    selector: '[data-beyond-reveal]',
    y: 14,
    duration: 0.78,
    ease: 'power2.out',
    start: 'top 90%',
  });

  return (
    <section
      ref={sectionRef}
      id="beyond"
      className={styles.beyondSection}
      aria-labelledby="beyond-heading"
    >
      <div className={styles.beyondInner} data-beyond-reveal>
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
