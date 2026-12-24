# Stage D1 — Systems Foundation, Continuity & Data Integrity Report

**Date:** 2026-12-17  
**Workspace:** `<PORTFOLIO_WORKSPACE>`  
**Branch:** `main`  
**Remote:** `origin` -> `https://github.com/klh2420090129/Resume-Website-Experiance.git` *(not pushed during Stage D1)*  
**Stage Scope:** Foundational continuity, accessibility, project/compiler accuracy, depth availability, `/resume` shell repair, and image/evidence hygiene prior to Stage D2–D3 visual reconstruction.

---

## 1. Files Changed

### Application Source Modified (`src/`)
- `src/styles/tokens.css` — Added `--bg-recessed: #060709` and upgraded `--text-muted` from `#565e6d` to `#7d8696`.
- `src/components/navigation/PersistentNav.tsx` — Added desktop `R. DWARA` identity link to `/`, removed `Contact (Pending)` from desktop/mobile, added route-aware `--nav-accent` theme switching, fixed mobile drawer `inert={!menuOpen}`, `id`/`aria-controls`, disclosure semantics (removed incomplete `role="menu"`), outside-click dismissal, active mobile route styling, unscaled `menuOrigin` calculation relative to `.nav`, and stateless pathname menu reset.
- `src/components/navigation/PersistentNav.module.css` — Applied `rgba(9, 10, 13, 0.94)` backdrop + `blur(12px)`, `data-env` accent variables, `44px` minimum interactive heights across desktop/mobile nav items without altering the `58px` desktop sticky height, solid `--bg-surface` (`#101217`) mobile drawer background with shadow, `visibility: hidden` when closed, active mobile highlight, and `2px solid var(--nav-accent)` `:focus-visible` perimeters.
- `src/components/navigation/ScrollRestoration.tsx` — Replaced unconditional top-reset with `useNavigationType()` + `location.key`-keyed `sessionStorage` scroll map, `window.history.scrollRestoration = 'manual'`, `ScrollTrigger.clearScrollMemory('manual')`, pre-paint `useLayoutEffect` restoration, and `ScrollTrigger.refresh()`.
- `src/pages/PerspectivesPage.tsx`, `src/components/perspectives/Reflections.tsx`, `src/components/perspectives/FieldNotes.tsx` — Preserved `window.history.state` inside hash `replaceState` calls (preventing React Router `location.key` erasure on chapter/anchor jumps during browser Back/Forward).
- `src/data/systemsData.ts` — Corrected all featured project stacks/roles/boundaries, restored CodeFlow's 12-phase topology and ThreeAddrGen's parallel branching + backpatching structure, repaired Certification issuers/dates, made `investigate` optional via `getAvailableDepths()`, removed all 29 `"pending"` stubs and `"ASSET PENDING"` labels, added verified `Form-To-Flow` cropped evidence entries, and added unified `findCaseStudyBySlug()`.
- `src/pages/SystemsPage.tsx` — Switched arrival wipe from `useEffect` to `useLayoutEffect` + `gsap.matchMedia()`, bypassing intro clip animation cleanly on `POP` or scrolled return.
- `src/pages/SystemsPage.module.css` — Replaced crimson `.badgeCollab` and `.certSecondary` border styles with high-contrast silver/slate treatments, added `44px` interactive height & `2px` `:focus-visible` rings on `.caseLink`/`.depthButton`, and added compact branching/limitation utility classes.
- `src/components/systems/FeaturedExhibition.tsx` — Fixed flagship `<img>` (`loading="eager"`, `fetchPriority="high"`, explicit `1440×900`, `16 / 10`), added `state={{ fromSystems: true }}` to case-study links, restored `stack` lists on secondary cards `02`–`05`, and replaced `ASSET PENDING` labels.
- `src/components/systems/TechnicalSpotlight.tsx` — Rendered CodeFlow's full 12 phases, ThreeAddrGen's branching Postfix/SDT + converging Backpatching summary, and links to `/systems/codeflow` and `/systems/threeaddrgen`.
- `src/components/systems/SystemsFoundationSections.tsx` — Rendered optional `expires` metadata alongside `date` on certifications.
- `src/pages/CaseStudyPage.tsx` — Resolved both Featured and Compiler slugs (`findCaseStudyBySlug`), rendered data-driven `getAvailableDepths()` tabs cleanly without `"pending"`, smart-popped `"← Back to Systems"` when arriving from Systems, added explicit `width`/`height`/`loading="eager"`/`fetchPriority="high"` hero attrs, and displayed `roleSummary`, `stack`, and `limitations`.
- `src/App.tsx` — Routed `/resume` to `<ResumePage />` in place of `<EnvironmentPlaceholder />`.

