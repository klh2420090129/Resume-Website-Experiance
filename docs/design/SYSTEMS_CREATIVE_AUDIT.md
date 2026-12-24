# Stage D0 — Systems Creative, Architecture & Evidence Audit

**Audit Date:** 2026-12-17  
**Environment:** **Systems — The Architectural Engineering Hall** (`/systems`, `/systems/:slug`, `/resume`, and global continuity via `PersistentNav` / `ScrollRestoration`)  
**Workspace & Repository:** `<PORTFOLIO_WORKSPACE>` (`main`, baseline commit `a53fb43`)  
**Audit Method:** Live browser telemetry & screenshot inspection at `1440×900`, `768×1024`, `390×844`, and emulated `prefers-reduced-motion: reduce`; codebase & asset verification; and synthesis of four parallel specialist audits (Visual Director, Technical Architect, Experience Architect, Project Evidence Auditor).  
**Production Mutation:** None (`0` source files modified).

---

## 1. Executive Summary

While Foundation cleanup (Stage A0) and reconstructions of **Threshold** (Stage C1) and **Perspectives** (Stage C2–C2.6) established an obsidian, full-bleed architectural design standard, `/systems`, `/systems/:slug`, and `/resume` remain stuck at their initial milestone scaffolding. Five systemic issues hold Systems back from acting as the **Architectural Engineering Hall**:

1. **The "17-Card Epidemic" & Flattened Hierarchy:** `/systems` encloses nearly every module (`1` flagship + `4` secondary projects + `2` compilers + `3` capability groups + `5` certifications + `2` explorations = **17 uniform `#101217` rounded boxes**) inside the same `border-radius: 8px` chrome, followed by **6 more identical cards** on `/systems/:slug`. `Form-To-Flow` barely outranks secondary works despite being the lone full-stack flagship with real product screenshots, and its embedded marketing hero competes visually with the `/systems` opening heading inside the first `1440×900` fold.
2. **Broken Layout on `/resume`:** `EnvironmentPlaceholder.tsx` imports `ThresholdPage.module.css` and applies removed class names (`styles.main`, `styles.hero`), leaving `/resume` (`desktop-07-resume.png`, `mobile-04-resume.png`) with `padding: 0px` and `max-width: none`, pinned flush to `x: 0, y: 58` beside >80% empty black viewport.
3. **Exposed Scaffolding & Dead Routes:** Projects `02`–`05` display four `110px` dashed `ASSET PENDING // ...` placeholders while dropping their `stack` arrays; **`29 of 30` `Investigate` fields** across `/systems/:slug` expose `"pending"` stub strings (`desktop-06-case-study-investigate.png`); `/systems/codeflow` and `/systems/threeaddrgen` return `"Case Study Not Found"`; `PersistentNav` keeps `Contact (Pending)` visibly disabled; and `/systems` terminates abruptly at `y=3730` with no closing bridge.
4. **Factual Stack Drift, Truncated Pipelines & Screenshot PII Risks:** `src/data/systemsData.ts` erroneously assigns `Node.js` and `Express` to **Form-To-Flow** (which actually runs on **Next.js 16.2.12, React 19.2.4, Prisma 7.9.1, PostgreSQL, NextAuth v5 beta, Sharp, Nodemailer, QRCode, XLSX**); mislabels `Hazardous Cargo Freight Planning` (`3D load-planning / OR-Tools CP-SAT`) as routing; truncates `CodeFlow`'s verified 12-phase pipeline to 7 generic labels; flattens `ThreeAddrGen`'s branching Postfix + SDT + Backpatching architecture; and buries `Appointment System`'s LocalStorage vs. MongoDB boundary inside `investigate`. Additionally, **5 of 11 raw Form-To-Flow PNGs** (`05-dashboard.png`, `06-events-list.png`, `07-event-management.png`, `09-attendees.png`, `12-attendee-import.png`) expose personal email PII (`[REDACTED — owner personal email]`) and dev fixtures (`"sdfg"`, `"sdcw"`, stuck `"Loading guests..."`).
5. **Accessibility Contrast, Focus-Ring & Semantic Color Failures:** `--text-muted` (`#565E6D`) fails WCAG AA (`3.03:1` on `#090A0D`, `2.87:1` on `#101217`); `.badgeCollab` fails contrast (`3.03:1`) while leaking Perspectives' crimson into Systems; `.linkActive` hardcodes crimson on `/systems` and `/resume`; `.external:focus-visible` and `.caseLink:focus-visible` strip `outline: none`; and `PersistentNav`'s closed mobile drawer remains keyboard-focusable (`tabIndex={0}`) inside `aria-hidden="true"`.

