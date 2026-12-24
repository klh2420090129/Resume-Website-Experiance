import { assetUrl } from '../utils/assetUrl';
export type DepthLevel = 'understand' | 'explore' | 'investigate';

export type AttributionKind = 'collaborative' | 'solo' | 'mixed';

export interface SectionDepthContent {
  understand: string;
  explore: string;
  investigate?: string;
}

export interface CaseStudySections {
  overview: SectionDepthContent;
  contribution: SectionDepthContent;
  architecture: SectionDepthContent;
  decisions: SectionDepthContent;
  validation: SectionDepthContent;
  reflections: SectionDepthContent;
}

export interface EvidenceImage {
  id: string;
  tabLabel: string;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export type SchematicKey =
  | 'hazardous-cargo'
  | 'trustseal'
  | 'ldw-lka'
  | 'codeflow'
  | 'threeaddrgen';

export interface CaseStudyBase {
  slug: string;
  index: string;
  title: string;
  collaboration: 'Collaborative' | 'Solo';
  attributionKind: AttributionKind;
  badgeLabel: string;
  attributionNote?: string;
  roleSummary: string;
  tagline: string;
  stack: string[];
  limitations: string[];
  visualPlateLabel: string;
  schematicKey?: SchematicKey;
  evidenceImages?: EvidenceImage[];
  sections: CaseStudySections;
}

export interface FeaturedProject extends CaseStudyBase {
  kind: 'featured';
  heroImage?: string;
  heroWidth?: number;
  heroHeight?: number;
}

export interface BranchTopology {
  entryStages: string[];
  parallelBranches: Array<{
    name: string;
    detail: string;
  }>;
  convergeStage: string;
  feedbackLoop: string;
}

export interface CompilerProject extends CaseStudyBase {
  kind: 'compiler';
  subtitle: string;
  testMetric: string;
  pipeline: string[];
  branchTopology?: BranchTopology;
  summary: string;
}

export type SystemsCaseStudy = FeaturedProject | CompilerProject;

export interface CertificationItem {
  title: string;
  issuer: string;
  date?: string;
  expires?: string;
  tier: 'primary' | 'secondary' | 'foundational';
}

export type CapabilityTierKey = 'built' | 'used' | 'studied' | 'certified';

export interface CapabilityTier {
  key: CapabilityTierKey;
  index: string;
  label: string;
  premise: string;
  entries: Array<{
    title: string;
    evidence: string;
  }>;
}

export function getAvailableDepths(sections: CaseStudySections): DepthLevel[] {
  const levels: DepthLevel[] = ['understand', 'explore'];
  const entries = Object.values(sections) as SectionDepthContent[];
  const hasCompleteInvestigate = entries.every(
    (entry) => typeof entry.investigate === 'string' && entry.investigate.trim().length > 0,
  );
  if (hasCompleteInvestigate) {
    levels.push('investigate');
  }
  return levels;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    kind: 'featured',
    slug: 'form-to-flow',
    index: '01',
    title: 'Form-To-Flow',
    collaboration: 'Collaborative',
    attributionKind: 'collaborative',
    badgeLabel: 'COLLABORATIVE // 3 CONTRIBUTORS',
    attributionNote: 'Built with K Dheeran and B Deepak · Role: Backend & Systems Developer',
    roleSummary:
      'Backend & Systems Developer across a 3-person build (K Dheeran, B Deepak, D Ruchit): NextAuth v5 credentials & Google OAuth wiring, protected server actions and event API routes, Sharp + QRCode pass compositing, Nodemailer dispatch handlers, CSV/XLSX ingestion, and connected UI flows.',
    tagline: 'Full-stack event management, QR pass composition, and check-in workflow platform.',
    stack: [
      'Next.js 16.2.12',
      'React 19.2.4',
      'TypeScript 5',
      'Prisma 7.9.1',
      'PostgreSQL',
      'NextAuth v5 beta',
      'Nodemailer',
      'Sharp',
      'QRCode / html5-qrcode',
      'XLSX',
    ],
    limitations: [
      'Three-person collaborative build (K Dheeran, B Deepak, D Ruchit); not a solo project.',
      'Spreadsheet support imports .csv/.xlsx/.xls files one-way rather than maintaining bidirectional live Google Sheets synchronization.',
      'Dashboard verified-check-in KPI uses mocked 0.4 multiplier and /api/events/[id]/stats returns a placeholder sent: 0 count.',
      'Email dispatch defaults to Ethereal test SMTP (smtp.ethereal.email) unless production SMTP credentials are configured.',
    ],
    visualPlateLabel: 'FLAGSHIP APPLICATION CAPTURE // FORM-TO-FLOW',
    heroImage: assetUrl('assets/systems/form-to-flow-hero.webp'),
    heroWidth: 1440,
    heroHeight: 900,
    evidenceImages: [
      {
        id: 'overview',
        tabLabel: '01 Landing & Pass Preview',
        src: assetUrl('assets/systems/form-to-flow-hero.webp'),
        alt: 'Form-To-Flow event management hero interface showing registration and sample QR pass flow',
        caption:
          'Public landing preview with sample TechFest 2026 pass card (fictional attendee fixture; UI badge shows "Live Sync" text while backend supports XLSX upload).',
        width: 1440,
        height: 900,
      },
      {
        id: 'scanner',
        tabLabel: '02 QR Check-In Scanner',
        src: assetUrl('assets/systems/form-to-flow-scanner.webp'),
        alt: 'Form-To-Flow Ticket Scanner view for live QR camera and image-file verification',
        caption:
          'Door check-in scanner workspace supporting live camera scanning (html5-qrcode) and pass image verification.',
        width: 1440,
        height: 900,
      },
      {
        id: 'import',
        tabLabel: '03 Bulk Sheet Import',
        src: assetUrl('assets/systems/form-to-flow-import.webp'),
        alt: 'Form-To-Flow attendee import card for .csv, .xlsx, and .xls files',
        caption:
          'One-way spreadsheet ingestion pipeline parsing uploaded .csv/.xlsx/.xls files via SheetJS into PostgreSQL Attendee rows.',
        width: 1440,
        height: 900,
      },
    ],
    sections: {
      overview: {
        understand:
          'A collaborative Next.js full-stack event platform built by three team members to connect event creation, registration forms, spreadsheet guest import, QR pass composition, and venue check-in scanning.',
        explore:
          'Brings together authenticated organizer workspaces, role-scoped team scanners, XLSX batch guest imports, Sharp + QRCode image compositing, Nodemailer dispatch handlers, and public slug registration forms.',
        investigate:
          'Built on Next.js 16.2.12 App Router combining React 19.2.4, NextAuth 5.0.0-beta.32 (Credentials + Google), Prisma 7.9.1 with @prisma/adapter-pg on PostgreSQL, Server Actions (event/attendee/team mutations), and API route handlers under /api/events/[id]/*.',
      },
      contribution: {
        understand:
          'Worked as Backend & Systems Developer within a 3-member team (K Dheeran, B Deepak, D Ruchit), focusing on backend routes, auth workflows, QR ticketing, email integration, CSV/XLSX ingestion, and connected frontend flows.',
        explore:
          'Contributed to protected event/attendee actions, team permission checks (owner, MANAGER, SCANNER), bulk attendee parsing, pass image compositing, and check-in scan handlers.',
        investigate:
          'Source inspection shows coordinated route handlers across src/app/actions/* and src/app/api/events/[id]/*: bulk createMany import in upload/route.ts assigning 8-character ticketCode tokens, UTC date-stamped check-in history in scan/route.ts, template storage in template/route.ts, and CID image pass attachment dispatch in dispatch/route.ts.',
      },
      architecture: {
        understand:
          'Next.js App Router frontend and backend handlers share Prisma ORM models backed by PostgreSQL, handling both organizer dashboard operations and public guest registration.',
        explore:
          'Relational schema connects User, Account/Session (NextAuth PrismaAdapter), Event (formSchema JSON, landingTemplate, custom template layout), TeamMember roles, and Attendee records keyed by unique ticket codes.',
        investigate:
          'prisma/schema.prisma defines User, Account, Session, VerificationToken, Event, TeamMember (MANAGER | SCANNER, @@unique([eventId, userId])), and Attendee (unique ticketCode, JSON checkInHistory, checkedInByUserId). Authentication merges bcryptjs password credentials with Google OAuth via NextAuth v5 beta.',
      },
      decisions: {
        understand:
          'Focused on role-based access control for event check-in staff alongside flexible guest onboarding via either web registration forms or uploaded spreadsheets.',
        explore:
          'Clamped QR overlay coordinates inside custom pass images with Sharp, isolated public registration routes from dashboard mutations, and used JSON array date tracking for multi-day check-ins.',
        investigate:
          'dispatch/route.ts calculates pixel placement from percentage coordinates and clamps bounds with Math.max/Math.min before sharp.composite() merges a QRCode PNG buffer onto Base64 pass templates. scan/route.ts stores ISO UTC date strings inside Attendee.checkInHistory to prevent duplicate same-day check-ins across multi-day events.',
      },
      validation: {
        understand:
          'Core auth, CSV/XLSX import, QR pass template storage, and check-in scan routes operate against persisted models, while dashboard analytics and production mail delivery contain explicit unfinished boundaries.',
        explore:
          'Spreadsheet support imports .csv/.xlsx/.xls files rather than maintaining live Google Sheets sync; dispatch defaults to Ethereal test transport without external SMTP secrets; dashboard KPIs and stats endpoints include stubbed metrics.',
        investigate:
          'Inspected code defects/limits: src/app/dashboard/page.tsx computes mock recentVerifications = Math.floor(totalGuests * 0.4) with a static Activity Stream; /api/events/[id]/stats returns dummy sent: 0 because Attendee lacks an emailSent column; /api/events/[id]/dispatch falls back to smtp.ethereal.email unless SMTP env credentials are configured.',
      },
      reflections: {
        understand:
          'Coordinating frontend, design, and backend workflows across three contributors underscored the importance of explicit shared schemas and honest scope alignment.',
        explore:
          'Built practical familiarity with Prisma adapters, NextAuth v5 session handling, server image compositing, and debugging real multi-contributor integration gaps.',
        investigate:
          'Inspecting the codebase in production retrospect highlighted how missing schema fields (such as a persisted NotificationLog or emailSent flag) force analytics surfaces into client mocks—reinforcing schema-first observability modeling on future systems.',
      },
    },
  },
  {
    kind: 'featured',
    slug: 'hazardous-cargo-freight',
    index: '02',
    title: 'Hazardous Cargo Freight Planning Platform',
    collaboration: 'Collaborative',
    attributionKind: 'mixed',
    badgeLabel: 'PROJECT DOSSIER // TEAM 8 CONTEXT',
    attributionNote:
      'Commits attributed to SOA Team 8 Engineer · Paper & Team 8 docs credit 3 student authors (no solo claim retained)',
    roleSummary:
      'Project-level distributed systems architecture uniting Spring Cloud Gateway (:8080) & Eureka discovery, six Java 21 / Spring Boot 3.3.4 services, Apache Kafka async solver dispatch, Python OR-Tools CP-SAT 9.10 3D cargo packing, and an independent Java Zero-Trust validator.',
    tagline:
      '3D hazardous cargo placement, CP-SAT packing optimization, and independent Java constraint validation.',
    stack: [
      'Java 21',
      'Spring Boot 3.3.4',
      'Spring Cloud Gateway',
      'Eureka',
      'Spring Security (JWT / RBAC)',
      'MySQL 8.3 / H2',
      'Apache Kafka',
      'Python OR-Tools CP-SAT 9.10',
      'React 18 / Three.js',
    ],
    limitations: [
      'Attribution aligned cleanly with repository & Team 8 Hackathon records rather than an unsupported solo label.',
      'Single-compartment packing model with static planar 50% floor-support physics; CoG bounds marked informational only.',
      'Worker pytest suite passed 35/35 checks; frontend WIP branch has 3 TSX compile blockers in Vitest.',
      'Academic prototype; not a certified dangerous-goods operational compliance engine.',
    ],
    visualPlateLabel: 'ARCHITECTURE SCOPE // SPRING GATEWAY · KAFKA · OR-TOOLS CP-SAT · JAVA VALIDATOR',
    schematicKey: 'hazardous-cargo',
    heroImage: assetUrl('assets/systems/hazardous-cargo-3d.webp'),
    heroWidth: 2074,
    heroHeight: 1166,
    evidenceImages: [
      {
        id: 'viewer-3d',
        tabLabel: '3D Cargo Viewport',
        src: assetUrl('assets/systems/hazardous-cargo-3d.webp'),
        alt: 'Hazardous Cargo Planning Platform 3D Three.js container viewport with Class 3 and Class 1 cargo blocks',
        caption:
          'Interactive WebGL Three.js 40ft container viewport with synthetic planner@soa8.org RBAC session.',
        width: 2074,
        height: 1166,
      },
      {
        id: 'segregation-gate',
        tabLabel: 'Segregation Rejection',
        src: assetUrl('assets/systems/hazardous-cargo-segregation.webp'),
        alt: 'Independent 3D Validation Engine showing critical CMV-HAZ-1-3 segregation violation',
        caption:
          'Independent Java validator rejecting Class 3 vs Class 1 cargo at 1158 mm (< 3000 mm under rule CMV-HAZ-1-3).',
        width: 2074,
        height: 1166,
      },
    ],
    sections: {
      overview: {
        understand:
          'A distributed systems project developed in the Team 8 SOA Hackathon context, exploring 3D hazardous cargo placement by isolating constraint optimization from an independent Java validator behind Spring Boot services.',
        explore:
          'Coordinates cargo manifests through Spring Cloud Gateway, Eureka service discovery, and Apache Kafka messaging into an OR-Tools CP-SAT staged solver, then independently validates placement geometry, floor support, and CMV/IMDG hazmat segregation rules in Java.',
        investigate:
          'Six Java 21 / Spring Boot 3.3.4 services (:8081–:8086) sit behind Spring Cloud Gateway (:8080) with JJWT RBAC enforcement and MySQL 8.3 / H2 persistence, dispatching soa.s06.t08.optimization.commands to Python worker OR-Tools CP-SAT 9.10 before validation-service (:8086) recomputes canonical rules.',
      },
      contribution: {
        understand:
          'Repository commits run under the shared SOA Team 8 Engineer author while academic documentation lists three student collaborators; no individual contribution split is invented or overstated here.',
        explore:
          'The system spans a React 18 Three.js 3D viewport + 2D SVG fallback, Spring Cloud JWT/RBAC service boundaries, asynchronous Kafka orchestration with an outbox pattern, and untrusted-solver re-verification.',
        investigate:
          'Key architectural invariants in source include OutboxPublisherService in compartment-service (:8084), canonical rule snapshots (snap-2026-q4-v1) in compatibility-rule-service (:8083), SQLite DedupStore in workers/optimizer-worker, and SHA-256 candidate digests in IndependentValidator.java.',
      },
      architecture: {
        understand:
          'Separates client visualization, API gateway & microservice orchestration, asynchronous Python packing solver execution, and deterministic Java constraint verification.',
        explore:
          'React + Vite + TypeScript UI connects via Spring Cloud Gateway to six Spring Boot services; optimization-service publishes Kafka commands consumed by Python CP-SAT, and validation-service independently approves or rejects candidate coordinates.',
        investigate:
          'IndependentValidator.java checks axis-aligned bounding-box (AABB) collisions, >= 50% planar floor-support constraints, centre-of-gravity informational metrics, and hazmat distance matrices from compatibility-rule-service before compartment-service transitions workflow state to APPROVED.',
      },
      decisions: {
        understand:
          'Treated the mathematical optimizer as an untrusted proposal generator rather than an authority on dangerous-goods safety.',
        explore:
          'Ordered CP-SAT solving as a staged objective (maximize placements, packed volume, front compactness) alongside a Java heuristic fallback, while locking rule snapshots and SHA-256 candidate digests across approval checks.',
        investigate:
          'Pairing asynchronous Kafka workers with SQLite deduplication prevents duplicate solver execution across retries, while separating 2D SVG floorplan fallback from Three.js ensures spatial inspection degrades cleanly when WebGL is constrained.',
      },
      validation: {
        understand:
          'Python optimizer worker tests and high-resolution 3D UI captures confirm valid placements and CMV-HAZ-1-3 hazard rejections; frontend tests reflect an active WIP branch.',
        explore:
          'Worker pytest passed 35/35 checks; preexisting 2074×1166 captures confirm WebGL 3D placement and 1158 mm Class 3/Class 1 rejection. Three TSX transform errors currently block three of eleven Vitest frontend files.',
        investigate:
          'Executed audit metrics: workers/optimizer-worker pytest -> 35 passed (4.33s); frontend Vitest -> 44 passed across 8 test files, with AuthFlow.test.tsx, PlannerReviewPage.test.tsx, and CandidateViewer3D.test.tsx failing JSX compilation on uncommitted WIP edits. Full 9-service runtime was not launched in portfolio verification.',
      },
      reflections: {
        understand:
          'Separating solver heuristics from independent deterministic validation creates a far stronger safety verification posture than trusting solver output alone.',
        explore:
          'Distributed event workflows demand explicit idempotency keys, rule snapshot versioning, and honest attribution when shared engineering history is reviewed.',
      },
    },
  },
  {
    kind: 'featured',
    slug: 'trustseal',
    index: '03',
    title: 'TrustSeal',
    collaboration: 'Solo',
    attributionKind: 'solo',
    badgeLabel: 'SOLO VERIFIED',
    attributionNote: '100% solo build · Information Assurance & Security (24CS3105)',
    roleSummary:
      'Solo applied cryptography and document verification platform: FastAPI + PyCA cryptography backend implementing streamed 64 KB SHA-512 digests, RSA 2048 signer keys, RSA-PSS signatures (MGF1 SHA-512), a simulated 4096-bit X.509 v3 Root CA, tamper detection, and SQLite audit exports.',
    tagline:
      'Document authentication and single-bit tamper detection via SHA-512, RSA-PSS, and a simulated X.509 v3 Root CA.',
    stack: [
      'Python 3.12 / 3.13',
      'FastAPI',
      'PyCA cryptography',
      'SQLAlchemy',
      'SQLite',
      'React 19',
      'TypeScript',
      'Vite 8',
      'SHA-512 / RSA-PSS / X.509 v3',
    ],
    limitations: [
      'Simulated 4096-bit Root CA environment for academic security study; not a WebPKI-trusted public CA.',
      'Local Root CA private key artifacts remain strictly offline outside this portfolio and exports.',
      '39/39 pytest tests passed in an isolated scratch sandbox with synthetic test records.',
    ],
    visualPlateLabel: 'TRUST PIPELINE // SHA-512 · RSA-PSS · SIMULATED 4096-BIT X.509 ROOT CA',
    schematicKey: 'trustseal',
    heroImage: assetUrl('assets/systems/trustseal-authentic.webp'),
    heroWidth: 1440,
    heroHeight: 900,
    evidenceImages: [
      {
        id: 'authentic',
        tabLabel: 'Scenario 01: AUTHENTIC',
        src: assetUrl('assets/systems/trustseal-authentic.webp'),
        alt: 'TrustSeal Demo Mode verifying Scenario 01 as AUTHENTIC with trusted Root CA and SHA-512 digest',
        caption:
          'Isolated sandbox run: Scenario 01 verifies unaltered bytes (AUTHENTIC, RSA-PSS valid, Alice Demo Signer).',
        width: 1440,
        height: 900,
      },
      {
        id: 'tampered',
        tabLabel: 'Scenario 02: TAMPERED',
        src: assetUrl('assets/systems/trustseal-tamper.webp'),
        alt: 'TrustSeal Demo Mode catching a 1-byte mutation with TAMPER DETECTED verdict and avalanche SHA-512 hash',
        caption:
          'Scenario 02 detects a 1-byte document change via SHA-512 avalanche mismatch and RSA-PSS rejection.',
        width: 1440,
        height: 900,
      },
    ],
    sections: {
      overview: {
        understand:
          'A solo applied cryptography application enabling users to sign documents, issue X.509 v3 certificates under a simulated 4096-bit Root CA, and detect single-bit file tampering.',
        explore:
          'Connects a FastAPI + PyCA cryptography backend and SQLite audit trail to a React 19 / TypeScript verification interface across Integrity (SHA-512), Authentication (RSA-PSS), and Trust (X.509 v3 CA hierarchy).',
        investigate:
          'Implemented in backend/app/crypto/ (hashing.py, keys.py, signatures.py, certificates.py) and FastAPI endpoints (/api/hash, /api/keys/generate, /api/sign, /api/verify, /api/certificates/*, /api/verify/certificate, /api/history/*, /api/demo/vectors) using PyCA cryptography rather than simulated hashes.',
      },
      contribution: {
        understand:
          'Designed and built solo for Information Assurance and Security coursework (24CS3105), covering backend cryptography modules, SQLAlchemy persistence, REST APIs, and frontend views.',
        explore:
          'Authored RSA keypair/certificate generation, X.509 extension validation, streamed SHA-512 document hashing, SQLite verification logging, and four demo verification scenarios.',
        investigate:
          'Implemented 64 KB chunked SHA-512 streaming digests (128-hex output), 2048-bit RSA signer keypairs + 4096-bit simulated Root CA issuance (e=65537), RSA-PSS signing/verification with MGF1(SHA-512) and maximum salt length, and CSV/JSON audit history exports.',
      },
      architecture: {
        understand:
          'Splits verification into three sequential checks—X.509 trust chain, SHA-512 digest integrity, and RSA-PSS signature validity—recording every outcome to SQLite.',
        explore:
          'Signer certificates carry BasicConstraints(ca=False), KeyUsage, SubjectKeyIdentifier, and AuthorityKeyIdentifier signed by the 4096-bit Root CA, gating document signature verification before recording audit rows.',
        investigate:
          'verify_x509_certificate() in certificates.py parses PEM/DER ASN.1 bytes, checks UTC validity windows, enforces end-entity CA=False constraints, validates issuer/Root CA signature, computes deterministic SHA-512 cert fingerprints, and classifies outcomes as AUTHENTIC, TAMPER_DETECTED, UNTRUSTED, or INVALID_CERTIFICATE.',
      },
      decisions: {
        understand:
          'Used established PyCA primitives instead of custom math and enforced strict failure classification over silent fallbacks.',
        explore:
          'Added Scenario A–D live demo vectors and JSON/CSV audit export routes while ensuring private key material is never exposed in verification logs or exports.',
        investigate:
          'Chose RSA-PSS with PSS.MAX_LENGTH salt and SHA-512 over legacy PKCS#1 v1.5 padding, separated standalone public-key checks (/api/verify) from full X.509 chain verification (/api/verify/certificate), and excluded private key material from OperationAudit records and CSV/JSON exports.',
      },
      validation: {
        understand:
          'Verified in an isolated scratch sandbox with 39 passing automated tests covering hashing, RSA-PSS tamper sensitivity, rogue certificates, malformed ASN.1 payloads, and audit exports.',
        explore:
          'Sandbox execution passed 39 tests across Phases 2–4 and live UI verification confirmed Scenario 01 Authentic, Scenario 02 1-byte Tamper Detected, and 15 SQLite audit records without exposing private keys.',
        investigate:
          'Executed pytest -q tests against an isolated sandbox copy (excluding offline private key directories): 39 passed, 1 warning in 8.29s covering test_crypto.py, test_certificates.py (Scenarios A–D), test_phase4.py (CSV/JSON & zero-private-key invariants), and test_health.py.',
      },
      reflections: {
        understand:
          'Highlighted how cryptographic primitives interact as a complete trust system where one misconfigured check weakens every guarantee.',
        explore:
          'Clarified why binding public keys through X.509 extensions (BasicConstraints and KeyUsage) matters as much as the signature algorithm itself.',
        investigate:
          'Implementing both signature math and X.509 policy checks demonstrated why verifying KeyUsage and CA=False alongside RSA-PSS prevents valid leaf certificates from masquerading as intermediate authorities.',
      },
    },
  },
  {
    kind: 'featured',
    slug: 'ldw-lka-simulator',
    index: '04',
    title: 'LDW & LKA Web Simulator',
    collaboration: 'Collaborative',
    attributionKind: 'mixed',
    badgeLabel: 'COURSE RESEARCH // SIL SIMULATOR',
    attributionNote:
      '7/7 repository commits by klh2420090129 · Course documentation & paper list 3 student contributors (24AAS3101)',
    roleSummary:
      'Software-in-the-Loop (SIL) ADAS browser simulator pairing classical Canny/Sobel polynomial fitting, optional ONNX Runtime Web U-Net inference, simulated 2D planar LiDAR fallback, TTLC estimation, bounded PD lane-keeping steering control, and an HTML5 Canvas / Recharts HUD.',
    tagline:
      'Browser-based Software-in-the-Loop lane perception, TTLC departure warning, and bounded PD lane-keeping control.',
    stack: [
      'React 19.2.8',
      'TypeScript 6',
      'Vite 8.2',
      'HTML5 Canvas (60 FPS)',
      'ONNX Runtime Web 1.21',
      'Recharts 3.10',
      'Web Audio API',
      'Tailwind CSS 4',
    ],
    limitations: [
      'Strictly a Software-in-the-Loop (SIL) educational simulator; not physical vehicle HIL or ISO 26262 automotive safety software.',
      'No automated unit test runner configured in package.json; verified via live Demo 1 / Demo 2 execution at 1440×900 & 390×844.',
      'Engineering authorship: 7/7 git commits by klh2420090129 while coursework paper & README credit a 3-student group.',
    ],
    visualPlateLabel: 'SIL CONTROL LOOP // PERCEPTION · ARBITRATION · TTLC · BOUNDED PD STEERING',
    schematicKey: 'ldw-lka',
    heroImage: assetUrl('assets/systems/ldw-lka-hud.webp'),
    heroWidth: 1440,
    heroHeight: 900,
    evidenceImages: [
      {
        id: 'lka-hud',
        tabLabel: 'Live Demo 2 (LKA HUD)',
        src: assetUrl('assets/systems/ldw-lka-hud.webp'),
        alt: 'LDW and LKA Web Simulator HUD in Demo 2 LKA mode showing +0.98m offset, -5.0 degree steering intervention, and TTLC breach alert',
        caption:
          'Live Demo 2 (LKA): +0.98 m lateral offset, -5.0 deg closed-loop steering intervention, 0.00 s TTLC departure alert.',
        width: 1440,
        height: 900,
      },
    ],
    sections: {
      overview: {
        understand:
          'An interactive browser-based Software-in-the-Loop (SIL) simulator built for coursework (24AAS3101) to study lane detection, departure timing, driver alerts, and closed-loop steering assistance.',
        explore:
          'Combines synthetic road geometry presets, classical vision + optional ONNX Runtime Web U-Net inference, a deterministic arbitration state machine, and a bounded Proportional-Derivative (PD) steering controller driving a 60 FPS Canvas HUD.',
        investigate:
          'Separates perception (cameraGeometry.ts Canny/Sobel polynomial fitting, depthwise-separable U-Net via onnxruntime-web, virtual 2D planar LiDAR fallback), state estimation (lateral offset, heading error, TTLC), and lkaController.ts kinematic bicycle feedback.',
      },
      contribution: {
        understand:
          'All 7 repository commits on GitHub (klh2420090129) were authored directly while academic report files credit a three-student group for the coursework submission.',
        explore:
          'Implemented real-time browser perception fallback switching, deterministic supervisory arbitration (NORMAL_LANE_DETECTION -> ARBITRATION -> FALLBACK), Web Audio alerts, Recharts telemetry charts, and CSV benchmark export.',
      },
      architecture: {
        understand:
          'Real-time closed-loop pipeline running in browser main loop: road input -> perception & arbitration -> state estimation -> LDW audio/HUD warning or LKA steering correction.',
        explore:
          'When primary camera confidence degrades, a supervisory state machine arbitrates smoothly to virtual 2D LiDAR lane boundaries while computing Time-to-Lane-Crossing (TTLC) and clamping PD steering authority to +/-5.0 degrees.',
      },
      decisions: {
        understand:
          'Kept perception fallback deterministic and bounded steering gains explicitly so simulation instability never looks like magical autonomy.',
        explore:
          'Isolated browser simulation physics (kinematic bicycle model + Canvas rendering + Web Audio synthesis) cleanly from external hardware assumptions, labeling the interface 24AAS3101 · SIL Prototype throughout.',
      },
      validation: {
        understand:
          'Verified interactively through live built-app runs (Demo 1 LDW & Demo 2 LKA) across desktop and mobile viewports; no automated unit test runner exists in package.json.',
        explore:
          'Desktop 1440×900 live run verified +0.98 m offset, -5.0 deg LKA intervention, and 0.00 s TTLC alerts with 0 console errors. Mobile 390×844 measured scrollWidth 384 (minor top-bar mute icon clipping observed honestly).',
      },
      reflections: {
        understand:
          'Building arbitration logic across unreliable sensors showed how fallback state machines matter at least as much as nominal lane detection accuracy.',
        explore:
          'Reinforced explicit labeling of simulation fidelity vs physical automotive control constraints.',
      },
    },
  },
];

