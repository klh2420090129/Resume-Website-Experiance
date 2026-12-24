import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import type { ExperimentProps } from '../types';
import styles from './D61Prototypes.module.css';

/**
 * D6.1 Prototype A — Threshold -> Systems ("Passing Through the Stone Gate")
 * Scales the real Stone Gate artwork around its measured inner arch opening (72.5% 51%)
 * while expanding a clip-path architectural aperture directly into the Systems Hall.
 */
export const GateAperturePortal: React.FC<ExperimentProps> = ({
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
      const stoneLayer = root.querySelector('[data-ga="stone"]');
      const identity = root.querySelector('[data-ga="identity"]');
      const reticle = root.querySelector('[data-ga="reticle"]');
      const archGlow = root.querySelector('[data-ga="glow"]');
      const systemsLayer = root.querySelector('[data-ga="systems"]');
      const portalFrame = root.querySelector('[data-ga="frame"]');
      const sysItems = root.querySelectorAll('[data-ga="sys-item"]');

      // Reset deterministic baseline
      gsap.set(stoneLayer, { scale: 1, opacity: 1, visibility: 'visible' });
      gsap.set(identity, { x: 0, opacity: 1, scale: 1 });
      gsap.set(reticle, { opacity: 0.35, scale: 1.06 });
      gsap.set(archGlow, { opacity: 0, scale: 0.96 });
      gsap.set(systemsLayer, {
        clipPath: 'inset(26% 17% 25% 62%)',
        scale: 0.72,
        opacity: 0,
      });
      gsap.set(portalFrame, {
        clipPath: 'inset(26% 17% 25% 62%)',
        opacity: 0,
      });
      gsap.set(sysItems, { opacity: 0.9, y: 12 });

      const tl = gsap.timeline({
        paused: true,
        onUpdate: () => {
          setProgress(Math.round(tl.progress() * 100));
        },
        onComplete: () => {
          dirRef.current = 'forward';
          onPlaybackChange?.('idle');
        },
        onReverseComplete: () => {
          dirRef.current = 'forward';
          onPlaybackChange?.('idle');
        },
      });

      // Beat 1: Reticle locks onto the actual stone opening; Systems Hall ignites inside the arch window
      tl.to(reticle, { opacity: 1, scale: 1, duration: 0.34, ease: 'power3.out' }, 0)
        .to(archGlow, { opacity: 0.9, scale: 1.02, duration: 0.34, ease: 'power2.out' }, 0.04)
        .to(systemsLayer, { opacity: 0.94, duration: 0.28, ease: 'power2.out' }, 0.08)
        .to(portalFrame, { opacity: 0.95, duration: 0.24, ease: 'power2.out' }, 0.08)
        .to(identity, { x: -46, scale: 0.95, opacity: 0, duration: 0.4, ease: 'power2.in' }, 0.04)
        // Beat 2: Camera pushes straight through the stone opening while the portal expands cleanly on top
        .to(
          stoneLayer,
          { scale: 4.8, opacity: 0.18, duration: 0.95, ease: 'power3.inOut' },
          0.26,
        )
        .to(
          reticle,
          { scale: 3.9, opacity: 0, duration: 0.7, ease: 'power3.in' },
          0.28,
        )
        .to(archGlow, { opacity: 0, scale: 2.8, duration: 0.62, ease: 'power2.in' }, 0.32)
        // Aperture opens unobstructed from exact stone arch bounds to full viewport
        .to(
          systemsLayer,
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            opacity: 1,
            duration: 0.88,
            ease: 'power3.inOut',
          },
          0.28,
        )
        .to(
          portalFrame,
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 0,
            duration: 0.84,
            ease: 'power3.inOut',
          },
          0.32,
        )
        // Beat 3: Systems Hall content settles crisp into drafting alignment
        .to(
          sysItems,
          {
            opacity: 1,
            y: 0,
            duration: 0.56,
            stagger: 0.05,
            ease: 'power3.out',
          },
          0.42,
        )
        .set(stoneLayer, { visibility: 'hidden', opacity: 0 }, 1.24);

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

  const handlePlayForward = () => {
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

  const handlePlayReverse = () => {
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

  const showDestinationInstant = reducedMotion && progress >= 50;

  return (
    <div
      ref={rootRef}
      className={`${styles.stageWrap} ${fullScreen ? styles.stageWrapFull : ''}`}
      data-proto="gate-aperture"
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
          <div className={styles.gateScene}>
            {showDestinationInstant ? (
              <div className={styles.systemsWorldLayer} style={{ clipPath: 'none', transform: 'none' }}>
                <div className={styles.systemsGridBg} />
                <div className={styles.systemsInner}>
                  <div>
                    <span className={styles.systemsEyebrow}>ENVIRONMENT // 01 — SYSTEMS HALL</span>
                    <h2 className={styles.systemsHeadline}>Building software. Understanding systems.</h2>
                    <p className={styles.systemsCopy}>
                      Reduced-motion fallback: instant swap to Systems Hall with zero zoom or aperture sweep.
                    </p>
                  </div>
                  <div className={styles.systemsMediaPlate}>
                    <img src="/assets/systems/form-to-flow-hero.webp" alt="Form-To-Flow flagship interface" />
                  </div>
                </div>
              </div>
            ) : (
              <div className={styles.stoneGateLayer}>
                <img
                  src="/assets/threshold/threshold-env-bg.webp"
                  alt="The Stone Gate threshold environment"
                  className={styles.stoneBgImg}
                />
                <div className={styles.stoneScrim} />
                <div className={styles.thresholdIdentity}>
                  <div className={styles.thresholdMeta}>
                    RUCHIT DWARA — <span className={styles.thresholdMetaAccent}>THRESHOLD // 00</span>
                  </div>
                  <h2 className={styles.thresholdHeadline}>Between systems and perspectives.</h2>
                  <p className={styles.thresholdSub}>
                    Reduced-motion mode active. Click &ldquo;Forward&rdquo; or &ldquo;Reverse&rdquo; to swap cleanly.
                  </p>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className={styles.gateScene}>
            {/* Destination world visible inside the opening and expanding outward */}
            <div className={styles.systemsWorldLayer} data-ga="systems">
              <div className={styles.systemsGridBg} />
              <div className={styles.systemsInner}>
                <div>
                  <span className={styles.systemsEyebrow} data-ga="sys-item">
                    ENVIRONMENT // 01 — SYSTEMS HALL
                  </span>
                  <h2 className={styles.systemsHeadline} data-ga="sys-item">
                    Building software.
                    <br />
                    Understanding systems.
                  </h2>
                  <p className={styles.systemsCopy} data-ga="sys-item">
                    Stepping through the Stone Gate lands inside an architectural engineering bay —
                    electric-blue drafting coordinates, real verified project evidence, and clear
                    structural hierarchy.
                  </p>
                  <div className={styles.systemsMiniLedger} data-ga="sys-item">
                    <div>
                      <strong>05</strong>
                      Case Studies
                    </div>
                    <div>
                      <strong>02</strong>
                      Compilers
                    </div>
                    <div>
                      <strong>328</strong>
                      CodeFlow Tests
                    </div>
                  </div>
                </div>
                <div className={styles.systemsMediaPlate} data-ga="sys-item">
                  <img
                    src="/assets/systems/form-to-flow-hero.webp"
                    alt="Form-To-Flow flagship interface inside Systems Hall"
                  />
                  <div className={styles.plateBar}>
                    <span>02 // Form-To-Flow</span>
                    <span>Team of 03</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Expanding aperture border seam */}
            <div className={styles.portalFrame} data-ga="frame" aria-hidden="true" />

            {/* Threshold Stone Gate layer zooming past the viewer */}
            <div className={styles.stoneGateLayer} data-ga="stone">
              <img
                src="/assets/threshold/threshold-env-bg.webp"
                alt="Monumental stone gateway overlooking mountain valley"
                className={styles.stoneBgImg}
              />
              <div className={styles.stoneScrim} />
            </div>

            {/* Volumetric glow + surveyor reticle locked to the stone opening */}
            <div className={styles.archGlowPortal} data-ga="glow" aria-hidden="true" />
            <div className={styles.archReticle} data-ga="reticle" aria-hidden="true">
              <span className={styles.reticleLabel}>GATE // → SYSTEMS</span>
              <span className={`${styles.reticleCorner} ${styles.rcTL}`} />
              <span className={`${styles.reticleCorner} ${styles.rcTR}`} />
              <span className={`${styles.reticleCorner} ${styles.rcBL}`} />
              <span className={`${styles.reticleCorner} ${styles.rcBR}`} />
            </div>

            {/* Threshold identity copy receding left as visitor enters the gate */}
            <div className={styles.thresholdIdentity} data-ga="identity">
              <div className={styles.thresholdMeta}>
                RUCHIT DWARA — <span className={styles.thresholdMetaAccent}>THRESHOLD // 00</span>
              </div>
              <h2 className={styles.thresholdHeadline}>
                Between systems
                <br />
                and perspectives.
              </h2>
              <p className={styles.thresholdSub}>
                A space exploring what I build, how I think, and the things that shape my
                perspective.
              </p>
              <div className={styles.thresholdCtas}>
                <span className={styles.mockBtnCrimson}>Guided Journey</span>
                <span className={styles.mockBtnGhost}>Enter Systems →</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className={styles.protoBar}>
        <div className={styles.protoActions}>
          <button
            type="button"
            className={`${styles.protoBtn} ${styles.protoBtnAccent}`}
            onClick={handlePlayForward}
          >
            Enter Systems →
          </button>
          <button type="button" className={styles.protoBtn} onClick={handlePlayReverse}>
            ← Return to Gate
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
            aria-label="Gate aperture transition progress"
            disabled={reducedMotion}
          />
          <span className={styles.scrubValue}>{progress}%</span>
        </label>
      </div>
    </div>
  );
};
