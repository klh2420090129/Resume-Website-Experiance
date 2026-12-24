import React from 'react';
import styles from './ArchivalSheetTransition.module.css';

interface ArchivalSheetOverlayProps {
  rootRef: React.RefObject<HTMLDivElement | null>;
  printheadLayerRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * D6.1-B3 — Production Drafting-to-Archival-Sheet layers.
 * - portalRoot (z-index: 35): dark drafting desk, receding Systems clone, dim veil,
 *   registration datum, and reverse Resume clone.
 * - printheadLayer (z-index: 37): unclipped plotter beam rendered strictly OUTSIDE
 *   the real Resume <article> sheet (z-index: 36) so its glow is never cut off.
 * Both layers sit below PersistentNav (38) and disappear under reduced-motion & @media print.
 */
export const ArchivalSheetOverlay: React.FC<ArchivalSheetOverlayProps> = ({
  rootRef,
  printheadLayerRef,
}) => {
  return (
    <>
      <div
        ref={rootRef}
        className={styles.portalRoot}
        data-archival-sheet-portal="true"
        aria-hidden="true"
      >
        <div data-as="desk" className={styles.deskSurface} />

        <div data-as="outgoing" className={styles.outgoingPlane}>
          <div data-as="main-slot" className={styles.cloneMainSlot} />
          <div data-as="subnav-slot" className={styles.cloneSubnavSlot} />
          <div data-as="frame" className={styles.slabFrame} />
        </div>

        <div data-as="dim" className={styles.deskDimVeil} />
        <div data-as="rev-slot" className={styles.reverseSlot} />
        <div data-as="datum" className={styles.datumRule} />
      </div>

      <div
        ref={printheadLayerRef}
        className={styles.printheadLayer}
        data-archival-printhead-layer="true"
        aria-hidden="true"
      >
        <div data-as="printhead" className={styles.printheadBar} />
      </div>
    </>
  );
};
