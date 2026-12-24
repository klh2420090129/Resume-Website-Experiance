import { VERIFIED_CREDENTIALS, type CredentialCategory } from './credentialsData';

export interface ResumeProfileLink {
  label: string;
  href: string;
  display: string;
}

export interface ResumeEducationEntry {
  institution: string;
  location: string;
  credential: string;
  timeline: string;
  detail?: string;
}

export interface ResumeProjectEntry {
  id: string;
  title: string;
  slug: string;
  attribution: string;
  context: string;
  stack: string;
  highlights: string[];
  note?: string;
}

export interface ResumeCapabilityGroup {
  category: string;
  basis: string;
  items: string;
}

export interface ResumeCertificationEntry {
  id: string;
  title: string;
  issuer: string;
  category: CredentialCategory;
  date: string;
  expires?: string;
  credentialIdSummary?: string;
}

export interface ResumeLanguageEntry {
  language: string;
  proficiency: string;
}

export interface ResumeCommunicationItem {
  label: string;
  detail: string;
}

export const RESUME_IDENTITY = {
  name: 'Ruchit Dwara',
  positioning: 'Aspiring Cloud Solutions Engineer | Bridging Enterprise Technology & Business',
  academicStatus: 'B.Tech Computer Science & IT · Expected Nov 2028',
  summary:
    'Computer Science & Information Technology undergraduate (expected November 2028) building practical breadth across software engineering, cloud infrastructure foundations, and applied AI/data workflows. Experienced through academic and collaborative builds in turning operational requirements into working APIs, verified test suites, and clear technical documentation—with a focus on structured problem-solving and business-facing technology.',
  links: [
    {
      label: 'GitHub',
      href: 'https://github.com/klh2420090129',
      display: 'github.com/klh2420090129',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/ruchit-dwara-560210365/',
      display: 'linkedin.com/in/ruchit-dwara-560210365',
    },
  ] satisfies ResumeProfileLink[],
} as const;

export const RESUME_EDUCATION: ResumeEducationEntry[] = [
  {
    institution: 'Koneru Lakshmaiah Education Foundation (KLH)',
    location: 'Hyderabad, India',
    credential: 'Bachelor of Technology — Computer Science & Information Technology',
    timeline: 'Expected Nov 2028',
    detail:
      'Relevant coursework: Operating Systems, Databases, Computer Networks, Software Engineering, Enterprise Web Technologies.',
  },
  {
    institution: 'The Gaudium School',
    location: 'Hyderabad, India',
    credential: 'International Baccalaureate (IB) Diploma Programme',
    timeline: 'May 2021',
    detail:
      'Total: 35/45 points · Computer Science SL (7), Business Management HL (6), Extended Essay in Computer Science.',
  },
];

export const RESUME_PROJECTS: ResumeProjectEntry[] = [
  {
    id: 'form-to-flow',
    title: 'Form-To-Flow',
    slug: 'form-to-flow',
    attribution: 'Collaborative · 3 Contributors',
    context: 'Role: Backend & Systems Developer (with K Dheeran, B Deepak)',
    stack:
      'Next.js 16 · React 19 · TypeScript · Prisma 7 · PostgreSQL · NextAuth v5 · Sharp · Nodemailer · SheetJS',
    highlights: [
      'Wired NextAuth v5 credentials and Google OAuth authentication alongside role-scoped team access (owner, MANAGER, SCANNER) across protected server actions and event API routes.',
      'Modeled Prisma/PostgreSQL entities (Event, TeamMember, Attendee) and implemented one-way .csv/.xlsx/.xls guest ingestion generating unique 8-character ticket codes.',
      'Built clamped Sharp + QRCode pass compositing, Nodemailer CID dispatch (Ethereal dev fallback when SMTP credentials are unset), and UTC date-stamped check-in deduplication.',
    ],
  },
  {
    id: 'codeflow',
    title: 'CodeFlow',
    slug: 'codeflow',
    attribution: 'Solo Repository · 6/6 Commits',
    context: '12-Phase Compiler Laboratory · 328 Passed Tests (pytest)',
    stack: 'Python 3.12 · Flask 3.1 · MiniLang Core · 5 Subset Adapters · Custom Stack VM',
    highlights: [
      'Engineered a 12-phase sequential compiler from hand-written lexer and LL(1) recursive-descent parser through typed AST, scoped symbol table, TAC, basic blocks, CFG, and bytecode emission.',
      'Implemented multi-pass optimization with step-level reasoning traces (Constant Propagation, Folding, Algebraic Simplification, DCE), cutting TAC from 7 to 4 instructions (-42.86%) on the Arithmetic Operations preset.',
      'Executed emitted bytecode on an isolated custom Stack VM without Python eval() and lowered 5 experimental language subset adapters (Python, C, C++, Java, JS) onto the shared MiniLang AST.',
    ],
  },
  {
    id: 'trustseal',
    title: 'TrustSeal',
    slug: 'trustseal',
    attribution: 'Solo Project · Coursework 24CS3105',
    context: 'Applied Cryptography Platform · 39 Passed Tests, 1 Warning (pytest)',
    stack: 'Python · FastAPI · PyCA cryptography · SQLAlchemy · SQLite · React 19 · TypeScript',
    highlights: [
      'Implemented streamed 64 KB SHA-512 document digests, RSA-2048 signer keys, and RSA-PSS signatures (MGF1 SHA-512, maximum salt length) using PyCA cryptography rather than simulated hashes.',
      'Built a simulated 4096-bit X.509 v3 Root CA verification gate enforcing BasicConstraints (ca=False), KeyUsage, SKI/AKI linkage, and explicit tamper/untrusted/invalid verdicts.',
      'Logged verification operations to SQLite with CSV/JSON exports while ensuring private key material is never persisted in audit records or exposed through exports.',
    ],
  },
  {
    id: 'threeaddrgen',
    title: 'ThreeAddrGen',
    slug: 'threeaddrgen',
    attribution: 'Hackathon Build · PS-06',
    context: 'CD Hackathon Team Handle · 65 Passed Tests (pytest)',
    stack: 'Python 3.12 Stdlib (0 Runtime Deps) · http.server · Vanilla JS · SDT · TAC',
    highlights: [
      'Built a zero-dependency Python 3.12 stdlib compiler workbench translating a restricted C-like subset through recursive-descent AST construction and pure-stdlib HTTP endpoints.',
      'Structured parallel Postfix (RPN) and SDTAnnotator passes (synthesized E.addr, E.type, E.code; inherited expected_type, scope_level) enforcing type-widening and scope diagnostics.',
      'Implemented contiguous 0-based Three-Address Code quadruples and Dragon Book backpatching (makelist, merge, backpatch) for boolean short-circuiting and loop jumps.',
    ],
    note: 'Attribution note: commits appear under the shared CD Hackathon Team handle; individual solo/team contribution split is unconfirmed.',
  },
];