/* Non-rendered historical project records preserved for route safety while excluded from /systems visible exhibition cards */
export const HELD_CASE_STUDIES: FeaturedProject[] = [
  {
    kind: 'featured',
    slug: 'faculty-student-appointment',
    index: 'HELD-01',
    title: 'Faculty–Student Appointment Management System',
    collaboration: 'Collaborative',
    attributionKind: 'collaborative',
    badgeLabel: 'HELD ARCHIVE // COLLABORATIVE',
    roleSummary:
      'Collaborative team build; contributed on the Express/MongoDB backend APIs, Mongoose schemas, Google OAuth & JWT authentication, protected booking/scheduling routes, validation, and debugging. Important boundary: frontend appointmentService.js uses browser LocalStorage separately from the Express/MongoDB backend.',
    tagline:
      'Collaborative scheduling project with LocalStorage frontend flows and a separate Express/MongoDB API.',
    stack: [
      'React (LocalStorage Client)',
      'Express',
      'MongoDB',
      'Mongoose',
      'Google OAuth',
      'JWT Auth',
      'REST APIs',
    ],
    limitations: [
      'Excluded from visible /systems exhibition until external repository source & live captures are audited locally.',
      'Frontend appointmentService.js stores booking state in browser LocalStorage and is not wired end-to-end to the Express/MongoDB backend.',
    ],
    visualPlateLabel:
      'INTEGRATION BOUNDARY // CLIENT LOCALSTORAGE VS. EXPRESS + MONGODB REST API',
    sections: {
      overview: {
        understand:
          'A collaborative scheduling application pairing a React client (persisting via LocalStorage in appointmentService.js) with a separately implemented Express, MongoDB, Google OAuth, and JWT backend API.',
        explore:
          'Frontend UI workflows run on LocalStorage state via appointmentService.js, while backend development focused on REST routes, Mongoose data modeling, OAuth/JWT guards, and slot-conflict validation.',
      },
      contribution: {
        understand:
          'Focused on backend API development with Express and MongoDB/Mongoose, Google OAuth & JWT authentication, scheduling rules, input validation, and API debugging.',
        explore:
          'Built protected route middleware, faculty availability and booking validation handlers, and error debugging—while documenting that frontend booking state remained LocalStorage-based.',
      },
      architecture: {
        understand:
          'Split boundary between client-side LocalStorage service state (appointmentService.js) and the Node/Express + MongoDB REST API layer.',
        explore:
          'Backend defines Express controllers, JWT/Google OAuth middleware, and Mongoose schemas for users, slots, and appointments, operating independently of the frontend LocalStorage persistence module.',
      },
      decisions: {
        understand:
          'Isolated authentication and conflict validation in Express middleware and Mongoose schemas rather than trusting incoming booking payloads.',
        explore:
          'Separated slot validation rules from route wiring so backend endpoints remained testable even before client-server persistence integration was completed.',
      },
      validation: {
        understand:
          'Tested backend API endpoints, auth boundaries, and booking validation independently; local source repository not stored inside current workspace.',
        explore:
          'Kept held from active /systems exhibition panels in Stage D2 pending verifiable local source code and screenshots.',
      },
      reflections: {
        understand:
          'Highlighted the necessity of agreeing on shared persistence contracts early in collaborative student teams.',
        explore:
          'Strengthened debugging discipline around API request/response verification and keeping architectural boundaries honest.',
      },
    },
  },
  {
    kind: 'featured',
    slug: 'unified-infrastructure-monitoring',
    index: 'HELD-02',
    title: 'Unified Infrastructure Monitoring Dashboard',
    collaboration: 'Solo',
    attributionKind: 'solo',
    badgeLabel: 'HELD ARCHIVE // SOLO',
    roleSummary:
      'Solo full-stack monitoring simulation exploring simulated telemetry streams via Socket.IO, heuristic trend forecasting, autoscaling/cost scenarios, dependency views, and audit workflows.',
    tagline: 'Simulated infrastructure telemetry, Socket.IO streaming, and heuristic forecasting.',
    stack: [
      'React',
      'Vite',
      'TypeScript',
      'Tailwind CSS',
      'Recharts',
      'Node.js / Express',
      'Socket.IO',
      'MongoDB Atlas (In-Memory Fallback)',
      'JWT',
      'Docker',
    ],
    limitations: [
      'Excluded from visible /systems exhibition in Stage D2 because source repository is not present locally for re-audit.',
      'Operates on simulated metrics and heuristic trend formulas rather than live telemetry or trained ML models.',
    ],
    visualPlateLabel:
      'SIMULATION BOUNDARY // SOCKET.IO TELEMETRY · HEURISTIC FORECASTING · FALLBACK STORAGE',
    sections: {
      overview: {
        understand:
          'A solo infrastructure monitoring simulation dashboard aggregating synthetic telemetry streams, real-time Socket.IO events, dependency maps, and heuristic capacity forecasts.',
        explore:
          'Pairs a React/Vite/TypeScript + Recharts interface with an Express and Socket.IO backend supporting MongoDB Atlas persistence with an automatic in-memory fallback and Docker containerization.',
      },
      contribution: {
        understand:
          'Designed and built solo across the React telemetry UI, Recharts visualizations, Express/Socket.IO backend, JWT auth guards, and metric simulator.',
        explore:
          'Implemented simulated threshold generation, heuristic autoscaling/cost scenario views, and fallback persistence logic for offline or Atlas-free development.',
      },
      architecture: {
        understand:
          'Three-tier simulation flow from server-side metric generators through Socket.IO websockets and REST endpoints into a Recharts frontend.',
        explore:
          'Node/Express + Socket.IO pushes live simulated node metrics to React views while reading/writing alert configurations to MongoDB Atlas or in-memory state behind JWT-protected routes.',
      },
      decisions: {
        understand:
          'Kept telemetry synthetic and forecasting heuristic so scenarios remain deterministic and inspectable without external cloud bills or live agents.',
        explore:
          'Included an in-memory storage fallback and Docker packaging so core dashboard workflows remain runnable when external database connectivity is unavailable.',
      },
      validation: {
        understand:
          'Explored normal, degraded, and autoscaling simulation states during development; full end-to-end tests not available locally for Stage D2 re-audit.',
        explore:
          'Explicitly scoped as a simulated monitoring environment and held from active /systems exhibition panels.',
      },
      reflections: {
        understand:
          'Clarified how UI density, threshold noise, and state update frequency affect incident readability.',
        explore:
          'Reinforced separating simulated data generators cleanly from persistence and alert logic.',
      },
    },
  },
];