---

## 2. Live Browser, Accessibility & Performance Findings

Tested cleanly on `http://localhost:5173` across Desktop (`1440×900x1`), Tablet (`768×1024x1`), Mobile (`390×844`, DPR `2`, touch), and OS `prefers-reduced-motion: reduce`:

| Metric / Area | Desktop (`1440×900`) | Tablet (`768×1024`) | Mobile (`390×844`) | Finding |
|---|---|---|---|---|
| **Horizontal Overflow** | `1425 === 1425` (`0px`) | `753 === 753` (`0px`) | `390 === 390` (`0px`) | Clean across `/systems`, `/systems/:slug`, `/resume`. |
| **`/systems` Height & Termination** | `3810px` (`maxScrollY: 2910`) | `5384px` (full 1-col stack) | `6672px` | No `<footer>` or closing bridge to Threshold / Perspectives / Resume. |
| **Typography Loaded** | `Space Grotesk 600`, `Inter 400/500`, `JetBrains Mono 400` (`loaded`) | Loaded | Loaded | `Fontsource` cascade works deterministically. |
| **Console Errors / Warnings** | `0` errors / `0` warnings | `0` / `0` | `0` / `0` | Clean console across all audited views. |
| **Network Requests** | `0` failed (`205/205` `200`/`304`) | `0` failed | `0` failed | No broken bundles or images. |
| **DevTools Issues** | `1` issue (`msgid=52` / `59`) | Same | Same | Flagship `<img>` uses `loading="lazy"` above the fold (`y=615`) with `height: auto`, triggering *"Lazy-loaded images should have explicit dimensions"* and delaying LCP discovery. `CaseStudyPage` hero omits HTML `width`/`height`. |
| **Reduced Motion (`reduce`)** | `0` animated locks (`Intro` `opacity: 1`) | — | — | `SystemsIntro` degrades cleanly; `SystemsPage.tsx` still uses `useEffect` rather than `useLayoutEffect` + `gsap.matchMedia()`. |

### WCAG & Keyboard Accessibility Defects Verified in DOM
1. **WCAG AA Text Contrast Failures (`< 4.5:1` for `11.2px–11.52px` mono labels):**
   - `Nav` external links (`GITHUB`, `LINKEDIN`) and `CONTACT (PENDING)`: `#565E6D` on `#090A0D` = **`3.03:1`** (`CONTACT (PENDING)` drops to `< 1.8:1` with `opacity: 0.45`).
   - Section sublabels (`PRIMARY EXHIBITION // 05 CASE STUDIES`, `CONNECTED SOLO PROJECTS // 02`, `CORE DOMAINS`, `CERTIFICATIONS`, `SOLO EXPLORATIONS`): **`3.03:1`**.
   - Card subtitles/issuers on `#101217` (`AMAZON WEB SERVICES`, `ASSET PENDING // ...`, `MODULAR EDUCATIONAL COMPILER...`): **`2.87:1`**.
   - `COLLABORATIVE` badge (`#C62836` on `rgba(198,40,54,0.16)` over `#101217`): **`3.03:1`**.
