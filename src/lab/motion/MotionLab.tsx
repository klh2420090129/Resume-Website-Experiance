import React, { useEffect, useState } from 'react';
import styles from './MotionLab.module.css';
import type { ExperimentMeta, PlaybackState } from './types';
import { ClipPathReveal } from './experiments/ClipPathReveal';
import { PageFlythrough3D } from './experiments/PageFlythrough3D';
import { LiquidCursorReveal } from './experiments/LiquidCursorReveal';
import { ParticleDisintegration } from './experiments/ParticleDisintegration';
import { ObjectClickMomentum } from './experiments/ObjectClickMomentum';
import { GenieScroll } from './experiments/GenieScroll';
import { ProductFlip3D } from './experiments/ProductFlip3D';
import { CylinderCarousel } from './experiments/CylinderCarousel';
import { MagneticButton } from './experiments/MagneticButton';
import { TapPillGlide } from './experiments/TapPillGlide';
import { OriginAwareMenu } from './experiments/OriginAwareMenu';
import { ButtonToProgress } from './experiments/ButtonToProgress';
import { VelocityTilt } from './experiments/VelocityTilt';
import { GateAperturePortal } from './experiments/GateAperturePortal';
import { DimensionalWorldCross } from './experiments/DimensionalWorldCross';
import { DraftingToArchivalSheet } from './experiments/DraftingToArchivalSheet';
import { SystemsScrollChoreography } from './experiments/SystemsScrollChoreography';

const D61_PROTOTYPES: ExperimentMeta[] = [
  {
    id: 'd61-gate-aperture',
    title: 'A — Stone Gate Aperture',
    category: 'D6.1 Flagship Transition',
    engine: 'GSAP + Scale + clip-path',
    description: 'Pushes straight through the actual Stone Gate arch opening (72.5% 51%) into the Systems Hall with surveyor reticle lock and reversible portal pull-back.',
    intendedUse: 'Threshold (/) ↔ Systems (/systems) primary route transition.',
    fallback: 'Instant clean world swap under prefers-reduced-motion.',
    limitations: 'Assumes Threshold background image stays cover-centered; portrait mobile crops shift perceived arch center slightly.',
    component: GateAperturePortal,
  },
  {
    id: 'd61-world-cross',
    title: 'B — Dimensional World Cross',
    category: 'D6.1 Flagship Transition',
    engine: 'GSAP + 3D Perspective + Horizon Seam',
    description: 'Tilts and recedes the Systems engineering plane through a blue→crimson twilight wash while parting a vertical horizon aperture around the static Observer.',
    intendedUse: 'Systems (/systems) ↔ Perspectives (/perspectives) world crossing.',
    fallback: 'Calm instant environment swap with zero rotation or seams under reduced motion.',
    limitations: '3D perspective flattening inside nested overflow containers requires keeping perspective on the outer stage wrapper.',
    component: DimensionalWorldCross,
  },
  {
    id: 'd61-archival-sheet',
    title: 'C — Drafting to Archival Sheet',
    category: 'D6.1 Flagship Transition',
    engine: 'GSAP + 3D Desk Tilt + Plotter Wipe',
    description: 'Recedes the dark Systems Hall flat onto a desk surface, collapses its electric-blue datum line, and unfolds the light archival A4 Resume sheet flat onto the desk.',
    intendedUse: 'Systems (/systems) ↔ Resume (/resume) document transition.',
    fallback: 'Instant swap to the archival paper sheet with zero print-line or 3D tilt.',
    limitations: 'Production rollout must trigger the reveal on a non-blocking overlay or incoming sheet wrapper without breaking @media print.',
    component: DraftingToArchivalSheet,
  },
  {
    id: 'd61-systems-scroll',
    title: 'D — Assembling Hall Scroll',
    category: 'D6.1 Scroll Sequence',
    engine: 'Native Scroll + SVG strokeDashoffset',
    description: 'Four visitor-controlled scroll acts: Blueprint Datum axes, layered Form-To-Flow assembly in perspective, live SVG pipeline trace drawing, and opposing sibling dossier reveal.',
    intendedUse: 'Optional flagship choreography sequence inside Systems Hall.',
    fallback: 'Calm stacked static exhibition cards showing all acts immediately under reduced motion.',
    limitations: 'Uses dedicated inner native-scroll track inside the lab; production rollout should bind directly to document scroll via ScrollTrigger.',
    component: SystemsScrollChoreography,
  },
];