export const COMPILER_SPOTLIGHT: CompilerProject[] = [
  {
    kind: 'compiler',
    slug: 'codeflow',
    index: '05',
    title: 'CodeFlow',
    collaboration: 'Solo',
    attributionKind: 'solo',
    badgeLabel: 'SOLO VERIFIED // 328 PASSED',
    attributionNote: '6/6 repository commits by klh2420090129 · 12 formal phases · 8 IDE stage pills',
    subtitle: '12-Phase Educational Compiler & Custom Stack VM (MiniLang Core + 5 Subset Frontends)',
    testMetric: '328 passed (pytest across core phases, 5 adapters & Flask API)',
    roleSummary:
      'Solo modular 12-phase compiler pipeline in Python processing MiniLang core programs plus 5 experimental subset adapters (Python, C, C++, Java, JavaScript) down to custom Stack VM bytecode execution with zero eval().',
    tagline:
      '12-phase transparent compiler pipeline with CFG analysis, explained optimizations (-42.86% arithmetic reduction trace), bytecode emission, and Stack VM execution.',
    stack: [
      'Python 3.12',
      'Flask 3.1.0 API',
      'MiniLang Core',
      '5 Subset Frontends',
      'LL(1) Recursive Descent',
      'TAC & CFG',
      'Multi-Pass Optimizer',
      'Custom Stack VM',
    ],
    limitations: [
      'MiniLang is the primary core language; Python, C, C++, Java, and JS frontends translate constrained educational subsets into the shared MiniLang AST.',
      'Web IDE pipeline header renders 8 consolidated stage badges backing all 12 sequential backend compiler passes.',
      'Mobile 390×844 IDE layout overflows horizontally (894 px > 390 px), clipping the right inspector panel on narrow screens.',
    ],
    visualPlateLabel: '12-PHASE COMPILER TOPOLOGY // MINILANG CORE -> STACK VM',
    schematicKey: 'codeflow',
    evidenceImages: [
      {
        id: 'cfg-trace',
        tabLabel: 'CFG Inspector',
        src: assetUrl('assets/systems/codeflow-cfg.webp'),
        alt: 'CodeFlow live IDE displaying Loops (While) execution output and 4-block Control Flow Graph',
        caption:
          'Loops (While) preset showing execution output (0..4), 8 consolidated IDE stage indicators, and CFG Inspector (Blocks: 4, Edges: 4).',
        width: 1440,
        height: 900,
      },
      {
        id: 'optimizer-trace',
        tabLabel: 'Optimizer (-42.86%)',
        src: assetUrl('assets/systems/codeflow-optimizer.webp'),
        alt: 'CodeFlow Optimized TAC Inspector showing 7 to 4 instruction reduction (-42.86%) and step explanations',
        caption:
          'Arithmetic Operations preset: Constant Propagation + Folding reduce TAC instructions from 7 to 4 (-42.86% in this example) with per-step explanations.',
        width: 1440,
        height: 900,
      },
      {
        id: 'vm-trace',
        tabLabel: 'Stack VM Trace',
        src: assetUrl('assets/systems/codeflow-vm.webp'),
        alt: 'CodeFlow VM Inspector displaying instruction pointer, PUSH/STORE/JMP bytecode, operand stack, and memory frame state',
        caption:
          'Custom Stack VirtualMachine executing emitted bytecode step by step without Python eval().',
        width: 1440,
        height: 900,
      },
    ],
    pipeline: [
      '01 Lexer',
      '02 LL(1) Parser',
      '03 Typed AST',
      '04 Semantic & Symbol Table',
      '05 TAC Generation',
      '06 Basic Blocks',
      '07 Control Flow Graph',
      '08 Multi-Pass Optimizer',
      '09 Explanation Trace',
      '10 Stack Bytecode',
      '11 Custom Stack VM',
      '12 Execution Trace',
    ],
    summary:
      'Executes MiniLang core programs plus 5 experimental subset adapters transparently across all 12 sequential compiler passes down to custom Stack VM frame traces without eval().',
    sections: {
      overview: {
        understand:
          'A solo 12-phase compiler laboratory turning MiniLang core source (plus modular frontends for C, C++, Java, JavaScript, and Python) into intermediate graphs, optimized TAC, stack bytecode, and traced VM execution.',
        explore:
          'Exposes every intermediate artifact—tokens, typed AST, scoped symbol table, Three-Address Code, Basic Blocks, CFG edges, optimization explanations, stack instructions, and step-by-step VM execution state.',
        investigate:
          'compiler/pipeline.py orchestrates all 12 stages in compile_source(source, execute, trace, language), routing language adapters (frontends/c, cpp, java, javascript, python) into CodeFlow AST nodes before shared semantic validation, IR generation, analysis, optimization, codegen, and VM execution.',
      },
      contribution: {
        understand:
          'Architected and built solo (6/6 Git commits) without black-box parser generators or Python eval() execution.',
        explore:
          'Implemented the recursive-descent parser, lexical scope stack, TAC quadruple emitter, Basic Block leader detector, CFG edge builder, optimization pass tracker, and Stack VM interpreter.',
        investigate:
          'Authored dedicated modules for scanning (lexer.py), parsing (parser.py), semantic checking (analyzer.py, symbol_table.py), TAC generation (tac.py), leader/CFG derivation (basic_blocks.py, cfg.py), multi-pass optimization (optimizer.py), bytecode emission (codegen.py), and traced VM execution (virtual_machine.py).',
      },
      architecture: {
        understand:
          'Follows a strict 12-phase pipeline separating frontend parsing adapters from shared MiniLang intermediate analysis, optimization, bytecode emission, and VM execution.',
        explore:
          'Passes serialize structured payloads at every phase boundary so the interactive IDE can inspect CFG branches, before/after optimization steps, bytecode opcodes, and operand stack snapshots.',
        investigate:
          'Intermediate TAC (Assignment, Binary, Unary, Label, Goto, ConditionalJump, Print) partitions at leader rules into BasicBlocks connected via typed CFGEdges (jump, true, false, fallthrough). Optimizer logs structured OptimizationStep records across Constant Propagation, Constant Folding, Algebraic Simplification, and Dead Code Elimination.',
      },
      decisions: {
        understand:
          'Prioritized pedagogical observability across all 12 textbook stages over hidden optimization or native machine compilation shortcuts.',
        explore:
          'Targeted an isolated custom Stack VM (PUSH, LOAD, STORE, arithmetic/comparison ops, JMP/JMP_IF_FALSE/JMP_IF_TRUE, PRINT, HALT) so runtime memory and stack frames remain inspectable step by step.',
        investigate:
          'Lowered external language frontends into the canonical MiniLang AST so Basic Block analysis, CFG construction, optimization reasoning traces, and Stack VM codegen work uniformly without duplicating backend passes per language.',
      },
      validation: {
        understand:
          'Verified with 328 passing automated pytest tests across all 12 core compiler stages, all 5 frontend subset adapters, and Flask /api/compile endpoints.',
        explore:
          'Executing python -m pytest with Python 3.12 passed 328 tests in 1.75s; live IDE verification confirmed Loops (While) 4-block CFG output and -42.86% instruction reduction (7 -> 4) in Arithmetic Operations.',
        investigate:
          'Full test suite run confirmed 328 passed across core compiler, multilingual frontend adapters, and Flask API checks (earlier virtualenv launcher binary referenced an outdated user path, resolved cleanly via system Python + venv site-packages). Mobile IDE viewport shows 894 px horizontal scroll width on 390 px screens.',
      },
      reflections: {
        understand:
          'Building every phase explicitly revealed how clean intermediate abstractions simplify downstream analysis and optimization passes.',
        explore:
          'Reinforced why CFG edge modeling and optimization reasoning logs make compiler transformations understandable to inspect.',
        investigate:
          'Emitting structured OptimizationStep traces alongside TAC rewrites forced each optimization rule to preserve clear preconditions and dead-code safety boundaries across control-flow merges.',
      },
    },
  },
  {
    kind: 'compiler',
    slug: 'threeaddrgen',
    index: '06',
    title: 'ThreeAddrGen',
    collaboration: 'Collaborative',
    attributionKind: 'mixed',
    badgeLabel: 'HACKATHON BUILD (PS-06) // 65 PASSED',
    attributionNote:
      'Commits under CD Hackathon Team on klh2420090129/CD-Hackathon · Attribution unconfirmed solo/team (presented neutrally)',
    subtitle: 'Branching Postfix/SDT & Dragon Book Backpatching Compiler Lab (Pure Python 3.12 Stdlib)',
    testMetric: '65 passed (pytest across lexer, parser, postfix, SDT, TAC, backpatch & API)',
    roleSummary:
      'Zero-dependency Python 3.12 standard-library compiler translator (with http.server API & vanilla JS lab) implementing restricted C-like lexing/parsing, parallel Postfix + SDT evaluation, and Dragon Book backpatching across 13-quadruple boolean short-circuit programs.',
    tagline:
      'Non-linear Postfix + SDT attribute evaluation converging into Three-Address Code quadruples with makelist/merge/backpatch feedback.',
    stack: [
      'Python 3.12 Stdlib (0 runtime deps)',
      'http.server API',
      'Vanilla HTML / CSS / JS',
      'Recursive-Descent Parser',
      'SDT Attribute Evaluator',
      'Postfix (RPN) Emitter',
      'TAC Quadruples',
      'Backpatching Engine',
    ],
    limitations: [
      'Restricted C-like subset (int, float, assignments, relational ops, if-else, while, && / || / !); omits pointers, structs, and custom functions.',
      'Commits carry generic handle "CD Hackathon Team" on personal repository; attribution kept neutral rather than asserting definitively solo.',
      'Educational intermediate-code lab (no machine binary emission); mobile lab view overflows at 659 px vs 390 px.',
    ],
    visualPlateLabel: 'BRANCHING TOPOLOGY // PARSER -> [POSTFIX + SDT] -> TAC & BACKPATCHING ENGINE',
    schematicKey: 'threeaddrgen',
    evidenceImages: [
      {
        id: 'backpatch-log',
        tabLabel: 'Backpatching Log',
        src: assetUrl('assets/systems/threeaddrgen-backpatch.webp'),
        alt: 'ThreeAddrGen lab showing 04_boolean_short_circuit.c with 16 chronological makelist, merge, and backpatch steps',
        caption:
          '04_boolean_short_circuit.c compiling into 13 TAC instructions with 16-row makelist / merge / backpatch execution log.',
        width: 1440,
        height: 900,
      },
      {
        id: 'tac-quads',
        tabLabel: 'TAC Quadruples',
        src: assetUrl('assets/systems/threeaddrgen-tac.webp'),
        alt: 'ThreeAddrGen Three-Address Code panel showing color-coded instructions (0) through (12) halt',
        caption:
          'Short-circuit control flow lowered into contiguous 0-based quadruples with resolved forward jump targets.',
        width: 1440,
        height: 900,
      },
    ],
    pipeline: [
      '01 Lexer',
      '02 Parser & AST',
      '03a Postfix Generator (Parallel)',
      '03b SDT Annotator (Parallel)',
      '04 TAC Quadruples & Backpatching Engine',
    ],
    branchTopology: {
      entryStages: ['01 Lexer', '02 Recursive-Descent Parser / AST'],
      parallelBranches: [
        {
          name: '03a // PostfixGenerator',
          detail: 'Parallel Branch A: RPN expression lowering',
        },
        {
          name: '03b // SDTAnnotator',
          detail: 'Parallel Branch B: Synthesized E.addr / E.type / E.code + Inherited scope_level',
        },
      ],
      convergeStage: '04 // TACGenerator & BackpatchEngine (0-Based Quadruples)',
      feedbackLoop: 'makelist(i) -> merge(p1, p2) -> backpatch(p, target)',
    },
    summary:
      'Translates a restricted C-like subset in zero-dependency Python 3.12 stdlib, branching AST passes into parallel Postfix and SDT attribute evaluation before converging into short-circuit TAC with makelist, merge, and backpatch.',
    sections: {
      overview: {
        understand:
          'A hackathon compiler workbench built in zero-dependency Python 3.12 stdlib and vanilla web UI that translates restricted C-like code into Three-Address Code quadruples with trace visualization.',
        explore:
          'Models real textbook Syntax-Directed Translation and boolean short-circuiting: Lexer and Parser feed parallel Postfix and SDT attribute passes, which drive the TAC and Backpatching Engine.',
        investigate:
          'compiler/driver.py runs Lexer -> Parser -> SDTAnnotator and PostfixGenerator from the shared AST, then TACGenerator coordinates BackpatchEngine to emit contiguous 0-based Quadruple instructions and log every evaluation and backpatch step.',
      },
      contribution: {
        understand:
          'Developed under the CD Hackathon Team handle (PS-06) on the klh2420090129/CD-Hackathon repository; attribution is presented neutrally at project scope until individual collaborator confirmation.',
        explore:
          'Covers every compiler pass from pure-stdlib Python HTTP endpoints and sample C fixtures through synthesized/inherited SDT tracing and chronological backpatch logs.',
        investigate:
          'Implemented modules include BackpatchEngine (makelist, merge, backpatch), SDTAnnotator (synthesized E.addr, E.type, E.code + inherited expected_type, scope_level with int-to-float widening vs float-to-int SemanticError checks), and 7 interactive UI output panels.',
      },
      architecture: {
        understand:
          'Non-linear compiler topology: Lexer -> Parser/AST branches in parallel into Postfix Generator and SDT Annotator before converging into TAC generation and backpatching.',
        explore:
          'Parallel AST consumers produce postfix RPN representations alongside scoped SDT attribute traces, while boolean and loop control flow loop back into unresolved forward jump quadruples via backpatching lists.',
        investigate:
          'TACGenerator tracks truelist and falselist via BoolResult dataclasses for &&, ||, !, if-else, and while constructs; BackpatchEngine patches unresolved target_label slots in existing Quadruple instances once target instruction indices are emitted.',
      },
      decisions: {
        understand:
          'Chose zero-dependency Python 3.12 standard library for the core engine and web server so the workbench executes cleanly anywhere without third-party build complexity.',
        explore:
          'Represented boolean control flow with forward jump patching (makelist / merge / backpatch) instead of evaluating booleans strictly as integer temporaries.',
        investigate:
          'Separated SDT attribute checking and trace serialization from TAC emission in driver.py so type mismatches report exact line/column diagnostics before intermediate quadruples execute backpatching mutations.',
      },
      validation: {
        understand:
          'Verified across 65 passing unit and regression tests covering lexical scanning, AST parsing, postfix output, SDT type widening/errors, TAC quadruples, backpatching, and API regression calls.',
        explore:
          'Live server verification compiled 04_boolean_short_circuit.c into 13 color-coded TAC quadruples with a 16-row makelist/merge/backpatch chronological log and 0 JS runtime errors.',
        investigate:
          'Executing the CD Hackathon pytest suite directly confirmed 65 passed in 1.02s across test_api, test_backpatch, test_lexer, test_parser, test_postfix, test_regression, test_sdt, and test_tac. Mobile viewport measures 659 px scrollWidth on 390 px width.',
      },
      reflections: {
        understand:
          'Implementing SDT and backpatching side by side clarified how non-linear compiler passes share an AST without collapsing into one linear pass.',
        explore:
          'Visualizing makelist, merge, and backpatch steps made short-circuit control flow jumps tangible during nested while and boolean conditions.',
        investigate:
          'Explicit event tracing around every backpatch mutation surfaced subtle off-by-one target index cases in nested short-circuit expressions that unit regression fixtures locked down permanently.',
      },
    },
  },
];

