import React from 'react';
import styles from './WorldCrossTransition.module.css';

interface WorldCrossOverlayProps {
  rootRef: React.RefObject<HTMLDivElement | null>;
}

export const WorldCrossOverlay: React.FC<WorldCrossOverlayProps> = ({ rootRef }) => {
  return (
    <div
      ref={rootRef}
      className={styles.portalRoot}
      data-world-cross-portal="true"
      aria-hidden="true"
    >
      <div data-wc="interior" className={styles.interiorGlow} />

      <div data-wc="mask" className={styles.apertureMask}>
        <div data-wc="outgoing" className={styles.outgoingPlane}>
          <div data-wc="main-slot" className={styles.cloneMainSlot} />
          <div data-wc="subnav-slot" className={styles.cloneSubnavSlot} />
          <div data-wc="frame" className={styles.slabFrame} />
        </div>
        <div data-wc="tonal" className={styles.tonalBridge} />
      </div>

      <div data-wc="seam-top" className={styles.seamTop} />
      <div data-wc="seam-bottom" className={styles.seamBottom} />
    </div>
  );
};
