import React, { useCallback, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXHIBITION_PIECES } from '../../data/perspectivesData';
import { ExhibitionLightbox } from './ExhibitionLightbox';
import styles from '../../pages/PerspectivesPage.module.css';

gsap.registerPlugin(ScrollTrigger);

interface VisualExhibitionProps {
  chapterIndex: string;
}

export const VisualExhibition: React.FC<VisualExhibitionProps> = ({ chapterIndex }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleClose = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const plates = section.querySelectorAll('[data-exhibition-plate]');
        plates.forEach((plate, idx) => {
          gsap.fromTo(
            plate,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.78,
              delay: idx * 0.06,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: plate,
                start: 'top 86%',
                once: true,
              },
            },
          );
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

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
