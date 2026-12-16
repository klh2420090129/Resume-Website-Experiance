# Stage D0.1 — Resume Source Reconciliation & Professional Profile Baseline

**Date:** December 17, 2026  
**Authoritative Private Source:** `private/source-material/resume/Resume_Final.pdf` *(moved from workspace root; excluded from Git tracking via `/private/` in `.gitignore`)*  
**Cross-Checked Against:**
- Official certificate artifacts in `C:\Users\ADMIN\Desktop\KL\Certificates\`
- `docs/design/SYSTEMS_CREATIVE_AUDIT.md` (Stage D0 repository & evidence audit)
- `docs/design/SYSTEMS_EXPERIENCE_DIRECTION_V1.md` (Stage D0 Systems specification)

> **Privacy & Publication Rule:** `Resume_Final.pdf` contains personal telephone, email, residential/PIN contact information, and a formal portrait photograph. None of those personal details are reproduced in this repository, nor is the raw PDF cleared for public hosting or direct embed on `/resume`.

---

## 1. Private Source Inventory & Snapshot Currency Assessment

- **File Integrity:** Verified byte-for-byte move (`3,002,534` bytes, SHA-256 identical) into `private/source-material/resume/Resume_Final.pdf`. Protected from staging, commits, and builds by `.gitignore` rule `/private/`.
- **Format & Composition:** Single-page formatted resume (`RUCHIT DWARA`, positioning headline, redacted contact line, LinkedIn / GitHub links, portrait header, followed by `SUMMARY`, `TECHNICAL SKILLS`, `CERTIFICATIONS`, `EDUCATION`, and `LANGUAGES`).
- **Snapshot Currency Finding:** Treated strictly as an **earlier career snapshot** rather than complete current truth:
  1. **Pre-dates key 2026 credentials present in `Certificates/`:** Omits `AWS Certified Cloud Practitioner` (issued September 26, 2026), `AWS Academy Graduate - Cloud Foundations - Training Badge` (issued March 31, 2026), `NVIDIA Fundamentals of Accelerated Data Science` (issued February 19, 2026), `Essential Google Cloud Infrastructure: Foundation` (December 9, 2025), and `Pinnacle Labs` virtual Web Development internship (June 1 – July 1, 2026, issued July 8, 2026).
  2. **Pre-dates full-stack & compiler build expansion:** Resume `TECHNICAL SKILLS` lists only `HTML, CSS, JavaScript` under Web Development and `Python, Java, C` under Programming, omitting verified portfolio projects built with `Next.js 16`, `React 19`, `TypeScript`, `Prisma 7 / PostgreSQL`, `Spring Boot`, `FastAPI`, `PyCA cryptography`, and custom Python compiler toolchains (`CodeFlow`, `ThreeAddrGen`).
  3. **Contains unverified / unresolved entries:** Lists `Microsoft Certified: Azure Fundamentals (AZ-900)` as `In Progress` and `KL Social Internship Certificate` without corresponding evidence files in `C:\Users\ADMIN\Desktop\KL\Certificates\`.

---

## 2. Professional Positioning Comparison

| Context | Current Positioning Copy | Role / Scope Assessment |
|---|---|---|
| **Systems Hero (`SYSTEMS_EXPERIENCE_DIRECTION_V1.md`)** | **`"Building software. Understanding systems."`** + supporting CS undergraduate narrative | Establishes architectural engineering depth across software construction, backend mechanics, cloud fundamentals, and systems curiosity without overstating seniority. |
| **Private Resume Subtitle (`Resume_Final.pdf`)** | **`"Aspiring Cloud Solutions Engineer \| Bridging Enterprise Technology & Business"`** | Honest, explicitly qualified (`"Aspiring"`) statement of direction that bridges technical systems work with business requirements and stakeholder communication. |

### Reconciliation Recommendation
- **Keep `"Building software. Understanding systems."`** as the canonical Systems Hero `<h1>` so `/systems` stays grounded in visual craftsmanship and systems thinking.
- **Pair selectively rather than replacing:** The resume positioning explains the *applied enterprise & communication* intent behind the engineering projects (`Form-To-Flow`, `Hazardous Cargo`, `Faculty–Student Appointment`) and fits naturally either as an understated positioning descriptor on `/resume` or a concise secondary line in `#overview` / `#foundations`.
- **Title Discipline Maintained:** Do **not** present the owner as an employed or senior Cloud Architect or Solutions Engineer; retain `"Aspiring Cloud Solutions Engineer"` and `"Computer Science undergraduate"`.

