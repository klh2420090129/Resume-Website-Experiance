# Stage D1.5 — Systems Project Evidence, Completeness & Public Asset Audit Report

**Date:** 2026-12-17  
**Workspace:** `Resume Website Experience` (`main` branch, local `HEAD` at `7cbd9e1`, `1` commit ahead of public `origin/main` `a53fb43`)  
**Scope Executed:** Evidence acquisition, isolated verification, public asset privacy audit, Mermaid source architecture authoring, and Stage D2 readiness planning.  
**Non-Mutation Verification:** `0` changes made to `src/**`, Threshold, Perspectives, frozen Motion Lab (`/__lab/motion`), Git index/commits/history, external `KL/` repos, or off-limits `Resume Website LinedIn` / `Personal`; `0` package installations performed.

---

## 1. Deliverables Created

1. **`docs/design/PUBLIC_ASSET_PRIVACY_AUDIT.md`** — Full classification across all `151` tracked & working-tree media files (`a53fb43`, `7cbd9e1`, Stage D1 working tree) plus text/markdown/source leak audit and Git history remediation options.
2. **`docs/design/systems-evidence/` (`45` files total)** — Organized across `8` subfolders (`form-to-flow/`, `hazardous-cargo/`, `faculty-appointment/`, `infrastructure-monitoring/`, `trustseal/`, `codeflow/`, `threeaddrgen/`, `additional-projects/`), containing:
   - `29` lossless PNG captures (`1440×900`, `2074×1166`, and `390×844`),
   - `3` sanitized Stage D1 `1440×900` Form-To-Flow WebP derivatives,
   - `10` Mermaid source-architecture & provisional-boundary diagrams (`.mmd`),
   - `2` missing-repo boundary notes (`README.md`), and
   - `docs/design/systems-evidence/MANIFEST.md`.
3. **`docs/design/SYSTEMS_PROJECT_INVENTORY.md`** — Verified names, repos, stacks, ownership conflicts, implementation bounds, executed tests, and placement guidance for all `10` listed candidates plus the discovered `CivicFlow AI` repo (`SOA/civicflow-ai`) and `KL/Certificates/` reconciliation notes.
4. **`docs/design/SYSTEMS_EVIDENCE_COMPLETENESS.md`** — Complete `12`-column matrix covering every candidate plus prioritized Stage D2 gate blockers.

---

## 2. Project Placement Recommendations for Stage D2 (`Systems`)

1. **Retain as Primary Featured Work:**
   - **01 — `Form-To-Flow` (Flagship Collaborative Showcase):** Strong full-stack Next.js 16 / Prisma 7 / NextAuth v5 / Sharp QR pass architecture, already supported by `3` sanitized `1440×900` WebPs + live `390×844` mobile & `1440×900` `/about` screenshots.
   - **02 — `Hazardous Cargo Freight Planning Platform`:** Strongest distributed backend systems architecture (Java 21 / Spring Boot 3.3.4 / Gateway / Eureka / Kafka / OR-Tools CP-SAT / Independent Java Validator), backed by `5` crisp `2074×1166` preexisting captures and `35` passing Python worker tests. *(Requires resolving `Solo` vs `Collaborative Team 8` ownership label first.)*
   - **Promote `05 — TrustSeal` higher (`03` if missing slots are replaced):** Verified `100%` solo (`klh2420090129`), `39/39` passing cryptography/PKI pytest suite, dark security UI screenshots matching Systems visual grammar cleanly.