2. **Closed Mobile Menu Focus Leak (`aria-hidden-focus`):** On Mobile & Tablet, `.mobileMenu` has `aria-hidden="true"`, `opacity: 0`, `pointer-events: none`, and `visibility: visible` with `display: flex`. Pressing `Tab` past `MENU` directly focuses hidden anchor elements (`THRESHOLD`, `href="/"`) inside the closed `aria-hidden` drawer. It also lacks `aria-controls`, mixes `role="menu"` without `role="menuitem"`, and measures `199×37px` items (`< 44px` touch target).
3. **Focus-Indicator Failures:** `.external:focus-visible` (`outline: none`, text-color swap only), `.caseLink:focus-visible` (`outline: none`, `1px` bottom underline only), `.mobileItem:focus-visible` (`outline: none`, background shade shift only), and inline depth buttons (`UNDERSTAND` / `EXPLORE` / `INVESTIGATE` lack `:focus-visible` rules and measure `34px` tall on mobile).
4. **Sticky Nav & Back-Button Regressions:** `PersistentNav` (`rgba(9,10,13,0.88)`) bleeds bright hero blue during scroll (`desktop-05`); `.linkActive` hardcodes `--accent-crimson` on Systems; `ScrollRestoration.tsx` ignores `useNavigationType()`, resetting `/systems` scroll to `0` on Back (`POP`) from `/systems/:slug`.

---

## 3. Baseline Screenshot Inventory (`docs/design/systems-baseline/`)

All 14 live browser screenshots captured during Stage D0:
- **Desktop (`1440×900`):**
  - `desktop-01-systems-top.png` — Intro + Flagship top fold (`Open Case Study →` near fold edge, crimson active nav bar).
  - `desktop-02-systems-secondary-grid.png` — Secondary grid `02`–`05` with 4 dashed `ASSET PENDING` plates and missing stacks.
  - `desktop-03-systems-spotlight-capabilities.png` — Compiler Spotlight flat chips + identical 3-box Capabilities.
  - `desktop-04-systems-certs-additional.png` — 5 Certifications with NVIDIA crimson border & orphaned Row 3 + abrupt page end after Additional Work.
  - `desktop-05-case-study-understand.png` — `/systems/form-to-flow` hero pushing `1. Overview`..`6. Reflections` card grid below fold, omission of `stack`/`roleSummary`, nav blur bleed.
  - `desktop-06-case-study-investigate.png` — `Investigate` mode exposing 6 placeholder `"pending"` boxes.
  - `desktop-07-resume.png` — Broken edge-flush `/resume` stub (`x: 0, y: 58`).
- **Tablet (`768×1024`):**
  - `tablet-01-systems-top.png`, `tablet-02-systems-lower.png` — Complete collapse of every section to full-width 1-col stacked cards above `960px` breakpoint.
  - `tablet-03-case-study.png` — `/systems/form-to-flow` 6 stacked cards.
- **Mobile (`390×844`):**
  - `mobile-01-systems-top.png`, `mobile-02-systems-lower.png`, `mobile-03-case-study.png`, `mobile-04-resume.png` — Double-boxed card padding, broken edge-flush `/resume`, `34px` depth buttons.

---

## 4. Current Implementation Strengths (Preserve Strictly)

1. **Intro Positioning & Honesty (`SystemsIntro.tsx`):** `"Building software. Understanding systems."` and CS undergraduate supporting copy accurately communicate trajectory without overclaiming senior architect seniority.
2. **Solo vs. Collaborative Separation:** Structural presence of explicit attribution on every featured, compiler, and exploration item protects credibility.
3. **`Form-To-Flow` Flagship Aspect Fix:** `public/assets/systems/form-to-flow-hero.webp` (`1440×900`) renders at true `16:10` without distortion or stretching.
4. **Honest Additional Work Disclaimers (`systemsData.ts` L324–337):** Explicit non-LLM clarification on *Agile User Story Analyzer* and explicit non-automotive-safety clarification on *LDW/LKA Simulator*.
5. **Dual Depth Logic (`CaseStudyPage.tsx`):** Client-side instant switching of 6 structured chapters (`1. Overview` through `6. Reflections`) avoids page reloads and establishes clear narrative scaffolding.
6. **Zero Runtime Overflow:** Zero horizontal scrollbar or layout explosion across all viewports.

