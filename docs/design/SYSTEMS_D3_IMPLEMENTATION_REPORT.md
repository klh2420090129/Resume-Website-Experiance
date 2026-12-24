# STAGE D3 — CASE STUDY READING ROOMS: IMPLEMENTATION & VERIFICATION REPORT

**Workspace:** `C:\Users\ADMIN\Desktop\KL\Resume Website Experience` (`main`)
**Stage:** D3 — Individual Engineering Dossiers & Deep Technical Storytelling
**Status:** Implemented, statically validated, and browser-verified across desktop (`1440×900`), tablet (`768×1024`), and mobile (`390×844`) viewports. Pending Owner Visual Review before Stage D4.

---

## 1. Reading Room Architecture (`3 / 9` System + Shared Primitives)

Replaced the uniform D1/D2 six-card `/systems/:slug` shell with a dedicated Reading Room architecture defined across three core files:

- **[`src/pages/CaseStudyPage.module.css`](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/pages/CaseStudyPage.module.css):**
  - Establishes the `1360px` `.mainShell` grid (`minmax(250px, 300px)` desktop sticky left rail + `minmax(0, 1fr)` `68ch` prose / full-width diagram reading room), sticky compact horizontal `.mobileChapterBar` under `1024px` (`top: 58px`, adjusting to `top: 62px` at `<= 768px`) with dynamic scroll fade cues, `.sequenceStrip`, `.specTableWrap` ruled data tables, `.interactiveRail` / `.phaseInspectorBox`, `.continuityFooter`, and accessible `.lightboxDialog`.
  - Sets `margin: 0` on `.wideStage` `<figure>` elements (removing default Chrome `40px` inline margins caught during tablet/mobile visual QA) and fits the desktop sticky `.rail` (`628px`–`660px` scrollHeight) within `1440×900` without inner rail scrollbars.
- **[`src/components/systems/dossiers/ReadingRoomPrimitives.tsx`](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/components/systems/dossiers/ReadingRoomPrimitives.tsx):**
  - `DossierReadingShell`: sticky index rail, live scrollspy (`aria-current="location"`), URL hash chapter jumps honoring `scroll-margin-top: 124px`, per-project depth toggle bar, `← Back to Systems Hall` (`navigate(-1)` when entered from `/systems`), and Prev/Hall/Next Continuity Footer.
  - `DepthProse`, `EvidencePlate`, `BoundaryNotice`, and `SystemsLightbox` (`role="dialog"`, `aria-modal="true"`, `Escape` close, `ArrowLeft`/`ArrowRight` step navigation, `Tab` focus loop, `body` scroll lock, and trigger focus restoration).
- **[`src/pages/CaseStudyPage.tsx`](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/pages/CaseStudyPage.tsx):**
  - Dispatches normalized slugs (`ldw-lka` normalized to `ldw-lka-simulator` via `findCaseStudyBySlug`) to six bespoke engineering dossiers while maintaining depth state reset per slug and structured fallback handling for `HELD_CASE_STUDIES` (`faculty-student-appointment`, `unified-infrastructure-monitoring`) and unknown slugs.
- **[`src/components/navigation/ScrollRestoration.tsx`](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/components/navigation/ScrollRestoration.tsx):**
  - Scoped stored scroll keys to `${key}:${pathname}` so direct hard navigations between sibling routes (which initialize React Router with `key === 'default'`) start cleanly at `scrollY = 0`, while SPA Back/Forward (`POP`) continues restoring exact scroll positions per route.

---

## 2. Six Custom Engineering Dossiers & Accurate Technical Structures

