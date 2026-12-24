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
  { id: 'overview', code: '01', label: 'Problem & Team 8' },
  { id: 'topology', code: '02', label: 'Service Topology' },
  { id: 'placement', code: '03', label: '3D Viewport' },
  { id: 'solver', code: '04', label: 'Async Optimizer' },
  { id: 'validator', code: '05', label: 'Java Validator' },
  { id: 'segregation', code: '06', label: 'Hazard Rejection' },
  { id: 'boundaries', code: '07', label: 'Test State & Scope' },
];

const EXHIBITS: DossierExhibitItem[] = [
  {
    id: 'hc-3d',
    plateCode: 'PLATE 01',
    title: 'WebGL Three.js 40ft Container Viewport',
    src: assetUrl('assets/systems/hazardous-cargo-3d.webp'),
    alt: 'Hazardous Cargo Freight Planning Platform Three.js 40ft container viewport rendering positioned Class 3 and Class 1 cargo blocks',
    caption:
      'Interactive Three.js 40ft container viewport under synthetic planner@soa8.org RBAC session (with 2D SVG fallback for constrained GPUs).',
    width: 2074,
    height: 1166,
  },
  {
    id: 'hc-opt',
    plateCode: 'PLATE 02',
    title: 'Asynchronous Kafka & CP-SAT Solver Re-Validation',
    src: assetUrl('assets/systems/hazardous-cargo-opt.webp'),
    alt: 'Hazardous Cargo optimization workflow showing asynchronous solver plan generation and re-validation',
    caption:
      'Optimization dispatch queuing soa.s06.t08.optimization.commands to Python OR-Tools CP-SAT 9.10 before submitting candidate coordinates to Java verification.',
    width: 2074,
    height: 1166,
  },
  {
    id: 'hc-pass',
    plateCode: 'PLATE 03',
    title: 'Independent Zero-Trust Validation Pass',
    src: assetUrl('assets/systems/hazardous-cargo-pass.webp'),
    alt: 'Hazardous Cargo independent Java validation panel passing geometric, floor-support, and IMDG distance checks',
    caption:
      'Canonical Java validation pass approving candidate geometry after checking AABB collisions, >=50% planar support, and locked snap-2026-q4-v1 distance matrices.',
    width: 2074,
    height: 1166,
  },
  {
    id: 'hc-segregation',
    plateCode: 'PLATE 04',
    title: 'Critical CMV-HAZ-1-3 Segregation Rejection',
    src: assetUrl('assets/systems/hazardous-cargo-segregation.webp'),
    alt: 'Hazardous Cargo independent validation engine rejecting Class 3 vs Class 1 separation violation under CMV-HAZ-1-3',
    caption:
      'Independent Java validator rejecting a candidate packing proposal where Class 3 vs Class 1 separation measured 1158 mm against the 3000 mm CMV-HAZ-1-3 minimum.',
    width: 2074,
    height: 1166,
  },
];

const SERVICE_MATRIX = [
  { port: ':8080', service: 'api-gateway', role: 'Spring Cloud Gateway + JJWT RBAC enforcement & routing boundary.' },
  { port: ':8761', service: 'discovery-server', role: 'Netflix Eureka registry coordinating internal service addresses.' },
  { port: ':8081', service: 'auth-service', role: 'Identity issuance and role claim provisioning for planners.' },
  { port: ':8082', service: 'cargo-declaration-service', role: 'Manifest declaration intake and hazmat class tagging.' },
  { port: ':8083', service: 'compatibility-rule-service', role: 'Locks canonical hazard matrix snapshots (snap-2026-q4-v1).' },
  { port: ':8084', service: 'compartment-service', role: 'Container geometry state & transactional OutboxPublisherService.' },
  { port: ':8085', service: 'optimization-service', role: 'Dispatches Kafka optimization commands and receives worker plans.' },
  { port: ':8086', service: 'validation-service', role: 'IndependentValidator.java recomputing collision, support, and IMDG distance rules.' },
];