### New Files Created
- `src/pages/ResumePage.tsx` & `src/pages/ResumePage.module.css` — Repaired Systems-aligned obsidian `/resume` foundation shell.
- `public/assets/systems/form-to-flow-scanner.webp` & `public/assets/systems/form-to-flow-import.webp` — Cleanly cropped `1440×900` production WebP derivatives from raw screenshots (`11-check-in-scanner.png` and `12-attendee-import.png`).
- `docs/design/systems-foundation-verification/*` — 5 baseline (`before-*`), 8 post-fix (`after-*`), and 2 regression (`regression-*`) screenshots.
- `docs/design/SYSTEMS_D1_FOUNDATION_REPORT.md` — This report.

*(Note: No changes were made to Threshold visuals/copy, Perspectives visuals/copy, `src/lab/motion/*`, `private/source-material/resume/Resume_Final.pdf`, external reference projects, or `<KL_WORKSPACE>\Resume Website LinedIn`.)*

---

## 2. Git Checkpoint Commit
- Created documentation checkpoint commit prior to production edits:
  - **`7cbd9e1` — `docs: add Systems creative and resume planning`**
  - Included: `.gitignore` (`/private/`), `docs/design/RESUME_SOURCE_RECONCILIATION.md`, `docs/design/SYSTEMS_CREATIVE_AUDIT.md`, `docs/design/SYSTEMS_EXPERIENCE_DIRECTION_V1.md`, and `docs/design/systems-baseline/*.png` (18 files total).
  - Pre-commit secret/tracking scan confirmed **0** secret pattern matches and **0** files tracked under `private/`.

---

## 3. Navigation Fixes (`PersistentNav`)
- **Desktop identity (`R. DWARA`):** Added left-aligned `<Link to="/">R. DWARA</Link>` visually matching `.mobileBrand`. Single-row `flex-wrap: nowrap` desktop layout keeps height locked at **`57.78px`** (`~58px`), preserving Perspectives' sticky `.sectionNav` (`top: 58px`) alignment without wrapping.
- **Removed dead placeholder:** `Contact (Pending)` removed completely from both desktop navigation and the mobile drawer DOM.
- **Route-aware accent switching (`data-env`):**
  - `/` (`Threshold`) -> `#dce1e8` (silver/neutral)
  - `/systems`, `/systems/*`, `/resume` -> `#00b8e6` (electric blue; zero crimson leakage)
  - `/perspectives` -> `#c62836` (crimson)
- **Sticky backdrop:** Strengthened to `rgba(9, 10, 13, 0.94)` with `backdrop-filter: blur(12px)`.
- **Mobile drawer accessibility & interaction:**
  - Replaced `role="menu"` / `aria-haspopup="menu"` with semantic disclosure navigation (`id="mobile-nav-drawer"`, `aria-controls="mobile-nav-drawer"`, `aria-expanded={menuOpen}`).
  - Eliminated closed-drawer focus leak using `inert={!menuOpen}`, `visibility: hidden`, and `tabIndex={menuOpen ? 0 : -1}`. Verified `0` Chrome `Blocked aria-hidden` warnings (previously present before Stage D1).
  - Added outside-click (`document` `pointerdown`) dismissal alongside `Escape` dismissal (which restores focus to `Menu`) and viewport resize auto-close above `768px`.
  - Highlighted active mobile route (including nested `/systems/*` routes), enforced `44px` minimum height on all links and buttons, stabilized opaque `--bg-surface` (`#101217`) drawer fill, and measured `transformOrigin` against unscaled `.nav` layout coordinates (`menu.offsetLeft`, `menu.offsetTop`).

---

## 4. Scroll Restoration Implementation (`ScrollRestoration`)
- Configured `window.history.scrollRestoration = 'manual'` and `gsap.ScrollTrigger.clearScrollMemory('manual')` so GSAP never resets history scroll mode during `refresh()`.
- Tracked continuous `(scrollX, scrollY)` keyed by React Router `location.key` in memory and bounded `sessionStorage` (`<= 50` entries).
- Applied pre-paint `useLayoutEffect` routing behavior using `useNavigationType()`:
  - **`POP` (Browser Back / Forward):** Restores exact saved coordinates for `location.key` (fallback to `#hash` target with CSS `scroll-margin-top`, else `(0, 0)`), then executes `requestAnimationFrame(() => ScrollTrigger.refresh())`.
  - **`PUSH` / `REPLACE`:** Scrolls cleanly to `#hash` target if present, else `(0, 0)`.