---

## 5. Project Factual Accuracy, Ownership & Security Hygiene Audit

### 5.1 Systems Portfolio Projects & Compilers

| Entity | Verified Ownership & Facts | Defects / Misstatements in Current Code (`systemsData.ts` / UI) | Required Limitations & Boundaries |
|---|---|---|---|
| **01. Form-To-Flow** *(Repo: `Reference Projects/Form-To-Flow`)* | **Collaborative** (`K Dheeran` Lead Product Eng, `B Deepak` Frontend/UI, `D Ruchit` Backend & Systems Dev). **Verified Stack:** Next.js `16.2.12` (App Router + Server Actions + API routes), React `19.2.4`, TypeScript `5`, Tailwind `4` + shadcn/Base UI, Prisma `7.9.1` (`@prisma/adapter-pg`), PostgreSQL, NextAuth `5.0.0-beta.32` (Credentials + Google), Nodemailer `8.0.11`, Sharp `0.35.3`, QRCode + `html5-qrcode`, XLSX `0.18.5`, Framer Motion. | Lists **false `Node.js` & `Express` stack** (`L50`), implies live `"Email & Sheets"` sync (`L50, L56`) when XLSX handles `.csv/.xlsx/.xls` upload, omits PostgreSQL/Prisma/NextAuth/Next.js, hides role nuance across 3 teammates, leaves `6/6` `investigate` stubs. | Disclose: `dashboard/page.tsx` computes mock `recentVerifications = Math.floor(totalGuests * 0.4)` and hardcoded Activity Stream; `/api/events/[id]/dispatch` falls back to Ethereal SMTP with no persisted `emailSent` boolean; `/api/events/[id]/stats` returns dummy `sent: 0`; live deployment routes should not assume untested registration state. |
| **02. Hazardous Cargo Freight Planning** *(Repo not checked out locally)* | **Solo**, confirmed working end-to-end locally by owner. **Stack:** Java 21, Spring Boot, Spring Cloud Gateway, Eureka, Spring Security (JWT/RBAC), MySQL/H2, Kafka, Python OR-Tools CP-SAT, React + Vite + TS. Staged objective: (1) safe placements, (2) packed volume, (3) front compactness + independent Java validator. | Generic concept tags instead of real stack; copy frames it as generic `"freight routing"` rather than **3D cargo placement/packing optimization + validation**; missing `stack` in card UI; dashed wireframe; `6/6` `investigate` stubs. | Explicitly disclose: **single-compartment model**, **static floor-support assumptions**, and **not a production-certified freight safety system**. |
| **03. Faculty–Student Appointment** *(Repo not checked out locally)* | **Collaborative**, owner focused on Express backend/APIs, MongoDB/Mongoose, Google OAuth & JWT auth, protected routes, booking/scheduling, validation, debugging. | Default `roleSummary` (`L134`) & `understand` claim `"integration"`, while the critical caveat (frontend `appointmentService.js` uses **LocalStorage** separately from Express/MongoDB backend) is buried in `investigate` (`L142`) and omitted from architecture schema & stack tags; `5/6` `investigate` stubs. | Surface `LocalStorage` vs. `Express/MongoDB` separation prominently in default `Understand`/`Explore` summaries and system schematic. Never claim integrated MongoDB end-to-end flows. |
| **04. Unified Infrastructure Monitoring** *(Repo not checked out locally)* | **Solo**. **Stack:** React, Vite, TypeScript, Tailwind, Recharts, Node/Express, Socket.IO, MongoDB Atlas w/ in-memory fallback, JWT, Docker. Simulated metrics, heuristic forecasting, autoscaling/cost scenarios, dependency graphs, audit workflows. | Generic tags only; misses Socket.IO/Express/Recharts/Docker stack; omits heuristic forecasting scope and un-rerun E2E testing status; dashed wireframe; `6/6` `investigate` stubs. | Disclose: **simulated monitoring telemetry (not production telemetry)**, **heuristic forecasting (not trained AI)**, and **not recently E2E tested**. **Security hygiene:** Repo reportedly holds fallback JWT secret & demo admin creds — never expose values; inspect & sanitize repo before linking or screenshotting. |
| **05. TrustSeal** *(Local repo: `IAS/TrustSeal`)* | **Solo**, works locally (`README.md` notes automated pytest suite passes; not re-run in Stage D0). **Stack:** Python, FastAPI, PyCA `cryptography`, SQLAlchemy, SQLite, React 19, TypeScript, Vite 8. **Capabilities:** SHA-512, RSA-PSS, RSA 2048 user certs, RSA 4096 simulated Root CA, X.509 v3, tamper detection, verification history, JSON/CSV export. | Generic tags only (`Applied Cryptography...`); omits FastAPI/PyCA/SQLAlchemy/SQLite/React/SHA-512/RSA-PSS/X.509 v3 stack and 3-layer trust architecture; dashed wireframe; `6/6` `investigate` stubs. | Disclose: **simulated Root CA environment** — NOT a production CA or certified enterprise PKI. **Security hygiene:** Local `IAS/TrustSeal/data/root_ca_private.pem` exists on disk — keep strictly private and never display in screenshots or public repos. Do not cite un-rerun numeric test counts as live verification. |
| **CodeFlow** *(Local repo: `Compiler Design/CodeFlow`)* | **Solo**, 12-phase educational compiler (MiniLang core + `compiler/frontends/` adapters for `python`, `c`, `javascript`, `java`, `cpp`) + Flask/JS IDE + Stack VM. End-to-end local execution. | Truncates 12 pipeline phases down to 7 (`Lexing..Stack VM`), omitting **Basic Blocks**, **CFG**, **Optimization Explanation Engine**, **Bytecode**, and **VM Trace** (`pipeline.py`); `/systems/codeflow` hits `Case Study Not Found`. | Do not quote exact numeric test counts (`README` lists a static figure, un-rerun in D0) without fresh pytest verification. |
| **ThreeAddrGen** *(Local repo: `Compiler Design/CD Hackathon`)* | **Solo**, restricted C-like source (`int`, `float`, `if-else`, `while`, `&&`, `||`, `!`) -> Lexer -> Parser/AST -> parallel **Postfix Generator** & **SDT Annotator** (`E.addr`, `E.type`, `scope_level`) -> **TAC & Backpatching Engine** (`makelist`, `merge`, `backpatch`). Python 3.12 stdlib + vanilla HTML/CSS/JS lab. | Linear chip row hides branching Postfix + SDT topology and backpatching loop; `/systems/threeaddrgen` hits `Case Study Not Found`. | Latest full test suite has NOT been rerun — **do NOT report a verified current test count**. |