export const HazardousCargoDossier: React.FC<{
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
        classification="DISTRIBUTED SOA & CONSTRAINT SYSTEM"
        problemStatement="Generate 3D cargo packing layouts inside a constrained container while never trusting the mathematical optimizer as the authority on hazardous-material separation rules."
        developmentContext="Developed in the Team 8 SOA Hackathon context (commits attributed to SOA Team 8 Engineer; academic docs list 3 student authors). Kept at project-level attribution without fabricating an individual split."
        chapters={CHAPTERS}
        availableDepths={availableDepths}
        activeDepth={activeDepth}
        onChangeDepth={onChangeDepth}
        prevDossier={prevDossier}
        nextDossier={nextDossier}
      >
        <section id="overview" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 01 // ZERO-TRUST OPTIMIZATION PREMISE</span>
            <h2 className={styles.chapterTitle}>Separating Optimization From Safety Verification</h2>
          </header>
          <DepthProse entry={project.sections.overview} activeDepth={activeDepth} />
          <div className={styles.proseColumn}>
            <p className={styles.proseSecondary}>
              The core engineering principle treats the Python CP-SAT solver strictly as an untrusted
              proposal generator. Every placement returned from asynchronous messaging must re-clear an
              independent Java validation boundary before compartment status can transition to{' '}
              <code>APPROVED</code>.
            </p>
          </div>
        </section>

        <section id="topology" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 02 // DISTRIBUTED ARCHITECTURE</span>
            <h2 className={styles.chapterTitle}>Gateway, Discovery, Outbox &amp; Six Domain Services</h2>
          </header>
          <figure className={styles.wideStage}>
            <div className={styles.stageHeader}>
              <span className={styles.stageTitle}>
                SCHEMATIC // SPRING CLOUD GATEWAY :8080 · EUREKA :8761 · KAFKA · JAVA VALIDATOR
              </span>
            </div>
            <div className={styles.scrollableDiagramWrap}>
              <SystemsSchematic schematic="hazardous-cargo" />
            </div>
            <figcaption className={styles.stageCaption}>
              Verified architecture mapped directly from service configurations: JJWT gateway ingress,
              Eureka discovery, six Java 21 / Spring Boot 3.3.4 services, Kafka command/result topics,
              Python OR-Tools worker, and IndependentValidator.java gate.
            </figcaption>
          </figure>

          <div className={styles.specTableWrap}>
            <table className={styles.specTable}>
              <thead>
                <tr>
                  <th scope="col">Port</th>
                  <th scope="col">Service</th>
                  <th scope="col">Verified Responsibility</th>
                </tr>
              </thead>
              <tbody>
                {SERVICE_MATRIX.map((row) => (
                  <tr key={row.service}>
                    <td className={styles.specTableMono}>{row.port}</td>
                    <td>
                      <code>{row.service}</code>
                    </td>
                    <td>{row.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <DepthProse entry={project.sections.contribution} activeDepth={activeDepth} />
        </section>

        <section id="placement" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 03 // 3D CARGO WORKSPACE</span>
            <h2 className={styles.chapterTitle}>Three.js Container Inspection &amp; 2D Fallback</h2>
          </header>
          <DepthProse entry={project.sections.architecture} activeDepth={activeDepth} />
          <EvidencePlate exhibit={EXHIBITS[0]} onInspect={openExhibit} priorityHigh />
        </section>

        <section id="solver" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 04 // ASYNCHRONOUS WORKER PIPELINE</span>
            <h2 className={styles.chapterTitle}>Kafka Command Dispatch &amp; Staged CP-SAT Solver</h2>
          </header>
          <DepthProse entry={project.sections.decisions} activeDepth={activeDepth} />
          <EvidencePlate exhibit={EXHIBITS[1]} onInspect={openExhibit} />
        </section>

        <section id="validator" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 05 // DETERMINISTIC GATE</span>
            <h2 className={styles.chapterTitle}>IndependentValidator.java Approval Path</h2>
          </header>
          <div className={styles.proseColumn}>
            <p className={styles.prose}>
              Before approval, <code>validation-service (:8086)</code> independently recomputes
              axis-aligned bounding-box (AABB) non-intersection, minimum <code>&gt;= 50%</code> planar
              floor support, informational centre-of-gravity bounds, SHA-256 candidate digests, and
              canonical compatibility rules fetched from <code>snap-2026-q4-v1</code>.
            </p>
          </div>
          <EvidencePlate exhibit={EXHIBITS[2]} onInspect={openExhibit} />
        </section>

        <section id="segregation" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 06 // FORCED HAZARD INTERVENTION</span>
            <h2 className={styles.chapterTitle}>Catching CMV-HAZ-1-3 Separation Violation (1158 mm &lt; 3000 mm)</h2>
          </header>
          <EvidencePlate exhibit={EXHIBITS[3]} onInspect={openExhibit} />
        </section>

        <section id="boundaries" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 07 // VERIFICATION LEDGER &amp; SCOPE</span>
            <h2 className={styles.chapterTitle}>Test Counts, WIP Compile Gaps &amp; Non-Certified Bounds</h2>
          </header>
          <DepthProse entry={project.sections.validation} activeDepth={activeDepth} />
          <DepthProse
            entry={project.sections.reflections}
            activeDepth={activeDepth}
            showDepthIndicator={false}
          />
          <BoundaryNotice title="HONEST VERIFICATION & PHYSICS BOUNDARIES" items={project.limitations} />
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