- Updated case-study links to pass `state={{ fromSystems: true }}`; `CaseStudyPage` uses `navigate(-1)` when clicking `"← Back to Systems"` from Systems and defaults cleanly to `PUSH /systems` (`scrollY = 0`) on direct URL visits or reloads.
- Updated `PerspectivesPage`, `Reflections`, and `FieldNotes` hash clicks to call `replaceState(window.history.state, '', ...)` so history state is never cleared before Back navigation.

---

## 5. Contrast and Accessibility Corrections
- Updated `--text-muted` from `#565e6d` (`3.03:1` fail) to **`#7d8696`**:
  - On `#090A0D` (`--bg-obsidian`): **`5.39:1`** (WCAG AA Pass)
  - On `#060709` (`--bg-recessed`): **`5.49:1`** (WCAG AA Pass)
  - On `#101217` (`--bg-surface`): **`5.11:1`** (WCAG AA Pass)
  - On `#171A21` (`--bg-elevated`): **`4.74:1`** (WCAG AA Pass)
- Converted `.badgeCollab` from failing crimson (`3.03:1`) to high-contrast silver/slate (`#dce1e8` on `rgba(180, 188, 200, 0.08)` over `#101217` = **`12.43:1`–`12.47:1`** AAA contrast).
- Removed crimson border from `.certSecondary` (`NVIDIA` card now uses slate-silver `rgba(180, 188, 200, 0.42)`).
- Restored explicit `2px` `:focus-visible` outlines (`outline: 2px solid var(--nav-accent)` / `var(--accent-electric)`) across `.brand`, `.link`, `.external`, `.mobileBrand`, `.menuTrigger`, `.mobileItem`, `.caseLink`, `.depthButton`, and `/resume` CTAs.

---

## 6. Project Factual Corrections (`src/data/systemsData.ts`)
- **01. Form-To-Flow (Collaborative):** Corrected stack (`Next.js 16.2.12`, `React 19.2.4`, `TypeScript 5`, `Tailwind CSS 4`, `Prisma 7.9.1`, `PostgreSQL`, `NextAuth v5 beta`, `Nodemailer`, `Sharp`, `QRCode / html5-qrcode`, `XLSX`, `Framer Motion`), removed erroneous `Node.js` / `Express` stack claim, preserved 3-person authorship (`K Dheeran`, `B Deepak`, `D Ruchit`), and surfaced XLSX `.csv/.xlsx/.xls` upload vs Google Sheets non-sync, mocked KPI/Activity Stream/`sent: 0`, and Ethereal SMTP fallback across `Understand`, `Explore`, and `Investigate`.
- **02. Hazardous Cargo Freight Planning Platform (Solo):** Corrected framing from freight routing to 3D cargo placement/packing optimization + independent constraint validator, restored verified stack (`Java 21`, `Spring Boot`, `Spring Cloud Gateway`, `Eureka`, `Spring Security (JWT / RBAC)`, `MySQL / H2`, `Kafka`, `Python OR-Tools CP-SAT`, `React / Vite / TypeScript`), and disclosed single-compartment model, static floor-support assumptions, and non-certified prototype status.
- **03. Faculty–Student Appointment Management System (Collaborative):** Surfaced the frontend `appointmentService.js` LocalStorage persistence vs separate `Express / MongoDB / Mongoose / Google OAuth / JWT` backend API boundary directly in `tagline`, `roleSummary`, `limitations`, `Understand`, and `Explore`.
- **04. Unified Infrastructure Monitoring Dashboard (Solo):** Restored verified stack (`React`, `Vite`, `TypeScript`, `Tailwind CSS`, `Recharts`, `Node.js / Express`, `Socket.IO`, `MongoDB Atlas (In-Memory Fallback)`, `JWT`, `Docker`) and explicitly disclosed simulated telemetry, heuristic forecasting (not trained AI), and un-rerun E2E testing without exposing fallback credentials.
- **05. TrustSeal (Solo):** Restored verified stack (`Python`, `FastAPI`, `PyCA cryptography`, `SQLAlchemy`, `SQLite`, `React 19`, `TypeScript`, `Vite 8`, `SHA-512 / RSA-PSS / X.509 v3`), documented tamper detection, audit history, JSON/CSV exports, and explicit simulated 4096-bit Root CA / non-certified PKI disclosure without exposing `root_ca_private.pem`.
- **Secondary Card Stack Restoration:** Rendered verified `stack` lists on secondary cards `02`–`05` inside `FeaturedExhibition.tsx` and on all `CaseStudyPage` views.
- **Certifications Fixed:** Updated `Git and GitHub Certification` to `Getting Started with Git and GitHub` (`IBM · Coursera`, `Completed August 19, 2025`), updated `Google AI Essentials` with `Google · Coursera Specialization (5 Courses)` and `Completed August 12, 2025`, and added `Expires September 26, 2029` to `AWS Certified Cloud Practitioner`. Validated 2026 dates remain retained relative to Dec 2026.

