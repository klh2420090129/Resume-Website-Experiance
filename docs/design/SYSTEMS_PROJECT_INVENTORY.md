# Systems Project Inventory & Evidence Audit (Stage D1.5)

**Date:** 2026-12-17  
**Portfolio Workspace:** `Resume Website Experience` (`main` branch, Stage D1 uncommitted work preserved untouched)  
**Scope Inspected:** All non-legacy, non-private folders under `KL/`: `ADAS`, `ASE`, `Certificates`, `Compiler Design`, `IAS`, `Reference Projects`, `Resume Website Experience`, and `SOA` *(legacy `Resume Website LinedIn` and `Personal` kept untouched per workspace rules)*.  
**Strict Privacy Hygiene:** No personal emails, phone numbers, residential info, roll/student IDs outside owner's public handle `klh2420090129`, teammate contact info, `.env` secrets, `root_ca_private.pem` contents, `Resume_Final.pdf` personal data, or third-party certificate validation codes are reproduced in this report.

---

## 1. Candidate Summary Table

| # | Project / Candidate | Repo Location Found | Verified Ownership | Running / Build Status | Verified Automated Tests | Recommended Portfolio Tier |
|---|---|---|---|---|---|---|
| **01** | **Form-To-Flow** | `Reference Projects/Form-To-Flow` + Live Vercel | **Collaborative (3-person Team)** | Live Vercel verified read-only (`0` console errs); local DB blocked | None configured in `package.json` | **Featured 01 (Flagship)** |
| **02** | **Hazardous Cargo Freight Planning Platform** | `SOA/Hackathon` | **CONFLICT: Collaborative Team 8 vs `Solo` in `systemsData.ts`** | Preexisting `2074×1166` UI PNGs verified; dirty TSX branch | **Worker:** `35 passed`; **Frontend:** `44 passed (8 files)`, **`3` TSX compile fails** | **Featured 02** *(Pending Solo/Collab resolution)* |
| **03** | **Faculty–Student Appointment Management System** | **Not Found Locally** *(0 files under `KL/`)* | Owner-stated Collaborative | Cannot verify locally | None locally verifiable | **Hold / Replace unless repo supplied** |
| **04** | **Unified Infrastructure Monitoring Dashboard** | **Not Found Locally** *(0 files under `KL/`)* | Owner-stated Solo | Cannot verify locally | None locally verifiable | **Hold / Replace unless clean repo supplied** |
| **05** | **TrustSeal** | `IAS/TrustSeal Certificate-Based...` | **Solo Verified** (`1` commit + `12` uncommitted UI edits) | Isolated sandbox (`:18103`/`:18104`) live verified (`1440×900`, `390×844`) | **`39 passed`** (`1` warning) in isolated copy | **Featured (Promote to `03` or Keep `05`)** |
| **06** | **CodeFlow** | `Compiler Design/CodeFlow` | **Solo Verified** (`6` commits) | Live Flask IDE (`:18102`) verified (`1440×900`, `390×844`) | **`328 passed`** (core + Flask API via Python 3.12 + site-packages) | **Compiler Spotlight + `/systems/codeflow`** |
| **07** | **ThreeAddrGen** | `Compiler Design/CD Hackathon` | **Needs Confirm:** `6` commits by `CD Hackathon Team`; solo claim | Live Python server (`:18101`) verified (`1440×900`, `390×844`) | **`65 passed`** (`pytest` across lexer..API regression) | **Compiler Spotlight + `/systems/threeaddrgen`** |
| **08** | **LDW & LKA Web Simulator** | `ADAS/Lane Departure Warning System...` | **Mixed Context:** `7/7` git commits by `klh2420090129`; docs list 3-student group | Prebuilt `dist/` (`:18106`) live verified (`1440×900`, `390×844`) | None configured in `package.json` | **Featured Swap Candidate OR Additional Selected Work** |
| **09** | **AI-Assisted Agile User Story Analyzer** | `ASE/ASE Project` | **Solo Verified** (`6/6` commits) | Isolated Streamlit (`:18105` seeded DB copy) live verified | **`122 passed`** (12 test files in isolated sandbox) | **Strong Additional Selected Work** *(or Featured #5)* |
| **10** | **Algorand-Related Project** | **Not Found Locally** *(0 files under `KL/`)* | Unverified | Not present locally | None | **Exclude / Omit** |
| **11** | **CivicFlow AI *(Discovered)*** | `SOA/civicflow-ai` *(+ empty prunable `civicflow-main`)* | **Mixed:** `66` commits by `klh2420090129`; `Team8_SOA_Project_Documentation.docx` credits Team 8 | Preexisting `qa/visual-regression` PNGs inspected; heavy Maven/Kafka not launched | `*Test*.java` files present on disk; Maven suite **not executed** | **Optional Mention / Omit** *(Hazardous Cargo stronger)* |

---

## 2. Detailed Project Evaluations

### 01. Form-To-Flow *(Flagship Collaborative Build)*
- **Confirmed Name & Sources:** `Form-To-Flow` (`FormToFlow` in live header) · Local clone at `Reference Projects/Form-To-Flow` (`main`, `https://github.com/2420090149-klh/Form-To-Flow.git`) · Live site `https://form-to-flow-ten.vercel.app/`.
- **Ownership & Specific Contributions:**
  - Verified 3-person collaboration (`K Dheeran` Lead Product Engineer, `B Deepak` Frontend & UI/UX Engineer, `D Ruchit` Backend & Systems Developer — displayed in `src/components/about/TeamSection.tsx` and deployed `/about`).
  - **Attribution Conflict:** Deployed bottom-right footer & `Footer.tsx` display `"Created by K DHEERAN"` alone. Keep accurate collaborative credit + owner's exact role summary: backend workflows (`src/app/actions/*`, `src/app/api/events/*`), NextAuth credentials/OAuth integration, QR pass compositing (`Sharp` + `QRCode`), email dispatch routes (`Nodemailer`), XLSX/CSV import ingestion, and connected UI flows.
- **Verified Stack (`package.json`, `prisma/schema.prisma`):** Next.js `16.2.12` (App Router), React `19.2.4`, TypeScript `^5`, Tailwind CSS `^4`, Prisma `^7.9.1` (`@prisma/adapter-pg`), PostgreSQL (`pg ^8.22.0`), NextAuth `^5.0.0-beta.32` (`@auth/prisma-adapter`), `bcryptjs ^3.0.3`, `Nodemailer ^8.0.11`, `Sharp ^0.35.3`, `QRCode ^1.5.4`, `html5-qrcode ^2.3.8`, `XLSX ^0.18.5`, `Framer Motion ^12.43.0`.
- **Implementation & Verification:** Core DB models (`User`, `Account`, `Session`, `VerificationToken`, `Event`, `TeamMember`, `Attendee`) and API routes (`dispatch`, `scan`, `template`, `upload`, `public-register`) are genuinely implemented. Local stack was **not** started (absent `.env` DB/OAuth/SMTP secrets); read-only live checks on Vercel `/about` (`1440×900`) and `/` (`390×844`) had `0` console errors and `0px` horizontal overflow (`scrollWidth: 375`).
- **Honest Limitations:**
  - `/api/events/[id]/stats/route.ts` returns hardcoded `sent: 0` stub.
  - `src/app/dashboard/page.tsx` L40 computes mocked `recentVerifications = Math.floor(totalGuests * 0.4)` and Activity Stream placeholders.
  - `dispatch/route.ts` falls back to `smtp.ethereal.email` test mailers when SMTP env variables are unset.
  - Spreadsheet ingest parses uploaded `.csv`/`.xlsx`/`.xls` files one-way rather than bidirectional live Google Sheets synchronization.
- **Evidence Status:** `01-hero-sanitized.webp`, `02-scanner-sanitized.webp`, `03-import-sanitized.webp` (`1440×900`), `04-about-desktop-live.png` (`1440×900`), `05-homepage-mobile-live.png` (`390×844`), `architecture.mmd`. Authenticated dashboard captures remain un-recaptured without a dedicated synthetic demo account.
- **Placement Recommendation:** **Featured 01 (Flagship).**

---

### 02. Hazardous Cargo Freight Planning Platform *(Collaborative vs Solo Conflict)*
- **Confirmed Name & Sources:** `SOA Team 8 • Hazardous Cargo Freight Platform` · `SOA/Hackathon` (branch `feat/interactive-manual-placement`, `46` commits, `https://github.com/klh2420090129/SOA-IEE-Hackathon.git`, `22` uncommitted working-tree items including `*.patch`, `evidence/`, `research-paper/`).
- **Ownership & Attribution Conflict (Priority Decision):**
  - Currently labeled **`Solo`** in `src/data/systemsData.ts` (`roleSummary` calls it a solo project).
  - **Primary evidence contradicts sole attribution:** All `46` Git commits use author `SOA Team 8 Engineer`; UI top bar says `SOA Team 8 • Hazardous Cargo Freight Platform`; `research-paper/main.tex` lists three IEEE authors (`D. Ruchit`, `B. Deepak`, `K. Dheeran`); `SOA/TeamNo8_SOA_HackathonDoc.docx` formally certifies Team 8 (`Ruchit Dwara`, `Deepak Botla`, `Dheeran Kandimalla`).
- **Verified Stack (`pom.xml`, `frontend/package.json`, `workers/optimizer-worker/requirements.txt`):** Java `21`, Spring Boot `3.3.4` (`README.md` badge inaccurately lists `3.2.4`), Spring Cloud `2023.0.3` (Gateway + Eureka), JJWT `0.12.6`, MySQL `8.3` / H2 `2.2.224` fallback, Apache Kafka `7.6.1`, Python `3.12` + `OR-Tools 9.10.4067` CP-SAT + `kafka-python 2.0.2`, React `18.2.0` + TypeScript `^5.2.2` + Vite `^5.1.6` + Three.js `^0.164.1` (`@react-three/fiber ^8.16.0`, `@react-three/drei ^9.100.0`).
- **Tests & Execution Status:**
  - `workers/optimizer-worker` `pytest`: **`35 passed in 4.33s`**.
  - `frontend` `vitest run` (`v1.6.0`): **`8 test files passed (44 tests passed); 3 test files failed TSX transform`** (`AuthFlow.test.tsx`, `PlannerReviewPage.test.tsx`, `CandidateViewer3D.test.tsx`) because uncommitted WIP edits on `feat/interactive-manual-placement` left unclosed JSX tags in `ShipperPortalPage.tsx`, `PlannerReviewPage.tsx`, and `CandidateViewer3D.tsx`.
  - Full 9-service Spring Boot + Kafka + MySQL stack was **not** started live due to multi-container runtime requirements and dirty local UI build errors.
- **Evidence & Honest Limitations:** `5` genuine `2074×1166` preexisting PNGs copied from `evidence/final-polish-20261030/` + `architecture.mmd`. Single-compartment model, static planar 50% floor-support assumptions, physical CoG balance bounds `NOT CONFIGURED (INFORMATIONAL)`, minor 2D SVG label overlap on `05-2d-floorplan-fallback.png`, non-certified prototype status.
- **Placement Recommendation:** **Featured 02.** Strongest backend systems architecture (`Gateway`, `Eureka`, `Kafka`, `CP-SAT`, `Zero-Trust Java Validator`); must confirm Collaborative/Team 8 attribution with owner before Stage D2 and promote to full `Understand | Explore | Investigate` depth.

---

### 03. Faculty–Student Appointment Management System *(Local Source Missing)*
- **Repository Search Result:** **0 source files, builds, or screenshots found** anywhere in `KL/` outside off-limits legacy folders (`SOA`, `ASE`, `Compiler Design`, `IAS`, `ADAS`, `Reference Projects`, `Certificates` checked exhaustively).
- **Verified Status Against `systemsData.ts`:** Known only from previous portfolio copy (`appointmentService.js` LocalStorage React client vs separate unintegrated `Express / MongoDB / Mongoose / Google OAuth / JWT` backend API). Zero version numbers, tests, screenshots, or Git commits can be audited locally.
- **Placement Recommendation:** **Block Stage D2 architectural promotion; hold/replace unless owner supplies repo URL/path & screenshots.**

---

### 04. Unified Infrastructure Monitoring Dashboard *(Local Source Missing)*
- **Repository Search Result:** **0 source files, builds, or screenshots found** anywhere in non-legacy `KL/`.
- **Verified Status & Hygiene Reminder:** Known only from previous portfolio copy (`React`, `Vite`, `TS`, `Tailwind`, `Recharts`, `Node.js / Express`, `Socket.IO`, `MongoDB Atlas` with in-memory fallback, `JWT`, `Docker`) plus synthetic telemetry/heuristic forecasting notes and a prior D0 reminder that fallback JWT/admin credentials exist inside the unlocated external repo.
- **Placement Recommendation:** **Block Stage D2 architectural promotion; hold/replace with verified local solo/team systems unless clean sanitized repo URL & captures are supplied.**

---

### 05. TrustSeal — Certificate-Based Document Authentication & Tamper Detection System
- **Confirmed Name & Sources:** `TrustSeal` (`24CS3105`) · `IAS/TrustSeal Certificate-Based Document Authentication and Tamper Detection System` (`main`, `1` commit by `klh2420090129`, `https://github.com/klh2420090129/TrustSeal-IAS.git`, `12` uncommitted local frontend UI changes).
- **Ownership:** Verified **Solo** (`100%` `klh2420090129` + course README Individual / Solo categorization).
- **Verified Stack:** Python `3.12`/`3.13`, `FastAPI >= 0.115.0`, `Uvicorn`, `PyCA cryptography >= 43.0.0` (runtime `v50.0.2`), `SQLAlchemy >= 2.0.30`, `SQLite`, `Pydantic >= 2.8.0`, `React ^19.3.0`, `TypeScript ~6.0.2`, `Vite ^8.3.0`, `lucide-react ^1.46.0`.
- **Tests & Live Verification:** Isolated scratch copy (excluding original `data/` and `root_ca_private.pem`) ran `pytest -q tests` -> **`39 passed, 1 warning in 8.29s`**. Live sandbox UI + API (`:18103`/`:18104`) verified Scenario 01 `AUTHENTIC`, Scenario 02 `TAMPER DETECTED` avalanche SHA-512 digest comparison, SQLite Audit Trail (15 entries, zero private keys), `1440×900` desktop + `390×844` mobile (`scrollWidth: 375`, `0` console errors).
- **Honest Limitations:** Simulated 4096-bit Root CA (not WebPKI-trusted); `frontend/dist` (`2026-09-21`) predates uncommitted `2026-10-06` `src` edits (`SignDocument`, `VerifyDocument`, `Sidebar`); local `data/root_ca_private.pem` must never enter public Git history.
- **Evidence & Placement:** `4` crisp live PNGs (`1440×900` & `390×844`) + `architecture.mmd`. **Recommended Featured Project (Promote to `03` if Appointment/Monitoring remain unverified, or Featured `05`).**

---

### 06. CodeFlow — Compiler-Based Source Code Processing System
- **Confirmed Name & Sources:** `CodeFlow` (`Compiler Design Laboratory` in web header) · `Compiler Design/CodeFlow` (`main`, `6` commits by `klh2420090129`, `https://github.com/klh2420090129/codeflow-compiler.git`).
- **Ownership:** Verified **Solo** (`6/6` commits).
- **Verified Stack (`requirements.txt`, `compiler/`):** Python `3.12`, `Flask 3.1.0`, `flask-cors 5.0.0`, `pytest 8.3.4`, Vanilla HTML/CSS/JS Web IDE.
- **Tests & Live Verification:** Executed `python -m pytest` with Python `3.12` + `venv\Lib\site-packages`: **`328 passed in 1.75s`** across all core compiler, multilingual frontend adapters, and Flask HTTP API tests *(note `CodeFlow/venv` python exe launcher points to a stale user profile path, though `site-packages` works cleanly)*. Live UI (`:18102`) verified `Loops (While)` execution (`0..4`), `VM INSPECTOR`, `CFG INSPECTOR` (`Blocks: 4, Edges: 4`), and `Arithmetic Operations` Optimizer (`BEFORE 7 -> AFTER 4`, `-42.86%`) with step explanations.
- **Honest Limitations:** Mobile `390×844` has horizontal overflow (`scrollWidth: 894 > 390`) clipping the right inspector pane; non-MiniLang adapters (`python`, `c`, `java`, `javascript`, `cpp`) are experimental subsets; UI stage bar labels 8 consolidated phases mapping to the 12 backend phases.
- **Evidence & Placement:** `4` live PNGs + `architecture.mmd`. **Retain Technical & Compiler Workbench Spotlight (`/systems/codeflow`)** and update test evidence count in `systemsData.ts` from `323` offline to `328 passed`.

---

### 07. ThreeAddrGen — Source to Three-Address Code Translator
- **Confirmed Name & Sources:** `ThreeAddrGen` (`PS-06`) · `Compiler Design/CD Hackathon` (branch `hackathon/threeaddrgen`, `6` commits on `2026-10-31` under `CD Hackathon Team`, `https://github.com/klh2420090129/CD-Hackathon.git`).
- **Ownership Note:** Commits use generic team handle `CD Hackathon Team` (`hackathon@example.com`), while repo lives on `klh2420090129/CD-Hackathon.git` and portfolio claims `Solo`. Confirm whether `Solo` remains accurate.
- **Verified Stack:** Python `3.12` **Pure Standard Library** (`http.server`, `json`, `dataclasses`, `urllib`), Vanilla HTML5/CSS3/JS (`0` third-party runtime packages; `pytest >= 8.0.0` for tests).
- **Tests & Live Verification:** **`65 passed in 1.02s`** (`test_api`, `test_backpatch`, `test_lexer`, `test_parser`, `test_postfix`, `test_regression`, `test_sdt`, `test_tac`). Live UI (`:18101`) verified `04_boolean_short_circuit.c` (`13` TAC instructions, `AST Tree`, 16-row `Backpatching` trace), `0` JS errors (`1` `/favicon.ico` 404).
- **Honest Limitations:** Mobile `390×844` overflows horizontally (`scrollWidth: 659 > 390`), pushing `Clear` / `Compile Program` buttons off-screen; restricted C-like subset without pointers, structs, or custom functions.
- **Evidence & Placement:** `4` live PNGs + branching `architecture.mmd`. **Retain Technical & Compiler Workbench Spotlight (`/systems/threeaddrgen`).**

---

### 08. LDW & LKA Web Simulator *(Local Verified ADAS Simulation System)*
- **Confirmed Name & Sources:** `Lane Departure Warning (LDW) & Lane Keeping Assist (LKA) Web Simulator` (`24AAS3101`) · `ADAS/Lane Departure Warning System (Web Simulator)` (`main`, `7` commits all by `klh2420090129`, `https://github.com/klh2420090129/Lane-Departure-Warning-System-Web-Simulator-.git`, plus `103` uncommitted Phases 4–16 paths).
- **Ownership Nuance:** `100%` of Git commits (`7/7`) and uncommitted codebase changes are under `klh2420090129`, aligning with solo engineering ownership of the web simulator, **while** academic course `README.md` (`## Team Members`) and `paper_source/main.tex` credit three teammates (`Ruchit Dwara`, `Dheeran Kandimalla`, `Deepak Botla`) + faculty for the course paper/submission. Confirm preferred framing with owner.
- **Verified Stack:** `React ^19.2.8`, `TypeScript ~6.0.2`, `Vite ^8.2.0`, `Tailwind CSS ^4.3.3`, `Recharts ^3.10.1`, `onnxruntime-web ^1.21.0`, `lucide-react ^1.31.0`, HTML5 Canvas + Web Audio API.
- **Tests & Live Verification:** No automated unit test runner exists in `package.json`. Built `dist/` (`2026-10-30`) verified live on `:18106` (`Demo 2 (LKA)` showing `+0.98 m` offset, `-5.0°` steering intervention, `0.00 s` TTLC critical breach HUD at `1440×900`; `0` console errors; `390×844` mobile `scrollWidth: 384 <= 390` with minor mute-icon and heading edge clipping). Also copied `3` preexisting `2074×1166` captures.
- **Honest Limitations:** Strictly **Software-in-the-Loop (SIL)** educational simulation using synthetic road presets, browser U-Net ONNX / heuristic vision, and virtual LiDAR — **not** physical vehicle HIL or ISO 26262 certified; `dist/` slightly predates final uncommitted edits (`11:36` vs `11:39`).
- **Placement Recommendation:** **Promote to Featured `04` (replacing one missing repo if owner chooses 5 live verified projects) OR Featured Additional Selected Work card** with clear SIL boundary disclosure.

---

### 09. AI-Assisted Agile User Story Ambiguity and Acceptance Criteria Analyzer
- **Confirmed Name & Sources:** `AI-Assisted Agile User Story Ambiguity and Acceptance Criteria Analyzer` · `ASE/ASE Project` (`main`, `6/6` commits by `klh2420090129`, `https://github.com/klh2420090129/AISE-Project.git`).
- **Ownership:** Verified **Solo** (`6/6` commits).
- **Verified Stack (`requirements.txt`, `models/model_metadata.json`, `PROJECT_STATE.md`):** Python `3.12`, `Streamlit >= 1.28.0`, `spaCy >= 3.6.0` (`en_core_web_sm`), `scikit-learn >= 1.3.0` (TF-IDF `(1,2)`-gram `max_features=500` + `LogisticRegression` v1.0.0 `C=0.1` tuned across `120` stories -> `90.00%` 5-fold stratified CV accuracy / `90.25%` macro F1), `Pandas`, `NumPy`, `Plotly`, `SQLite3`, `Pytest`, `Ruff`, `pip-audit`, Docker + GitHub Actions CI.
- **Tests & Live Verification:** Isolated sandbox with seeded DB copy passed **`122 passed in 163.57s`** (`12/12` test modules). Live Streamlit sandbox (`:18105`) verified synthetic ambiguous story evaluation (`83.0 / 100 GOOD`, flagged `'quickly'`, ML `Good` `35.4%` low-confidence, Risk `23.8 MEDIUM`, `2 pts`, Quality Gate `NEEDS REFINEMENT`) and MLOps Out-of-Fold Confusion Matrix (`40/36/32` diagonal) at `1440×900` and `390×844` (`scrollWidth: 390`, `0` console errors).
- **Honest Limitations:**
  - Empty SQLite DB bug (`init_db()` -> `seed_initial_data()` -> `save_analysis()` -> `init_db()` infinite recursion when DB has `0` rows).
  - Stale repo copy mismatches (`views/about.py` & `README.md` mention `"25+"` training samples vs actual `120` in `model_metadata.json`; `PROJECT_STATE.md` says `C=1.0` vs `C=0.1` in `model_metadata.json`).
  - Live UI edge cases captured honestly: `Structure` reports complete while `Issue #1` displays `"Incomplete User Story Structure (Missing )"`; raw `**AREAS TO IMPROVE:**` markdown renders unformatted; narrow `st.metric` cards truncate with ellipses.
  - Rule-NLP + TF-IDF Logistic Regression (not an LLM).
- **Placement Recommendation:** **Additional Selected Work (Primary Applied NLP/ML Card)** or **Featured #5 Candidate** if missing external repos remain unavailable.

---

### 10. Algorand-Related Project *(Not Found)*
- **Search Verification:** `0` repositories, contracts, SDK dependencies, or documents referencing Algorand exist under `KL/`.
- **Placement Recommendation:** **Exclude / Omit** until external source or verified evidence is supplied.

---

### 11. CivicFlow AI *(Discovered Additional Candidate Under `KL/SOA/`)*
- **Confirmed Name & Sources:** `CivicFlow AI` · `SOA/civicflow-ai` (branch `civicflow-visual-rebuild`, `66` commits by `klh2420090129`, `https://github.com/klh2420090129/civicflow-ai.git`), beside a stale/prunable worktree directory `SOA/civicflow-main` missing `services/`, `package.json`, and `src/`.
- **Ownership Nuance:** `66/66` Git commits authored by `klh2420090129`, **while** `SOA/Team8_SOA_Project_Documentation.docx` declares Team 8 (`Ruchit Dwara`, `Deepak Botla`, `Dheeran Kandimalla`) under course `24SDCS03`.
- **Verified Stack (`pom.xml`, `frontend/package.json`):** Java `21`, Spring Boot `3.2.4`, Spring Cloud `2023.0.1` (Gateway + Eureka), `Spring AI 1.0.0-M1` (`Mock*Provider` fallbacks), Kafka KRaft, PostGIS/H2, React `18.2.0`, Tailwind CSS `^3.4.19`, Framer Motion `^13.2.0`. `20` dirs under `services/` (`19` Maven modules in `pom.xml` + `config-server`).
- **Honest Limitations:** Three inspected services are verified static stubs (`duplicate-service` hardcoded `0.94`, `prediction-service` 4 hardcoded Bangalore hotspots, `config-server` health stub); frontend falls back to offline simulation; `qa/visual-regression/output/` shows contrast defects across theme mixes (`civicflow-ai-preexisting-operator.png`); Maven integration tests (`*Test*.java`) exist on disk but were not executed.
- **Placement Recommendation:** **Optional Mention / Omit** in Systems primary roster (`Hazardous Cargo` already covers Team 8's Java/Spring/Kafka/Microservices expertise with stronger validation depth and executed Python/Vitest checks).

---

## 3. Professional Foundation & Certification Delta (`KL/Certificates/` vs `systemsData.ts`)

- **Currently Verified in `systemsData.ts` (`6` active items):**
  - Primary tier: `AWS Certified Cloud Practitioner` (issued `Sep 26, 2026`, expires `Sep 26, 2029`), `Microsoft Certified: Azure AI Fundamentals (AI-900)` (`Nov 26, 2024`).
  - Foundational tier: `Google AI Essentials (Specialization — 5 Courses)` (`Aug 12, 2025`), `Getting Started with Git and GitHub (IBM · Coursera)` (`Aug 19, 2025`), `Fundamentals of Java Programming` (`Board Infinity · Coursera`, `2025`), plus Secondary `NVIDIA Fundamentals of Accelerated Data Science` (`Feb 19, 2026`).
- **Verified PDFs in `KL/Certificates/` Awaiting Owner Selection (Stage D0.1 items still pending):**
  - AWS Academy Graduate — Cloud Foundations Training Badge PDF *(badge ID suffix redacted)* (`Mar 31, 2026`)
  - `Essential Google Cloud Infrastructure Foundation.pdf` (`Dec 9, 2025`)
  - `Internship Pinnacle Lab Certificate.pdf` (`Jul 8, 2026`)
  - Additional coursework/platform PDFs: `Developing Front-End Apps with React.pdf`, `Spring - Ecosystem and Core.pdf`, `Spring MVC, Spring Boot and Rest Controllers.pdf`, `Full-Stack React with Spring Boot Unit 1.pdf`, `Virtualization, Docker, and Kubernetes for Data Engineering.pdf`, `MongoDB.pdf`, `SQL.pdf`, `C Essentials Certificate.pdf`, `Linux Commands and Shell Scripting.pdf`, `Kali Linux.pdf`, `Linguaskill.pdf`, `TedX Ccertificate.png`, `Operations Research ...`.
- **Unverified Resume Claims (Exclude until PDF provided):** `Microsoft Certified: Azure Fundamentals (AZ-900)` (`In Progress` on private resume snapshot) and `KL Social Internship Certificate`.
