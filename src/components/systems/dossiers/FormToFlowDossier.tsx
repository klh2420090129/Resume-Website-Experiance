import React, { useState } from 'react';
import type { DepthLevel, FeaturedProject } from '../../../data/systemsData';
import styles from '../../../pages/CaseStudyPage.module.css';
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
  { id: 'overview', code: '01', label: 'Event Context' },
  { id: 'lifecycle', code: '02', label: 'Lifecycle Strip' },
  { id: 'ingestion', code: '03', label: 'Sheet Ingestion' },
  { id: 'pass-engine', code: '04', label: 'Pass Engine' },
  { id: 'scanner', code: '05', label: 'Check-In Scanner' },
  { id: 'schema', code: '06', label: 'Prisma & Routes' },
  { id: 'boundaries', code: '07', label: 'Stubs & Limits' },
];

const EXHIBITS: DossierExhibitItem[] = [
  {
    id: 'ftf-hero',
    plateCode: 'PLATE 01',
    title: 'Landing Workspace & Sample Pass Composition',
    src: assetUrl('assets/systems/form-to-flow-hero.webp'),
    alt: 'Form-To-Flow event workspace preview with sample TechFest 2026 QR pass composition',
    caption:
      'Public event workspace displaying sample TechFest 2026 QR pass card (UI badge reads "Live Sync" while spreadsheet ingestion executes 1-way file parsing).',
    width: 1440,
    height: 900,
  },
  {
    id: 'ftf-import',
    plateCode: 'PLATE 02',
    title: 'One-Way CSV / XLSX Guest Ingestion',
    src: assetUrl('assets/systems/form-to-flow-import.webp'),
    alt: 'Form-To-Flow spreadsheet ingestion panel supporting CSV, XLSX, and XLS uploads',
    caption:
      'One-way spreadsheet ingestion pipeline parsing uploaded .csv, .xlsx, and .xls files via SheetJS into PostgreSQL Attendee rows.',
    width: 1440,
    height: 900,
  },
  {
    id: 'ftf-scanner',
    plateCode: 'PLATE 03',
    title: 'Venue Door QR Check-In Scanner',
    src: assetUrl('assets/systems/form-to-flow-scanner.webp'),
    alt: 'Form-To-Flow venue check-in scanner supporting live camera and pass verification',
    caption:
      'Door check-in workspace supporting html5-qrcode camera scans and uploaded pass image checks with UTC date-stamped checkInHistory.',
    width: 1440,
    height: 900,
  },
];

const LIFECYCLE_STAGES = [
  {
    code: 'STEP 01',
    title: 'Event Setup',
    detail: 'Owner or MANAGER creates an event slug, JSON formSchema, and custom pass layout dimensions.',
  },
  {
    code: 'STEP 02',
    title: 'Guest Onboarding',
    detail: 'Public slug registrations or 1-way .csv/.xlsx/.xls uploads generate unique 8-char ticketCode tokens.',
  },
  {
    code: 'STEP 03',
    title: 'QR Pass Compositing',
    detail: 'Sharp composites a QRCode buffer at clamped percentage bounds onto the Base64 pass template.',
  },
  {
    code: 'STEP 04',
    title: 'CID Dispatch Route',
    detail: 'Nodemailer attaches rendered pass images as CID email assets (Ethereal fallback when SMTP is unset).',
  },
  {
    code: 'STEP 05',
    title: 'Venue Check-In',
    detail: 'SCANNER / MANAGER roles verify ticketCode via camera or upload and append UTC dates to checkInHistory.',
  },
];

const SCHEMA_ROWS = [
  {
    surface: 'User / Account / Session / VerificationToken',
    role: 'Authentication',
    detail: 'NextAuth v5 beta PrismaAdapter combining bcryptjs credentials and Google OAuth sessions.',
  },
  {
    surface: 'Event',
    role: 'Workspace Root',
    detail: 'Stores public slug, dynamic formSchema JSON, landingTemplate, and custom pass template geometry.',
  },
  {
    surface: 'TeamMember (MANAGER | SCANNER)',
    role: 'Role Scoping',
    detail: 'Enforces @@unique([eventId, userId]) access scoping across dashboard mutations and venue check-in.',
  },
  {
    surface: 'Attendee',
    role: 'Ticketing Core',
    detail: 'Stores unique 8-character ticketCode, checkedInByUserId, and JSON array checkInHistory per guest.',
  },
  {
    surface: '/api/events/[id]/{upload, template, dispatch, scan, stats}',
    role: 'Route Handlers',
    detail: 'Batch createMany ingestion, Base64 template storage, Sharp CID mail dispatch, scan deduplication, and stats.',
  },
];