2. **Swap / Promotable Candidates for Unverified Featured Slots (`03` Appointment & `04` Monitoring):**
   - Because **Faculty–Student Appointment Management System** and **Unified Infrastructure Monitoring Dashboard** have **`0` local source files** under `KL/` outside off-limits folders, recommend either obtaining clean external repo links/screenshots before D2 **or promoting verified local builds**:
     - **`LDW & LKA Web Simulator` (`ADAS`)** — visually compelling `1440×900` & `390×844` simulator HUD, crisp SIL engineering framing *(explicitly noting group paper co-authorship alongside 100% solo repo commits)*, or
     - **`AI-Assisted Agile User Story Analyzer` (`ASE`)** — verified solo (`6/6` commits), **`122/122`** passing pytest suite, live NLP + 5-fold CV MLOps Plotly captures *(best placed in "Additional Selected Work" or Featured #5)*.
3. **Retain Dedicated Compiler Workbench Spotlight:**
   - **`CodeFlow` (`/systems/codeflow`)** and **`ThreeAddrGen` (`/systems/threeaddrgen`)** — both backed by live running UIs, `1440×900` screenshots (CFG/VM Trace/Optimizer `-42.86%`; AST/TAC/16-step Backpatching), passing test suites (`328` and `65`), and distinct sequential vs branching pipeline architectures.
4. **Omit / Hold:**
   - **`Algorand-related project`** — `0` repos/files exist locally -> **Omit**.
   - **`CivicFlow AI` *(discovered in `SOA/civicflow-ai`)*** — redundant SOA footprint alongside stronger `Hazardous Cargo` + `3` static stub services (`0.94`, hardcoded hotspots, health stub) + Team 8 co-authorship -> **Optional secondary mention or Omit**.

---

## 3. Verification Summary: Executed Tests & Visual Captures

### Isolated Automated Test Runs Executed
| Project | Execution Environment | Observed Result |
|---|---|---|
| **ThreeAddrGen** (`Compiler Design/CD Hackathon`) | `pytest` directly in offline repo | **`65 passed in 1.02s`** |
| **CodeFlow** (`Compiler Design/CodeFlow`) | Python 3.12 with `venv\Lib\site-packages` appended | **`328 passed in 1.75s`** *(all core + Flask API tests; note `CodeFlow\venv` Python launcher points to an older OS profile path)* |
| **TrustSeal** (`IAS/TrustSeal...`) | Isolated `scratch/trustseal-sandbox` copy *(no original `data/` or `root_ca_private.pem`)* | **`39 passed, 1 warning in 8.29s`** |
| **ASE Story Analyzer** (`ASE/ASE Project`) | Isolated `scratch/ase-sandbox` copy seeded with copy of synthetic `user_stories_analyzer.db` | **`122 passed in 163.57s (0:02:43)`** across `12` modules |
| **Hazardous Cargo Worker** (`SOA/Hackathon/workers/optimizer-worker`) | `pytest` in worker dir | **`35 passed in 4.33s`** |
| **Hazardous Cargo Frontend** (`SOA/Hackathon/frontend`) | `npm test -- --run` (`Vitest v1.6.0`) | **`8 test files passed (44 tests passed); 3 test files failed TSX transform`** (`AuthFlow.test.tsx`, `PlannerReviewPage.test.tsx`, `CandidateViewer3D.test.tsx` due to unclosed JSX tags in uncommitted WIP edits) |

### Applications Intentionally Not Launched / Blocked
- **Form-To-Flow (local Next.js server):** No test suite configured; local fullstack runtime skipped cleanly due to missing `.env` database/OAuth/SMTP credentials and safety against touching remote prod Postgres (`https://form-to-flow-ten.vercel.app/` verified read-only instead).
- **Hazardous Cargo (9 Spring Boot + Kafka + MySQL stack):** Heavy multi-container orchestration + broken uncommitted frontend JSX edits on `feat/interactive-manual-placement`; relied cleanly on worker `pytest`, `vitest`, and `5` preexisting `2074×1166` screenshots.
- **CivicFlow AI (`19` Maven modules + Kafka):** Maven integration tests (`*Test*.java`) not launched due to multi-broker orchestration weight and redundant SOA coverage.
- **Faculty–Student Appointment**, **Unified Infrastructure Monitoring**, **Algorand project:** Zero source files present locally outside off-limits directories.

### Live / Verified Screenshots & Architecture Diagrams Created
- **Newly Captured (`20` PNGs across `5` live/sandbox apps):** `4` ThreeAddrGen (`1440×900` & `390×844`), `4` CodeFlow (`1440×900` & `390×844`), `4` TrustSeal (`1440×900` & `390×844`), `2` Form-To-Flow Vercel read-only (`/about` desktop, `/` mobile), `2` ADAS live `Demo 2 (LKA)` (`1440×900` & `390×844`), `4` ASE Story Analyzer (`1440×900` Analyzer & MLOps views, `390×844` mobile) — exact curated capture breakdown (`4+4+4+2+2+4 = 20`).
- **Copied Preexisting Verified PNGs (`9` PNGs):** `5` Hazardous Cargo (`2074×1166`), `3` ADAS presentation (`2074×1166`), `1` CivicFlow AI Operator (`1440×900`) — total **`29` PNGs** + **`3` Form-To-Flow WebPs** (`1440×900`).
- **Source Architecture / Boundary Mermaid Files (`10` `.mmd`):** `form-to-flow`, `hazardous-cargo`, `trustseal`, `codeflow`, `threeaddrgen`, `ldw-lka`, `story-analyzer`, `civicflow-ai`, plus provisional boundary specs for `faculty-appointment` and `infrastructure-monitoring`.

---

## 4. P0 Public Asset Privacy Audit & Pending Remediation Plan

> **Full report:** [`docs/design/PUBLIC_ASSET_PRIVACY_AUDIT.md`](./PUBLIC_ASSET_PRIVACY_AUDIT.md)

- **CRITICAL — Already Public in `origin/main` (`a53fb43`):** `5 of 11` raw PNGs in `docs/visual-assets/screenshots/form-to-flow/` (`05-dashboard.png`, `06-events-list.png`, `07-event-management.png`, `09-attendees.png`, `12-attendee-import.png`) expose the owner's personal Gmail address inside the bottom-left sidebar user badge; all `11` raw PNGs carry a single-author footer attribution conflict (`Created by K DHEERAN`). `public/assets/systems/form-to-flow-{hero,scanner,import}.webp` cleanly omit both issues.
- **HIGH — Unpushed Local Commit `HEAD` (`7cbd9e1`):** `docs/design/SYSTEMS_CREATIVE_AUDIT.md` (`L18, 106, 109–112`) contains the owner's personal Gmail address `6` times in plaintext prose (and undercounts `"4 of 11"` vs actual `5 of 11`). **Do NOT push `7cbd9e1` as-is.**
- **MEDIUM / LOW:** Local OS username paths appear in `SYSTEMS_CREATIVE_AUDIT.md`, `RESUME_SOURCE_RECONCILIATION.md`, and `SYSTEMS_D1_FOUNDATION_REPORT.md` *(avoided in all Stage D1.5 deliverables & `.mmd` files)*; exact third-party cert validation IDs appear in `RESUME_SOURCE_RECONCILIATION.md` (`L45–52`); `~15.5 MB` duplicate `.png` artwork files sit alongside `.webp` in `public/assets/`.
- **Verified Zero Exposure Across All Audited Files:** `0` `.env`/`.pem`/`.key`/`.db` files, `0` private keys, `0` SMTP/JWT/API tokens, `0` Chrome address bars or OS taskbars, `0` exposed `Resume_Final.pdf` contact data or photos.
- **Awaiting Owner Authorization Before Git Action:** `.gitignore` + normal commits will **not** scrub blobs already in `a53fb43` on GitHub. Owner authorization is required to:
  1. Redact plaintext email/paths from `SYSTEMS_CREATIVE_AUDIT.md` / `RESUME_SOURCE_RECONCILIATION.md` / `SYSTEMS_D1_FOUNDATION_REPORT.md`.
  2. Move the `11` raw Form-To-Flow PNGs out of Git (`private/raw-evidence/`) and cleanly rewrite `a53fb43`–`7cbd9e1` + perform a single authorized `git push --force-with-lease origin main`.

---

## 5. Ownership & Content Conflicts Requiring Owner Decisions Before Stage D2

1. **Git Remediation Authorization:** Approve rewriting public `origin/main` (`a53fb43`) + scrubbing unpushed `7cbd9e1` docs vs keeping raw captures offline in `/private/`.
2. **Hazardous Cargo (`02`) Attribution:** Approve updating `Solo` -> `Collaborative` (Team 8 / `D. Ruchit, B. Deepak, K. Dheeran`), or specify exact individual modules implemented within Team 8.
3. **Missing Repos (`03` Faculty–Student Appointment & `04` Infrastructure Monitoring):** Provide external repo URLs & clean screenshots, **or** approve replacing them in the Featured Hall with verified local systems (**`TrustSeal`** promoted + **`LDW & LKA Simulator`** / **`Agile User Story Analyzer`**).
4. **ADAS & ThreeAddrGen Attribution Nuance:** Confirm solo software framing for `LDW & LKA Simulator` (noting 3-student academic report attribution) and `ThreeAddrGen` (noting `CD Hackathon Team` Git metadata).
5. **CodeFlow Test Count Correction:** Approve updating `systemsData.ts` from `"323 offline + 5 Flask"` to **`328 passed`**.
6. **Form-To-Flow Authenticated Screenshots:** Confirm whether to stay with the `5` clean public/sanitized views (`hero`, `scanner`, `import`, `/about`, mobile `/`) or supply a synthetic test account for clean `Dashboard`/`Events`/`Attendees` captures.
7. **Stage D0.1 Certification / Profile Items Still Open:** Confirm public inclusion of `AWS Academy Cloud Foundations`, `Essential Google Cloud Infrastructure: Foundation`, `Pinnacle Labs` virtual internship, React/Spring Boot course certificates, keeping `AZ-900` & `KL Social Internship` withheld, and supplying a public `/contact` destination.

---

## 6. Stage D2 Readiness & Architectural Recommendations

- **Diagrams:** Stage D2 should render native theme-consistent dark architectural SVGs (Obsidian `#090A0D`, Electric Blue `#00B8E6`, Silver `#DCE1E8`) inside Systems directly from the verified `.mmd` source specs in `docs/design/systems-evidence/`.
- **Evidence Plates:** Pair `Form-To-Flow` (`16:10` browser frame), `Hazardous Cargo` (`16:9` 3D cargo / validator / conflict plates), `TrustSeal` (`16:10` Authentic vs Tampered verification pair), `CodeFlow` (CFG + Optimizer `-42.86%` trace), `ThreeAddrGen` (AST + 16-step Backpatching trace), and `Additional Work` (`LDW/LKA` & `Story Analyzer`) without any `"ASSET PENDING"` placeholders or ungrounded UI mockups.
- **No Uncommitted Stage D1 Files Altered:** All `15` modified `src/` files and `ResumePage.*` from Stage D1 remain intact and ready for Stage D2 visual reconstruction immediately after the owner decisions in Section 5.
