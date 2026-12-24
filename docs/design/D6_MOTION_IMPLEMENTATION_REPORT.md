# STAGE D6 — GLOBAL MOTION & TRANSITION ARCHITECTURE REPORT

**Workspace:** `C:\Users\ADMIN\Desktop\KL\Resume Website Experience`  
**Branch:** `main` (`ahead 1` of `origin/main`, `STAGED_COUNT=0`)  
**Dev Server:** `http://localhost:5173/` (still running)  
**Status:** **D6 READY FOR OWNER VISUAL REVIEW** (zero Git staging, commits, or pushes performed)

---

## 1. Executive Summary

Stage D6 establishes a unified, non-blocking global motion and transition language across all four destinations without redesigning approved layouts or modifying existing content:

- **Threshold (`/`):** Preserved 5-beat Stone Gate arrival; added fine-pointer-only `MagneticControl` (`±6px` max) on `Guided Journey` and `Explore Freely`; added POP-safe vertical aperture scroll reveal on `DestinationPortals`.
- **Systems (`/systems` & 6 reading rooms `/systems/:slug`):** Replaced the abrupt full-block intro `clipPath` wipe with a multi-beat drafting arrival (`SystemsIntro`); added POP-safe scroll reveals on exhibition sections, compilers, capabilities, foundations, archive, reading rooms, and closing bridge; added crisp view/filter/depth/phase crossfades (`.viewFade`, `.depthTransition`); added dossier lightbox entrance animations.
- **Perspectives (`/perspectives`):** Added subtle whole-scene scroll drift on `[data-horizon="grid"]` while keeping **The Observer** strictly static, rear-facing, anonymous, and non-tracking; migrated `Reflections`, `VisualExhibition`, `FieldNotes`, and `BeyondFrame` to `useSafeScrollReveal` (eliminating latent `POP`/hash `opacity: 0` traps) with soft vertical `inset()` aperture reveals on exhibition plates.
- **Resume (`/resume`):** Added dignified settling emergence on the archival sheet only (skipped on `POP`, zero individual paragraph animation), while keeping the verified **2-page A4 print PDF** completely free of transition veils, navigation chrome, or motion artifacts.
- **Global Layer (`src/motion/` + `PersistentNav`):** Added a non-blocking, interruptible `RouteTransitionProvider` (`pointer-events: none`, `z-index: 45` below lightboxes at `z-index: 60`) and upgraded desktop `PersistentNav` with a GPU-composited sliding `.activeIndicator` colored per environment accent.

---

## 2. Motion Lab Disposition (13 Existing Experiments Preserved)

All 13 experiments under `src/lab/motion/experiments/` remain intact with zero Motion Lab imports into production code (confirmed via `dist/assets/*.js` hygiene scan: `HYGIENE_HITS=0`).

| Disposition | Experiments | Production Implementation |
| :--- | :--- | :--- |
| **Adapted into standalone production modules** | `ClipPathReveal`, `MagneticButton`, `TapPillGlide` | `useSafeScrollReveal` vertical `inset()` plate reveals; `MagneticControl` (`±6px`, fine-pointer desktop only); `PersistentNav` sliding `.activeIndicator` |
| **Retained (pre-existing)** | `OriginAwareMenu` | Dynamic `getBoundingClientRect()` mobile drawer in `PersistentNav` (verified live: `transform-origin: 218px -37px`) |
| **Rejected for production** | `PageFlythrough3D`, `LiquidCursorReveal`, `ParticleDisintegration`, `ObjectClickMomentum`, `GenieScroll`, `ProductFlip3D`, `CylinderCarousel`, `ButtonToProgress`, `VelocityTilt` | Excluded to preserve reading scroll, evidence legibility, stillness, static Observer, and editorial document ethos (rationale in `docs/design/GLOBAL_MOTION_ARCHITECTURE.md`) |

---

## 3. Implemented Route Transition Architecture

Implemented across [motionConfig.ts](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/motion/motionConfig.ts), [RouteTransitionProvider.tsx](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/motion/RouteTransitionProvider.tsx), and [RouteTransition.module.css](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/motion/RouteTransition.module.css).