---

## 7. Compiler Data Updates
- **CodeFlow (`/systems/codeflow`):** Restored complete 12-phase pipeline (`01 Lexer` .. `12 Execution Trace`), differentiated MiniLang core from modular `python/c/javascript/java/cpp` frontend adapters + Flask/JS IDE, and documented verified offline test scope accurately.
- **ThreeAddrGen (`/systems/threeaddrgen`):** Replaced linear chips with branching topology (`01 Lexer` -> `02 Recursive-Descent Parser / AST` -> parallel `03a Postfix Generator` & `03b SDT Annotator` (`E.addr`, `E.type`, `E.code`, `scope_level`) -> converging `04 TAC & Backpatching Engine` with `makelist -> merge -> backpatch`), grounded in `Compiler Design/CD Hackathon`.
- Both compiler slugs now resolve cleanly through `CaseStudyPage` (`Case Study Not Found` bug eliminated).

---

## 8. Depth-Level Availability & Pending-Content Removal
- Refactored `CaseStudySections` so `investigate?: string` is optional and evaluated via `getAvailableDepths()`.
- Authored codebase-grounded `Investigate` sections for **`Form-To-Flow`**, **`TrustSeal`**, **`CodeFlow`**, and **`ThreeAddrGen`**.
- Scoped **`Hazardous Cargo`**, **`Faculty–Student Appointment`**, and **`Unified Infrastructure Monitoring`** cleanly to `Understand | Explore` (no `Investigate` button rendered).
- Replaced all 4 `"ASSET PENDING // ..."` placeholder plates with factual system-boundary descriptors; verified **0** occurrences of `"pending"` or `"ASSET PENDING"` across non-lab `src/`.

---

## 9. Resume Route Shell Repair (`/resume`)
- Replaced broken `<EnvironmentPlaceholder />` stub on `/resume` with `<ResumePage />` + `ResumePage.module.css` (`max-width: 1320px`, `padding: clamp(2.5rem, 6vw, 5rem) clamp(1.25rem, 4vw, 3.5rem)`, proper heading landmark, electric-blue eyebrow/CTAs, bundled fonts).
- Left `private/source-material/resume/Resume_Final.pdf` strictly private, unembedded, and ignored by Git, with zero fabricated downloadable PDF link.

---

## 10. Image / Evidence Hygiene
- Switched `FeaturedExhibition.tsx` flagship `<img>` to `loading="eager"`, `fetchPriority="high"`, explicit `width={1440}` / `height={900}`, and `aspectRatio: '16 / 10'` — resolving DevTools issue *"Lazy-loaded images should have explicit dimensions"* (`0` DevTools issues in verification).
- Added explicit `width`, `height`, `loading="eager"`, `fetchPriority="high"`, and `aspectRatio: '16 / 10'` to `CaseStudyPage.tsx` hero `<img>`.
- Produced clean `1440×900` sanitized WebP derivatives under `public/assets/systems/` without modifying source originals in `docs/visual-assets/screenshots/form-to-flow/`:
  - `public/assets/systems/form-to-flow-scanner.webp` (cropped from `11-check-in-scanner.png` excluding bottom attribution footer)
  - `public/assets/systems/form-to-flow-import.webp` (tightly cropped from `12-attendee-import.png` excluding left email sidebar and bottom attribution footer)
- Excluded raw dashboard, event, attendees, and ultra-tall full-page PNGs from production use.

---

## 11. Desktop, Tablet & Mobile Browser Verification (`http://localhost:5173`)
All verification artifacts reside in `docs/design/systems-foundation-verification/`:

