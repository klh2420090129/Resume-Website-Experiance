export type DepthLevel = 'understand' | 'explore' | 'investigate';

export interface CaseStudySections {
  overview: Record<DepthLevel, string>;
  contribution: Record<DepthLevel, string>;
  architecture: Record<DepthLevel, string>;
  decisions: Record<DepthLevel, string>;
  validation: Record<DepthLevel, string>;
  reflections: Record<DepthLevel, string>;
}

export interface FeaturedProject {
  slug: string;
  index: string;
  title: string;
  collaboration: 'Collaborative' | 'Solo';
  roleSummary: string;
  tagline: string;
  stack: string[];
  assetPlaceholder: string;
  heroImage?: string;
  sections: CaseStudySections;
}

export interface CompilerProject {
  slug: string;
  title: string;
  collaboration: 'Solo';
  subtitle: string;
  pipeline: string[];
  summary: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date?: string;
  tier: 'primary' | 'secondary' | 'foundational';
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    slug: 'form-to-flow',
    index: '01',
    title: 'Form-To-Flow',
    collaboration: 'Collaborative',
    roleSummary:
      'Backend & systems development, frontend workflows, authentication/security, QR ticketing, email integration, spreadsheet functionality, and general development.',
    tagline: 'Full-stack event-management platform.',
    stack: ['Node.js', 'Express', 'React', 'Authentication', 'QR Ticketing', 'Email & Sheets'],
    assetPlaceholder: 'ASSET PENDING // FORM-TO-FLOW_HERO_PLATE',
    heroImage: '/assets/systems/form-to-flow-hero.webp',
    sections: {
      overview: {
        understand: 'A collaborative full-stack event-management platform streamlining registration, ticketing, and attendee workflows.',
        explore: 'Connects registration forms, automated QR ticket generation, email dispatch, and spreadsheet synchronization.',
        investigate: 'Case-study technical detail, API contracts, and operational trade-offs will be documented here.',
      },
      contribution: {
        understand: 'Contributed across backend systems, frontend workflows, authentication/security, QR ticketing, email integration, and spreadsheet functionality.',
        explore: 'Worked on end-to-end event lifecycle flows alongside team members.',
        investigate: 'Detailed module-level breakdown pending final case-study documentation.',
      },
      architecture: {
        understand: 'Client-server architecture coordinating registration, ticketing, and notification services.',
        explore: 'Modular backend routes handling auth, ticket issuance, email delivery, and spreadsheet export.',
        investigate: 'Architecture diagrams and data-flow specifications pending authentic asset integration.',
      },
      decisions: {
        understand: 'Balanced rapid event setup with reliable ticket verification.',
        explore: 'Separated ticketing, email, and spreadsheet integrations into distinct service handlers.',
        investigate: 'Trade-off analysis pending full case-study write-up.',
      },
      validation: {
        understand: 'Validated core registration, QR generation, and email/spreadsheet workflows.',
        explore: 'Tested authentication boundaries and ticket state transitions.',
        investigate: 'Formal test metrics and edge-case logs pending documentation.',
      },
      reflections: {
        understand: 'Highlighted the coordination required between collaborative frontend and backend teams.',
        explore: 'Reinforced the value of clear API contracts when integrating multiple external services.',
        investigate: 'Extended retrospective notes pending.',
      },
    },
  },
  {
    slug: 'hazardous-cargo-freight',
    index: '02',
    title: 'Hazardous Cargo Freight Planning Platform',
    collaboration: 'Solo',
    roleSummary: 'Solo distributed systems project.',
    tagline: 'Distributed planning and routing coordination for hazardous freight.',
    stack: ['Distributed Systems', 'Routing', 'Backend Services', 'Validation'],
    assetPlaceholder: 'ASSET PENDING // FREIGHT_SYSTEM_PLATE',
    sections: {
      overview: {
        understand: 'A solo distributed systems project focused on planning and coordinating hazardous cargo freight.',
        explore: 'Models constraints, route safety rules, and distributed state across planning nodes.',
        investigate: 'Detailed distributed coordination notes pending.',
      },
      contribution: {
        understand: 'Designed and implemented solo.',
        explore: 'Built the core planning logic, state model, and service boundaries.',
        investigate: 'Full implementation breakdown pending.',
      },
      architecture: {
        understand: 'Distributed service layout separating cargo classification, route constraints, and dispatch.',
        explore: 'Event-driven or service-oriented coordination between planning components.',
        investigate: 'System topology pending.',
      },
      decisions: {
        understand: 'Prioritized explicit constraint validation before route assignment.',
        explore: 'Separated hazardous-material rules from general freight scheduling.',
        investigate: 'Trade-off notes pending.',
      },
      validation: {
        understand: 'Verified constraint enforcement across sample freight scenarios.',
        explore: 'Tested invalid cargo combinations and route rejections.',
        investigate: 'Benchmark and fault-tolerance notes pending.',
      },
      reflections: {
        understand: 'Deepened understanding of distributed state and domain-driven constraints.',
        explore: 'Demonstrated how safety-critical rules shape service boundaries.',
        investigate: 'Extended reflections pending.',
      },
    },
  },
  {
    slug: 'faculty-student-appointment',
    index: '03',
    title: 'Faculty–Student Appointment Management System',
    collaboration: 'Collaborative',
    roleSummary:
      'Express backend/API development, MongoDB/Mongoose, authentication, scheduling, validation, testing, debugging, and integration.',
    tagline: 'Collaborative scheduling application and backend API.',
    stack: ['Express', 'MongoDB', 'Mongoose', 'Authentication', 'Scheduling', 'Validation'],
    assetPlaceholder: 'ASSET PENDING // APPOINTMENT_API_PLATE',
    sections: {
      overview: {
        understand: 'A collaborative application for managing faculty–student appointment scheduling.',
        explore: 'Provides backend APIs for authentication, availability slots, booking validation, and scheduling.',
        investigate: 'Note: The frontend LocalStorage implementation was not fully integrated with the MongoDB backend.',
      },
      contribution: {
        understand: 'Focused on Express backend/API work, MongoDB/Mongoose models, authentication, scheduling, validation, testing, debugging, and integration.',
        explore: 'Built and debugged server-side endpoints and data validation.',
        investigate: 'Detailed endpoint and schema notes pending.',
      },
      architecture: {
        understand: 'Express REST API backed by MongoDB/Mongoose.',
        explore: 'Route-controller-model separation with authentication middleware and scheduling validation.',
        investigate: 'Integration boundary notes (including LocalStorage vs. MongoDB state) pending.',
      },
      decisions: {
        understand: 'Used Mongoose schemas to enforce appointment and user data integrity.',
        explore: 'Separated authentication and scheduling validation into reusable middleware.',
        investigate: 'Trade-off notes pending.',
      },
      validation: {
        understand: 'Tested API endpoints, scheduling conflicts, and validation rules.',
        explore: 'Debugged integration issues between client state and backend persistence.',
        investigate: 'Detailed test logs pending.',
      },
      reflections: {
        understand: 'Highlighted the importance of aligning frontend persistence with backend databases early.',
        explore: 'Reinforced systematic API testing and debugging practices.',
        investigate: 'Extended reflections pending.',
      },
    },
  },
  {
    slug: 'unified-infrastructure-monitoring',
    index: '04',
    title: 'Unified Infrastructure Monitoring Dashboard',
    collaboration: 'Solo',
    roleSummary: 'Solo infrastructure monitoring simulation.',
    tagline: 'Simulated telemetry aggregation and infrastructure health visibility.',
    stack: ['Infrastructure', 'Telemetry Simulation', 'Monitoring', 'Systems'],
    assetPlaceholder: 'ASSET PENDING // MONITORING_TELEMETRY_PLATE',
    sections: {
      overview: {
        understand: 'A solo infrastructure monitoring simulation exploring unified system visibility.',
        explore: 'Aggregates simulated host, service, and alert metrics into a coherent operational view.',
        investigate: 'Detailed telemetry model notes pending.',
      },
      contribution: {
        understand: 'Designed and implemented solo.',
        explore: 'Built the simulated metric generators, aggregation logic, and monitoring views.',
        investigate: 'Full module breakdown pending.',
      },
      architecture: {
        understand: 'Telemetry pipeline from simulated nodes to unified status views.',
        explore: 'Structured around metric collection, threshold evaluation, and state presentation.',
        investigate: 'Architecture notes pending.',
      },
      decisions: {
        understand: 'Focused on clear signal-to-noise ratio for simulated alerts.',
        explore: 'Decoupled metric simulation from presentation.',
        investigate: 'Trade-off notes pending.',
      },
      validation: {
        understand: 'Verified simulated threshold alerts and state updates.',
        explore: 'Tested normal, degraded, and failure simulation states.',
        investigate: 'Performance observations pending.',
      },
      reflections: {
        understand: 'Explored how observability tools surface systemic issues.',
        explore: 'Clarified the difference between raw metrics and actionable operational signals.',
        investigate: 'Extended reflections pending.',
      },
    },
  },
  {
    slug: 'trustseal',
    index: '05',
    title: 'TrustSeal',
    collaboration: 'Solo',
    roleSummary: 'Solo applied cryptographic security project.',
    tagline: 'Applied cryptographic verification and integrity sealing.',
    stack: ['Applied Cryptography', 'Security', 'Integrity Verification'],
    assetPlaceholder: 'ASSET PENDING // TRUSTSEAL_CRYPTO_PLATE',
    sections: {
      overview: {
        understand: 'A solo applied cryptographic security project focused on integrity sealing and verification.',
        explore: 'Applies cryptographic primitives to verify authenticity and detect tampering.',
        investigate: 'Detailed cryptographic workflow notes pending.',
      },
      contribution: {
        understand: 'Designed and implemented solo.',
        explore: 'Implemented the sealing, verification, and key/hash handling workflows.',
        investigate: 'Full implementation notes pending.',
      },
      architecture: {
        understand: 'Two-phase workflow: seal generation and independent verification.',
        explore: 'Separates payload canonicalization, cryptographic signing/hashing, and verification.',
        investigate: 'Security model notes pending.',
      },
      decisions: {
        understand: 'Prioritized explicit verification failure modes over silent fallbacks.',
        explore: 'Kept cryptographic operations isolated and deterministic.',
        investigate: 'Threat-model trade-offs pending.',
      },
      validation: {
        understand: 'Verified valid seals and tamper-detection on modified payloads.',
        explore: 'Tested edge cases around malformed inputs and mismatched signatures.',
        investigate: 'Formal verification notes pending.',
      },
      reflections: {
        understand: 'Reinforced how small implementation details affect cryptographic guarantees.',
        explore: 'Deepened practical understanding of integrity verification.',
        investigate: 'Extended reflections pending.',
      },
    },
  },
];

