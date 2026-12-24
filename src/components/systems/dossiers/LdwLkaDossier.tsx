import React, { useState } from 'react';
import type { DepthLevel, FeaturedProject } from '../../../data/systemsData';
import styles from '../../../pages/CaseStudyPage.module.css';
import { SystemsSchematic } from '../SystemsSchematics';
import { assetUrl } from '../../../utils/assetUrl';
import {
  BoundaryNotice,
  DepthProse,
  DossierReadingShell,
  EvidencePlate,
  SystemsLightbox,
  type ContinuityNeighbor,
  type DossierChapterDef,
  type DossierExhibitItem,
} from './ReadingRoomPrimitives';

const CHAPTERS: DossierChapterDef[] = [
  { id: 'overview', code: '01', label: 'SIL Context' },
  { id: 'perception', code: '02', label: 'Perception Lab' },
  { id: 'arbitration', code: '03', label: 'Arbitration FSM' },
  { id: 'control', code: '04', label: 'Estimation & PD' },
  { id: 'hud', code: '05', label: 'Live LKA HUD' },
  { id: 'validation', code: '06', label: 'Test Runs' },
  { id: 'boundaries', code: '07', label: 'SIL Boundaries' },
];

const EXHIBITS: DossierExhibitItem[] = [
  {
    id: 'ldw-perception',
    plateCode: 'PLATE 01',
    title: 'Camera Perception Lab (Sobel/Canny + UNet-Depthwise-Small)',
    src: assetUrl('assets/systems/ldw-lka-perception.webp'),
    alt: 'LDW and LKA Simulator Camera Perception Lab displaying Sobel/Canny fitting and ONNX Runtime Web UNet-Depthwise-Small overlay',
    caption:
      'Camera Perception Lab pairing classical Canny/Sobel polynomial fitting with optional ONNX Runtime Web U-Net segmentation diagnostics.',
    width: 2074,
    height: 1166,
  },
  {
    id: 'ldw-hud',
    plateCode: 'PLATE 02',
    title: 'Live Demo 2 Closed-Loop LKA HUD',
    src: assetUrl('assets/systems/ldw-lka-hud.webp'),
    alt: 'LDW and LKA Web Simulator HUD in Demo 2 LKA mode displaying +0.98m offset, -5.0 degree steering intervention, and 0.00s TTLC alert',
    caption:
      'Live Demo 2 (LKA): +0.98 m lateral offset, -5.0 deg closed-loop steering intervention, and 0.00 s TTLC departure breach alert in browser SIL mode.',
    width: 1440,
    height: 900,
  },
];

const ARBITRATION_STATES = [
  {
    code: 'STATE 01',
    title: 'NORMAL_LANE_DETECTION',
    detail:
      'Primary camera pipeline fits lane polynomials (cameraGeometry.ts / U-Net via onnxruntime-web) when boundary confidence stays nominal.',
  },
  {
    code: 'STATE 02',
    title: 'ARBITRATION',
    detail:
      'Supervisory state machine tracks confidence degradation and prepares deterministic source transition without sudden steering discontinuities.',
  },
  {
    code: 'STATE 03',
    title: 'FALLBACK',
    detail:
      'Transitions cleanly to virtual 2D planar LiDAR corridor boundaries so lateral offset and TTLC estimators remain bounded.',
  },
];

const CONTROL_PARAMETERS = [
  {
    stage: 'Perception Pipeline',
    module: 'cameraGeometry.ts / onnxruntime-web 1.21',
    value: 'Canny/Sobel + UNet-Depthwise-Small + Virtual 2D Planar LiDAR',
  },
  {
    stage: 'State Estimation',
    module: 'TTLC & Deviation Estimator',
    value: '+0.98 m lateral offset · 0.00 s TTLC breach detection (Demo 2)',
  },
  {
    stage: 'Steering Authority',
    module: 'lkaController.ts (Kinematic Bicycle PD)',
    value: '-5.0 deg active intervention (strictly clamped +/-5.0 deg)',
  },
  {
    stage: 'Telemetry & Alerts',
    module: 'Canvas (60 FPS) · Recharts 3.10 · Web Audio',
    value: 'CSV benchmark export, acoustic LDW cues, explicit 24AAS3101 · SIL labeling',
  },
];

