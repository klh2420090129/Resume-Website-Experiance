import React, { useCallback, useRef, useState } from 'react';
import { EXHIBITION_PIECES } from '../../data/perspectivesData';
import { useSafeScrollReveal } from '../../motion/useScrollChoreography';
import { ExhibitionLightbox } from './ExhibitionLightbox';
import styles from '../../pages/PerspectivesPage.module.css';

interface VisualExhibitionProps {
  chapterIndex: string;
}

export const VisualExhibition: React.FC<VisualExhibitionProps> = ({ chapterIndex }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleClose = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  useSafeScrollReveal(sectionRef, {
    selector: '[data-exhibition-plate]',
    y: 22,
    duration: 0.86,
    ease: 'power2.out',
    start: 'top 88%',
    clipFrom: 'inset(7% 0% 0% 0%)',
    clipTo: 'inset(0% 0% 0% 0%)',
  });

  return (
    <section
      ref={sectionRef}
      id="exhibition"
      className={styles.section}
      aria-labelledby="exhibition-heading"
    >
      <div className={styles.sectionHeader}>
        <span className={styles.eyebrow}>{chapterIndex} // VISUAL EXHIBITION</span>
        <h2 id="exhibition-heading" className={styles.sectionTitle}>
          Visual Exhibition
        </h2>
      </div>

      <div className={styles.exhibitionGrid}>
        {EXHIBITION_PIECES.map((piece, idx) => {
          const propClass =
            piece.proportion === 'wide'
              ? styles.pieceWide
              : piece.proportion === 'tall'
                ? styles.pieceTall
                : styles.pieceLandscape;

          return (
            <button
              key={piece.id}
              type="button"
              data-exhibition-plate
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Inspect ${piece.plateLabel}: ${piece.alt}`}
              className={`${styles.exhibitionPlate} ${propClass}`}
            >
              <div className={styles.plateImageFrame}>
                <img
                  src={piece.src}
                  alt={piece.alt}
                  width={piece.width}
                  height={piece.height}
                  loading="lazy"
                  decoding="async"
                  className={styles.pieceImage}
                />
              </div>

              <div className={styles.platePlacard}>
                <div className={styles.plateMetaRow}>
                  <span className={styles.plateLabel}>{piece.plateLabel}</span>
                  <span className={styles.plateInspectHint}>Inspect →</span>
                </div>
                <div className={styles.plateSubRow}>
                  <span className={styles.plateRatio}>{piece.proportionLabel}</span>
                  {piece.caption && <span className={styles.pieceCaption}>{piece.caption}</span>}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <ExhibitionLightbox
        pieces={EXHIBITION_PIECES}
        activeIndex={lightboxIndex}
        onClose={handleClose}
        onSelectIndex={setLightboxIndex}
      />
    </section>
  );
};
