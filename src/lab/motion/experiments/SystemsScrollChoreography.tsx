import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import type { ExperimentProps } from '../types';
import styles from './D61Prototypes.module.css';

function clamp(v: number, min = 0, max = 1): number {
  return Math.max(min, Math.min(max, v));
}

function range(p: number, start: number, end: number): number {
  return clamp((p - start) / (end - start));
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * D6.1 Prototype D — Systems Scroll Sequence ("The Assembling Hall")
 * 100% native visitor-controlled scroll driving 4 choreographed architectural acts:
 *  Act I   (0-25%):  Blueprint axes & headline lock into coordinate frame.
 *  Act II  (25-54%): Layered Form-To-Flow evidence plates assemble in perspective.
 *  Act III (54-80%): Live simplified SVG system schematic draws paths via strokeDashoffset.
 *  Act IV  (80-100%): Opposing aperture reveal of sibling dossiers (CodeFlow & TrustSeal).
 */
export const SystemsScrollChoreography: React.FC<ExperimentProps> = ({
  playback,
  resetToken,
  reducedMotion,
  onPlaybackChange,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const fullBtnRef = useRef<HTMLButtonElement>(null);
  const autoScrollRef = useRef<gsap.core.Tween | null>(null);
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);
  const [fullScreen, setFullScreen] = useState(false);

  const applyProgress = useCallback((p: number) => {
    const sticky = stickyRef.current;
    if (!sticky) return;

    // HUD
    const fill = sticky.querySelector<HTMLElement>('[data-sc="hud-fill"]');
    if (fill) fill.style.transform = `scaleX(${p})`;

    const actLabel = sticky.querySelector<HTMLElement>('[data-sc="act-label"]');
    if (actLabel) {
      if (p < 0.26) actLabel.textContent = 'ACT I // 01 — BLUEPRINT DATUM';
      else if (p < 0.56) actLabel.textContent = 'ACT II // 02 — EVIDENCE ASSEMBLY';
      else if (p < 0.81) actLabel.textContent = 'ACT III // 03 — SCHEMATIC TRACE';
      else actLabel.textContent = 'ACT IV // 04 — SIBLING EXHIBITIONS';
    }

    // Act I: Coordinate axes & intro headline (0.00 -> 0.29)
    const a1In = easeOutCubic(range(p, 0.0, 0.14));
    const a1Out = easeOutCubic(range(p, 0.2, 0.29));
    const a1 = sticky.querySelector<HTMLElement>('[data-sc="act1"]');
    if (a1) {
      a1.style.opacity = String(1 - a1Out);
      a1.style.transform = `translate3d(0, ${-a1Out * 34}px, 0)`;
    }
    sticky.querySelectorAll<HTMLElement>('[data-sc="axis-h"]').forEach((el) => {
      el.style.transform = `scaleX(${0.2 + 0.8 * a1In})`;
    });
    sticky.querySelectorAll<HTMLElement>('[data-sc="axis-v"]').forEach((el) => {
      el.style.transform = `scaleY(${0.18 + 0.82 * a1In})`;
    });
    const a1Text = sticky.querySelector<HTMLElement>('[data-sc="act1-copy"]');
    if (a1Text) {
      const textIn = easeOutCubic(range(p, 0.0, 0.14));
      a1Text.style.opacity = String(0.92 + 0.08 * textIn);
      a1Text.style.transform = `translate3d(0, ${(1 - textIn) * 10}px, 0)`;
    }

    // Act II: Layered Form-To-Flow assembly in perspective (0.24 -> 0.58)
    const a2In = easeOutCubic(range(p, 0.24, 0.42));
    const a2Out = easeOutCubic(range(p, 0.5, 0.58));
    const a2 = sticky.querySelector<HTMLElement>('[data-sc="act2"]');
    if (a2) {
      a2.style.opacity = String(a2In * (1 - a2Out));
    }
    const heroPlate = sticky.querySelector<HTMLElement>('[data-sc="plate-hero"]');
    if (heroPlate) {
      const rotX = (1 - a2In) * 14 - a2Out * 8;
      const ty = (1 - a2In) * 44 - a2Out * 36;
      const sc = 0.86 + 0.14 * a2In - 0.08 * a2Out;
      heroPlate.style.transform = `perspective(1100px) translate3d(0, ${ty}px, 0) rotateX(${rotX}deg) scale(${sc})`;
    }
    const sideL = sticky.querySelector<HTMLElement>('[data-sc="plate-left"]');
    if (sideL) {
      const sIn = easeOutCubic(range(p, 0.3, 0.46));
      sideL.style.clipPath = `inset(0% ${(1 - sIn) * 100}% 0% 0%)`;
      sideL.style.transform = `translate3d(${(1 - sIn) * -28 - a2Out * 20}px, 0, 0)`;
    }
    const sideR = sticky.querySelector<HTMLElement>('[data-sc="plate-right"]');
    if (sideR) {
      const sIn = easeOutCubic(range(p, 0.32, 0.48));
      sideR.style.clipPath = `inset(0% 0% 0% ${(1 - sIn) * 100}%)`;
      sideR.style.transform = `translate3d(${(1 - sIn) * 28 + a2Out * 20}px, 0, 0)`;
    }

    // Act III: Live technical SVG schematic drawing (0.54 -> 0.82)
    const a3In = easeOutCubic(range(p, 0.54, 0.62));
    const a3Out = easeOutCubic(range(p, 0.75, 0.82));
    const a3 = sticky.querySelector<HTMLElement>('[data-sc="act3"]');
    if (a3) {
      a3.style.opacity = String(a3In * (1 - a3Out));
      a3.style.transform = `translate3d(0, ${(1 - a3In) * 26 - a3Out * 28}px, 0) scale(${0.96 + 0.04 * a3In})`;
    }
    const path1 = sticky.querySelector<SVGPathElement>('[data-sc="wire-1"]');
    const path2 = sticky.querySelector<SVGPathElement>('[data-sc="wire-2"]');
    const path3 = sticky.querySelector<SVGPathElement>('[data-sc="wire-3"]');
    [
      [path1, 0.57, 0.64],
      [path2, 0.62, 0.69],
      [path3, 0.67, 0.74],
    ].forEach(([el, s, e]) => {
      const svgEl = el as SVGPathElement | null;
      if (!svgEl) return;
      const len = typeof svgEl.getTotalLength === 'function' ? svgEl.getTotalLength() : 56;
      const draw = easeOutCubic(range(p, s as number, e as number));
      svgEl.style.strokeDasharray = String(len);
      svgEl.style.strokeDashoffset = String(len * (1 - draw));
    });
    sticky.querySelectorAll<SVGGElement>('[data-sc^="node-"]').forEach((node, idx) => {
      const nIn = easeOutCubic(range(p, 0.55 + idx * 0.045, 0.62 + idx * 0.045));
      node.style.opacity = String(0.2 + 0.8 * nIn);
      node.style.transform = `translateY(${(1 - nIn) * 10}px)`;
    });

    // Act IV: Opposing aperture sibling exhibition reveal (0.78 -> 1.00)
    const a4In = easeOutCubic(range(p, 0.78, 0.94));
    const a4 = sticky.querySelector<HTMLElement>('[data-sc="act4"]');
    if (a4) {
      a4.style.opacity = String(clamp(range(p, 0.78, 0.85)));
    }
    const sibL = sticky.querySelector<HTMLElement>('[data-sc="sib-left"]');
    if (sibL) {
      sibL.style.clipPath = `inset(0% ${(1 - a4In) * 52}% 0% 0%)`;
      sibL.style.transform = `translate3d(${(1 - a4In) * -22}px, 0, 0)`;
    }
    const sibR = sticky.querySelector<HTMLElement>('[data-sc="sib-right"]');
    if (sibR) {
      sibR.style.clipPath = `inset(0% 0% 0% ${(1 - a4In) * 52}%)`;
      sibR.style.transform = `translate3d(${(1 - a4In) * 22}px, 0, 0)`;
    }
  }, []);

  useLayoutEffect(() => {
    if (reducedMotion) return;
    const track = trackRef.current;
    const spacer = spacerRef.current;
    const sticky = stickyRef.current;
    if (!track || !spacer || !sticky) return;

    const syncSizes = () => {
      const h = Math.max(track.clientHeight, 420);
      sticky.style.height = `${h}px`;
      spacer.style.height = `${Math.round(h * 3.6)}px`;
      const maxScroll = Math.max(1, track.scrollHeight - track.clientHeight);
      const targetP = progressRef.current;
      if (Math.abs(track.scrollTop - targetP * maxScroll) > 4) {
        track.scrollTop = targetP * maxScroll;
      }
      applyProgress(targetP);
    };

    syncSizes();
    const ro = new ResizeObserver(syncSizes);
    ro.observe(track);

    const onScroll = () => {
      const maxScroll = Math.max(1, track.scrollHeight - track.clientHeight);
      const p = clamp(track.scrollTop / maxScroll);
      progressRef.current = p;
      setProgress(Math.round(p * 100));
      applyProgress(p);
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      ro.disconnect();
      track.removeEventListener('scroll', onScroll);
      autoScrollRef.current?.kill();
      autoScrollRef.current = null;
    };
  }, [applyProgress, reducedMotion, resetToken, fullScreen]);

  useEffect(() => {
    if (reducedMotion) return;
    const track = trackRef.current;
    if (!track) return;
    if (resetToken > 0 && playback === 'idle') {
      autoScrollRef.current?.kill();
      progressRef.current = 0;
      track.scrollTop = 0;
      applyProgress(0);
    }
  }, [resetToken, playback, reducedMotion, applyProgress]);

  useEffect(() => {
    if (reducedMotion) return;
    const track = trackRef.current;
    if (!track) return;
    if (playback === 'playing') {
      const maxScroll = Math.max(1, track.scrollHeight - track.clientHeight);
      if (track.scrollTop >= maxScroll - 2) track.scrollTop = 0;
      const remain = 1 - track.scrollTop / maxScroll;
      autoScrollRef.current?.kill();
      autoScrollRef.current = gsap.to(track, {
        scrollTop: maxScroll,
        duration: Math.max(1.2, 4.6 * remain),
        ease: 'none',
        onComplete: () => onPlaybackChange?.('idle'),
      });
    } else if (playback === 'paused') {
      autoScrollRef.current?.kill();
      autoScrollRef.current = null;
    }
  }, [playback, reducedMotion, onPlaybackChange]);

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

  const jumpToPercent = (pct: number) => {
    const track = trackRef.current;
    if (!track) return;
    autoScrollRef.current?.kill();
    onPlaybackChange?.('paused');
    const p = clamp(pct / 100);
    progressRef.current = p;
    const maxScroll = Math.max(1, track.scrollHeight - track.clientHeight);
    track.scrollTop = p * maxScroll;
    setProgress(pct);
    applyProgress(p);
  };

  return (
    <div
      ref={rootRef}
      className={`${styles.stageWrap} ${fullScreen ? styles.stageWrapFull : ''}`}
      data-proto="systems-scroll"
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

      {reducedMotion ? (
        <div className={styles.rmStack}>
          <div className={styles.rmCard}>
            <span className={styles.systemsEyebrow}>ACT I — BLUEPRINT DATUM</span>
            <h2 className={styles.systemsHeadline}>Building software. Understanding systems.</h2>
            <p className={styles.systemsCopy}>
              Reduced-motion mode renders all four architectural acts stacked statically for calm reading.
            </p>
          </div>
          <div className={styles.rmCard}>
            <span className={styles.systemsEyebrow}>ACT II — EVIDENCE ASSEMBLY</span>
            <div className={styles.actFourGrid}>
              <div className={styles.actFourPlate}>
                <img src="/assets/systems/form-to-flow-hero.webp" alt="Form-To-Flow hero" />
                <p className={styles.actFourSub}>Form-To-Flow Primary View</p>
              </div>
              <div className={styles.actFourPlate}>
                <img src="/assets/systems/form-to-flow-scanner.webp" alt="QR check-in scanner" />
                <p className={styles.actFourSub}>QR Check-In Scanner</p>
              </div>
            </div>
          </div>
          <div className={styles.rmCard}>
            <span className={styles.systemsEyebrow}>ACT III &amp; IV — SIBLING EXHIBITIONS</span>
            <div className={styles.actFourGrid}>
              <div className={styles.actFourPlate}>
                <img src="/assets/systems/codeflow-cfg.webp" alt="CodeFlow CFG" />
                <h3 className={styles.actFourTitle}>CodeFlow</h3>
              </div>
              <div className={styles.actFourPlate}>
                <img src="/assets/systems/trustseal-authentic.webp" alt="TrustSeal verification" />
                <h3 className={styles.actFourTitle}>TrustSeal</h3>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className={styles.scrollProtoRoot}>
          <div ref={trackRef} className={styles.scrollTrack} aria-label="Systems scroll choreography track">
            <div ref={spacerRef} className={styles.scrollSpacer}>
              <div ref={stickyRef} className={styles.scrollSticky}>
                <div className={styles.systemsGridBg} />

                <div
                  className={styles.scrollHud}
                  style={fullScreen ? { paddingRight: '10.6rem' } : undefined}
                >
                  <span data-sc="act-label">ACT I // 01 — BLUEPRINT DATUM</span>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <span>SCROLL {progress}%</span>
                    <div className={styles.scrollHudBar}>
                      <div className={styles.scrollHudFill} data-sc="hud-fill" />
                    </div>
                  </div>
                </div>

                {/* Act I: Architectural Datum & Headline */}
                <div className={styles.actLayer} data-sc="act1">
                  <div className={styles.actOneGrid} aria-hidden="true">
                    <div className={styles.axisH} data-sc="axis-h" />
                    <div className={`${styles.axisH} ${styles.axisHBottom}`} data-sc="axis-h" />
                    <div className={styles.axisV} data-sc="axis-v" />
                    <div className={`${styles.axisV} ${styles.axisVRight}`} data-sc="axis-v" />
                  </div>
                  <div className={styles.actOneContent} data-sc="act1-copy">
                    <span className={styles.systemsEyebrow}>ENVIRONMENT // 01 — SYSTEMS HALL</span>
                    <h2 className={styles.systemsHeadline}>
                      Building software.
                      <br />
                      Understanding systems.
                    </h2>
                    <p className={styles.systemsCopy}>
                      Scroll smoothly inside this viewport (or drag the scrub control) to watch the
                      blueprint frame, layered evidence, technical schematic, and sibling dossiers
                      assemble in sequence.
                    </p>
                  </div>
                </div>

                {/* Act II: Layered Form-To-Flow Evidence Assembly */}
                <div className={styles.actLayer} data-sc="act2" style={{ opacity: 0 }}>
                  <div className={styles.actTwoStage}>
                    <div className={styles.assemblyPlate} data-sc="plate-left">
                      <img src="/assets/systems/form-to-flow-import.webp" alt="CSV/XLSX ingestion view" />
                      <div className={styles.plateBar}>
                        <span>Import</span>
                        <span>SheetJS</span>
                      </div>
                    </div>

                    <div className={`${styles.assemblyPlate} ${styles.assemblyHero}`} data-sc="plate-hero">
                      <img src="/assets/systems/form-to-flow-hero.webp" alt="Form-To-Flow flagship interface" />
                      <div className={styles.plateBar}>
                        <span>02 // Form-To-Flow</span>
                        <span>Team of 03</span>
                      </div>
                    </div>

                    <div className={styles.assemblyPlate} data-sc="plate-right">
                      <img src="/assets/systems/form-to-flow-scanner.webp" alt="QR check-in scanner view" />
                      <div className={styles.plateBar}>
                        <span>Scanner</span>
                        <span>UTC Dedup</span>
                      </div>
                    </div>

                    <div className={styles.assemblyMeta}>
                      <span>COLLABORATIVE BUILD — NEXT.JS 16 · PRISMA 7 · SHARP</span>
                      <span>3 VERIFIED CAPTURE PLANES</span>
                    </div>
                  </div>
                </div>

                {/* Act III: Live SVG Schematic Drawing */}
                <div className={styles.actLayer} data-sc="act3" style={{ opacity: 0 }}>
                  <div className={styles.schematicCard}>
                    <div className={styles.schematicHead}>
                      <div>
                        <span className={styles.systemsEyebrow} style={{ marginBottom: '0.2rem' }}>
                          SYSTEM ARCHITECTURE TRACE
                        </span>
                        <h3 className={styles.actFourTitle}>Form-To-Flow Verified Pipeline</h3>
                      </div>
                      <span className={styles.actFourSub}>SVG strokeDashoffset linked to scroll</span>
                    </div>

                    <svg
                      viewBox="0 0 880 200"
                      className={styles.schematicSvg}
                      role="img"
                      aria-label="Form-To-Flow four-stage data flow diagram"
                    >
                      {/* Connector wires drawn progressively by scroll */}
                      <path
                        data-sc="wire-1"
                        d="M 192 98 L 248 98"
                        fill="none"
                        stroke="#00B8E6"
                        strokeWidth="2.5"
                      />
                      <path
                        data-sc="wire-2"
                        d="M 412 98 L 468 98"
                        fill="none"
                        stroke="#00B8E6"
                        strokeWidth="2.5"
                      />
                      <path
                        data-sc="wire-3"
                        d="M 632 98 L 688 98"
                        fill="none"
                        stroke="#00B8E6"
                        strokeWidth="2.5"
                      />

                      {/* Nodes */}
                      <g data-sc="node-0">
                        <rect x="24" y="48" width="168" height="100" fill="#0B111A" stroke="#00B8E6" strokeWidth="1.5" />
                        <text x="40" y="76" fill="#00B8E6" fontSize="11" fontFamily="JetBrains Mono, monospace">01 // INGEST</text>
                        <text x="40" y="102" fill="#EEF2F6" fontSize="15" fontWeight="600" fontFamily="Space Grotesk, sans-serif">Event Form / CSV</text>
                        <text x="40" y="126" fill="#9AA6B4" fontSize="11" fontFamily="JetBrains Mono, monospace">SheetJS + NextAuth</text>
                      </g>

                      <g data-sc="node-1">
                        <rect x="248" y="48" width="164" height="100" fill="#0B111A" stroke="#00B8E6" strokeWidth="1.5" />
                        <text x="264" y="76" fill="#00B8E6" fontSize="11" fontFamily="JetBrains Mono, monospace">02 // STORE</text>
                        <text x="264" y="102" fill="#EEF2F6" fontSize="15" fontWeight="600" fontFamily="Space Grotesk, sans-serif">PostgreSQL</text>
                        <text x="264" y="126" fill="#9AA6B4" fontSize="11" fontFamily="JetBrains Mono, monospace">Prisma 7 Schema</text>
                      </g>

                      <g data-sc="node-2">
                        <rect x="468" y="48" width="164" height="100" fill="#0B111A" stroke="#00B8E6" strokeWidth="1.5" />
                        <text x="484" y="76" fill="#00B8E6" fontSize="11" fontFamily="JetBrains Mono, monospace">03 // PASS</text>
                        <text x="484" y="102" fill="#EEF2F6" fontSize="15" fontWeight="600" fontFamily="Space Grotesk, sans-serif">Sharp + QRCode</text>
                        <text x="484" y="126" fill="#9AA6B4" fontSize="11" fontFamily="JetBrains Mono, monospace">Nodemailer CID</text>
                      </g>

                      <g data-sc="node-3">
                        <rect x="688" y="48" width="168" height="100" fill="#0B111A" stroke="#00B8E6" strokeWidth="1.5" />
                        <text x="704" y="76" fill="#00B8E6" fontSize="11" fontFamily="JetBrains Mono, monospace">04 // CHECK-IN</text>
                        <text x="704" y="102" fill="#EEF2F6" fontSize="15" fontWeight="600" fontFamily="Space Grotesk, sans-serif">QR Scanner</text>
                        <text x="704" y="126" fill="#9AA6B4" fontSize="11" fontFamily="JetBrains Mono, monospace">UTC Timestamp Gate</text>
                      </g>
                    </svg>
                  </div>
                </div>

                {/* Act IV: Sibling Exhibitions Opposing Aperture Reveal */}
                <div className={styles.actLayer} data-sc="act4" style={{ opacity: 0 }}>
                  <div className={styles.actFourGrid}>
                    <div className={styles.actFourPlate} data-sc="sib-left">
                      <img src="/assets/systems/codeflow-cfg.webp" alt="CodeFlow Control Flow Graph" />
                      <span className={styles.systemsEyebrow} style={{ marginBottom: 0 }}>
                        DOSSIER // 05 — SOLO
                      </span>
                      <h3 className={styles.actFourTitle}>CodeFlow Compiler</h3>
                      <p className={styles.actFourSub}>12-phase pipeline · CFG · 328 pytest checks</p>
                    </div>

                    <div className={styles.actFourPlate} data-sc="sib-right">
                      <img src="/assets/systems/trustseal-authentic.webp" alt="TrustSeal X.509 Verification" />
                      <span className={styles.systemsEyebrow} style={{ marginBottom: 0 }}>
                        DOSSIER // 03 — SOLO
                      </span>
                      <h3 className={styles.actFourTitle}>TrustSeal Cryptography</h3>
                      <p className={styles.actFourSub}>SHA-512 · RSA-PSS · X.509 Root CA</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className={styles.protoBar}>
        <div className={styles.protoActions}>
          {[0, 25, 50, 75, 100].map((pct) => (
            <button
              key={pct}
              type="button"
              className={styles.protoBtn}
              onClick={() => jumpToPercent(pct)}
              disabled={reducedMotion}
            >
              {pct}%
            </button>
          ))}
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
          <span>SCROLL</span>
          <input
            type="range"
            min={0}
            max={100}
            value={progress}
            onChange={(e) => jumpToPercent(Number(e.target.value))}
            className={styles.scrubRange}
            aria-label="Systems scroll choreography depth"
            disabled={reducedMotion}
          />
          <span className={styles.scrubValue}>{progress}%</span>
        </label>
      </div>
    </div>
  );
};
