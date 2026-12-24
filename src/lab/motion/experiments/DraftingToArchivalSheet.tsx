import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import type { ExperimentProps } from '../types';
import styles from './D61Prototypes.module.css';

/**
 * D6.1 Prototype C — Systems <-> Resume ("Drafting Desk -> Archival Paper Sheet")
 * Recedes the dark Systems Hall flat onto a desk surface, collapses an electric-blue
 * datum into a slate-teal registration bar, then unfolds and lays flat a physical A4
 * archival paper sheet using perspective rotation + plotter-style clip-path reveal.
 */
export const DraftingToArchivalSheet: React.FC<ExperimentProps> = ({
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
      const sysLayer = root.querySelector('[data-rs="sys"]');
      const dimVeil = root.querySelector('[data-rs="dim"]');
      const datum = root.querySelector('[data-rs="datum"]');
      const chrome = root.querySelector('[data-rs="chrome"]');
      const sheet = root.querySelector('[data-rs="sheet"]');
      const printLine = root.querySelector('[data-rs="print-line"]');

      gsap.set(sysLayer, { scale: 1, opacity: 1, yPercent: 0 });
      gsap.set(dimVeil, { opacity: 0 });
      gsap.set(datum, { scaleX: 0, opacity: 0 });
      gsap.set(chrome, { opacity: 0, y: -12 });
      gsap.set(sheet, {
        clipPath: 'inset(0% 0% 96% 0%)',
        rotateX: 14,
        yPercent: 10,
        scale: 0.82,
        opacity: 0,
      });
      gsap.set(printLine, { top: '4%', opacity: 0 });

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

      // Beat 1: Dark Systems Hall recedes down onto the drafting desk; datum line locks
      tl.to(sysLayer, { scale: 0.88, yPercent: 4, opacity: 0.24, duration: 0.56, ease: 'power3.inOut' }, 0)
        .to(dimVeil, { opacity: 0.92, duration: 0.5, ease: 'power2.out' }, 0.04)
        .to(datum, { scaleX: 1, opacity: 1, duration: 0.36, ease: 'power3.out' }, 0.14)
        // Beat 2: Physical archival paper sheet rises flat while unfolding downward like a plotter print
        .to(sheet, { opacity: 1, duration: 0.12 }, 0.28)
        .to(printLine, { opacity: 1, duration: 0.12 }, 0.28)
        .to(
          sheet,
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.72,
            ease: 'power2.inOut',
          },
          0.3,
        )
        .to(
          printLine,
          {
            top: '100%',
            duration: 0.72,
            ease: 'power2.inOut',
          },
          0.3,
        )
        .to(
          sheet,
          {
            rotateX: 0,
            yPercent: 0,
            scale: 1,
            duration: 0.82,
            ease: 'power3.out',
          },
          0.32,
        )
        // Beat 3: Datum retracts, printhead dissipates, archival utility chrome settles above paper
        .to(datum, { opacity: 0, scaleX: 0.6, duration: 0.34, ease: 'power2.out' }, 0.88)
        .to(printLine, { opacity: 0, duration: 0.22, ease: 'power1.out' }, 0.98)
        .to(chrome, { opacity: 1, y: 0, duration: 0.36, ease: 'power2.out' }, 0.86);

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

  const showSheetInstant = reducedMotion && progress >= 50;

  return (
    <div
      ref={rootRef}
      className={`${styles.stageWrap} ${fullScreen ? styles.stageWrapFull : ''}`}
      data-proto="archival-sheet"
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
          <div className={styles.sheetStage}>
            {showSheetInstant ? (
              <div className={styles.archivalSheetWrap}>
                <div className={styles.archivalSheet}>
                  <div className={styles.sheetHeader}>
                    <div>
                      <h2 className={styles.sheetName}>Ruchit Dwara</h2>
                      <p className={styles.sheetRole}>Aspiring Cloud Solutions Engineer</p>
                    </div>
                    <div className={styles.sheetMetaRight}>
                      B.Tech CS &amp; IT · Expected Nov 2028
                      <br />
                      Sanitized Public Edition
                    </div>
                  </div>
                  <p className={styles.sheetText}>
                    Reduced-motion fallback: instant swap to archival document sheet.
                  </p>
                </div>
              </div>
            ) : (
              <div className={styles.deskSystemsLayer}>
                <div className={styles.systemsGridBg} />
                <div className={styles.crossSystemsDeck}>
                  <div>
                    <span className={styles.systemsEyebrow}>ENVIRONMENT // 01 — SYSTEMS HALL</span>
                    <h2 className={styles.systemsHeadline}>Building software. Understanding systems.</h2>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className={styles.sheetStage}>
            {/* Outgoing dark Systems Hall */}
            <div className={styles.deskSystemsLayer} data-rs="sys">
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
                    Engineering evidence recedes cleanly onto the desk as the archival A4
                    curriculum vitae unfolds for reading and print.
                  </p>
                </div>
                <div className={styles.crossPlatesStack}>
                  <div className={`${styles.crossPlate} ${styles.crossPlateWide}`}>
                    <img src="/assets/systems/form-to-flow-hero.webp" alt="Form-To-Flow plate" />
                  </div>
                  <div className={styles.crossPlate}>
                    <img src="/assets/systems/codeflow-cfg.webp" alt="CodeFlow CFG plate" />
                  </div>
                  <div className={styles.crossPlate}>
                    <img src="/assets/systems/trustseal-authentic.webp" alt="TrustSeal plate" />
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.deskDimVeil} data-rs="dim" aria-hidden="true" />
            <div className={styles.deskDatumRule} data-rs="datum" aria-hidden="true" />

            <div className={styles.resumeBackdropChrome} data-rs="chrome">
              <span>← Systems Hall &nbsp;/&nbsp; Document // 03 — Sanitized Public Edition</span>
              <span className={styles.resumeChromeBadge}>Print / Save as PDF</span>
            </div>

            {/* Incoming Archival Paper Sheet */}
            <div className={styles.archivalSheetWrap}>
              <article className={styles.archivalSheet} data-rs="sheet" aria-label="Archival resume preview">
                <div className={styles.sheetPrintLine} data-rs="print-line" aria-hidden="true" />

                <header className={styles.sheetHeader}>
                  <div>
                    <h2 className={styles.sheetName}>Ruchit Dwara</h2>
                    <p className={styles.sheetRole}>
                      Aspiring Cloud Solutions Engineer | Bridging Enterprise Technology &amp; Business
                    </p>
                  </div>
                  <div className={styles.sheetMetaRight}>
                    B.Tech CS &amp; IT · Expected Nov 2028
                    <br />
                    github.com/klh2420090129
                  </div>
                </header>

                <div className={styles.sheetSection}>
                  <div className={styles.sheetSecLabel}>01 Profile Summary</div>
                  <p className={styles.sheetText}>
                    Computer Science &amp; Information Technology undergraduate building practical
                    capability across backend engineering, cloud infrastructure foundations, and
                    structured software design.
                  </p>
                </div>

                <div className={styles.sheetSection}>
                  <div className={styles.sheetSecLabel}>03 Selected Engineering Work</div>
                  <div className={styles.sheetRows}>
                    <div className={styles.sheetRow}>
                      <span className={styles.sheetRowTitle}>Form-To-Flow</span>
                      <span className={styles.sheetRowMeta}>Collaborative · Next.js 16 / Prisma / Sharp</span>
                    </div>
                    <div className={styles.sheetRow}>
                      <span className={styles.sheetRowTitle}>CodeFlow</span>
                      <span className={styles.sheetRowMeta}>Solo · 12-Phase Compiler · 328 Tests</span>
                    </div>
                    <div className={styles.sheetRow}>
                      <span className={styles.sheetRowTitle}>TrustSeal</span>
                      <span className={styles.sheetRowMeta}>Solo · RSA-PSS &amp; X.509 · 39 Tests</span>
                    </div>
                    <div className={styles.sheetRow}>
                      <span className={styles.sheetRowTitle}>ThreeAddrGen</span>
                      <span className={styles.sheetRowMeta}>Hackathon Build · Zero-Dep Stdlib TAC</span>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        )}
      </div>

      <div className={styles.protoBar}>
        <div className={styles.protoActions}>
          <button
            type="button"
            className={`${styles.protoBtn} ${styles.protoBtnAccent}`}
            onClick={handleForward}
          >
            Open Resume Sheet →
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
            aria-label="Archival sheet transition progress"
            disabled={reducedMotion}
          />
          <span className={styles.scrubValue}>{progress}%</span>
        </label>
      </div>
    </div>
  );
};