---

## 3. Certification & Experience Evidence Reconciliation

Every certificate listed in `systemsData.ts`, `Resume_Final.pdf`, and core inspected files in `C:\Users\ADMIN\Desktop\KL\Certificates\` is reconciled below:

| Credential / Experience | Systems D0 Status | Private Resume Status | Official File Evidence (`C:\Users\ADMIN\Desktop\KL\Certificates\`) | Reconciled Public Status |
|---|---|---|---|---|
| **AWS Certified Cloud Practitioner** | Listed (`Sept 26, 2026`) | Omitted (`AWS (foundational)` skill only) | **Verified:** `AWS Certified Cloud Practitioner certificate.pdf` — Issued **Sept 26, 2026**, Expires **Sept 26, 2029**, Validation ID `9c4b35122ec44bef8df366502993bac9` (`aws.amazon.com/verification`). | **Tier 1 Verified Technical Credential.** Keep in primary Foundations grid & `/resume`. |
| **Microsoft Certified: Azure AI Fundamentals (AI-900)** | Listed (`Feb 13, 2026`) | Listed (Earned) | **Verified:** `Credentials - RuchitDwara-0945 _ Microsoft Learn.pdf` — Earned **Feb 13, 2026**, Credential ID `F50C9C1563FB42CA`, Cert # `FD8D4C-AB4FCB`. | **Tier 1 Verified Technical Credential.** Keep in primary Foundations grid & `/resume`. |
| **NVIDIA Fundamentals of Accelerated Data Science** | Listed (`Feb 19, 2026`, erroneous crimson tag) | Omitted | **Verified:** `NVIDIA_2420090129.pdf` — Certificate of Competency, Issued **Feb 19, 2026**, Cert ID `xH9KOZUFReykJ-pZU9XFfQ` (`learn.nvidia.com/certificates`). | **Tier 1 Verified Technical Credential** (styled with Systems electric-blue/silver tokens, zero crimson). |
| **Google AI Essentials** | Listed (`issuer: 'Google'`, no date) | Listed (`Google AI Essentials (Coursera)`) | **Verified:** `Google Essentials/Goggle AI Essentials.pdf` — Specialization (**Google** Career Certificates via Coursera, 5 courses), Completed **Aug 12, 2025**, Verify ID `EGDY9RAJMPVS`. | **Tier 2 Verified Foundational Credential.** Add issuer (`Google / Coursera Specialization`) & `Aug 12, 2025`. |
| **Getting Started with Git and GitHub** *(was `Git and GitHub Certification`)* | Broken `issuer: 'Version Control'` | Listed (`Git and GitHub Certification`) | **Verified:** `Git & GitHub Certificate_2420090129.pdf` — Title `Getting Started with Git and GitHub`, authorized by **IBM** (via Coursera), Completed **Aug 19, 2025**, Verify ID `8X30FTFINATI`. | **Tier 2 Verified Foundational Credential.** Resolves invalid `'Version Control'` issuer (`IBM / Coursera`, `Aug 19, 2025`). |
| **AWS Academy Graduate — Cloud Foundations** | Not listed | Omitted | **Verified:** `AWS_Academy_Graduate___Cloud_Foundations___Training_Badge_Badge20260331-32-zjt7xh.pdf` — 20-hour Training Badge, Issued **Mar 31, 2026**, Credly link (`GS2ewDk6`). | **Secondary / Supporting Training Badge.** Confirm with owner whether to surface alongside AWS CCP or solely on `/resume`. |
| **Essential Google Cloud Infrastructure: Foundation** | Not listed | Omitted | **Verified:** `Essential Google Cloud Infrastructure Foundation.pdf` — Authorized by **Google Cloud** via Coursera, Completed **Dec 9, 2025**, Verify ID `WAYV48GNIAV6`. | **Supporting Cloud Coursework.** Confirm with owner whether to list in Tier 2 or `/resume` supplementary list. |
| **Pinnacle Labs — Web Development Virtual Internship** | Not listed | Omitted | **Verified:** `Internship Pinnacle Lab Certificate.pdf` — 4-week virtual internship in **Web Development**, **June 1, 2026 – July 1, 2026**, Issued **July 8, 2026**, ID `PL/2026/JUNP1/040`. | **Candidate Experience Entry.** Pending owner confirmation on scope, deliverables built, and whether to display publicly. |
| **Microsoft Certified: Azure Fundamentals (AZ-900)** | Not listed | Listed (`In Progress`) | **No evidence file found** in `Certificates/` (Microsoft Learn PDF contains only AI-900). | **Unverified / Hold.** Never claim completion; omit publicly unless owner confirms current `In Progress` wording is desired. |
| **KL Social Internship Certificate** | Not listed | Listed | **No evidence file found** in `Certificates/`. | **Unverified / Hold.** Omit from public Systems & `/resume` until official source document is verified or approved. |

> **Additional Certificates Directory Inventory (Not Individually Audited Beyond Filename Check):** `C:\Users\ADMIN\Desktop\KL\Certificates\` also contains course/skill certificates (`Linux Commands and Shell Scripting`, `The Unix Workbench`, `Introduction to Networking`, `The Bits and Bytes of Computer Networking`, `Operating System-Becoming a Power User`, `Intro to OS 1 Virtualization`, `Cloud Virtualization, Containers and APIs`, `Virtualization, Docker, and Kubernetes for Data Engineering`, `Introduction to Cloud Computing`, `Developing Front-End Apps with React`, `Spring - Ecosystem and Core`, `Spring MVC, Spring Boot and Rest Controllers`, `Full-Stack React with Spring Boot Unit 1`, `MongoDB`, `SQL`, `Python Basics`, `Python Data Structures`, `C Essentials`, `Dynamic Programming, Greedy Algorithms`, `Operations Research*`, `Kali Linux`, `Linguaskill`, `TedX`, HackerRank/CodeChef items). Treat these strictly as supporting evidence available for owner selection rather than bulk-dumping 30+ badges into `#foundations`.