export const FormToFlowDossier: React.FC<{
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
        classification="FULL-STACK EVENT PLATFORM"
        problemStatement="Unify organizer event authoring, flexible guest onboarding (web registration forms plus spreadsheet batches), custom QR pass rendering, and venue door verification inside one role-scoped Next.js application."
        developmentContext="Collaborative 3-person build (K Dheeran, B Deepak, D Ruchit). My role focused on Backend & Systems Development—authentication workflows, Prisma schema wiring, XLSX parsing, Sharp QR pass compositing, email dispatch, and connected frontend flows."
        chapters={CHAPTERS}
        availableDepths={availableDepths}
        activeDepth={activeDepth}
        onChangeDepth={onChangeDepth}
        prevDossier={prevDossier}
        nextDossier={nextDossier}
      >
        <section id="overview" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 01 // COLLABORATIVE SYSTEM FRAMING</span>
            <h2 className={styles.chapterTitle}>Organizer Workspace &amp; Shared Scope</h2>
          </header>
          <DepthProse entry={project.sections.overview} activeDepth={activeDepth} />
          <div className={styles.proseColumn}>
            <p className={styles.proseSecondary}>
              Attribution remains explicitly shared across all three contributors: backend handlers,
              authentication integration, spreadsheet ingestion, and scanner endpoints fit together
              around shared PostgreSQL models rather than being presented as a solo product.
            </p>
          </div>
        </section>

        <section id="lifecycle" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 02 // OPERATIONAL FLOW</span>
            <h2 className={styles.chapterTitle}>Five-Stage Event &amp; Ticketing Choreography</h2>
          </header>
          <ol className={styles.sequenceStrip} aria-label="Form-To-Flow operational sequence">
            {LIFECYCLE_STAGES.map((stage) => (
              <li key={stage.code} className={styles.sequenceNode}>
                <span className={styles.sequenceStepCode}>{stage.code}</span>
                <h3 className={styles.sequenceTitle}>{stage.title}</h3>
                <p className={styles.sequenceDetail}>{stage.detail}</p>
              </li>
            ))}
          </ol>
          <DepthProse entry={project.sections.contribution} activeDepth={activeDepth} />
        </section>

        <section id="ingestion" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 03 // ATTENDEE IMPORT PIPELINE</span>
            <h2 className={styles.chapterTitle}>One-Way CSV / XLSX Ingestion Into Prisma</h2>
          </header>
          <div className={styles.proseColumn}>
            <p className={styles.prose}>
              Organizers can bypass public form submissions and batch-load attendee rosters directly
              through <code>/api/events/[id]/upload</code>. SheetJS parses uploaded{' '}
              <code>.csv</code>, <code>.xlsx</code>, and <code>.xls</code> workbooks and persists rows
              via Prisma <code>createMany</code>, assigning each record a unique 8-character{' '}
              <code>ticketCode</code>.
            </p>
          </div>
          <EvidencePlate exhibit={EXHIBITS[1]} onInspect={openExhibit} />
        </section>

        <section id="pass-engine" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 04 // IMAGE COMPOSITING &amp; DISPATCH</span>
            <h2 className={styles.chapterTitle}>Clamped Sharp QR Overlays &amp; Pass Preview</h2>
          </header>
          <DepthProse entry={project.sections.architecture} activeDepth={activeDepth} />
          <EvidencePlate exhibit={EXHIBITS[0]} onInspect={openExhibit} priorityHigh />
        </section>

        <section id="scanner" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 05 // VENUE DOOR VERIFICATION</span>
            <h2 className={styles.chapterTitle}>Role-Scoped Scanner &amp; Multi-Day Deduplication</h2>
          </header>
          <DepthProse entry={project.sections.decisions} activeDepth={activeDepth} />
          <EvidencePlate exhibit={EXHIBITS[2]} onInspect={openExhibit} />
        </section>

        <section id="schema" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 06 // PERSISTENCE &amp; ROUTE SURFACE</span>
            <h2 className={styles.chapterTitle}>PostgreSQL Models &amp; API Handlers</h2>
          </header>
          <div className={styles.specTableWrap}>
            <table className={styles.specTable}>
              <thead>
                <tr>
                  <th scope="col">Model / Endpoint</th>
                  <th scope="col">Layer</th>
                  <th scope="col">Verified Implementation Role</th>
                </tr>
              </thead>
              <tbody>
                {SCHEMA_ROWS.map((row) => (
                  <tr key={row.surface}>
                    <td>
                      <code>{row.surface}</code>
                    </td>
                    <td className={styles.specTableMono}>{row.role}</td>
                    <td>{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="boundaries" className={styles.chapter}>
          <header className={styles.chapterHeader}>
            <span className={styles.chapterEyebrow}>CHAPTER 07 // IMPLEMENTATION REALITY</span>
            <h2 className={styles.chapterTitle}>Verified Boundaries &amp; Engineering Reflections</h2>
          </header>
          <DepthProse entry={project.sections.validation} activeDepth={activeDepth} />
          <DepthProse
            entry={project.sections.reflections}
            activeDepth={activeDepth}
            showDepthIndicator={false}
          />
          <BoundaryNotice title="VERIFIED CODE BOUNDARY & STUB DISCLOSURES" items={project.limitations} />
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