| Viewport / Check | Verified Routes & Observations |
|---|---|
| **Desktop (`1440×900`)** | `/systems` (`57.78px` sticky nav, electric blue active line, zero overflow, eager `641.7×401.1` `16:10` flagship, silver `COLLABORATIVE` badge, stacks on `02`–`05`, 12-phase `CodeFlow`, branching `ThreeAddrGen`); `/systems/form-to-flow` (`Investigate` populated, `scrollY=0`, explicit hero dims); `/systems/hazardous-cargo-freight` (`understand` + `explore` only); `/systems/codeflow` & `/systems/threeaddrgen` (resolved cleanly, all 3 tabs live); `/resume` (`1320px` centered Systems layout, bundled `Space Grotesk`/`Inter`/`JetBrains Mono`). |
| **Scroll Restoration (`1440×900`)** | `/systems` scrolled (`y=750`) -> Form-To-Flow -> in-page `← Back to Systems` -> **`scrollY = 750`**; `/systems` scrolled (`y=2450`) -> ThreeAddrGen -> Browser Back -> **`scrollY = 2450`** -> Browser Forward -> **`/systems/threeaddrgen` (`0`)**; Direct URL `/systems/codeflow` -> `← Back to Systems` -> `/systems` (`scrollY = 0`). |
| **Tablet (`768×1024`)** | `0px` horizontal overflow across `/`, `/systems`, `/systems/form-to-flow`, `/perspectives`, `/resume`; `PersistentNav` collapses cleanly into `62.59px` bar with `44px` `Menu` button. |
| **Mobile (`390×844`, touch)** | `0px` overflow (`scrollWidth = 390`) across all 7 routes; solid opaque `#101217` drawer with `44px` touch items, electric-blue `Systems` highlight, `0` background text bleed; `Escape` restores focus to `Menu`; outside click closes drawer cleanly. |
| **Console / Network** | **`0` console errors**, **`0` console warnings**, **`0` DevTools issues**, **`212 / 212` HTTP `200`/`304` requests**. |

Captured screenshots in `docs/design/systems-foundation-verification/`:
- Before: `before-01-desktop-nav-systems.png`, `before-02-desktop-case-study-investigate.png`, `before-03-desktop-compiler-not-found.png`, `before-04-desktop-resume.png`, `before-05-mobile-menu.png`
- After: `after-01-desktop-nav-systems.png`, `after-02-desktop-systems-secondary-compilers.png`, `after-03-desktop-case-study-investigate.png`, `after-04-desktop-codeflow.png`, `after-05-desktop-threeaddrgen.png`, `after-06-desktop-resume.png`, `after-07-tablet-systems.png`, `after-08-mobile-menu.png`
- Regression: `regression-01-desktop-threshold.png`, `regression-02-desktop-perspectives.png`

---

## 12. Threshold & Perspectives Regression Results
- **Threshold (`/`):** Silver active nav underline (`rgb(220, 225, 232)`), Stone Gate composition intact, `Explore Freely` clears sticky nav at `top = 57.78px`, `Guided Journey` opens/Escapes/restores focus cleanly, `0px` overflow.
- **Perspectives (`/perspectives`):** Crimson active nav underline (`rgb(198, 40, 54)`), sticky `.sectionNav` (`top: 58px`) flush below `PersistentNav`, `Observer` static (`transform: none`), `03 Exhibition` jump clears combined headers (`top: 119.84px`), `ExhibitionLightbox` Escapes and restores focus cleanly, and navigating `/perspectives#exhibition` (`scrollY = 3785`) -> `/systems` -> Browser Back (`POP`) restores **`scrollY = 3785`** with **`0` hidden `opacity: 0` elements** in `<main>`.
- **Motion Lab (`/__lab/motion`):** Completely untouched (`git diff src/lab` empty); verified **`0`** `__lab/motion` / `MotionLab` references in production `dist/assets/*.js`.

---

## 13. Reduced-Motion & Keyboard Verification
- **`prefers-reduced-motion: reduce`:** Verified **`0` `opacity: 0` content elements** on `/systems`, `/perspectives`, and `/` (only `/` decorative `.envScrimScroll` starts at `0` by design before scroll).
- **Mobile keyboard focus (`390×844`):** `Tab` past closed `Menu` skips inert drawer directly to `<main>` (`<a href="/systems/form-to-flow">`), with zero `Blocked aria-hidden` warnings.
- **Desktop `:focus-visible` (`1440×900`):** Verified `rgb(0, 184, 230) solid 2px` outlines on `Tab` focus across nav links, external GitHub link, `Open Case Study →` link, and CaseStudy depth selector buttons.

