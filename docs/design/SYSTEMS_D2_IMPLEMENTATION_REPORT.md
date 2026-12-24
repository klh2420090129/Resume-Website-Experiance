# Stage D2 — Systems: Architectural Engineering Hall Implementation Report

**Stage:** D2 (Systems Visual & Structural Transformation)  
**Date:** 2026-12-17  
**Workspace:** `C:\Users\ADMIN\Desktop\KL\Resume Website Experience`  
**Git Baseline:** `main` (`HEAD` `7cbd9e1`, `origin/main` `a53fb43`, `0` staged commits pushed or rewritten)  
**Status:** Implemented, linted (`oxlint`: `0` warnings / `0` errors), built (`tsc -b && vite build`: `78` modules), and browser-verified across desktop (`1440×900`), tablet (`768×1024`), mobile (`390×844`), `prefers-reduced-motion: reduce`, POP scroll restoration, and route regressions. **Awaiting owner visual review before Stage D3.**

---

## 1. Architectural Hall Overview (`Sections A–I` on `/systems`)

Replaced the uniform Stage D1 card layout with a curated architectural engineering showcase built strictly on the existing obsidian tokens (`#090A0D` page, `#060709` recessed drafting bays, `#101217` surfaces), `#00B8E6` electric-blue hierarchy accents, silver collaborative indicators, and native inline SVG topology schematics paired with curated `.webp` screenshots.

- **Sticky Hall Sub-Navigation (`top: 58px` desktop / `top: 62px` <=768px):** Tracks `01 Overview`, `02 Flagship`, `03 Exhibitions`, `04 Compilers`, `05 Capabilities`, `06 Foundations`, and `07 Archive` with GPU-composited hairline tracking (`translate3d` + `scaleX`), scroll-spy `aria-current="location"`, horizontal mobile overflow support (`trackScrollW: 872` inside `390px` container), and `scroll-margin-top: 126px`.
- **Section A — Opening Identity (`#overview`):** 12-column (`7fr / 5fr`) asymmetric header backed by a subtle `24px` electric-blue dot-matrix grid, approved undergraduate introduction copy, and an inset `#060709` Exhibition Ledger jump panel with a link to `/resume`.
- **Section B — Flagship Exhibition (`#flagship`: `Form-To-Flow`):** `60/40` instrumented viewport bay with capture switcher (`01 Landing & Pass Preview` with eager LCP priority, `02 QR Check-In Scanner`, `03 Bulk Sheet Import`), explicit 3-person credit (`K Dheeran, B Deepak, D Ruchit`), Backend & Systems role summary, and an honest boundary box documenting `.csv/.xlsx/.xls` one-way import, mocked dashboard `0.4` KPI ratio, `stats` `sent: 0` stub, and `smtp.ethereal.email` fallback.
- **Section C — Secondary Engineering Exhibitions (`#exhibitions`):** Three distinct layout variations (horizontal standard split, full-width wide cinematic plate, compact-meta split) with screenshot / custom SVG topology switchers (`SystemsSchematics.tsx` adapted from verified `.mmd` specs):
  1. `02 // Hazardous Cargo Freight Planning Platform`: Presented neutrally under `PROJECT DOSSIER // TEAM 8 CONTEXT` (previous unsupported `Solo` label removed cleanly); `3D Cargo Viewport` + `Segregation Rejection` (`CMV-HAZ-1-3`) WebPs + Spring Gateway / Eureka / Kafka / OR-Tools CP-SAT / `IndependentValidator.java` SVG topology; discloses single-compartment planar support physics, informational CoG bounds, `35 passed` worker checks, and 3 WIP TSX Vitest blockers.
  2. `03 // TrustSeal`: `SOLO VERIFIED` (`24CS3105`); Scenario `01 Authentic` vs Scenario `02 1-Byte Tampered` WebPs + Three-Layer Verification Gate SVG (`64 KB SHA-512`, `RSA 2048`, `RSA-PSS`, simulated `4096-bit Root CA` -> `X.509 CA=False`); `39 passed` isolated sandbox pytest result; Root CA private keys kept offline and excluded from bundle.
  3. `04 // LDW & LKA Web Simulator`: `COURSE RESEARCH // SIL SIMULATOR`; explicitly documents mixed authorship (`7/7` git commits by `klh2420090129`, 3-student coursework paper), live Demo 2 LKA HUD capture (`+0.98 m` offset, `-5.0 deg` assist, `0.00 s` TTLC alert) + SIL Perception/Arbitration/PD Control Loop SVG, and lack of configured unit tests.