export const ALL_CASE_STUDIES: SystemsCaseStudy[] = [
  ...FEATURED_PROJECTS,
  ...COMPILER_SPOTLIGHT,
  ...HELD_CASE_STUDIES,
];

export function findCaseStudyBySlug(slug: string | undefined): SystemsCaseStudy | undefined {
  if (!slug) return undefined;
  const normalized = slug === 'ldw-lka' ? 'ldw-lka-simulator' : slug;
  return ALL_CASE_STUDIES.find((item) => item.slug === normalized);
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'Issued September 26, 2026',
    expires: 'Expires September 26, 2029',
    tier: 'primary',
  },
  {
    title: 'Microsoft Certified: Azure AI Fundamentals (AI-900)',
    issuer: 'Microsoft',
    date: 'Earned February 13, 2026',
    tier: 'primary',
  },
  {
    title: 'NVIDIA Fundamentals of Accelerated Data Science',
    issuer: 'NVIDIA',
    date: 'Issued February 19, 2026',
    tier: 'secondary',
  },
  {
    title: 'Google AI Essentials',
    issuer: 'Google · Coursera Specialization (5 Courses)',
    date: 'Completed August 12, 2025',
    tier: 'foundational',
  },
  {
    title: 'Getting Started with Git and GitHub',
    issuer: 'IBM · Coursera',
    date: 'Completed August 19, 2025',
    tier: 'foundational',
  },
];