const EXPERIMENTS: ExperimentMeta[] = [
  {
    id: 'clip-path-reveal',
    title: 'Clip-path Reveal',
    category: 'Transition',
    engine: 'GSAP + CSS clip-path',
    description: 'Reveals an architectural plate using geometric polygon and inset masks with forward/reverse playback.',
    intendedUse: 'Hero image entrances and case-study media reveals.',
    fallback: 'Instant opacity/visibility swap when reduced motion is enabled.',
    limitations: 'Complex polygons can trigger paint on low-end mobile GPUs if oversized.',
    component: ClipPathReveal,
  },
  {
    id: '3d-page-flythrough',
    title: '3D Page Flythrough',
    category: 'Scroll Choreography',
    engine: 'CSS 3D Perspective + Native Scroll',
    description: 'Architectural corridor of connected panels driven by native scroll depth.',
    intendedUse: 'Section transitions or curated project timeline.',
    fallback: 'Static responsive card grid under reduced motion.',
    limitations: 'CSS 3D perspective depth is constrained compared to WebGL; no fog/lighting.',
    component: PageFlythrough3D,
  },
  {
    id: 'liquid-cursor-reveal',
    title: 'Liquid Cursor Reveal',
    category: 'Pointer Interaction',
    engine: 'CSS clip-path + Pointer Events',
    description: 'Pointer-driven circular reveal exposing an underlying wireframe layer.',
    intendedUse: 'Interactive hover inspection on featured project cards.',
    fallback: 'Explicit Touch / Static Reveal button for touchscreens and reduced motion.',
    limitations: 'Uses radial clip-path rather than full Navier-Stokes fluid displacement to avoid GPU overhead.',
    component: LiquidCursorReveal,
  },
  {
    id: 'particle-disintegration',
    title: 'Particle Disintegration',
    category: 'Canvas Effect',
    engine: 'HTML5 2D Canvas',
    description: 'Dissolves and reforms a typographic fragment with selectable particle density.',
    intendedUse: 'Micro-interaction for section headers or archive transitions.',
    fallback: 'Static crisp canvas render without dispersion.',
    limitations: 'High density on large viewports increases CPU pixel-sampling cost.',
    component: ParticleDisintegration,
  },
  {
    id: 'object-click-momentum',
    title: 'Object Click Momentum',
    category: 'Interactive Physics',
    engine: 'Bounded rAF Kinematics',
    description: 'Interactive abstract nodes that respond to clicks and keyboard nudges with damped momentum.',
    intendedUse: 'Playful sandbox or skill-node cluster.',
    fallback: 'Instant bounded position step without velocity decay.',
    limitations: 'No inter-object collision detection in this lightweight pass.',
    component: ObjectClickMomentum,
  },
  {
    id: 'genie-scroll',
    title: 'Genie Scroll',
    category: 'Scroll Convergence',
    engine: 'Native Scroll + CSS Transforms',
    description: 'Two separate visual compositions converge into a central focal synthesis as you scroll.',
    intendedUse: 'Narrative convergence for case-study or about-page milestones.',
    fallback: 'Static converged synthesis card under reduced motion.',
    limitations: 'Uses linear/cubic transform interpolation rather than mesh-warp.',
    component: GenieScroll,
  },
  {
    id: '3d-product-flip',
    title: '3D Product Flip',
    category: '3D Object',
    engine: 'CSS 3D Perspective + backface-visibility',
    description: 'Interactive event-ticket object with front identity and reverse mock QR/attendee details.',
    intendedUse: 'Interactive artifact or credential card inspection.',
    fallback: 'Instant face swap without 3D rotation under reduced motion.',
    limitations: 'Flat card thickness; no extruded 3D edge geometry.',
    component: ProductFlip3D,
  },
  {
    id: 'cylinder-carousel',
    title: 'Cylinder Carousel',
    category: '3D Exhibition',
    engine: 'CSS 3D Cylinder + Pointer/Keyboard',
    description: 'Six curated exhibition fragments arranged on a 3D cylindrical stage with snapping.',
    intendedUse: 'Curated visual archive or featured work selector.',
    fallback: 'Responsive static grid of exhibition plates under reduced motion.',
    limitations: 'Fixed 6-item radius; dynamic item counts require recalculating radius.',
    component: CylinderCarousel,
  },
  {
    id: 'magnetic-button',
    title: 'Magnetic Button',
    category: 'Micro-Interaction',
    engine: 'GSAP + Pointer Events',
    description: 'Subtle bounded pointer attraction (±10px) with elastic return on leave.',
    intendedUse: 'Threshold entry actions and featured project CTAs.',
    fallback: 'Static button without pointer displacement on touch or reduced motion.',
    limitations: 'Attraction is limited to element bounds.',
    component: MagneticButton,
  },
  {
    id: 'tap-pill-glide',
    title: 'Tap Pill Glide',
    category: 'Navigation',
    engine: 'CSS Transitions + Tablist',
    description: 'Segmented navigation with a smoothly gliding active pill indicator.',
    intendedUse: 'Perspectives section nav and Understand/Explore/Investigate depth selector.',
    fallback: 'Instant active pill swap under reduced motion.',
    limitations: 'Assumes single-row horizontal options.',
    component: TapPillGlide,
  },
  {
    id: 'origin-aware-menu',
    title: 'Origin Aware Menu',
    category: 'Navigation',
    engine: 'CSS Transform Origin + Focus Trap',
    description: 'Expandable menu scaling from its trigger origin with Escape and focus restoration.',
    intendedUse: 'Compact tablet and mobile persistent navigation.',
    fallback: 'Instant open/close without scale transition.',
    limitations: 'Menu scales within stage bounds; dynamic viewport-edge collision flipping is not included.',
    component: OriginAwareMenu,
  },
  {
    id: 'button-to-progress',
    title: 'Button to Progress',
    category: 'State Transition',
    engine: 'State Machine + CSS Progress',
    description: 'Transforms an action button through idle, simulated progress, completed, and reset.',
    intendedUse: 'Genuine async operations or Guided Journey transitions.',
    fallback: 'Instant completion state under reduced motion.',
    limitations: 'Uses a clearly labeled simulated timer; never for fake production delays.',
    component: ButtonToProgress,
  },
  {
    id: 'velocity-tilt',
    title: 'Velocity Tilt',
    category: 'Micro-Interaction',
    engine: 'CSS 3D Perspective + Pointer',
    description: 'Restrained ±5° card tilt driven by pointer position with smooth neutral return.',
    intendedUse: 'Selected Featured Exhibition project plates.',
    fallback: 'Flat card without 3D tilt on touch or reduced motion.',
    limitations: 'No gyroscope input on mobile devices.',
    component: VelocityTilt,
  },
];