### 5.2 Certification Date & Provenance Audit
- **Explicit Date Correction:** Relative to **December 16–17, 2026**, earlier `CREATIVE_DIRECTION_AUDIT.md` erroneously flagged 2026 dates as "future dates." All three dated certifications in `systemsData.ts` (`September 26, 2026` AWS CCP exp. `September 26, 2029`; `February 13, 2026` Microsoft AI-900; `February 19, 2026` NVIDIA) are **valid past credentials**.
- **Metadata Defects:** `Git and GitHub Certification` uses `issuer: 'Version Control'` (category, not issuer) and lacks a date; `Google AI Essentials` omits issuer/date context. Three badge files listed in `ASSET_MANIFEST.md` (`aws-ccp.png`, `azure-ai900.png`, `nvidia-ds.png`) do not exist under `public/assets/systems/certs/`. Official issuer badges (`Certificates/`) may be integrated only cleanly without fabricating credential IDs or verification URLs.

---

## 6. Genuine Screenshot & Asset Audit (`Form-To-Flow`)

Inspected `public/assets/systems/form-to-flow-hero.webp` and all 11 PNGs in `docs/visual-assets/screenshots/form-to-flow/`:

- **Safe / Ready Now:** `public/assets/systems/form-to-flow-hero.webp` (`1440×900`, `60,044 B`) — clean framing with fictional `TechFest 2026` / `Rahul Sharma` sample data and no PII or single-author footer conflict.
- **Usable With Tight Cropping:**
  - `11-check-in-scanner.png` (`2534×1458`) — crisp QR scanner view, clean of PII; requires bottom-bar crop to remove `"Created by K DHEERAN."` footer mismatch.
  - `12-attendee-import.png` (`2534×1596`) — clean spreadsheet dropzone UI, **but exposes `[REDACTED — owner personal email]` in left sidebar and `"Created by K DHEERAN."` in footer**; requires cropping tightly to the main workspace panel (or re-capturing with demo account).
  - `03-login.png` & `04-register.png` (`2534×1458`) — clean auth forms (`m@example.com`), usable only if cropped above footer (lower architectural value).