---

## 14. Automated Validation & Source-Repo Checks
Ran after final edits:
- `npm run lint` (`oxlint`, 42 files, 116 rules): **Passed — 0 warnings, 0 errors**.
- `npm run build` (`tsc -b && vite build`, 77 modules): **Passed cleanly in 427ms**.
- `git diff --check`: **Passed — 0 whitespace/conflict issues**.
- `dist/` isolation check: **0** `__lab/motion` or `MotionLab` matches in production bundle.
- **Available External Reference Project Unit Suites (`pytest`, read-only offline checks):**
  - `Compiler Design/CD Hackathon` (`ThreeAddrGen`): **`65 passed` in 0.84s** across all lexer, parser, postfix, SDT, TAC, backpatching, and API regression tests.
  - `Compiler Design/CodeFlow`: **`323 passed`** offline across all core compiler & multi-language frontend suites (`5` Flask HTTP endpoint tests failed due solely to `ModuleNotFoundError: No module named 'flask'` in global Python where `venv` interpreter path pointed to prior OS user profile).
  - `IAS/TrustSeal`: `pytest` was **not executed** to avoid mutating the local SQLite audit DB inside `data/`.

---

## 15. Remaining Items & Severity (Queued for D2 / D3 / Later Stages)
1. **Low / Deferred Visual Polish (Intentional Stage D2–D3 Scope):**
   - `/systems` still uses the D1 card/grid layout rather than Stage D2's Architectural Hall (`Form-To-Flow` browser-frame bay, inline SVG schematics for `02`–`05`, interactive compiler workbench, 4-tier Capability Ledger, 2-tier Certification Matrix, Closing Environment Bridge).
   - `CaseStudyPage` (`/systems/:slug`) awaits Stage D3's editorial `3 / 9` reading-room layout and lightbox integration of `form-to-flow-scanner.webp` and `form-to-flow-import.webp`.
   - `/resume` awaits dedicated `/resume` sheet & `@media print` reconstruction (plus sanitized public PDF if supplied by owner).
2. **Evidence & Decisions Pending Owner Input:**
   - Pending confirmation on D0.1 items (`AZ-900` / `KL Social Internship` hold status, `AWS Academy` / `Essential Google Cloud Infrastructure: Foundation` / `Pinnacle Labs` placement, KLH & IB Diploma / Language / US background public framing, public contact destination, and optional clean screenshots for `02`–`05`).
3. **Environment Minor Observation:**
   - In `Compiler Design/CodeFlow/venv`, Python launcher path references the prior OS user directory; global Python executed 323 core tests cleanly, while Flask runtime API tests require installing Flask or recreating that external repo's venv.

---

## 16. Git Status & Uncommitted Changes
*(Not staged or committed yet pending owner review; nothing pushed to `origin/main`.)*
- **Modified (`15`):**
  - `src/App.tsx`
  - `src/components/navigation/PersistentNav.module.css`
  - `src/components/navigation/PersistentNav.tsx`
  - `src/components/navigation/ScrollRestoration.tsx`
  - `src/components/perspectives/FieldNotes.tsx`
  - `src/components/perspectives/Reflections.tsx`
  - `src/components/systems/FeaturedExhibition.tsx`
  - `src/components/systems/SystemsFoundationSections.tsx`
  - `src/components/systems/TechnicalSpotlight.tsx`
  - `src/data/systemsData.ts`
  - `src/pages/CaseStudyPage.tsx`
  - `src/pages/PerspectivesPage.tsx`
  - `src/pages/SystemsPage.module.css`
  - `src/pages/SystemsPage.tsx`
  - `src/styles/tokens.css`
- **Untracked (`6` paths):**
  - `src/pages/ResumePage.module.css`
  - `src/pages/ResumePage.tsx`
  - `public/assets/systems/form-to-flow-scanner.webp`
  - `public/assets/systems/form-to-flow-import.webp`
  - `docs/design/systems-foundation-verification/` (`15` PNG captures)
  - `docs/design/SYSTEMS_D1_FOUNDATION_REPORT.md`
- **Private & Ignored:** `private/source-material/resume/Resume_Final.pdf` remains strictly excluded by `.gitignore`.
