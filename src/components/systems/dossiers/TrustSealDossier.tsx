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
  { id: 'overview', code: '01', label: 'Integrity Problem' },
  { id: 'primitives', code: '02', label: 'PyCA Primitives' },
  { id: 'trust-gate', code: '03', label: '3-Layer Trust Gate' },
  { id: 'forensics', code: '04', label: 'Avalanche Comparison' },
  { id: 'audit', code: '05', label: 'Audit Trail' },
  { id: 'sandbox', code: '06', label: 'Pytest Ledger' },
  { id: 'boundaries', code: '07', label: 'Scope & Offline CA' },
];

const EXHIBITS: DossierExhibitItem[] = [
  {
    id: 'ts-authentic',
    plateCode: 'PLATE 01',
    title: 'Scenario 01: AUTHENTIC Baseline',
    src: assetUrl('assets/systems/trustseal-authentic.webp'),
    alt: 'TrustSeal verifying Scenario 01 unmodified document as AUTHENTIC with valid Root CA chain and SHA-512 match',
    caption:
      'Scenario 01 (Unmodified Bytes): SHA-512 digest, RSA-PSS signature, and X.509 certificate chain under simulated 4096-bit Root CA resolve to AUTHENTIC.',
    width: 1440,
    height: 900,
  },
  {
    id: 'ts-tamper',
    plateCode: 'PLATE 02',
    title: 'Scenario 02: 1-Byte Tampered Avalanche',
    src: assetUrl('assets/systems/trustseal-tamper.webp'),
    alt: 'TrustSeal catching a single-byte document mutation with TAMPER DETECTED verdict and diverged SHA-512 digest',
    caption:
      'Scenario 02 (1-Byte Mutation): Single-byte payload edit triggers complete SHA-512 digest divergence and strict RSA-PSS rejection (TAMPER_DETECTED).',
    width: 1440,
    height: 900,
  },
  {
    id: 'ts-audit',
    plateCode: 'PLATE 03',
    title: 'SQLite OperationAudit Forensic Log',
    src: assetUrl('assets/systems/trustseal-audit.webp'),
    alt: 'TrustSeal SQLite OperationAudit history recording 15 sandbox verification operations without exposing private keys',
    caption:
      'SQLAlchemy OperationAudit log tracking 15 verification executions across CSV/JSON export paths with zero private key exposure.',
    width: 1440,
    height: 900,
  },
];

const PYCA_MODULES = [
  {
    file: 'backend/app/crypto/hashing.py',
    primitive: 'SHA-512 (64 KB streaming)',
    detail: 'Reads uploaded files in 64 KB chunks to emit deterministic 128-character hexadecimal digests.',
  },
  {
    file: 'backend/app/crypto/keys.py',
    primitive: 'RSA 2048 Signer / 4096 CA',
    detail: 'Generates PEM keypairs with public exponent e = 65537; keeps Root CA private keys strictly offline.',
  },
  {
    file: 'backend/app/crypto/signatures.py',
    primitive: 'RSA-PSS (MGF1 + MAX_LENGTH)',
    detail: 'Enforces probabilistic RSA-PSS with MGF1(SHA-512) and PSS.MAX_LENGTH salt instead of legacy PKCS#1 v1.5.',
  },
  {
    file: 'backend/app/crypto/certificates.py',
    primitive: 'X.509 v3 Chain Gate',
    detail: 'Checks UTC validity bounds, BasicConstraints(ca=False), KeyUsage, SKI/AKI linkage, and SHA-512 fingerprints.',
  },
];

const SANDBOX_SUITES = [
  { suite: 'test_crypto.py', coverage: 'Chunked SHA-512 streaming, RSA keygen (e=65537), RSA-PSS sign & tamper failure' },
  { suite: 'test_certificates.py', coverage: 'Simulated 4096-bit Root CA issuance, Scenarios A-D, rogue CA=True rejection' },
  { suite: 'test_phase4.py', coverage: 'SQLite OperationAudit logging, CSV/JSON exports, zero-private-key assertions' },
  { suite: 'test_health.py', coverage: 'FastAPI status probes and scratch sandbox dependency startup verification' },
];