- **Section D — Compiler Workbench Spotlight (`#compilers`):** Recessed `#060709` enclosure containing both compiler labs side-by-side in sequential workbench bays:
  1. `05 // CodeFlow` (`SOLO VERIFIED // 328 PASSED`): Clarifies `12` formal phases in `pipeline.py` vs `8` grouped IDE pills, `CFG Inspector` (`Blocks: 4, Edges: 4`), `Optimizer (-42.86%)` (`7 -> 4` instructions on Arithmetic Operations preset), `Stack VM Trace` (no Python `eval()`), and mobile IDE horizontal overflow (`894 px > 390 px`).
  2. `06 // ThreeAddrGen` (`HACKATHON BUILD (PS-06) // 65 PASSED`): Neutral attribution under `CD Hackathon Team` commits; branching SVG schematic (`01 Lexer -> 02 Parser/AST -> Parallel [03a Postfix + 03b SDTAnnotator] -> Converge 04 TAC & BackpatchEngine`) with curved feedback arc (`makelist -> merge -> backpatch`), live `Backpatching Log` & `TAC Quadruples` WebPs, pure Python 3.12 stdlib stack, and mobile overflow note (`659 px > 390 px`).
- **Section E — Technical Capabilities Ledger (`#capabilities`):** Replaced generic skill arrays with an interactive four-tier epistemic ledger (`All Tiers | Built | Used | Studied | Certified`), backed directly by inspected repositories with zero percentages or years-of-experience inflation.
- **Section F — Professional Foundation (`#foundations`):** 6-column hierarchy (`AWS Certified Cloud Practitioner` & `Microsoft Azure AI Fundamentals AI-900` in Primary `span 3` plates; `NVIDIA Accelerated Data Science`, `Google AI Essentials`, `Getting Started with Git and GitHub` in `span 2` plates). Zero crimson accents, zero `AZ-900` or `KL Social Internship` strings.
- **Section G — Additional Selected Work (`#archive`):** Deliberately subdued `#060709` secondary archive plate for **AI-Assisted Agile User Story Ambiguity and Acceptance Criteria Analyzer** (`122 passed`, `90.00%` 5-fold stratified CV across `120` samples, explicitly clarified as rule-NLP + TF-IDF `LogisticRegression` and **not an LLM**, with cold-start recursion and copy/template edge cases disclosed alongside confusion-matrix & ambiguous-run WebPs).
- **Section H — Reading-Room Dispatch (`#reading-rooms`):** Structured index linking to `/systems/:slug` across the six exhibited systems (`01`..`06`) with available depth badges (`Understand / Explore / Investigate`). Note: `CaseStudyPage.tsx` full editorial redesign remains intentionally deferred to **Stage D3**; only badge attribution alignment was carried cleanly to `/systems/:slug`.
- **Section I — Closing Bridge (`#closing-bridge`):** Continuation links to `/resume`, `/perspectives`, and `/` (`Threshold`) without any dead or fabricated contact endpoint.

---

## 2. Exclusions, Attribution & Privacy Compliance

- **Excluded from visible `/systems` exhibition & reading-room index:** `Faculty–Student Appointment Management System` and `Unified Infrastructure Monitoring Dashboard` (moved cleanly to non-rendered `HELD_CASE_STUDIES` in `systemsData.ts` so direct legacy URLs remain safe without deleting data).
- **Excluded completely from codebase & public build:** Algorand project, CivicFlow AI, Azure Fundamentals `AZ-900`, `KL Social Internship`, `/private/**`, raw PNGs under `/private/raw-evidence/form-to-flow/`, `Resume_Final.pdf`, and secret key filenames.
- **Production Bundle Hygiene Check (`dist/assets/*.js` after final edits):**
  - `__lab/motion`: `0` matches
  - `Resume_Final`: `0` matches
  - `root_ca_private`: `0` matches
  - `Algorand`: `0` matches
  - `CivicFlow`: `0` matches
  - `AZ-900`: `0` matches

### Pending D0.1 Certificate Candidates (Withheld Until Owner Confirmation)
As recorded in Stage D1.5 (`SYSTEMS_PROJECT_INVENTORY.md`), archived local PDFs under `KL/Certificates/` — including `AWS Academy Graduate — Cloud Foundations`, `Essential Google Cloud Infrastructure Foundation`, `Internship Pinnacle Lab Certificate`, and course-level certificates (React, Spring Boot, Docker/Kubernetes, SQL, MongoDB, C, Linux, Kali) — were intentionally NOT promoted in Stage D2 pending explicit owner selection.