| Dossier | Slug | Depths Rendered | Narrative Structure & Interactive/Visual Modules | Attribution & Honesty Boundaries Preserved |
| :--- | :--- | :--- | :--- | :--- |
| **01. Form-To-Flow** | `form-to-flow` | `understand`, `explore`, `investigate` | 7 chapters; 5-stage operational `.sequenceStrip`; Prisma model & `/api/events/[id]/*` route table; 3 `1440×900` UI plates (`form-to-flow-import.webp`, `form-to-flow-hero.webp`, `form-to-flow-scanner.webp`). | 3 contributors (`K Dheeran, B Deepak, D Ruchit`; owner role Backend & Systems); 1-way `.csv/.xlsx/.xls` import; `0.4` KPI mock; `sent: 0` stub; `smtp.ethereal.email` fallback. |
| **02. Hazardous Cargo** | `hazardous-cargo-freight` | `understand`, `explore` | 7 chapters; distributed `SystemsSchematic` (`:8080` Gateway, `:8761` Eureka, `:8081–:8086` Java services, Kafka, OR-Tools worker, `IndependentValidator.java`); 8-row service matrix; 4 `2074×1166` exhibits including `CMV-HAZ-1-3` (`1158 mm < 3000 mm`) rejection. | Neutral Team 8 attribution (no solo claim); single-compartment model; planar `>=50%` support; informational CoG; `35 passed` pytest vs 3 WIP TSX Vitest transform errors; full 9-service runtime not launched; non-certified. |
| **03. TrustSeal** | `trustseal` | `understand`, `explore`, `investigate` | 7 chapters; 4-module `backend/app/crypto/` PyCA specification table; `SystemsSchematic` 3-layer trust gate; side-by-side Authentic vs 1-Byte Tampered avalanche forensic diff; SQLite `OperationAudit` plate; 4-module pytest ledger (`39 passed, 1 warning in 8.29s`). | Verified solo (`24CS3105`); explicitly simulated `4096-bit` Root CA (not WebPKI); offline Root CA private key excluded; synthetic Scenario A–D fixtures. |
| **04. LDW & LKA Simulator** | `ldw-lka-simulator` (`ldw-lka` alias) | `understand`, `explore` | 7 chapters; Camera Perception Lab plate (`Sobel/Canny + UNet-Depthwise-Small`); `NORMAL_LANE_DETECTION -> ARBITRATION -> FALLBACK` FSM strip; `SystemsSchematic` closed loop; control telemetry table (`+0.98 m`, `-5.0 deg` clamped `+/-5.0 deg`, `0.00 s` TTLC); live Demo 2 HUD plate. | Mixed attribution (`7/7` commits vs 3-student paper `24AAS3101`); strictly browser SIL prototype (not vehicle HIL / ISO 26262); `0` automated unit tests; mobile top-bar mute icon clipping observed on source demo. |
| **05. CodeFlow** | `codeflow` | `understand`, `explore`, `investigate` | 8 chapters; MiniLang Core vs 5 subset adapter table (`python, c, cpp, java, javascript`); interactive **12-Phase Sequential Pipeline Walker** (`01..12` tabs inspecting backend modules/IO vs 8 consolidated IDE pills); `SystemsSchematic`; `Loops (While)` 4-block CFG plate; `Arithmetic Operations` optimizer ledger + Plate 02 (`7 -> 4`, `-42.86%`, `12` steps); Custom Stack VM (`zero eval()`) plate; `328 passed` suite. | Verified solo (`6/6` commits); `-42.86%` scoped specifically to the `Arithmetic Operations` preset (`let a = 15.5; let b = 4.5; let result = (a + b) * 10 / 2; print(result);`); `894 px > 390 px` mobile IDE overflow disclosed. |
| **06. ThreeAddrGen** | `threeaddrgen` | `understand`, `explore`, `investigate` | 7 chapters; non-linear fork-and-converge `SystemsSchematic` (`Parser/AST -> [Postfix || SDTAnnotator] -> TAC + Backpatch loop`); dual-lane RPN vs SDT attribute table (`E.addr/E.type/E.code`, `scope_level`); AST Tree (`threeaddrgen-ast.webp`), 13 TAC quadruples (`threeaddrgen-tac.webp`), and 16-row Backpatching Log (`threeaddrgen-backpatch.webp`) + `makelist -> merge -> backpatch` sequence strip. | Neutral `CD Hackathon Team` attribution (`PS-06`, pure Python 3.12 stdlib); restricted C-like subset without pointers/structs/custom funcs; no machine binary emission; `65 passed in 1.02s`; `659 px > 390 px` mobile overflow disclosed. |

---

## 3. Curated WebP Exhibits Added in Stage D3

Converted five additional inspected evidence PNGs to WebP (Pillow quality 89, stripped EXIF/PNG metadata chunks) under `public/assets/systems/` (bringing the Systems curated library to 20 WebP files while preserving original screenshots untouched):

- `public/assets/systems/hazardous-cargo-opt.webp` (`2074×1166`, `111,340 B`)
- `public/assets/systems/hazardous-cargo-pass.webp` (`2074×1166`, `113,100 B`)
- `public/assets/systems/trustseal-audit.webp` (`1440×900`, `102,336 B`)
- `public/assets/systems/ldw-lka-perception.webp` (`2074×1166`, `160,532 B`)
- `public/assets/systems/threeaddrgen-ast.webp` (`1440×900`, `68,032 B`)

---

## 4. Verification Summary