export const RESUME_CAPABILITIES: ResumeCapabilityGroup[] = [
  {
    category: 'Programming & Languages',
    basis: 'Implemented & Coursework',
    items: 'Python, TypeScript, JavaScript, SQL, C, Java',
  },
  {
    category: 'Backend & APIs',
    basis: 'Implemented',
    items:
      'Next.js 16 (App Router, Server Actions, Route Handlers), NextAuth v5 (OAuth / Credentials), FastAPI, Flask, Node.js / Express, REST APIs, Spring Boot (team/coursework stack)',
  },
  {
    category: 'Databases & Data',
    basis: 'Implemented & Used',
    items: 'PostgreSQL, Prisma 7 ORM, SQLite / SQLAlchemy, MySQL, MongoDB / Mongoose, SheetJS (.csv/.xlsx/.xls)',
  },
  {
    category: 'Cloud & Infrastructure',
    basis: 'Certified & Foundational',
    items:
      'AWS Certified Cloud Practitioner foundations, Linux basics, Networking fundamentals, Docker (container basics), Microsoft Azure AI ecosystem familiarity',
  },
  {
    category: 'AI & Data Science',
    basis: 'Applied & Certified',
    items:
      'scikit-learn (TF-IDF + LogisticRegression), spaCy (rule-based NLP), ONNX Runtime Web, Azure AI Fundamentals, NVIDIA Accelerated Data Science, Google AI Essentials (prompting & responsible AI)',
  },
  {
    category: 'Engineering Tools & Practices',
    basis: 'Applied & Completed',
    items:
      'Git & GitHub (IBM / Coursera), pytest (432 passed tests across 3 Python repos), Vitest, Sharp / QRCode, Nodemailer, HTML5 Canvas, Technical Documentation',
  },
];

export const RESUME_CERTIFICATIONS: ResumeCertificationEntry[] = VERIFIED_CREDENTIALS.map((cred) => ({
  id: cred.id,
  title: cred.title,
  issuer: cred.platform ? `${cred.issuer} · ${cred.platform} — ${cred.category}` : `${cred.issuer} — ${cred.category}`,
  category: cred.category,
  date: cred.resumeDate,
  expires: cred.resumeExpires,
  credentialIdSummary: cred.credentialIds[0]?.value,
}));

export const RESUME_COMMUNICATION: ResumeCommunicationItem[] = [
  {
    label: 'Technical Communication',
    detail: 'Explaining software architectures, constraints, and system trade-offs clearly across technical and non-technical readers.',
  },
  {
    label: 'Documentation & Research',
    detail: 'Structured engineering dossiers, implementation notes, boundary disclosures, and coursework investigation.',
  },
  {
    label: 'Written & Presentation Clarity',
    detail: 'Turning complex system behavior into concise summaries, diagrams, and reviewable records.',
  },
  {
    label: 'Cross-Functional Collaboration',
    detail: 'Coordinating shared schemas, role boundaries, and integration requirements across multi-contributor projects.',
  },
];

export const RESUME_LANGUAGES: ResumeLanguageEntry[] = [
  { language: 'Hindi', proficiency: 'Native' },
  { language: 'English', proficiency: 'C1 / Advanced' },
  { language: 'Telugu', proficiency: 'A2 / Elementary' },
];