| Transition | Signature | Axis | Duration | Colors (Primary / Secondary / Wash) |
| :--- | :--- | :--- | :--- | :--- |
| Threshold → Systems / Dossier | `gate-to-blueprint` | Horizontal beam | `0.46s` | `#00B8E6` / `#DCE1E8` / `#060709` (`0.42`) |
| Threshold → Perspectives | `gate-to-horizon` | Split curtain | `0.62s` | `#C62836` / `#DCE1E8` / `#090A0D` (`0.52`) |
| Systems / Dossier → Perspectives | `world-cross-to-perspectives` | Split curtain | `0.56s` | `#C62836` / `#00B8E6` / `#090A0D` (`0.48`) |
| Perspectives → Systems / Dossier | `world-cross-to-systems` | Horizontal beam | `0.50s` | `#00B8E6` / `#C62836` / `#060709` (`0.46`) |
| Any → Resume | `desk-settle` | Vertical wash | `0.42s` | `#006B8F` / `#00B8E6` / `#F6F5F1` (`0.14`) |
| Resume → Systems / Dossier | `sheet-to-hall` | Vertical wash | `0.40s` | `#00B8E6` / `#006B8F` / `#060709` (`0.38`) |
| Systems ↔ Dossier / Dossier ↔ Dossier | `corridor-forward` / `corridor-backward` | Horizontal beam | `0.34s` | `#00B8E6` / `#00B8E6` / `#060709` (`0.24`) |
| Any → Threshold | `return-to-gate` | Split curtain | `0.48s` | `#DCE1E8` / outgoing accent / `#090A0D` (`0.40`) |
| Browser Back / Forward (`POP`) | `pop-pulse` | Top hairline rule | `0.24s` | Incoming env accent / wash `0` |

*Note:* Initial design estimates in `GLOBAL_MOTION_ARCHITECTURE.md` were refined slightly during implementation (`0.32–0.54s` → `0.34–0.62s`, `thresholdRatio: 0.94` → `0.96`, `expo.inOut` → `expo.out` on parting curtains) so exit motion resolves cleanly without feeling rushed.

**Shared Motion Tokens (`motionConfig.ts`):** `micro: 0.16s`, `ui: 0.24s`, `editorial: 0.56s`, `entrance: 0.72s`, `contemplative: 0.92s`, `document: 0.48s`; eases `instrument: power3.out`, `contemplative: power2.out`, `document: power2.out`, `curtain: expo.out`.

**`PersistentNav` Accent Rule:** Desktop `.activeIndicator` slides via GPU `translate3d` + `scaleX` across `#DCE1E8` (Threshold), `#00B8E6` (Systems & Resume, grouped to maintain contrast on the obsidian top bar), and `#C62836` (Perspectives).

---

## 4. Defects Caught & Fixed During Live D6 Browser Verification

1. **Heavy-route transition starvation (`RouteTransitionProvider.tsx`):**
   - *Before fix:* Starting `gsap.timeline()` immediately inside `useLayoutEffect` caused heavy first mounts (`/systems`, `/perspectives`) to burn 140–323ms of the timeline before frame 1 painted (`codeflow → /systems`: `firstVisT: 323ms`, `visFrames: 4`, `peakW: 0.01`, `peakB: 0.01`; `/resume → /systems`: `firstVisT: 309ms`, `visFrames: 6`, `peakW: 0.04`).
   - *Fix:* Paint the starting veil frame synchronously inside `useLayoutEffect`, then defer starting the exit `gsap.timeline()` by a nested `requestAnimationFrame` (`startRafRef`, cancelled cleanly on interruption and unmount).
   - *After fix:* Every transition hits 100% of its designed peak opacity and renders 23–39 smooth frames (`codeflow → /systems`: `visFrames: 23`, `peakW: 0.24`, `peakB: 0.85`; `/resume → /systems`: `visFrames: 28`, `peakW: 0.38`; `/perspectives → /systems`: `visFrames: 30`, `peakW: 0.46`, `peakB: 0.85`; `/systems → /perspectives`: `visFrames: 35`, `peakW: 0.48`, `peakL: 0.92`).
2. **Live `prefers-reduced-motion` toggle (`MagneticControl.tsx`):**
   - *Before fix:* `isReducedMotion()` was checked only on mount.
   - *Fix:* Checked dynamically inside `pointermove` and subscribed to `matchMedia('(prefers-reduced-motion: reduce)')` `change` events calling `gsap.killTweensOf(el)` + `gsap.set(el, { clearProps: 'transform' })`.

---

## 5. Verification Results (Actual Observed Output)