- **Must Exclude Unedited / Re-Capture With Demo Fixtures:**
  - `05-dashboard.png` (`2534×1458`) — exposes `[REDACTED — owner personal email]`, test string `"sdfg"`, and hardcoded fake Activity Stream contradicting `0` guests.
  - `06-events-list.png` (`2534×1458`) — exposes `[REDACTED — owner personal email]` and dummy `"sdfg"` / `"sdcw"` fields.
  - `07-event-management.png` (`2534×4112`) — full-page scroll capture exposing `[REDACTED — owner personal email]`, `"sdfg"`, truncated UI inputs.
  - `09-attendees.png` (`2534×1458`) — exposes `[REDACTED — owner personal email]` and stuck `"Loading guests..."` spinner.
  - `01-homepage.png` (`2534×14494`), `02-about.png` (`2534×5528`), `mobile-homepage.png` (`970×16254`) — ultra-tall scroll captures with blank dark voids and `"Created by K DHEERAN."` footer (`02-about.png` missing middle cards).

---

## 7. Prioritized Technical & Evidence Gaps Remaining Before / During Implementation

1. **Immediate (No Owner Blocking Required — Can Execute From Inspected Sources in Stage D):**
   - Fix `PersistentNav` (`aria-hidden` focus leak via `inert`, contrast, `:focus-visible`, route-aware accent, remove `Contact (Pending)`, desktop `R. DWARA` mark, strengthen backdrop opacity), `ScrollRestoration` (`POP` preservation), `SystemsPage` `useLayoutEffect`, `FeaturedExhibition` `loading="eager"` flagship fix.
   - Replace `systemsData.ts` factual errors (`Form-To-Flow` real stack/limitations, accurate `02`–`05` stacks, 12-phase `CodeFlow`, branching `ThreeAddrGen`, clear `"pending"` stubs via conditional depth schema + real authored technical prose from inspected specs, unlock `/systems/codeflow` & `/systems/threeaddrgen`).
   - Author accurate inline SVG schematics for Projects `02`–`05` and both Compilers (while flagging clearly in copy where diagrams represent architectural topology rather than live runtime screenshots).
   - Export clean cropped `.webp` derivatives of `11-check-in-scanner.png` and workspace-cropped `12-attendee-import.png` (pending owner visual approval).