---

## 4. Technical & Professional Capabilities Separation

To preserve complete epistemic honesty across `#capabilities` and future `/resume`, skills are strictly separated by origin:

### Group A — Resume Source Inventory (`Resume_Final.pdf` Only)
- **Cloud & Infrastructure:** Microsoft Azure, AWS *(subsequently superseded by verified Sept 2026 AWS CCP cert)*, Linux, Networking Fundamentals *(Cisco Packet Tracer — resume-only tool reference, not yet verified in portfolio project repos)*.
- **Web Fundamentals:** HTML, CSS, JavaScript.
- **Databases:** SQL, MySQL.
- **Version Control & Tools:** Git, GitHub, VS Code.
- **Programming Languages:** Python, Java, C.
- **Professional & Communication:** Technical Communication, Cross-Functional Collaboration, Documentation.

### Group B — Verified Project & Portfolio Evidence (`Stage D0 Source Audit`)
- **Directly Implemented (`BUILT & IMPLEMENTED`):**
  - `Next.js 16 / React 19 / TypeScript` *(Form-To-Flow — collaborative backend/systems + auth/QR/UI workflows; TrustSeal; Monitoring)*
  - `Node.js / Express REST APIs` *(Appointment backend; Monitoring)*
  - `Prisma 7 / PostgreSQL / MongoDB / MySQL` *(Form-To-Flow Prisma+PG; Appointment MongoDB; Freight MySQL/H2)*
  - `Java 21 / Spring Boot / Cloud Gateway / Eureka` *(Hazardous Cargo Freight — solo)*
  - `Python / FastAPI` *(TrustSeal — solo)*
  - `Auth & Session Flows (NextAuth v5, Google OAuth, JWT, RBAC)` *(Form-To-Flow, Freight, Appointment, Monitoring)*
  - `Compiler Pipelines (Lexing, LL(1), AST, SDT, TAC IR, CFG, Optimization, Backpatching, Stack VM)` *(CodeFlow & ThreeAddrGen — solo)*