### Static Checks & Bundle Hygiene
- **`npm run lint` (`oxlint`):** `0` warnings, `0` errors (`55` files, `116` rules, `66ms`).
- **`npm run build` (`tsc -b && vite build`):** Passed (`92` modules, `829ms`; `dist/assets/index-DG_vVnu_.css` `130.25 kB`, `dist/assets/index-C74oNqI4.js` `633.98 kB`). Pre-existing Vite `>500 kB` chunk-size warning remains unchanged.
- **Bundle Hygiene Scan (`dist/assets/*.js`):** `HYGIENE_HITS=0` for `__lab/motion`, `Resume_Final`, `root_ca_private`, `Algorand`, `CivicFlow`, `AZ-900`, `KL Social`, `raw-evidence`, `/private/`.

### Transition Matrix & Interrupted Navigation (`1440×900`, `prefers-reduced-motion: no-preference`)
All 12 forward/cross-world/corridor/return transitions triggered visibly (`sawVis: true`, `peakR: 0.95` with exact target RGB accent color, `23–39` visible frames) and settled to `visibility: hidden` (note: on the first `/` → `/systems` click, `endVis` was still `visible` at the `930ms` sampling cutoff because `firstVisT: 378ms + 16ms + 460ms ≈ 854ms`, and subsequent transitions completed cleanly to `hidden`).
- **Interrupted triple-click** (`/systems` → `/perspectives` → `/resume` spaced `70ms` apart): `finalPath: "/resume"`, `endVis: "hidden"`, `sheetOpacity: "1"`.

### Environment & Interaction Verification
- **Threshold (`/`):** `MagneticControl` moved smoothly (`matrix(1, 0, 0, 1, 5.76, 4.32)` on mouse corner hover) and returned to `matrix(1, 0, 0, 1, 0, 0)` on leave; all 3 `[data-portal-reveal]` items transitioned from `opacity: 0, translateY(22px), inset(6% 0% 0%)` to `opacity: 1, transform: none, clipPath: none`; `GuidedJourney` opened, trapped focus, closed on `Escape`, and restored focus to opener (`focusRestored: true` when triggered from focused button).
- **Systems (`/systems`):** All 10 `[data-sys-intro]` items completed to `opacity: 1` (skipped immediately on `POP`); all 11 below-fold targets transitioned from `opacity: 0` (`beforeHiddenCount: 10`) to `opacity: 1` (`afterHiddenCount: 0`); capability filter toggled `16` → `2` (`Certified`) → `16` cleanly.
- **Dossiers (`/systems/codeflow`, `/systems/form-to-flow`):** `4/4` `[data-dossier-open]` items visible; `0` hidden sections after scroll; `CodeFlow` phase switch updated `compiler/lexer.py` → `compiler/parser.py` with `_depthShiftIn_1yd5c_1074`; `DepthProse` `Investigate` switch kept scroll position exact (`yBefore: 620`, `yAfter: 620`, `delta: 0`); `SystemsLightbox` opened (`_lightboxBackdropIn_1yd5c_1074`), advanced via `ArrowRight`, closed on `Escape`, and restored focus.
- **Perspectives (`/perspectives` & `#territory-03`):** Whole-scene `Horizon` grid drifted subtly (`0` → `-4.71px` at `scrollY=420`) while Observer image stayed completely static (`obsTopT: none`, `obsMidT: none`); `hiddenCount: 0` after full scroll; `ExhibitionLightbox` opened (`Horizon Study I` → `Vertical Fragment`), closed on `Escape`, and restored focus; direct `#territory-03` load jumped to `y: 6171` with `aboveHiddenCount: 0` and `hiddenAfterUpCount: 0` on scrolling back up.
- **Resume (`/resume`) & A4 Print PDF:** Screen sheet settled cleanly to `opacity: 1, transform: none`. Isolated headless Chrome PDF (`scratch/d6-resume-print-check.pdf`, `87,799 B`, `EXIT=0`): exact **`2` balanced A4 pages**, **`7` unique clickable `/URI` links**, Page 2 starts with `03 SELECTED ENGINEERING WORK — CONTINUED`, updated colophon visible, zero `PersistentNav`, zero `veilRoot`, zero motion artifacts (visual inspection of rasterized `after-10-print-page-1.png` and `after-11-print-page-2.png`).
- **Back/Forward `POP` Scroll Restoration:** `/systems` (`y: 1400`) → `/systems/codeflow` (`y: 1200`) → `history.back()` (`y: 1400`, `backHiddenVisible: 0`) → `history.forward()` (`y: 1200`, `fwdHiddenVisible: 0`).