2. **Evidence Still Requested From Owner:**
   - **Form-To-Flow (`01`):** Optional re-capture of Event Management / Populated Guest List under a synthetic demo account (`demo@example.com`, realistic event name, zero `"sdfg"` or `Loading...` spinner).
   - **Projects `02`, `03`, `04`:** Source repo paths / GitHub links + optional sanitized UI screenshots (`freight-system.webp`, `appointment-api.webp`, `monitoring-telemetry.webp`); confirm fallback JWT secret & demo admin creds in `Monitoring` repo are rotated/cleaned before linking.
   - **Project `05` (`TrustSeal`):** Optional sanitized React UI screenshots (`trustseal-crypto.webp` showing verification/demo mode — strictly zero private key `.pem` visibility); confirm whether to run pytest fresh or keep counts unstated.
   - **Certifications (`Certificates/`):** Confirm issuer/date wording for `Getting Started with Git and GitHub` (`IBM / Coursera`, `Aug 19, 2025`) & `Google AI Essentials` (`Google / Coursera Specialization`, `Aug 12, 2025`), approve extraction/use of official badge artwork (`aws-ccp.png`, `azure-ai900.png`, `nvidia-ds.png`), and confirm whether `AWS Academy Cloud Foundations`, `Essential Google Cloud Infrastructure: Foundation`, or `Pinnacle Labs` internship belong in secondary display tiers.
   - **Global Completion Assets:** Public-safe Resume PDF (redacting sensitive personal details if desired) for future `/resume` download integration, and an approved public Contact destination.

---

## 8. Stage D0.1 — Resume Source Reconciliation

Detailed inventory and comparison live in [RESUME_SOURCE_RECONCILIATION.md](./RESUME_SOURCE_RECONCILIATION.md).

- **Private Source Location & Security:** `private/source-material/resume/Resume_Final.pdf` *(moved from workspace root; strictly ignored by `/private/` in `.gitignore`; contains telephone, email, residential/PIN info, and portrait photo—never track, log, expose, or embed directly in public routes)*.
- **Snapshot Currency & Conflicts:** `Resume_Final.pdf` reflects an earlier undergraduate snapshot predating verified 2026 credentials (`AWS Certified Cloud Practitioner` issued Sept 26, 2026; `AWS Academy Graduate — Cloud Foundations` Mar 31, 2026; `NVIDIA Fundamentals of Accelerated Data Science` Feb 19, 2026; `Pinnacle Labs` Web Development virtual internship June–July 2026) and predating full-stack React/Next.js/Spring Boot/FastAPI/Compiler systems builds (`Next.js 16`, `Prisma 7`, `PyCA`, `CodeFlow`, `ThreeAddrGen`).
- **Confirmed Resolutions From `Certificates/`:**
  - `Git and GitHub Certification` -> verified as **Getting Started with Git and GitHub** authorized by **IBM** via Coursera (**Aug 19, 2025**), directly resolving `systemsData.ts`'s erroneous `'Version Control'` issuer.
  - `Google AI Essentials` -> verified **Google** Career Certificates Specialization via Coursera (5 courses, **Aug 12, 2025**).
  - `AWS Certified Cloud Practitioner`, `Microsoft Certified: Azure AI Fundamentals (AI-900)`, and `NVIDIA Fundamentals of Accelerated Data Science` all match official PDF credentials in `Certificates/`.
- **Unverified / Hold Items:** `Microsoft Certified: Azure Fundamentals (AZ-900)` (`In Progress` on resume) and `KL Social Internship Certificate` have **no matching files** in `<KL_WORKSPACE>\Certificates\`; completion must not be inferred and both remain withheld from public pages unless owner confirms status/evidence.
- **Content Categories Requiring Owner Approval Before Stage D1–D2 Copy Lock:** (1) pairing `"Aspiring Cloud Solutions Engineer | Bridging Enterprise Technology & Business"` alongside `"Building software. Understanding systems."`, (2) publishing `KLH Hyderabad (B.Tech CS & IT, Expected Nov 2028)`, coursework, `The Gaudium School (IB Diploma)`, and Languages (`English C1`, `Hindi Native`, `Telugu A2`), (3) publishing the 7-year US cross-cultural communication note, and (4) displaying secondary verified certificates/internship (`AWS Academy`, `Essential Google Cloud Infrastructure: Foundation`, `Pinnacle Labs`).