export const TrustSealDossier: React.FC<{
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
        classification="APPLIED CRYPTOGRAPHY & X.509 VERIFICATION"
        problemStatement="Authenticate document origin, prove byte-level integrity, and catch forged signer certificates by binding RSA-PSS signatures inside a strict X.509 v3 certificate hierarchy rather than trusting naked public keys."
        developmentContext="Verified 100% solo build for Information Assurance & Security coursework (24CS3105) covering FastAPI cryptographic backends, SQLAlchemy auditing, pytest suites, and React verification views."
        chapters={CHAPTERS}
        availableDepths={availableDepths}
        activeDepth={activeDepth}
        onChangeDepth={onChangeDepth}
        prevDossier={prevDossier}
        nextDossier={nextDossier}
      >
        <section id="overview" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 01 // APPLIED SECURITY ARCHITECTURE</span>
            <h2 className={styles.chapterTitle}>Three Independent Checks Before Declaring Authenticity</h2>
          </header>
          <DepthProse entry={project.sections.overview} activeDepth={activeDepth} />
        </section>

        <section id="primitives" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 02 // REAL PYCA CRYPTOGRAPHY MODULES</span>
            <h2 className={styles.chapterTitle}>No Simulated Math: Production Primitives Behind Every Route</h2>
          </header>
          <div className={styles.specTableWrap}>
            <table className={styles.specTable}>
              <thead>
                <tr>
                  <th scope="col">Backend Module</th>
                  <th scope="col">Cryptographic Primitive</th>
                  <th scope="col">Enforced Parameters</th>
                </tr>
              </thead>
              <tbody>
                {PYCA_MODULES.map((mod) => (
                  <tr key={mod.file}>
                    <td>
                      <code>{mod.file}</code>
                    </td>
                    <td className={styles.specTableMono}>{mod.primitive}</td>
                    <td>{mod.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <DepthProse entry={project.sections.contribution} activeDepth={activeDepth} />
        </section>

        <section id="trust-gate" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 03 // SEQUENTIAL VERIFICATION GATE</span>
            <h2 className={styles.chapterTitle}>X.509 Policy Check -&gt; SHA-512 Digest -&gt; RSA-PSS</h2>
          </header>
          <figure className={styles.wideStage}>
            <div className={styles.stageHeader}>
              <span className={styles.stageTitle}>
                SCHEMATIC // TRUSTSEAL CRYPTOGRAPHIC VERIFICATION PIPELINE
              </span>
            </div>
            <div className={styles.scrollableDiagramWrap}>
              <SystemsSchematic schematic="trustseal" />
            </div>
            <figcaption className={styles.stageCaption}>
              Every request through /api/verify/certificate enforces four explicit verdict states:
              AUTHENTIC, TAMPER_DETECTED, UNTRUSTED, or INVALID_CERTIFICATE.
            </figcaption>
          </figure>
          <DepthProse entry={project.sections.architecture} activeDepth={activeDepth} />
        </section>

        <section id="forensics" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 04 // SIDE-BY-SIDE AVALANCHE EVIDENCE</span>
            <h2 className={styles.chapterTitle}>Unmodified Baseline vs. Single-Byte Tampering</h2>
          </header>
          <DepthProse entry={project.sections.decisions} activeDepth={activeDepth} />
          <div className={styles.twoColumnVisualGrid}>
            <EvidencePlate exhibit={EXHIBITS[0]} onInspect={openExhibit} priorityHigh />
            <EvidencePlate exhibit={EXHIBITS[1]} onInspect={openExhibit} priorityHigh />
          </div>
        </section>

        <section id="audit" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 05 // SQLALCHEMY AUDIT PERSISTENCE</span>
            <h2 className={styles.chapterTitle}>Non-Secret Forensic Trail &amp; CSV / JSON Export</h2>
          </header>
          <EvidencePlate exhibit={EXHIBITS[2]} onInspect={openExhibit} />
        </section>

        <section id="sandbox" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 06 // ISOLATED SCRATCH VALIDATION</span>
            <h2 className={styles.chapterTitle}>39 Passing Tests Across Crypto, Certificates &amp; Audit Routes</h2>
          </header>
          <DepthProse entry={project.sections.validation} activeDepth={activeDepth} />
          <div className={styles.specTableWrap}>
            <table className={styles.specTable}>
              <thead>
                <tr>
                  <th scope="col">Pytest Module</th>
                  <th scope="col">Verified Assertions (pytest -q tests -&gt; 39 passed, 1 warning in 8.29s)</th>
                </tr>
              </thead>
              <tbody>
                {SANDBOX_SUITES.map((s) => (
                  <tr key={s.suite}>
                    <td className={styles.specTableMono}>{s.suite}</td>
                    <td>{s.coverage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="boundaries" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 07 // TRUST BOUNDARY DISCLAIMERS</span>
            <h2 className={styles.chapterTitle}>Simulated Root CA Scope &amp; Offline Key Protection</h2>
          </header>
          <DepthProse entry={project.sections.reflections} activeDepth={activeDepth} />
          <BoundaryNotice title="SIMULATED ENVIRONMENT & SECRET BOUNDARIES" items={project.limitations} />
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