### Reduced Motion, Responsive Viewports & Performance
- **`prefers-reduced-motion: reduce`:** Verified `veilRoot` `display: none`, `PersistentNav` `.activeIndicator` `transitionDuration: 0s`, `MagneticControl` `transform: none`, and `hiddenCount: 0` across `/`, `/systems`, `/perspectives`, `/resume`.
- **Desktop `1440×900`:** `scrollWidth: 1425 <= 1440` (`overflowX: false`) on all checked routes.
- **Tablet `768×1024` (`/systems`):** `scrollWidth: 753 <= 768` (`overflowX: false`).
- **Mobile `390×844` touch (`dpr=2`):** `finePointer: false`, `MagneticControl` stayed `transform: none`; `overflowX: false` (`sw: 390`) on `/`, `/systems`, `/perspectives`, `/resume`; mobile `MENU` drawer opened with dynamic `transform-origin: 218px -37px`, closed on `Escape`, and restored focus to trigger.
- **Performance & Console/Network (`/systems` reload trace):** `CLS: 0.00`, zero insight flags; `list_console_messages` (`error`, `warn`, preserved): `<no console messages found>`; `list_network_requests` (preserved, `89` entries): all `200`/`304`, zero failed requests.

---

## 6. Verification Artifacts (`docs/design/d6-motion-verification/`)

- **Baselines (`1440×900`):** `baseline-01-threshold.png`, `baseline-02-systems.png`, `baseline-03-perspectives.png`, `baseline-04-resume.png`
- **Settled After-Captures (`1440×900`):** `after-01-threshold.png`, `after-02-systems.png`, `after-03-perspectives.png`, `after-04-resume.png`, `after-05-dossier-codeflow.png`, `after-06-threshold-portals.png`, `after-07-perspectives-exhibition.png`
- **Responsive & Print:** `after-08-tablet-768.png`, `after-09-mobile-390.png`, `after-10-print-page-1.png`, `after-11-print-page-2.png`

---

## 7. Files Created / Modified in Stage D6

**Created:**
- `docs/design/GLOBAL_MOTION_ARCHITECTURE.md`
- `docs/design/D6_MOTION_IMPLEMENTATION_REPORT.md`
- `docs/design/d6-motion-verification/*`
- `src/motion/motionConfig.ts`
- `src/motion/RouteTransition.module.css`
- `src/motion/RouteTransitionProvider.tsx`
- `src/motion/MagneticControl.tsx`
- `src/motion/useScrollChoreography.ts`

**Modified:**
- `src/App.tsx`
- `src/components/navigation/PersistentNav.tsx`, `PersistentNav.module.css`
- `src/components/threshold/ThresholdIdentity.tsx`, `DestinationPortals.tsx`
- `src/components/systems/SystemsIntro.tsx`, `FeaturedExhibition.tsx`, `TechnicalSpotlight.tsx`, `SystemsFoundationSections.tsx`
- `src/pages/SystemsPage.tsx`, `SystemsPage.module.css`
- `src/components/systems/dossiers/ReadingRoomPrimitives.tsx`, `CodeFlowDossier.tsx`
- `src/pages/CaseStudyPage.module.css`
- `src/components/perspectives/Horizon.tsx`, `Reflections.tsx`, `VisualExhibition.tsx`, `FieldNotes.tsx`, `BeyondFrame.tsx`
- `src/pages/ResumePage.tsx`

*(Unrelated earlier uncommitted D1–D5.1 files remain untouched and preserved.)*

---

## 8. Limitations & Open Notes

1. **No video recording or mid-flight split-curtain PNG:** Live transition visibility was measured frame-by-frame via `requestAnimationFrame` telemetry across all 12 transitions. A final concurrent `evaluate_script` + `take_screenshot` attempt to catch a mid-flight frame timed out after the performance trace (`Page.captureScreenshot: Internal error`), so no mid-flight PNG was saved. Interactive motion feel should be reviewed directly in the running browser (`http://localhost:5173/`).
2. **Pre-existing chunk size warning:** Production build outputs a single `633.98 kB` JS chunk (`>500 kB` Vite notice), unchanged in scope from earlier stages. Route-level code splitting was not introduced in D6 to keep changes minimal and focused.
3. **Internal GSAP `ScrollTrigger` instance count:** `ScrollTrigger` is not exposed globally on `window`, so active trigger count was verified indirectly via clean `gsap.context().revert()` / `mm.revert()` teardown, zero layout shifts (`CLS: 0.00`), and smooth behavior after 12+ sequential navigations.
4. **Git state:** Zero files staged (`STAGED_COUNT=0`), zero commits or pushes made. Ready for owner visual approval before any closure/checkpoint stage.
