import React from 'react';
import { STONE_GATE_IMAGE } from './stoneGateGeometry';
import styles from './StoneGateTransition.module.css';

interface StoneGateOverlayProps {
  rootRef: React.RefObject<HTMLDivElement | null>;
}

export const StoneGateOverlay: React.FC<StoneGateOverlayProps> = ({ rootRef }) => {
  return (
    <div
      ref={rootRef}
      className={styles.portalRoot}
      data-stone-gate-portal="true"
      aria-hidden="true"
    >
      <div data-sg="reverse-atmo" className={styles.reverseAtmosphere} />

      <div data-sg="zoom" className={styles.stoneZoomGroup}>
        <div data-sg="wall" className={styles.stoneWallLayer}>
          <div className={styles.stoneParallaxBox}>
            <img
              data-sg="wall-img"
              src={STONE_GATE_IMAGE.src}
              alt=""
              width={STONE_GATE_IMAGE.naturalWidth}
              height={STONE_GATE_IMAGE.naturalHeight}
              decoding="async"
              className={styles.stoneImg}
            />
          </div>
          <div className={styles.stoneScrim} />
        </div>

        <div data-sg="valley" className={styles.valleyPlug}>
          <div className={styles.stoneParallaxBox}>
            <img
              data-sg="valley-img"
              src={STONE_GATE_IMAGE.src}
              alt=""
              width={STONE_GATE_IMAGE.naturalWidth}
              height={STONE_GATE_IMAGE.naturalHeight}
              decoding="async"
              className={styles.stoneImg}
            />
          </div>
          <div className={styles.stoneScrim} />
        </div>

        <div data-sg="blueprint" className={styles.blueprintPlug} />
        <div data-sg="glow" className={styles.archGlow} />

        <div data-sg="reticle" className={styles.reticle}>
          <div className={styles.reticleBorder} />
          <span data-sg="reticle-tag" className={styles.reticleTag} />
          <span className={`${styles.corner} ${styles.cTL}`} />
          <span className={`${styles.corner} ${styles.cTR}`} />
          <span className={`${styles.corner} ${styles.cBL}`} />
          <span className={`${styles.corner} ${styles.cBR}`} />
        </div>
      </div>

      <div data-sg="echo" className={styles.identityEcho}>
        <div className={styles.identityInner}>
          <div className={`${styles.identityStack} ${styles.heroGap}`}>
            <div className={styles.echoMeta}>
              <span className={styles.echoName}>RUCHIT DWARA</span>
              <span className={styles.echoRule} />
              <span className={styles.echoTag}>THRESHOLD // 00</span>
            </div>
            <p className={styles.echoHeadline}>
              Between systems
              <br />
              and perspectives.
            </p>
            <p className={styles.echoSub}>
              A space exploring what I build, how I think, and the things that shape my perspective.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