export const COMPILER_SPOTLIGHT: CompilerProject[] = [
  {
    slug: 'codeflow',
    title: 'CodeFlow',
    collaboration: 'Solo',
    subtitle: 'Modular Educational Compiler & Custom Stack VM',
    pipeline: ['Lexing', 'Parsing', 'AST', 'Semantic Analysis', 'IR', 'Optimisation', 'Stack VM'],
    summary:
      'A multi-phase compilation pipeline with a Python frontend supporting a subset of Python, compiling down to a custom stack-based virtual machine.',
  },
  {
    slug: 'threeaddrgen',
    title: 'ThreeAddrGen',
    collaboration: 'Solo',
    subtitle: 'Syntax-Directed Translation & Three-Address Code',
    pipeline: ['Lexer', 'Parser', 'AST', 'SDT', 'Three-Address Code', 'Backpatching'],
    summary:
      'A restricted C-like language compiler implementing syntax-directed translation, three-address code generation, and boolean short-circuit evaluation with backpatching.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'September 26, 2026',
    tier: 'primary',
  },
  {
    title: 'Microsoft Certified: Azure AI Fundamentals (AI-900)',
    issuer: 'Microsoft',
    date: 'February 13, 2026',
    tier: 'primary',
  },
  {
    title: 'NVIDIA Fundamentals of Accelerated Data Science',
    issuer: 'NVIDIA',
    date: 'February 19, 2026',
    tier: 'secondary',
  },
  {
    title: 'Google AI Essentials',
    issuer: 'Google',
    tier: 'foundational',
  },
  {
    title: 'Git and GitHub Certification',
    issuer: 'Version Control',
    tier: 'foundational',
  },
];

export const CAPABILITY_GROUPS = [
  {
    label: 'Backend & Systems',
    items: ['Node.js', 'Express', 'REST APIs', 'MongoDB / Mongoose', 'Authentication & Security'],
  },
  {
    label: 'Cloud & Infrastructure',
    items: ['AWS Foundations', 'Azure AI Fundamentals', 'Monitoring Simulation', 'Distributed Concepts'],
  },
  {
    label: 'Languages & Compilers',
    items: ['TypeScript', 'Python', 'C / C-like Grammars', 'Lexing, Parsing & IR', 'Stack VMs'],
  },
];

export const ADDITIONAL_WORK = [
  {
    title: 'AI-Assisted Agile User Story Analyzer',
    collaboration: 'Solo',
    summary:
      'Analyzes agile user stories using NLP, TF-IDF, and Logistic Regression combined with rule-based analysis (not an LLM-powered application).',
  },
  {
    title: 'Lane Departure Warning & Lane Keeping Assist Simulator',
    collaboration: 'Solo',
    summary:
      'An educational simulator exploring lane detection and steering-assist concepts, not an actual automotive safety system.',
  },
];