export const LdwLkaDossier: React.FC<{
  project: FeaturedProject;
  availableDepths: DepthLevel[];
  activeDepth: DepthLevel;
  onChangeDepth: (depth: DepthLevel) => void;
  prevDossier?: ContinuityNeighbor;
  nextDossier?: ContinuityNeighbor;
}> = ({ project, availableDepths, activeDepth, onChangeDepth, prevDossier, nextDossier }) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openExhibit = (id: string) => {
    const idx = EXHIBITS.findIndex((item) => item.id === id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  return (
    <>
      <DossierReadingShell
        project={project}
        classification="ADAS SOFTWARE-IN-THE-LOOP SIMULATOR"
        problemStatement="Model closed-loop lane perception, confidence arbitration across degrading sensors, Time-to-Lane-Crossing (TTLC) warnings, and strictly bounded steering intervention inside a transparent browser simulator."
        developmentContext="Course research prototype (24AAS3101). All 7 repository commits on GitHub (klh2420090129) were authored directly, while coursework report & README documentation credit a 3-student group; mixed authorship is preserved explicitly."
        chapters={CHAPTERS}
        availableDepths={availableDepths}
        activeDepth={activeDepth}
        onChangeDepth={onChangeDepth}
        prevDossier={prevDossier}
        nextDossier={nextDossier}
      >
        <section id="overview" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 01 // CLOSED-LOOP SIL SIMULATION</span>
            <h2 className={styles.chapterTitle}>Lane Departure &amp; Assist Inside Browser Physics</h2>
          </header>
          <DepthProse entry={project.sections.overview} activeDepth={activeDepth} />
          <div className={styles.proseColumn}>
            <p className={styles.proseSecondary}>
              The interface carries explicit <code>24AAS3101 · SIL Prototype</code> markings
              throughout so simulated perception and kinematic bicycle dynamics are never conflated
              with physical Hardware-in-the-Loop (HIL) actuation or ISO 26262 automotive safety
              certification.
            </p>
          </div>
        </section>

        <section id="perception" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 02 // CAMERA &amp; LIDAR ACQUISITION</span>
            <h2 className={styles.chapterTitle}>Classical Vision, Browser U-Net &amp; Planar Fallback</h2>
          </header>
          <EvidencePlate exhibit={EXHIBITS[0]} onInspect={openExhibit} />
        </section>

        <section id="arbitration" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 03 // SUPERVISORY STATE MACHINE</span>
            <h2 className={styles.chapterTitle}>Deterministic Fallback Arbitration</h2>
          </header>
          <ol className={styles.sequenceStrip} aria-label="LDW and LKA arbitration states">
            {ARBITRATION_STATES.map((state) => (
              <li key={state.code} className={styles.sequenceNode}>
                <span className={styles.sequenceStepCode}>{state.code}</span>
                <h3 className={styles.sequenceTitle}>{state.title}</h3>
                <p className={styles.sequenceDetail}>{state.detail}</p>
              </li>
            ))}
          </ol>
          <DepthProse entry={project.sections.contribution} activeDepth={activeDepth} />
        </section>

        <section id="control" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 04 // STATE ESTIMATION &amp; BOUNDED PD</span>
            <h2 className={styles.chapterTitle}>TTLC Alert Timing &amp; Kinematic Bicycle Authority</h2>
          </header>
          <figure className={styles.wideStage}>
            <div className={styles.stageHeader}>
              <span className={styles.stageTitle}>
                SCHEMATIC // PERCEPTION -&gt; ARBITRATION FSM -&gt; TTLC &amp; BOUNDED PD LOOP
              </span>
            </div>
            <div className={styles.scrollableDiagramWrap}>
              <SystemsSchematic schematic="ldw-lka" />
            </div>
            <figcaption className={styles.stageCaption}>
              60 FPS browser loop separating lane perception from supervisory fallback arbitration,
              TTLC estimation, Web Audio warning alerts, and clamped +/-5.0 deg LKA steering output.
            </figcaption>
          </figure>

          <div className={styles.specTableWrap}>
            <table className={styles.specTable}>
              <thead>
                <tr>
                  <th scope="col">Loop Stage</th>
                  <th scope="col">Implementation Module</th>
                  <th scope="col">Observed Parameters</th>
                </tr>
              </thead>
              <tbody>
                {CONTROL_PARAMETERS.map((row) => (
                  <tr key={row.stage}>
                    <td className={styles.specTableMono}>{row.stage}</td>
                    <td>
                      <code>{row.module}</code>
                    </td>
                    <td>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <DepthProse entry={project.sections.architecture} activeDepth={activeDepth} />
        </section>

        <section id="hud" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 05 // LIVE LKA DEMO EXECUTION</span>
            <h2 className={styles.chapterTitle}>Measured Intervention Under Lateral Drift</h2>
          </header>
          <DepthProse entry={project.sections.decisions} activeDepth={activeDepth} />
          <EvidencePlate exhibit={EXHIBITS[1]} onInspect={openExhibit} priorityHigh />
        </section>

        <section id="validation" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 06 // INTERACTIVE BENCHMARKS</span>
            <h2 className={styles.chapterTitle}>Desktop &amp; Mobile Live Inspection Results</h2>
          </header>
          <DepthProse entry={project.sections.validation} activeDepth={activeDepth} />
          <DepthProse
            entry={project.sections.reflections}
            activeDepth={activeDepth}
            showDepthIndicator={false}
          />
        </section>

        <section id="boundaries" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 07 // SIMULATION SCOPE &amp; TEST STATUS</span>
            <h2 className={styles.chapterTitle}>SIL Constraints, Zero Unit Tests &amp; Mixed Credit</h2>
          </header>
          <BoundaryNotice title="SIMULATION FIDELITY & TESTING DISCLOSURES" items={project.limitations} />
        </section>
      </DossierReadingShell>

      <SystemsLightbox
        exhibits={EXHIBITS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={setLightboxIndex}
      />
    </>
  );
};