- **Used Within Projects (`USED IN PROJECTS`):**
  - `PyCA cryptography (SHA-512, RSA-PSS, RSA 2048/4096, X.509 v3)` *(TrustSeal)*
  - `OR-Tools CP-SAT`, `Kafka` *(Hazardous Cargo)*
  - `Socket.IO`, `Docker`, `Recharts` *(Unified Monitoring Dashboard)*
  - `Nodemailer`, `Sharp`, `QRCode / html5-qrcode`, `XLSX` *(Form-To-Flow)*
  - `SQLAlchemy / SQLite`, `Streamlit`, `spaCy / Scikit-learn` *(TrustSeal, Solo Explorations)*
- **Studied or Explored (`STUDIED / EXPLORED`):**
  - `3D Load-Planning Optimization & Constraints`, `Simulated Telemetry & Heuristic Forecasting`, `Hardware-in-the-Loop (SIL) ADAS Concepts`, `Restricted C-like Grammars`, `Cisco Packet Tracer Networking Fundamentals` *(if owner approves including coursework tool)*.
- **Certified Learning (`CERTIFIED LEARNING`):**
  - `AWS Cloud Practitioner & Cloud Foundations`, `Microsoft Azure AI Fundamentals (AI-900)`, `NVIDIA Accelerated Data Science Fundamentals`, `Google Cloud Infrastructure Foundation` *(if selected)*, `Google AI Essentials`, `IBM Getting Started with Git and GitHub`.

> **Conflict Resolution Rule:** Resume Group A never overwrites Group B stack granularity (e.g., Form-To-Flow remains Next.js 16 / React 19 / TypeScript / Prisma / PostgreSQL, never reverting to generic HTML/CSS/JS), while Group A enriches the foundational baseline (`C`, `Linux`, `MySQL`, technical documentation) once approved by the owner.

---

## 5. Education, Languages & Narrative Background Inventory

| Category | Exact Verified Facts From `Resume_Final.pdf` | Publication Sensitivity & Status |
|---|---|---|
| **Higher Education** | **Koneru Lakshmaiah Education Foundation (KLH), Hyderabad, India** — *Bachelor of Technology, Computer Science & Information Technology*, **Expected Nov 2028**. | **High value for Systems & `/resume`.** No unverified GPA/CGPA listed; keep `Expected Nov 2028` clean. Confirm exact institution naming preference with owner (`KLH` vs full legal name). |
| **Relevant Coursework** | `Operating Systems`, `Databases`, `Computer Networks`, `Software Engineering`, `Enterprise Web Technologies` *(plus cloud computing & cybersecurity exploration via electives/independent study)*. | **Supports Systems Academic Track.** Grounded alignment with Compiler, Freight, TrustSeal, and Infrastructure projects. |
| **Secondary Education** | **The Gaudium School, Hyderabad, India** — *International Baccalaureate (IB) Diploma Programme* (IB Extended Essay & Theory of Knowledge analytical/research foundation). | **Appropriate for `/resume` (optional secondary note in `#foundations`).** Confirm whether to include publicly on `/systems` or reserve for `/resume`. |
| **Languages** | `English (C1 - Advanced)` \| `Hindi (Native)` \| `Telugu (A2 - Elementary)` | Safe professional metadata once approved; fits clean 1-line row on `/resume` (avoid cluttering `#foundations`). |
| **Cross-Cultural & Communication Background** | Resume summary highlights technical communication, bridging business needs with enterprise technology, and cross-cultural communication experience attributed to **seven years spent living in the United States**. | **Requires Explicit Owner Approval Before Publication:** Confirm whether to include the seven-year US cross-cultural background and communication framing in Systems `#overview`, `#foundations`, Perspectives, or `/resume` only. |

---

## 6. Proposed Sanitized Public-Facing `/resume` Content Structure

Designed for Stage E `/resume` alignment (`SYSTEMS_EXPERIENCE_DIRECTION_V1.md` §5), pulling cleanly from verified portfolio data + owner-approved reconciliation fields:

1. **Header Strip (Public-Safe Only):**
   - `RUCHIT DWARA`
   - Positioning line *(subject to owner choice)*: `"Computer Science & IT Undergraduate · Aspiring Cloud Solutions Engineer"` or `"Aspiring Cloud Solutions Engineer | Bridging Enterprise Technology & Business"`
   - Public links **only**: GitHub (`github.com/klh2420090129`), LinkedIn (`linkedin.com/in/ruchit-dwara-560210365`), Environment switchers (`/systems`, `/perspectives`). **Zero** phone number, private email, residential street/PIN, or resume photograph.
   - Placeholder state for future public contact / verified sanitized PDF download (omit active download until sanitized PDF exists).
2. **Profile Summary (Concise 3–4 Lines):**
   - CS & IT undergraduate (`Expected Nov 2028`) focused on backend engineering, cloud infrastructure fundamentals, and translating complex operational requirements into structured, maintainable software.
3. **Selected Engineering Systems & Compilers (Linked to `/systems/:slug`):**
   - `Form-To-Flow` *(Collaborative — Backend/Systems, Auth, QR Pipeline, Import)*
   - `Hazardous Cargo Freight Planning Platform` *(Solo — Java/Spring Boot, Kafka, OR-Tools)*
   - `Faculty–Student Appointment Management System` *(Collaborative — Express/MongoDB API & Auth)*
   - `Unified Infrastructure Monitoring Dashboard` *(Solo — Real-time Simulated Telemetry & Express/Socket.IO)*
   - `TrustSeal` *(Solo — FastAPI Cryptographic Signing & Simulated Root CA)*
   - `CodeFlow` & `ThreeAddrGen` *(Solo Compiler Engineering & IR Systems)*
4. **Tiered Technical Capabilities Ledger:**
   - Condensed `BUILT & IMPLEMENTED` / `USED IN PROJECTS` / `CERTIFIED LEARNING` rows (never unranked tag clouds).
5. **Verified Credentials & Education:**
   - Verified Tier 1 (`AWS CCP`, `Microsoft AI-900`, `NVIDIA Accelerated Data Science`) + Verified Tier 2 (`Google AI Essentials`, `IBM Getting Started with Git and GitHub`) + optional approved `AWS Academy` / `Google Cloud Foundation` / `Pinnacle Labs` entries.
   - Education: `KLH Hyderabad — B.Tech CS & IT (Expected Nov 2028)` + coursework + optional `The Gaudium School — IB Diploma Programme`.
6. **Languages & Collaboration:**
   - `English (C1)` · `Hindi (Native)` · `Telugu (A2)` — plus owner-approved communication / cross-cultural summary.

---

## 7. Owner Decisions Required Before Stage D1–D2 Copy Lock

1. **Positioning Copy:** Keep `"Building software. Understanding systems."` as the Systems `<h1>` and place `"Aspiring Cloud Solutions Engineer | Bridging Enterprise Technology & Business"` on `/resume` (and optionally as a secondary subline in Systems `#overview`)?
2. **Pending / Missing Credentials:**
   - Should `AZ-900 (In Progress)` remain omitted from public pages or be shown explicitly as `In Progress`?
   - Should `KL Social Internship Certificate` be omitted publicly (since no file exists in `Certificates/`)?
3. **Additional Verified Items in `Certificates/`:**
   - Include `AWS Academy Graduate — Cloud Foundations` (`Mar 31, 2026`), `Essential Google Cloud Infrastructure: Foundation` (`Dec 9, 2025`), and/or `Pinnacle Labs Web Development Virtual Internship` (`June–July 2026`, with exact scope/work confirmation) in `#foundations` or `/resume`?
4. **Education, Languages & Cross-Cultural Note:**
   - Approve naming `Koneru Lakshmaiah Education Foundation (KLH), Hyderabad` (`B.Tech CS & IT, Expected Nov 2028`), relevant coursework, `The Gaudium School (IB Diploma)`, Languages (`English C1`, `Hindi Native`, `Telugu A2`), and the **7-year US cross-cultural background** note—and specify whether each belongs on `/systems`, `/resume`, or both.
5. **Public Contact & Sanitized Download:** Confirm whether to add a dedicated sanitized public email / redacted downloadable PDF later, keeping `/private/source-material/resume/Resume_Final.pdf` strictly offline.