export const CAPABILITY_TIERS: CapabilityTier[] = [
  {
    key: 'built',
    index: '01 // BUILT',
    label: 'Engineered & Verified in Code',
    premise: 'Modules, algorithms, and runtime workflows authored across inspected project repositories.',
    entries: [
      {
        title: '12-Phase Compiler & Custom Stack VM (Python 3.12)',
        evidence: 'CodeFlow — LL(1) parser, TAC/CFG builder, multi-pass optimizer, no eval(), 328 passed',
      },
      {
        title: 'SDT Evaluator & Dragon Book Backpatching (Pure Stdlib)',
        evidence: 'ThreeAddrGen — Parallel Postfix + SDT passes & makelist/merge/backpatch, 65 passed',
      },
      {
        title: 'Applied Cryptography & X.509 Verification API (FastAPI)',
        evidence: 'TrustSeal — Streamed 64 KB SHA-512, RSA-PSS, simulated 4096-bit Root CA, 39 passed',
      },
      {
        title: 'Backend Event Workflows, QR Pass Compositing & XLSX Import',
        evidence: 'Form-To-Flow (Role: Backend & Systems) — NextAuth v5, Prisma 7, Sharp, Nodemailer',
      },
      {
        title: 'SIL ADAS Perception Arbitration & PD Control HUD',
        evidence: 'LDW & LKA Web Simulator — Canvas 60 FPS, TTLC estimator, +/-5.0 deg LKA feedback loop',
      },
      {
        title: 'Hybrid Rule-NLP & TF-IDF LogisticRegression Classifier',
        evidence: 'User Story Analyzer — spaCy + scikit-learn (120 samples, 90.00% CV), 122 passed',
      },
    ],
  },
  {
    key: 'used',
    index: '02 // USED',
    label: 'Frameworks, Databases & Tooling Applied',
    premise: 'Production libraries and test ecosystems applied directly in implementation or team stacks.',
    entries: [
      {
        title: 'Full-Stack Web & ORM',
        evidence: 'TypeScript, React 19, Next.js 16, NextAuth v5, Prisma 7, PostgreSQL, Express, MongoDB',
      },
      {
        title: 'Microservices, Brokers & Optimization',
        evidence: 'Java 21, Spring Boot 3.3.4, Spring Cloud Gateway, Eureka, Apache Kafka, OR-Tools CP-SAT',
      },
      {
        title: 'Browser Inference & Visualization',
        evidence: 'HTML5 Canvas, Three.js / R3F, ONNX Runtime Web, Recharts, Web Audio API',
      },
      {
        title: 'Automated Verification & Containers',
        evidence: 'pytest, Vitest, Docker, Git / GitHub Actions CI, Ruff, SQLite / MySQL / H2',
      },
    ],
  },
  {
    key: 'studied',
    index: '03 // STUDIED',
    label: 'Academic & Systems Foundations',
    premise: 'Computer Science coursework topics investigated through structured builds and technical writing.',
    entries: [
      {
        title: 'Compiler Construction & Formal Intermediate Representations',
        evidence: 'Lexical scopes, LL(1) grammars, attribute synthesis/inheritance, CFG dominance & dead-code checks',
      },
      {
        title: 'Information Assurance & PKI Trust Boundaries',
        evidence: 'MGF1-PSS padding semantics, X.509 v3 BasicConstraints/KeyUsage policy enforcement, offline CA isolation',
      },
      {
        title: 'Distributed Service Reliability & Constraint Separation',
        evidence: 'Outbox pattern, Kafka idempotent consumer dedup, untrusted solver vs independent validator design',
      },
      {
        title: 'Applied Supervised ML Evaluation Hygiene',
        evidence: 'Stratified k-fold out-of-fold validation (vs naive accuracy) and explicit non-LLM scope boundaries',
      },
    ],
  },
  {
    key: 'certified',
    index: '04 // CERTIFIED',
    label: 'Verified Credentials Held',
    premise: 'Credentials verified directly against issued certificates (excluding pending or unverified items).',
    entries: [
      {
        title: 'Cloud & AI Infrastructure Core',
        evidence: 'AWS Certified Cloud Practitioner (Sep 2026) · Microsoft Azure AI Fundamentals AI-900 (Feb 2026)',
      },
      {
        title: 'Accelerated Data Science & Applied Foundations',
        evidence: 'NVIDIA (Feb 2026) · Google AI Essentials Specialization (Aug 2025) · IBM Git & GitHub (Aug 2025)',
      },
    ],
  },
];

