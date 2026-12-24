import React, { useCallback, useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { assetUrl } from '../../utils/assetUrl';
import styles from './AssemblingHallScroll.module.css';

gsap.registerPlugin(ScrollTrigger);

function clamp(v: number, min = 0, max = 1): number {
  return Math.max(min, Math.min(max, v));
}

function seg(p: number, start: number, end: number): number {
  return clamp((p - start) / (end - start));
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

const PIPELINE_NODES = [
  { idx: '01 // INGEST', title: 'Event Form / CSV', sub: 'SheetJS + NextAuth v5', x: 20, w: 196 },
  { idx: '02 // STORE', title: 'PostgreSQL', sub: 'Prisma 7 Schema', x: 268, w: 186 },
  { idx: '03 // PASS', title: 'Sharp + QRCode', sub: 'Nodemailer CID', x: 506, w: 186 },
  { idx: '04 // CHECK-IN', title: 'QR Scanner', sub: 'UTC Timestamp Gate', x: 744, w: 196 },
] as const;

/**
 * D6.1-C — Production integration of Prototype D ("Assembling Hall Scroll").
 * Uses native document scrolling with GSAP ScrollTrigger (zero pin reparenting,
 * zero nested scroll container, zero wheel hijacking) inside a bounded sticky runway.
 */
export const AssemblingHallScroll: React.FC = () => {
  const runwayRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const wireLengthsRef = useRef<WeakMap<SVGPathElement, number>>(new WeakMap());

  const applyProgress = useCallback((p: number) => {
    const stage = stageRef.current;
    if (!stage) return;

    // HUD progress strip
    const fill = stage.querySelector<HTMLElement>('[data-ah="hud-fill"]');
    if (fill) fill.style.transform = `scaleX(${p.toFixed(4)})`;
    const pct = stage.querySelector<HTMLElement>('[data-ah="hud-pct"]');
    if (pct) pct.textContent = `${Math.round(p * 100)}%`;
    const label = stage.querySelector<HTMLElement>('[data-ah="hud-act"]');
    if (label) {
      if (p < 0.24) label.textContent = 'ACT I // 01 — BLUEPRINT DATUM';
      else if (p < 0.54) label.textContent = 'ACT II // 02 — EVIDENCE ASSEMBLY';
      else if (p < 0.8) label.textContent = 'ACT III // 03 — SCHEMATIC TRACE';
      else label.textContent = 'ACT IV // 04 — SIBLING EXHIBITIONS';
    }

    // Act I — Blueprint Datum (0.00 -> 0.27; confident & legible right at 0%)
    const a1In = easeOutCubic(seg(p, 0, 0.12));
    const a1Out = easeOutCubic(seg(p, 0.18, 0.27));
    const a1Op = 1 - a1Out;
    const act1 = stage.querySelector<HTMLElement>('[data-ah="act1"]');
    if (act1) {
      act1.style.opacity = a1Op.toFixed(3);
      act1.style.transform = `translate3d(0, ${(-a1Out * 30).toFixed(2)}px, 0)`;
      act1.style.pointerEvents = a1Op > 0.1 ? 'auto' : 'none';
    }
    stage.querySelectorAll<HTMLElement>('[data-ah="axis-h"]').forEach((el) => {
      el.style.transform = `scaleX(${(0.38 + 0.62 * a1In).toFixed(4)})`;
    });
    stage.querySelectorAll<HTMLElement>('[data-ah="axis-v"]').forEach((el) => {
      el.style.transform = `scaleY(${(0.32 + 0.68 * a1In).toFixed(4)})`;
    });
    const scrollCue = stage.querySelector<HTMLElement>('[data-ah="scroll-cue"]');
    if (scrollCue) {
      scrollCue.style.opacity = String((1 - seg(p, 0.02, 0.12)).toFixed(3));
    }

    // Act II — Evidence Assembly (0.20 -> 0.57; flat, sharp & unclipped across 0.38 -> 0.49)
    const a2In = easeOutCubic(seg(p, 0.2, 0.38));
    const a2Out = easeOutCubic(seg(p, 0.49, 0.58));
    const a2Op = a2In * (1 - a2Out);
    const act2 = stage.querySelector<HTMLElement>('[data-ah="act2"]');
    if (act2) {
      act2.style.opacity = a2Op.toFixed(3);
      act2.style.pointerEvents = a2Op > 0.2 ? 'auto' : 'none';
    }
    const heroPlane = stage.querySelector<HTMLElement>('[data-ah="plane-hero"]');
    if (heroPlane) {
      const rx = (1 - a2In) * 11 - a2Out * 7;
      const ty = (1 - a2In) * 34 - a2Out * 28;
      const sc = 0.88 + 0.12 * a2In - 0.05 * a2Out;
      heroPlane.style.transform = `perspective(1100px) translate3d(0, ${ty.toFixed(2)}px, 0) rotateX(${rx.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
    }
    const leftPlane = stage.querySelector<HTMLElement>('[data-ah="plane-left"]');
    if (leftPlane) {
      const sIn = easeOutCubic(seg(p, 0.23, 0.4));
      const ry = (1 - sIn) * 10 - a2Out * 6;
      const tx = (1 - sIn) * -44 - a2Out * 18;
      leftPlane.style.clipPath = `inset(0% ${((1 - sIn) * 100).toFixed(2)}% 0% 0%)`;
      leftPlane.style.transform = `perspective(1100px) translate3d(${tx.toFixed(2)}px, 0, 0) rotateY(${ry.toFixed(2)}deg)`;
    }
    const rightPlane = stage.querySelector<HTMLElement>('[data-ah="plane-right"]');
    if (rightPlane) {
      const sIn = easeOutCubic(seg(p, 0.25, 0.41));
      const ry = (1 - sIn) * -10 + a2Out * 6;
      const tx = (1 - sIn) * 44 + a2Out * 18;
      rightPlane.style.clipPath = `inset(0% 0% 0% ${((1 - sIn) * 100).toFixed(2)}%)`;
      rightPlane.style.transform = `perspective(1100px) translate3d(${tx.toFixed(2)}px, 0, 0) rotateY(${ry.toFixed(2)}deg)`;
    }

    // Act III — Schematic Trace (0.53 -> 0.83; all paths 100% drawn across 0.70 -> 0.76)
    const a3In = easeOutCubic(seg(p, 0.53, 0.6));
    const a3Out = easeOutCubic(seg(p, 0.76, 0.83));
    const a3Op = a3In * (1 - a3Out);
    const act3 = stage.querySelector<HTMLElement>('[data-ah="act3"]');
    if (act3) {
      act3.style.opacity = a3Op.toFixed(3);
      act3.style.transform = `translate3d(0, ${((1 - a3In) * 24 - a3Out * 24).toFixed(2)}px, 0) scale(${(0.96 + 0.04 * a3In).toFixed(4)})`;
      act3.style.pointerEvents = a3Op > 0.2 ? 'auto' : 'none';
    }

    // Drive measured SVG path lengths for both desktop horizontal & mobile vertical diagrams.
    const wireSpecs: Array<[string, number, number]> = [
      ['[data-ah-wire="1"]', 0.56, 0.62],
      ['[data-ah-wire="2"]', 0.6, 0.66],
      ['[data-ah-wire="3"]', 0.64, 0.7],
    ];
    wireSpecs.forEach(([selector, start, end]) => {
      const draw = easeOutCubic(seg(p, start, end));
      stage.querySelectorAll<SVGPathElement>(selector).forEach((pathEl) => {
        let len = wireLengthsRef.current.get(pathEl);
        if (!len || len <= 0) {
          len = typeof pathEl.getTotalLength === 'function' ? pathEl.getTotalLength() : 0;
          if (len > 0) wireLengthsRef.current.set(pathEl, len);
        }
        if (len && len > 0) {
          pathEl.style.strokeDasharray = `${len.toFixed(2)}`;
          pathEl.style.strokeDashoffset = `${(len * (1 - draw)).toFixed(2)}`;
          pathEl.style.opacity = draw <= 0.02 ? '0' : '1';
          const markerId = pathEl.dataset.ahDir === 'v' ? 'url(#ah-arrow-v)' : 'url(#ah-arrow-h)';
          pathEl.setAttribute('marker-end', draw >= 0.88 ? markerId : 'none');
        }
      });
    });

    ['0', '1', '2', '3'].forEach((idxStr, idx) => {
      const nIn = easeOutCubic(seg(p, 0.54 + idx * 0.036, 0.61 + idx * 0.036));
      stage.querySelectorAll<SVGGElement>(`[data-ah-node="${idxStr}"]`).forEach((node) => {
        node.style.opacity = (0.2 + 0.8 * nIn).toFixed(3);
        node.style.transform = `translateY(${((1 - nIn) * 8).toFixed(2)}px)`;
      });
    });

    // Act IV — Sibling Exhibitions (0.79 -> 1.00; fully settled & interactive from 0.93 -> 1.00)
    const a4In = easeOutCubic(seg(p, 0.79, 0.93));
    const a4Op = clamp(seg(p, 0.79, 0.86));
    const act4 = stage.querySelector<HTMLElement>('[data-ah="act4"]');
    if (act4) {
      act4.style.opacity = a4Op.toFixed(3);
      act4.style.pointerEvents = a4Op > 0.25 ? 'auto' : 'none';
    }
    const sibL = stage.querySelector<HTMLElement>('[data-ah="sib-left"]');
    if (sibL) {
      sibL.style.clipPath = `inset(0% ${((1 - a4In) * 50).toFixed(2)}% 0% 0%)`;
      sibL.style.transform = `translate3d(${((1 - a4In) * -22).toFixed(2)}px, 0, 0)`;
    }
    const sibR = stage.querySelector<HTMLElement>('[data-ah="sib-right"]');
    if (sibR) {
      sibR.style.clipPath = `inset(0% 0% 0% ${((1 - a4In) * 50).toFixed(2)}%)`;
      sibR.style.transform = `translate3d(${((1 - a4In) * 22).toFixed(2)}px, 0, 0)`;
    }
  }, []);

  const scrollToAct4 = () => {
    const runway = runwayRef.current;
    if (!runway) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const topPx = runway.getBoundingClientRect().top + window.scrollY;
    const targetY = topPx + runway.offsetHeight - window.innerHeight + 10;
    window.scrollTo({ top: Math.max(0, targetY), behavior: 'auto' });
  };

  useLayoutEffect(() => {
    const runway = runwayRef.current;
    const stage = stageRef.current;
    if (!runway || !stage) return;

    const syncStickyOffset = () => {
      const topNav = document.querySelector<HTMLElement>('nav[aria-label="Primary navigation"], header nav, nav');
      const subNav = document.querySelector<HTMLElement>('nav[aria-label="Systems hall sections"]');
      const navH = topNav ? Math.round(topNav.getBoundingClientRect().height) : 58;
      const subH = subNav ? Math.round(subNav.getBoundingClientRect().height) : 45;
      runway.style.setProperty('--ah-top', `${navH + subH}px`);
      return navH + subH;
    };

    const measureWires = () => {
      wireLengthsRef.current = new WeakMap();
      stage.querySelectorAll<SVGPathElement>('[data-ah-wire]').forEach((pathEl) => {
        if (typeof pathEl.getTotalLength === 'function') {
          const len = pathEl.getTotalLength();
          if (len > 0) wireLengthsRef.current.set(pathEl, len);
        }
      });
    };

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        let stickyTop = syncStickyOffset();
        measureWires();

        const trigger = ScrollTrigger.create({
          trigger: runway,
          start: () => `top ${stickyTop}px`,
          end: 'bottom bottom',
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => applyProgress(self.progress),
          onRefresh: (self) => applyProgress(self.progress),
        });

        applyProgress(trigger.progress);

        const onResize = () => {
          stickyTop = syncStickyOffset();
          measureWires();
          trigger.refresh();
        };

        const ro = new ResizeObserver(() => {
          measureWires();
          applyProgress(trigger.progress);
        });
        ro.observe(stage);
        window.addEventListener('resize', onResize);

        return () => {
          ro.disconnect();
          window.removeEventListener('resize', onResize);
          trigger.kill();
        };
      }, runwayRef);

      return () => ctx.revert();
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      measureWires();
      applyProgress(1);
      // Clear inline animation values so CSS reduced-motion rules show all 4 acts statically.
      stage.querySelectorAll<HTMLElement>('[data-ah], [data-ah-node], [data-ah-wire]').forEach((el) => {
        el.removeAttribute('style');
      });
    });

    return () => mm.revert();
  }, [applyProgress]);

  return (
    <section
      id="assembly"
      ref={runwayRef}
      className={styles.runway}
      aria-label="Assembling Hall scroll exhibition"
    >
      <div ref={stageRef} className={styles.stickyStage} data-assembling-stage="true">
        {/* Restrained telemetry HUD */}
        <div className={styles.hudBar} aria-hidden="true">
          <span className={styles.hudAct} data-ah="hud-act">
            ACT I // 01 — BLUEPRINT DATUM
          </span>
          <div className={styles.hudRight}>
            <span className={styles.hudPct} data-ah="hud-pct">
              0%
            </span>
            <div className={styles.hudTrack}>
              <div className={styles.hudFill} data-ah="hud-fill" />
            </div>
          </div>
        </div>

        <div className={styles.stageViewport}>
          {/* ACT I — Blueprint Datum */}
          <div className={styles.actLayer} data-ah="act1">
            <div className={styles.axisFrame} aria-hidden="true">
              <div className={`${styles.axisH} ${styles.axisHTop}`} data-ah="axis-h" />
              <div className={`${styles.axisH} ${styles.axisHBottom}`} data-ah="axis-h" />
              <div className={`${styles.axisV} ${styles.axisVLeft}`} data-ah="axis-v" />
              <div className={`${styles.axisV} ${styles.axisVRight}`} data-ah="axis-v" />
              <div className={styles.crosshair} />
              <span className={styles.coordTagTop}>DATUM // X:000 · Y:000 — EXHIBITION SEQUENCE</span>
              <span className={styles.coordTagBottom}>SCALE 1:1 · NATIVE DOCUMENT SCROLL</span>
            </div>

            <div className={styles.actOneInner}>
              <div>
                <span className={styles.actEyebrow}>
                  EXHIBITION SEQUENCE // 01 — BLUEPRINT DATUM
                </span>
                <h2 className={styles.actOneHeadline}>
                  From ingest
                  <br />
                  to check-in.
                </h2>
                <p className={styles.actOneSub}>
                  Scroll down to assemble verified Form-To-Flow capture planes, trace the four-stage
                  backend pipeline, and open sibling compiler and cryptography dossiers.
                </p>
              </div>

              <div className={styles.actOneLedger}>
                <div>
                  <strong>4 Sequential Acts</strong>
                  Datum · Evidence · Schematic · Dossiers
                </div>
                <div>
                  <strong>Verified Capture Planes</strong>
                  SheetJS Import · Landing Pass · QR Gate
                </div>
                <span className={styles.scrollCue} data-ah="scroll-cue">
                  Scroll to assemble ↓
                </span>
              </div>
            </div>
          </div>

          {/* ACT II — Evidence Assembly */}
          <div className={styles.actLayer} data-ah="act2" style={{ opacity: 0 }}>
            <div className={styles.actTwoWrap}>
              <div className={styles.actTwoHead}>
                <div>
                  <span className={styles.actEyebrow} style={{ marginBottom: '0.2rem' }}>
                    ACT II // 02 — EVIDENCE ASSEMBLY
                  </span>
                  <h2 className={styles.actTwoTitle}>Form-To-Flow Verified Capture Planes</h2>
                </div>
                <span className={styles.schematicMeta}>TEAM OF 03 · 16:10 NATIVE CAPTURES</span>
              </div>

              <div className={styles.actTwoGrid}>
                <figure className={styles.evidencePlane} data-ah="plane-left">
                  <img
                    src={assetUrl('assets/systems/form-to-flow-import.webp')}
                    alt="Form-To-Flow CSV and XLSX attendee ingestion view"
                    width={1440}
                    height={900}
                    loading="lazy"
                    className={styles.planeImg}
                  />
                  <figcaption className={styles.planeBar}>
                    <span className={styles.planeBarAccent}>Import</span>
                    <span>SheetJS</span>
                  </figcaption>
                </figure>

                <figure
                  className={`${styles.evidencePlane} ${styles.evidenceHero}`}
                  data-ah="plane-hero"
                >
                  <img
                    src={assetUrl('assets/systems/form-to-flow-hero.webp')}
                    alt="Form-To-Flow flagship landing and TechFest 2026 pass preview"
                    width={1440}
                    height={900}
                    loading="lazy"
                    className={styles.planeImg}
                  />
                  <figcaption className={styles.planeBar}>
                    <span className={styles.planeBarAccent}>01 // Form-To-Flow</span>
                    <span>Team of 03</span>
                  </figcaption>
                </figure>

                <figure className={styles.evidencePlane} data-ah="plane-right">
                  <img
                    src={assetUrl('assets/systems/form-to-flow-scanner.webp')}
                    alt="Form-To-Flow QR check-in scanner and UTC deduplication view"
                    width={1440}
                    height={900}
                    loading="lazy"
                    className={styles.planeImg}
                  />
                  <figcaption className={styles.planeBar}>
                    <span className={styles.planeBarAccent}>Scanner</span>
                    <span>UTC Dedup</span>
                  </figcaption>
                </figure>
              </div>

              <div className={styles.actTwoRail}>
                <span>COLLABORATIVE BUILD — NEXT.JS 16 · PRISMA 7 · SHARP · NODEMAILER</span>
                <span>3 VERIFIED CAPTURE PLANES</span>
              </div>
            </div>
          </div>

          {/* ACT III — Schematic Trace */}
          <div className={styles.actLayer} data-ah="act3" style={{ opacity: 0 }}>
            <div className={styles.schematicCard}>
              <div className={styles.schematicHead}>
                <div>
                  <span className={styles.actEyebrow} style={{ marginBottom: '0.2rem' }}>
                    ACT III // 03 — SCHEMATIC TRACE
                  </span>
                  <h2 className={styles.schematicTitle}>Form-To-Flow Verified Pipeline</h2>
                </div>
                <span className={styles.schematicMeta}>4 NODES · MEASURED SVG PATH TRACE</span>
              </div>

              {/* Desktop / Tablet Horizontal Pipeline SVG */}
              <svg
                viewBox="0 0 960 190"
                className={styles.svgDesktop}
                role="img"
                aria-label="Form-To-Flow four-node pipeline: Event Form or CSV to PostgreSQL to Sharp plus QRCode to QR Scanner"
              >
                <defs>
                  <marker
                    id="ah-arrow-h"
                    viewBox="0 0 8 8"
                    refX="6"
                    refY="4"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 7 4 L 0 7 z" fill="#00B8E6" />
                  </marker>
                </defs>

                <path
                  data-ah-wire="1"
                  data-ah-dir="h"
                  d="M 216 95 L 266 95"
                  fill="none"
                  stroke="#00B8E6"
                  strokeWidth="2.5"
                  markerEnd="url(#ah-arrow-h)"
                />
                <path
                  data-ah-wire="2"
                  data-ah-dir="h"
                  d="M 454 95 L 504 95"
                  fill="none"
                  stroke="#00B8E6"
                  strokeWidth="2.5"
                  markerEnd="url(#ah-arrow-h)"
                />
                <path
                  data-ah-wire="3"
                  data-ah-dir="h"
                  d="M 692 95 L 742 95"
                  fill="none"
                  stroke="#00B8E6"
                  strokeWidth="2.5"
                  markerEnd="url(#ah-arrow-h)"
                />

                {PIPELINE_NODES.map((node, idx) => (
                  <g key={node.idx} data-ah-node={String(idx)}>
                    <rect
                      x={node.x}
                      y={36}
                      width={node.w}
                      height={118}
                      fill="#0B111A"
                      stroke="#00B8E6"
                      strokeWidth="1.5"
                    />
                    <text
                      x={node.x + 16}
                      y={68}
                      fill="#00B8E6"
                      fontSize="11.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {node.idx}
                    </text>
                    <text
                      x={node.x + 16}
                      y={101}
                      fill="#EEF2F6"
                      fontSize="17"
                      fontWeight="600"
                      fontFamily="Space Grotesk, sans-serif"
                    >
                      {node.title}
                    </text>
                    <text
                      x={node.x + 16}
                      y={128}
                      fill="#9AA6B4"
                      fontSize="12"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {node.sub}
                    </text>
                  </g>
                ))}
              </svg>

              {/* Mobile Portrait Vertical Pipeline SVG (readable labels, never shrunk) */}
              <svg
                viewBox="0 0 320 404"
                className={styles.svgMobile}
                role="img"
                aria-label="Form-To-Flow vertical four-node pipeline"
              >
                <defs>
                  <marker
                    id="ah-arrow-v"
                    viewBox="0 0 8 8"
                    refX="6"
                    refY="4"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto"
                  >
                    <path d="M 0 1 L 7 4 L 0 7 z" fill="#00B8E6" />
                  </marker>
                </defs>

                <path
                  data-ah-wire="1"
                  data-ah-dir="v"
                  d="M 160 80 L 160 108"
                  fill="none"
                  stroke="#00B8E6"
                  strokeWidth="2.5"
                  markerEnd="url(#ah-arrow-v)"
                />
                <path
                  data-ah-wire="2"
                  data-ah-dir="v"
                  d="M 160 184 L 160 212"
                  fill="none"
                  stroke="#00B8E6"
                  strokeWidth="2.5"
                  markerEnd="url(#ah-arrow-v)"
                />
                <path
                  data-ah-wire="3"
                  data-ah-dir="v"
                  d="M 160 288 L 160 316"
                  fill="none"
                  stroke="#00B8E6"
                  strokeWidth="2.5"
                  markerEnd="url(#ah-arrow-v)"
                />

                {PIPELINE_NODES.map((node, idx) => {
                  const y = 8 + idx * 104;
                  return (
                    <g key={`m-${node.idx}`} data-ah-node={String(idx)}>
                      <rect
                        x={16}
                        y={y}
                        width={288}
                        height={72}
                        fill="#0B111A"
                        stroke="#00B8E6"
                        strokeWidth="1.5"
                      />
                      <text
                        x={32}
                        y={y + 22}
                        fill="#00B8E6"
                        fontSize="10.5"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {node.idx}
                      </text>
                      <text
                        x={32}
                        y={y + 44}
                        fill="#EEF2F6"
                        fontSize="15.5"
                        fontWeight="600"
                        fontFamily="Space Grotesk, sans-serif"
                      >
                        {node.title}
                      </text>
                      <text
                        x={32}
                        y={y + 61}
                        fill="#9AA6B4"
                        fontSize="11"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {node.sub}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <p className={styles.schematicFoot}>
                Authored one-way .csv/.xlsx/.xls ingestion through role-scoped API routes into
                PostgreSQL, Sharp + QRCode ticket compositing with Nodemailer CID dispatch, and
                UTC date-stamped scanner check-in deduplication.
              </p>
            </div>
          </div>

          {/* ACT IV — Sibling Exhibitions (Genuine Dossier Destinations) */}
          <div className={styles.actLayer} data-ah="act4" style={{ opacity: 0 }}>
            <div className={styles.actFourWrap}>
              <div className={styles.actFourHead}>
                <div>
                  <span className={styles.actEyebrow} style={{ marginBottom: '0.2rem' }}>
                    ACT IV // 04 — SIBLING EXHIBITIONS
                  </span>
                  <h2 className={styles.actFourHeading}>Continue Into Solo Engineering Dossiers</h2>
                </div>
                <span className={styles.schematicMeta}>DIRECT ROUTES · FULL READING ROOMS</span>
              </div>

              <div className={styles.actFourGrid}>
                <Link
                  to="/systems/codeflow"
                  state={{ fromSystems: true }}
                  className={styles.siblingCard}
                  data-ah="sib-left"
                  onFocus={scrollToAct4}
                >
                  <div className={styles.siblingMedia}>
                    <img
                      src={assetUrl('assets/systems/codeflow-cfg.webp')}
                      alt="CodeFlow control-flow graph compiler visualization"
                      width={1440}
                      height={900}
                      loading="lazy"
                      className={styles.planeImg}
                    />
                  </div>
                  <div className={styles.siblingBody}>
                    <div className={styles.siblingMeta}>
                      <span>DOSSIER // 05</span>
                      <span className={styles.siblingBadge}>SOLO · 6/6 COMMITS</span>
                    </div>
                    <h3 className={styles.siblingTitle}>CodeFlow Compiler</h3>
                    <p className={styles.siblingDesc}>
                      12-phase compiler pipeline with CFG analysis, optimization traces, custom
                      Stack VM, and 328 pytest tests.
                    </p>
                    <span className={styles.siblingCta}>Open CodeFlow Dossier →</span>
                  </div>
                </Link>

                <Link
                  to="/systems/trustseal"
                  state={{ fromSystems: true }}
                  className={styles.siblingCard}
                  data-ah="sib-right"
                  onFocus={scrollToAct4}
                >
                  <div className={styles.siblingMedia}>
                    <img
                      src={assetUrl('assets/systems/trustseal-authentic.webp')}
                      alt="TrustSeal authentic X.509 and RSA-PSS verification verdict"
                      width={1440}
                      height={900}
                      loading="lazy"
                      className={styles.planeImg}
                    />
                  </div>
                  <div className={styles.siblingBody}>
                    <div className={styles.siblingMeta}>
                      <span>DOSSIER // 03</span>
                      <span className={styles.siblingBadge}>SOLO · 24CS3105</span>
                    </div>
                    <h3 className={styles.siblingTitle}>TrustSeal Cryptography</h3>
                    <p className={styles.siblingDesc}>
                      Streamed 64 KB SHA-512 digests, RSA-PSS signatures, and X.509 v3 Root CA
                      verification with SQLite audit logs.
                    </p>
                    <span className={styles.siblingCta}>Open TrustSeal Dossier →</span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
