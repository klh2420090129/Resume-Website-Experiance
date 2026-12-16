import React from 'react';
import styles from '../../pages/PerspectivesPage.module.css';

interface ObserverProps {
  slotLabel?: string;
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
}

/**
 * Reusable Observer presentation anchor.
 * Remains static and contemplative; never follows the cursor, tilts, or tracks visitors.
 */
export const Observer: React.FC<ObserverProps> = ({
  slotLabel = 'OBSERVER ARTWORK SLOT // REAR SILHOUETTE',
  src,
  alt = 'Abstract silhouette of The Observer facing the horizon',
  width = 1200,
  height = 900,
}) => {
  if (src) {
    return (
      <figure className={styles.observerFigure} data-horizon="observer">
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          fetchPriority="high"
          decoding="async"
          className={styles.observerImage}
        />
      </figure>
    );
  }

  return (
    <div className={styles.observerFallback} role="img" aria-label={alt}>
      <span className={styles.observerLabel}>{slotLabel}</span>
    </div>
  );
};