---

## 3. Files Modified / Added

### Modified Application Files
- [`src/data/systemsData.ts`](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/data/systemsData.ts) — Updated visible exhibition roster (`01 Form-To-Flow`, `02 Hazardous Cargo`, `03 TrustSeal`, `04 LDW & LKA`, `05 CodeFlow`, `06 ThreeAddrGen`), neutral Team 8 / mixed attribution metadata, `328 passed` CodeFlow update, `CAPABILITY_TIERS`, `HELD_CASE_STUDIES`, and `ADDITIONAL_WORK` Story Analyzer record.
- [`src/pages/SystemsPage.tsx`](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/pages/SystemsPage.tsx) — Added sticky electric-blue chapter navigation, GPU active indicator tracking, scrollspy, POP restoration guard, and reduced-motion jump handling.
- [`src/pages/SystemsPage.module.css`](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/pages/SystemsPage.module.css) — Full Architectural Hall grid/layout system, `scroll-margin-top: 126px`, WCAG 1.4.4 `clamp()` sizing, neutral/collaborative/solo attribution plates, responsive `1024px` / `768px` (`top: 62px` sticky offset) rules, and CaseStudy compatibility classes.
- [`src/pages/CaseStudyPage.tsx`](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/pages/CaseStudyPage.tsx) — Minimal Stage D3-safe update rendering `badgeLabel ?? collaboration` with neutral/collaborative/solo badge styling so `/systems/hazardous-cargo-freight` and `/systems/threeaddrgen` remain accurate.
- [`src/components/systems/SystemsIntro.tsx`](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/components/systems/SystemsIntro.tsx) — Section A `7/5` intro layout with blueprint dot grid & Exhibition Ledger index.
- [`src/components/systems/FeaturedExhibition.tsx`](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/components/systems/FeaturedExhibition.tsx) — Sections B & C (`Form-To-Flow` 60/40 bay + `Hazardous Cargo`, `TrustSeal`, `LDW & LKA` asymmetric exhibitions with screenshot/topology switching).
- [`src/components/systems/TechnicalSpotlight.tsx`](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/components/systems/TechnicalSpotlight.tsx) — Section D dual Compiler Workbench bays (`CodeFlow` + `ThreeAddrGen`) with Topology Schematic / live capture viewports.
- [`src/components/systems/SystemsFoundationSections.tsx`](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/components/systems/SystemsFoundationSections.tsx) — Sections E–I (`Capabilities Ledger`, `Certifications`, quiet `Story Analyzer Archive`, `Reading-Room Dispatch`, `Closing Bridge`).

### Added Application & Curated Asset Files
- [`src/components/systems/SystemsSchematics.tsx`](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/components/systems/SystemsSchematics.tsx) — Custom inline SVG architectural topologies (`HazardousCargo`, `TrustSeal`, `LdwLka`, `CodeFlow`, and branching `ThreeAddrGen`).
- `public/assets/systems/` (`12` new q89 WebP files converted cleanly from curated PNG evidence without metadata chunks, alongside the `3` existing Form-To-Flow WebPs):
  - `hazardous-cargo-3d.webp` (`2074×1166`, `107,642 B`) & `hazardous-cargo-segregation.webp` (`2074×1166`, `121,964 B`)
  - `trustseal-authentic.webp` (`1440×900`, `86,902 B`) & `trustseal-tamper.webp` (`1440×900`, `86,872 B`)
  - `ldw-lka-hud.webp` (`1440×900`, `100,286 B`)
  - `codeflow-vm.webp` (`1440×900`, `53,318 B`), `codeflow-cfg.webp` (`1440×900`, `44,632 B`), `codeflow-optimizer.webp` (`1440×900`, `58,938 B`)
  - `threeaddrgen-tac.webp` (`1440×900`, `44,304 B`) & `threeaddrgen-backpatch.webp` (`1440×900`, `85,768 B`)
  - `story-analyzer-mlops.webp` (`1440×900`, `81,466 B`) & `story-analyzer-eval.webp` (`1440×900`, `89,528 B`)
- `docs/design/systems-d2-verification/` (`20` browser verification screenshots `01`..`20`).

---

## 4. Verification Results

