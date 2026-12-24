import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import type { ExperimentProps } from '../types';
import styles from './D61Prototypes.module.css';

/**
 * D6.1 Prototype B — Systems <-> Perspectives ("Dimensional World Cross")
 * Recedes the Systems architectural plane in 3D perspective (rotateY, scale, drift)
 * through a twilight tonal shift while an expanding horizon aperture unveils the
 * contemplative Perspectives landscape around a strictly static Observer.
 */
export const DimensionalWorldCross: React.FC<ExperimentProps> = ({
  playback,
  resetToken,
  reducedMotion,
  onPlaybackChange,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const dirRef = useRef<'forward' | 'reverse'>('forward');
  const fullBtnRef = useRef<HTMLButtonElement>(null);
  const [progress, setProgress] = useState(0);
  const [fullScreen, setFullScreen] = useState(false);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      const sysPlane = root.querySelector('[data-dw="sys-plane"]');
      const toneShift = root.querySelector('[data-dw="tone"]');
      const perspPlane = root.querySelector('[data-dw="persp-plane"]');
      const perspBg = root.querySelector('[data-dw="persp-bg"]');
      const perspCopy = root.querySelector('[data-dw="persp-copy"]');
      const seamTop = root.querySelector('[data-dw="seam-top"]');
      const seamBot = root.querySelector('[data-dw="seam-bot"]');

      gsap.set(sysPlane, {
        scale: 1,
        rotateY: 0,
        rotateX: 0,
        xPercent: 0,
        opacity: 1,
      });
      gsap.set(toneShift, { opacity: 0 });
      gsap.set(perspPlane, {
        clipPath: 'inset(50% 0% 50% 0%)',
        opacity: 1,
      });
      gsap.set(perspBg, { scale: 1.1 });
      gsap.set(perspCopy, { opacity: 0, y: 20 });
      gsap.set([seamTop, seamBot], { opacity: 0, top: '50%' });

      const tl = gsap.timeline({
        paused: true,
        onUpdate: () => setProgress(Math.round(tl.progress() * 100)),
        onComplete: () => {
          dirRef.current = 'forward';
          onPlaybackChange?.('idle');
        },
        onReverseComplete: () => {
          dirRef.current = 'forward';
          onPlaybackChange?.('idle');
        },
      });

      // Beat 1: Systems engineering plane tilts & recedes in true 3D depth; twilight shift enters
      tl.to(
        sysPlane,
        {
          scale: 0.74,
          rotateY: -18,
          rotateX: 4,
          xPercent: -12,
          opacity: 0.34,
          duration: 0.92,
          ease: 'power3.inOut',
        },
        0,
      )
        .to(toneShift, { opacity: 0.56, duration: 0.65, ease: 'power2.inOut' }, 0.08)
        // Beat 2: Crimson horizon seams ignite and part vertically locked to the exact aperture edges
        .to([seamTop, seamBot], { opacity: 0.95, duration: 0.16, ease: 'power2.out' }, 0.24)
        .to(
          perspPlane,
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.92,
            ease: 'expo.inOut',
          },
          0.28,
        )
        .to(
          seamTop,
          { top: '0%', opacity: 0, duration: 0.92, ease: 'expo.inOut' },
          0.28,
        )
        .to(
          seamBot,
          { top: '100%', opacity: 0, duration: 0.92, ease: 'expo.inOut' },
          0.28,
        )
        .to(
          perspBg,
          { scale: 1, duration: 1.05, ease: 'power2.out' },
          0.32,
        )
        // Beat 3: Contemplative title arrives after the landscape settles into stillness
        .to(
          perspCopy,
          { opacity: 1, y: 0, duration: 0.56, ease: 'power2.out' },
          0.88,
        );

      tlRef.current = tl;
    }, rootRef);

    return () => {
      tlRef.current?.kill();
      tlRef.current = null;
      ctx.revert();
    };
  }, [resetToken, reducedMotion, onPlaybackChange]);

  useEffect(() => {
    const tl = tlRef.current;
    if (!tl || reducedMotion) return;
    if (playback === 'playing') {
      if (dirRef.current === 'reverse') {
        if (tl.progress() <= 0.01) tl.progress(1);
        tl.reverse();
      } else {
        if (tl.progress() >= 0.99) tl.progress(0);
        tl.play();
      }
    } else if (playback === 'paused') {
      tl.pause();
    }
  }, [playback, reducedMotion]);

  useEffect(() => {
    if (!fullScreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFullScreen(false);
        fullBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fullScreen]);

  const handleScrub = (val: number) => {
    const tl = tlRef.current;
    if (!tl) return;
    tl.pause();
    onPlaybackChange?.('paused');
    tl.progress(val / 100);
    setProgress(val);
  };

  const handleForward = () => {
    if (reducedMotion) {
      setProgress(100);
      return;
    }
    const tl = tlRef.current;
    if (!tl) return;
    dirRef.current = 'forward';
    if (tl.progress() >= 0.99) tl.progress(0);
    onPlaybackChange?.('playing');
    tl.play();
  };

  const handleReverse = () => {
    if (reducedMotion) {
      setProgress(0);
      return;
    }
    const tl = tlRef.current;
    if (!tl) return;
    dirRef.current = 'reverse';
    if (tl.progress() <= 0.01) tl.progress(1);
    onPlaybackChange?.('playing');
    tl.reverse();
  };

  const showPerspInstant = reducedMotion && progress >= 50;

  return (
    <div
      ref={rootRef}
      className={`${styles.stageWrap} ${fullScreen ? styles.stageWrapFull : ''}`}
      data-proto="world-cross"
    >
      {fullScreen && (
        <button
          type="button"
          className={styles.fullExitHint}
          onClick={() => {
            setFullScreen(false);
            fullBtnRef.current?.focus();
          }}
        >
          Exit Fullscreen (Esc)
        </button>
      )}

      <div className={styles.viewport}>
        {reducedMotion ? (
          <div className={styles.crossStage}>
            {showPerspInstant ? (
              <div className={styles.crossPerspectivesPlane} style={{ clipPath: 'none' }}>
                <div className={styles.perspBgLayer}>
                  <div className={styles.perspMediaWrap}>
                    <img
                      src="/assets/perspectives/observer-horizon.webp"
                      alt="Anonymous rear-facing observer overlooking the twilight ridge"
                      className={styles.perspHorizonImg}
                    />
                    <div className={styles.perspMediaFade} />
                  </div>
                </div>
                <div className={styles.perspCopyOverlay} style={{ opacity: 1, transform: 'translateY(-50%)' }}>
                  <span className={styles.perspEyebrow}>01 // THE HORIZON</span>
                  <h2 className={styles.perspHeadline}>Perspectives</h2>
                  <p className={styles.perspSub}>Reduced-motion fallback: calm instant swap.</p>
                </div>
              </div>
            ) : (
              <div className={styles.crossSystemsPlane}>
                <div className={styles.systemsGridBg} />
                <div className={styles.crossSystemsDeck}>
                  <div>
                    <span className={styles.systemsEyebrow}>ENVIRONMENT // 01 — SYSTEMS HALL</span>
                    <h2 className={styles.systemsHeadline}>Building software. Understanding systems.</h2>
                  </div>
                  <div className={styles.crossPlatesStack}>
                    <div className={`${styles.crossPlate} ${styles.crossPlateWide}`}>
                      <img src="/assets/systems/form-to-flow-hero.webp" alt="Form-To-Flow" />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className={styles.crossStage}>
            {/* Outgoing Systems Hall plane rotating backward in perspective */}
            <div className={styles.crossSystemsPlane} data-dw="sys-plane">
              <div className={styles.systemsGridBg} />
              <div className={styles.crossSystemsDeck}>
                <div>
                  <span className={styles.systemsEyebrow}>ENVIRONMENT // 01 — SYSTEMS HALL</span>
                  <h2 className={styles.systemsHeadline}>
                    Building software.
                    <br />
                    Understanding systems.
                  </h2>
                  <p className={styles.systemsCopy}>
                    Electric-blue precision recedes into dimensional depth as twilight warmth opens
                    across the horizon line.
                  </p>
                </div>
                <div className={styles.crossPlatesStack}>
                  <div className={`${styles.crossPlate} ${styles.crossPlateWide}`}>
                    <img src="/assets/systems/form-to-flow-hero.webp" alt="Form-To-Flow application view" />
                  </div>
                  <div className={styles.crossPlate}>
                    <img src="/assets/systems/codeflow-cfg.webp" alt="CodeFlow CFG view" />
                  </div>
                  <div className={styles.crossPlate}>
                    <img src="/assets/systems/trustseal-authentic.webp" alt="TrustSeal verification view" />
                  </div>
                </div>
              </div>
            </div>

            {/* Atmospheric blue -> crimson twilight bridge */}
            <div className={styles.crossToneShift} data-dw="tone" aria-hidden="true" />

            {/* Incoming Perspectives world expanding vertically from the horizon line */}
            <div className={styles.crossPerspectivesPlane} data-dw="persp-plane">
              <div className={styles.perspBgLayer} data-dw="persp-bg">
                <div className={styles.perspMediaWrap}>
                  <img
                    src="/assets/perspectives/observer-horizon.webp"
                    alt="Static anonymous rear-facing observer overlooking misty valley"
                    className={styles.perspHorizonImg}
                  />
                  <div className={styles.perspMediaFade} />
                </div>
              </div>
              <div className={styles.perspCopyOverlay} data-dw="persp-copy">
                <span className={styles.perspEyebrow}>01 // THE HORIZON</span>
                <h2 className={styles.perspHeadline}>Perspectives</h2>
                <p className={styles.perspSub}>
                  A quieter space for curiosity, uncertainty, and what remains outside the immediate
                  frame.
                </p>
              </div>
            </div>

            {/* Crimson aperture horizon seams */}
            <div className={styles.horizonSeamTop} data-dw="seam-top" aria-hidden="true" />
            <div className={styles.horizonSeamBottom} data-dw="seam-bot" aria-hidden="true" />
          </div>
        )}
      </div>

      <div className={styles.protoBar}>
        <div className={styles.protoActions}>
          <button
            type="button"
            className={`${styles.protoBtn} ${styles.protoBtnCrimson}`}
            onClick={handleForward}
          >
            Enter Perspectives →
          </button>
          <button type="button" className={styles.protoBtn} onClick={handleReverse}>
            ← Return to Systems
          </button>
          <button
            ref={fullBtnRef}
            type="button"
            className={styles.protoBtn}
            onClick={() => setFullScreen((f) => !f)}
          >
            {fullScreen ? 'Exit Full' : 'Full Viewport'}
          </button>
        </div>

        <label className={styles.scrubWrap}>
          <span>POS</span>
          <input
            type="range"
            min={0}
            max={100}
            value={progress}
            onChange={(e) => handleScrub(Number(e.target.value))}
            className={styles.scrubRange}
            aria-label="Dimensional world cross progress"
            disabled={reducedMotion}
          />
          <span className={styles.scrubValue}>{progress}%</span>
        </label>
      </div>
    </div>
  );
};