### Static, Build & Hygiene Verification (Post-Final-Edit)
- `npm run lint` (`oxlint`): `0` warnings, `0` errors (`50` files, `116` rules).
- `npm run build` (`tsc -b && vite build`): `0` errors (`86` modules transformed in `708ms`).
- Bundle hygiene check (`Select-String` on `dist/assets/*.js`): `0` matches for `__lab/motion`, `Resume_Final`, `root_ca_private`, `Algorand`, `CivicFlow`, `AZ-900`.
- `git status`: No commits, stages, pushes, or history rewrites executed.

### Live Chrome DevTools Verification (`http://localhost:5173/`)
- **Desktop (`1440×900`):** Verified all 6 canonical routes plus `/systems/ldw-lka` alias and held archive route `/systems/faculty-student-appointment`; confirmed `h1Count: 1`, `scrollWidth <= 1440` (`1425`), zero internal sticky-rail overflow (`628px` Form-To-Flow / `660px` CodeFlow), `complete && naturalWidth > 0` across every exhibit plate, and live depth/tab switching (`investigate` on supported dossiers, strict 2-button cap on Hazardous Cargo & LDW/LKA, all `12` CodeFlow pipeline tabs).
- **Tablet (`768×1024`):** Verified `/systems/trustseal` (`scrollWidth: 762`), desktop rail hidden, sticky `.mobileChapterBar` aligned below `PersistentNav` (`top: 62px`), and flush dual exhibit alignment after `.wideStage { margin: 0 }`.
- **Mobile (`390×844`, touch):** Measured exact `innerWidth: 390, scrollWidth: 390` across all 6 dossier routes; verified `minHeight >= 44px` on interactive phase tabs (`44px` min measured) and wrapped table readability.
- **Lightbox Accessibility:** Verified `role="dialog"`, `aria-modal="true"`, initial focus on Close button, `body.style.overflow = 'hidden'`, `ArrowRight` stepping (`01 / 03` -> `02 / 03`), and `Escape` restoring focus cleanly to the opening trigger (`Inspect full exhibit: Live Demo 2 Closed-Loop LKA HUD`) and unlocking body scroll.
- **Reduced Motion & POP Scroll Restoration:** With `prefers-reduced-motion: reduce`, `--duration-fast` resolved to `0ms`, `scroll-behavior` resolved to `auto`, and `#backpatching` chapter jump aligned to `124px` (`scroll-margin-top`). SPA navigation `/systems` (`y = 1500`) -> `/systems/codeflow` (`y = 1400`) -> Browser Back (`y = 1500` on `/systems`) -> Browser Forward (`y = 1400` on `/systems/codeflow`) restored exact scroll coordinates.
- **Cross-Route Non-Regression & Runtime Health:** Checked `/`, `/perspectives`, `/systems`, and `/resume`; `list_console_messages` (`error`/`warn`, preserved) returned `<no console messages found>`; `list_network_requests` returned `0` 4xx/5xx/failed requests.

### Saved Visual Verification Captures (`docs/design/systems-d3-verification/`)
- `01-form-to-flow-desktop-open.png`, `02-form-to-flow-desktop-schema-depth.png`
- `03-hazardous-cargo-desktop-topology.png`, `04-hazardous-cargo-desktop-rejection.png`
- `05-trustseal-desktop-forensics.png`, `06-trustseal-desktop-lightbox.png`
- `07-ldw-lka-desktop-hud.png`
- `08-codeflow-desktop-pipeline.png`, `09-codeflow-desktop-optimizer-diff.png`
- `10-threeaddrgen-desktop-branching.png`
- `11-trustseal-tablet-768.png`
- `12-form-to-flow-mobile-390.png`, `13-codeflow-mobile-390.png`

---

## 5. Remaining Boundaries & Owner Approval Checklist

- **Deferred Scope:** Stage D4 polish, restrained portfolio-wide motion choreography, and production GitHub push remain deferred pending Stage D3 owner sign-off.
- **Known Underlying Project Limits (Intentional Honesty):** Hazardous Cargo frontend WIP Vitest branch (`3` TSX compile errors); LDW & LKA zero unit test runner; Form-To-Flow dashboard mock KPIs/stubs; source-app mobile horizontal overflow inside CodeFlow (`894 px`) and ThreeAddrGen (`659 px`) exhibits.

**Owner Sign-Off Checklist before Stage D4:**
1. Inspect `docs/design/systems-d3-verification/01`–`13` and browse `/systems/form-to-flow` through `/systems/threeaddrgen` on `http://localhost:5173/`.
2. Confirm technical accuracy, attribution framing, depth availability rules, and diagram clarity across all six dossiers.
3. Authorize progression to Stage D4 or request targeted Stage D3 visual refinements.