### Static Analysis & Production Build
- `npm run lint` (`oxlint`, `43` files, `116` rules): **`0` warnings, `0` errors** (run after final edit).
- `npm run build` (`tsc -b && vite build`): **`78` modules transformed in `801ms`**, clean exit `0` (run after final edit).

### Live Chrome DevTools Verification (After Final Edit)
- **Desktop (`1440×900`):**
  - `window.innerWidth`: `1440`, `document.documentElement.scrollWidth`: `1425` (`0px` horizontal overflow).
  - `PersistentNav` height: `57.78px`, sticky `sectionNav` top: `58px` / height: `45px`.
  - Every `<img>` verified (`naturalWidth > 0`, `1.6` aspect ratio on `1440×900` captures, `1.779` on `2074×1166` Hazardous Cargo captures — zero stretching/cropping).
  - Interactive checks: Flagship image switcher, Hazardous Cargo / TrustSeal / LDW & LKA evidence + SVG switchers, CodeFlow (`Optimizer` trace loaded `1440×900`) & ThreeAddrGen branching SVG, Capabilities filter (`All Tiers -> Built (1 tier) -> All Tiers (4 tiers)`), keyboard `:focus-visible` (`solid rgb(0, 184, 230)`), and `POP` Back scroll restoration (`/systems` `yBeforeClick: 4787` -> `/systems/codeflow` `Investigate` (`328 passed` verified) -> browser Back -> `restoredScrollY: 4787`).
  - Console errors / warnings / DevTools issues: **`0`** (`0` failed network requests).
- **Reduced Motion (`prefers-reduced-motion: reduce`, `1440×900`):** Verified `#overview` renders immediately at `opacity: 1` (`reducedMotionMatches: true`), and sticky chapter link click (`#compilers`) jumps cleanly (`afterJumpY: 4855`, `activeNav: "04 Compilers"`).
- **Tablet (`768×1024`):** `scrollWidth: 753 <= 768`, sticky `sectionNav` aligned cleanly at `top: 62px` (`navHeight: 62.59px`) without overlap when stuck (`secNavTopStuck: 62`), clean stacking across intro and compiler bays.
- **Mobile (`390×844`, mobile + touch):** `scrollWidth: 390 <= 390` (`0px` horizontal overflow), `secNavTopStuck: 62`, scrollable chapter nav (`trackScrollW: 872` inside `390px` viewport) centering `04 COMPILERS`, all SVGs (`260.84px`) and WebP captures (`306px`–`309px`) bounded cleanly inside `390px`.
- **Non-Regression Sanity (`1440×900`):**
  - `/systems/form-to-flow`: `scrollWidth: 1425`, hero `1440×900` (`ratio: 1.6`), `0` console errors.
  - `/` (`Threshold`): rendered cleanly, `0` console errors.
  - `/perspectives` (`Perspectives`): `scrollWidth: 1425`, `h1: "Perspectives"`, `0` console errors.

### Visual Polish Defects Caught & Fixed During Browser Inspection
1. Initial desktop SVG captures showed tight right-border fits inside `HazardousCargoDiagram`, `CodeFlowDiagram`, `ThreeAddrGenDiagram`, and `TrustSealDiagram` (`Sim Root CA 4096 -> CA=False`); all SVG box labels were shortened/resized and re-verified cleanly in browser screenshots `04`–`10`.
2. Initial `ThreeAddrGen` `branchNode` headings (`03a`/`03b`) ran inline into descriptions until `.branchNode strong { display: block; margin-bottom: 0.2rem; }` was added, and `.compilerHeaderPrimary` flex sizing aligned the dossier link uniformly across both compiler bays.
3. Initial mobile measurement (`390×844` / `768×1024`) showed `PersistentNav` height at `62.59px` vs `.sectionNav { top: 56px }`, which was updated to `top: 62px` under `@media (max-width: 768px)` and re-verified stuck at `62px`.
4. Initial desktop console reported `[issue] Lazy-loaded images should have explicit dimensions (count: 4)`; adding inline `style={{ aspectRatio: ... }}` alongside HTML `width`/`height` cleared all DevTools issues cleanly (`0` issues on final check).

---

## 5. Next Checkpoint

- **Owner Visual Approval Required:** Inspect `docs/design/systems-d2-verification/` (`01` through `20`) or review `http://localhost:5173/systems` locally.
- **Stage D3 Deferred:** Detailed `/systems/:slug` deep reading rooms (`CaseStudyPage.tsx`) remain preserved for **Stage D3** once Stage D2 visual approval is granted.
