import React, { useEffect, useRef } from 'react';
import type { ExhibitionPiece } from '../../data/perspectivesData';
import styles from '../../pages/PerspectivesPage.module.css';

interface ExhibitionLightboxProps {
  pieces: ExhibitionPiece[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (nextIndex: number) => void;
}

const LightboxDialog: React.FC<{
  pieces: ExhibitionPiece[];
  activeIndex: number;
  onClose: () => void;
  onSelectIndex: (nextIndex: number) => void;
}> = ({ pieces, activeIndex, onClose, onSelectIndex }) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const count = pieces.length;
  const piece = pieces[activeIndex];

  useEffect(() => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        onSelectIndex((activeIndex + 1) % count);
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onSelectIndex((activeIndex - 1 + count) % count);
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, count, onClose, onSelectIndex]);

  return (
    <div
      className={styles.lightboxBackdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      aria-describedby="lightbox-meta"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div ref={dialogRef} className={styles.lightboxFrame}>
        <div className={styles.lightboxHeader}>
          <div className={styles.lightboxMetaGroup} id="lightbox-meta">
            <span className={styles.lightboxPlateLabel}>{piece.plateLabel}</span>
            <span className={styles.lightboxRatio}>{piece.proportionLabel}</span>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className={styles.lightboxBtn}
            onClick={onClose}
            aria-label="Close exhibition inspection"
          >
            Close (Esc)
          </button>
        </div>

        <div key={piece.id} className={styles.lightboxMediaStage}>
          <img
            src={piece.src}
            alt={piece.alt}
            width={piece.width}
            height={piece.height}
            decoding="async"
            className={styles.lightboxImage}
          />
        </div>

        <div className={styles.lightboxFooter}>
          <div className={styles.lightboxCaptionGroup}>
            <h3 id="lightbox-title" className={styles.lightboxTitle}>
              {piece.title}
            </h3>
            {piece.caption && <p className={styles.lightboxCaption}>{piece.caption}</p>}
          </div>

          <div className={styles.lightboxControls}>
            <button
              type="button"
              className={styles.lightboxBtn}
              onClick={() => onSelectIndex((activeIndex - 1 + count) % count)}
              aria-label="Previous artwork"
            >
              ← Prev
            </button>
            <span className={styles.lightboxCounter} aria-live="polite">
              {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
            <button
              type="button"
              className={styles.lightboxBtn}
              onClick={() => onSelectIndex((activeIndex + 1) % count)}
              aria-label="Next artwork"
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ExhibitionLightbox: React.FC<ExhibitionLightboxProps> = ({
  pieces,
  activeIndex,
  onClose,
  onSelectIndex,
}) => {
  if (activeIndex === null || activeIndex < 0 || activeIndex >= pieces.length) return null;
  return (
    <LightboxDialog
      pieces={pieces}
      activeIndex={activeIndex}
      onClose={onClose}
      onSelectIndex={onSelectIndex}
    />
  );
};