const ALL_EXPERIMENTS: ExperimentMeta[] = [...D61_PROTOTYPES, ...EXPERIMENTS];

export const MotionLab: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(D61_PROTOTYPES[0].id);
  const [playback, setPlayback] = useState<PlaybackState>('idle');
  const [resetToken, setResetToken] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const active = ALL_EXPERIMENTS.find((e) => e.id === selectedId) ?? D61_PROTOTYPES[0];
  const ActiveComponent = active.component;

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setPlayback('idle');
    setResetToken((t) => t + 1);
  };

  const handleReset = () => {
    setPlayback('idle');
    setResetToken((t) => t + 1);
  };

  return (
    <div className={styles.labShell}>
      <header className={styles.topBar}>
        <div className={styles.brandGroup}>
          <span className={styles.eyebrow}>DEV ONLY // /__lab/motion</span>
          <h1 className={styles.title}>Motion &amp; Interaction Prototype Lab</h1>
        </div>
        <div className={styles.topMeta}>
          <label className={styles.reducedToggle}>
            <input
              type="checkbox"
              checked={reducedMotion}
              onChange={(e) => setReducedMotion(e.target.checked)}
            />
            prefers-reduced-motion
          </label>
          <span className={styles.devBadge}>ISOLATED SANDBOX</span>
        </div>
      </header>

      <div className={styles.workspace}>
        <aside className={styles.sidebar} aria-label="Experiment selector">
          <h2 className={styles.sectionLabelAccent}>D6.1 Flagship ({D61_PROTOTYPES.length})</h2>
          <ul className={styles.expList}>
            {D61_PROTOTYPES.map((exp) => {
              const isActive = exp.id === active.id;
              return (
                <li key={exp.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(exp.id)}
                    className={`${styles.expButton} ${styles.expButtonFlagship} ${isActive ? styles.expButtonActive : ''}`}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    <span className={styles.expTitle}>{exp.title}</span>
                    <span className={styles.expEngine}>{exp.engine}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <h2 className={styles.sectionLabel} style={{ marginTop: '0.85rem' }}>
            Archive Prototypes ({EXPERIMENTS.length})
          </h2>
          <ul className={styles.expList}>
            {EXPERIMENTS.map((exp) => {
              const isActive = exp.id === active.id;
              return (
                <li key={exp.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(exp.id)}
                    className={`${styles.expButton} ${isActive ? styles.expButtonActive : ''}`}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    <span className={styles.expTitle}>{exp.title}</span>
                    <span className={styles.expEngine}>{exp.engine}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        <section className={styles.previewColumn} aria-label="Effect preview and controls">
          <div className={styles.previewStage}>
            <ActiveComponent
              key={`${active.id}-${resetToken}`}
              playback={playback}
              resetToken={resetToken}
              reducedMotion={reducedMotion}
              onPlaybackChange={setPlayback}
            />
          </div>

          <div className={styles.controlsBar}>
            <div className={styles.playbackGroup}>
              <button
                type="button"
                className={`${styles.ctrlBtn} ${styles.ctrlBtnPrimary}`}
                onClick={() => setPlayback('playing')}
                disabled={playback === 'playing' || reducedMotion}
              >
                Play
              </button>
              <button
                type="button"
                className={styles.ctrlBtn}
                onClick={() => setPlayback('paused')}
                disabled={playback !== 'playing'}
              >
                Pause
              </button>
              <button type="button" className={styles.ctrlBtn} onClick={handleReset}>
                Reset
              </button>
            </div>
            <span className={styles.statusText}>
              STATE: {reducedMotion ? 'REDUCED_MOTION' : playback.toUpperCase()}
            </span>
          </div>
        </section>

        <aside className={styles.metaPanel} aria-label="Experiment metadata">
          <div className={styles.metaBlock}>
            <span className={styles.sectionLabel}>Description</span>
            <p className={styles.metaText}>{active.description}</p>
          </div>
          <div className={styles.metaBlock}>
            <span className={styles.sectionLabel}>Intended Portfolio Use</span>
            <p className={styles.metaText}>{active.intendedUse}</p>
          </div>
          <div className={styles.metaBlock}>
            <span className={styles.sectionLabel}>Lightweight Fallback</span>
            <p className={styles.metaText}>{active.fallback}</p>
          </div>
          <div className={styles.metaBlock}>
            <span className={styles.sectionLabel}>Known Limitations</span>
            <p className={styles.metaText}>{active.limitations}</p>
          </div>
        </aside>
      </div>
    </div>
  );
};