/* Backwards-compatible summary export */
export const CAPABILITY_GROUPS = CAPABILITY_TIERS.map((tier) => ({
  label: tier.label,
  items: tier.entries.map((entry) => `${entry.title} — ${entry.evidence}`),
}));

export interface ArchivedExploration {
  slug: string;
  index: string;
  title: string;
  collaboration: 'Solo';
  badgeLabel: string;
  testMetric: string;
  summary: string;
  clarification: string;
  limitations: string[];
  stack: string[];
  evidenceImages: EvidenceImage[];
}

export const ADDITIONAL_WORK: ArchivedExploration[] = [
  {
    slug: 'agile-user-story-analyzer',
    index: 'ARCHIVE // 01',
    title: 'AI-Assisted Agile User Story Ambiguity and Acceptance Criteria Analyzer',
    collaboration: 'Solo',
    badgeLabel: 'SOLO VERIFIED // 122 PASSED TESTS',
    testMetric: '122 passed across 12 pytest modules · 90.00% 5-fold stratified CV accuracy (120 samples)',
    summary:
      'Hybrid rule-based NLP (spaCy en_core_web_sm) and supervised scikit-learn classifier (TF-IDF (1,2)-gram, max_features 500 + LogisticRegression v1.0.0 C=0.1 over 120 stories) evaluating user story quality, INVEST gaps, risk scores, and acceptance criteria readiness in Python / Streamlit / SQLite3.',
    clarification:
      'Supervised ML + deterministic NLP heuristics — explicitly NOT an LLM-powered or generative AI agent.',
    limitations: [
      'Empty SQLite DB cold-start bug: init_db() -> seed_initial_data() -> save_analysis() -> init_db() enters recursion when table has 0 rows (verified sandbox runs used pre-seeded DB).',
      'Documentation mismatch inside repo: README/views/about.py mention "25+" training samples while trained model_metadata.json uses 120 samples with C=0.1.',
      'Live UI edge cases preserved cleanly in evidence: missing-role message renders empty parenthesis "(Missing )" and raw "**AREAS TO IMPROVE:**" markdown text appears in recommendation output.',
    ],
    stack: [
      'Python 3.12',
      'Streamlit',
      'spaCy (en_core_web_sm)',
      'scikit-learn (TF-IDF + LogReg)',
      'SQLite3',
      'Plotly / Pandas',
      'pytest (122 passed)',
    ],
    evidenceImages: [
      {
        id: 'mlops',
        tabLabel: '5-Fold CV Confusion Matrix',
        src: assetUrl('assets/systems/story-analyzer-mlops.webp'),
        alt: 'User Story Analyzer MLOps page showing 90.00% CV accuracy, 90.25% Macro F1, and 40/36/32 out-of-fold confusion matrix',
        caption:
          '5-fold stratified out-of-fold evaluation across 120 synthetic/curated stories: 90.00% CV accuracy, 90.25% Macro F1.',
        width: 1440,
        height: 900,
      },
      {
        id: 'analyzer-run',
        tabLabel: 'Ambiguous Story Run',
        src: assetUrl('assets/systems/story-analyzer-eval.webp'),
        alt: 'User Story Analyzer scoring a synthetic vague story at 83.0/100 GOOD while flagging non-measurable term quickly and revealing formatting edge cases',
        caption:
          'Synthetic run flagging non-measurable term "quickly", 23.8 MEDIUM risk, and visibly surfacing the unformatted template edge case.',
        width: 1440,
        height: 900,
      },
    ],
  },
];
