# STAGE D6.1-A — CINEMATIC MOTION RECONSTRUCTION PROTOTYPE REVIEW

**Workspace:** `C:\Users\ADMIN\Desktop\KL\Resume Website Experience`  
**Live Prototype Lab:** `http://localhost:5173/__lab/motion` (dev-only route; default view opens on **D6.1 Flagship (4)**)  
**Evidence Directory:** `docs/design/d6-1-prototypes/`  
**Branch / Git State:** `main` (`ahead 1` of `origin/main`, `STAGED_COUNT=0`; zero commits/pushes made)  
**Status:** **PROTOTYPES READY FOR OWNER REVIEW** (no production environment components modified; global rollout NOT started)

---

## 1. Why D6.1 Exists

The original D6 implementation was technically sound (`CLS: 0.00`, `POP`-safe, zero errors) but failed its visual goal: a `2px` hairline sweep and small opacity washes felt conventional and barely perceptible. D6.1-A builds **four unmistakable, spatial, asset-driven prototypes** inside the isolated Motion Lab using actual approved portfolio artwork (`threshold-env-bg.webp`, `observer-horizon.webp`, `form-to-flow-hero.webp`, `form-to-flow-import.webp`, `form-to-flow-scanner.webp`, `codeflow-cfg.webp`, `trustseal-authentic.webp`) and authentic archival resume typography so the owner can watch real `.mp4` videos and scrub every frame before committing to a production rollout.

---

## 2. Prototype Catalogue & Visual Evidence

All media saved under [docs/design/d6-1-prototypes/](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/docs/design/d6-1-prototypes/):

### Overview
- [00-motion-lab-overview.png](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/docs/design/d6-1-prototypes/00-motion-lab-overview.png) (`975,913 B`) — Lab UI showing **D6.1 Flagship (4)** cleanly separated above all 13 preserved archive experiments.

---

### Prototype A — Stone Gate Aperture (`Threshold ↔ Systems`)
- **Component:** [GateAperturePortal.tsx](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/lab/motion/experiments/GateAperturePortal.tsx)
- **Video (Real Forward + Reverse + Mid-Flight Interruption):** [proto-a-stone-gate.mp4](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/docs/design/d6-1-prototypes/proto-a-stone-gate.mp4) (`909,193 B`)
- **Keyframes (`1440×900`):** `a-00-initial.png` → `a-28-lock-start.png` → `a-52-portal-mid.png` → `a-100-settled.png` (plus earlier under-layer reference `a-55-mid-portal.png` kept from before the z-index inversion upgrade)
- **Mobile (`390×844` touch):** `mobile-a-50.png`
- **Techniques Used:** Measured Stone Gate arch coordinates in `threshold-env-bg.webp` (`1920×1080` → inner opening `62%–83% X`, `26%–75% Y`, center `72.5% 51%`). Surveyor reticle locks onto the exact stone opening, Threshold typography drifts left, the **Stone Gate scales to `4.8×` around `72.5% 51%`** rushing past the edges, while the **unobstructed Systems Hall** sits above the zooming stone layer clipped cleanly to `inset(26% 17% 25% 62%) → inset(0%)`.
- **What Makes It Distinctive:** You genuinely *walk through* the stone doorway into a visibly different physical engineering room (`Form-To-Flow` + blueprint dot-grid visible right inside the expanding arch at `52%`), and reverse pulls you cleanly back out through the pillars.
- **Interruption Verified Live:** Forward → interrupted at `39%` (`450ms`) → Reverse → settled cleanly at `0%`.
- **Desktop vs Mobile Limitation:** Pixel-exact on `1440×900` desktop (`a-00`, `a-52`). On portrait mobile (`390×844`, `mobile-a-50.png`), `object-fit: cover` crops deeply into the center of `1920×1080`, shifting the visual doorway rightward relative to the hardcoded desktop `62%–83%` inset so the aperture cuts across the stone pillar. **Production requirement:** use a portrait-centered doorway inset (e.g., `inset(22% 18% 22% 18%)`) on `max-width: 768px`, or compute rendered image crop coordinates dynamically.
- **Reduced Motion:** Instant swap between Stone Gate and Systems Hall (`sliderDisabled: true`, `swapWorked: true`).
- **Recommendation:** **STRONG CANDIDATE FOR PRODUCTION** (flagship entrance transition, with responsive arch bounds on portrait viewports).

---

### Prototype B — Dimensional World Cross (`Systems ↔ Perspectives`)
- **Component:** [DimensionalWorldCross.tsx](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/lab/motion/experiments/DimensionalWorldCross.tsx)
- **Video (Real Forward + Reverse):** [proto-b-world-cross.mp4](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/docs/design/d6-1-prototypes/proto-b-world-cross.mp4) (`795,271 B`)
- **Keyframes (`1440×900`):** `b-00-initial.png` → `b-50-mid-horizon.png` → `b-100-settled.png`
- **Techniques Used:** `perspective(1400px)` receding 3D tilt on the outgoing Systems Hall plane (`scale: 0.74`, `rotateY: -18°`, `rotateX: 4°`, `xPercent: -12%`), blue → crimson twilight tonal bridge (`opacity: 0.56`), and vertically parting horizon `clip-path` unveiling the contemplative **Observer** horizon (`scale: 1.1 → 1.0`). **The Observer silhouette remains completely upright, rear-facing, anonymous, and static** (zero tracking, wobble, or tilt).
- **What Makes It Distinctive:** Communicates both a spatial change (precision plane tilting away) and an emotional palette shift (electric blue → crimson stillness).
- **Observed Prototype Defect (Fix Before Production):** In `b-50-mid-horizon.png`, the **lower crimson seam line** (`top: 50% → 100%`) drifted slightly inside the bottom of the opening `clip-path` window because GSAP's `clipPath: inset(...)` string interpolation resolved the lower edge slightly differently than `top`. **Production fix:** drive both the aperture and the top/bottom crimson borders from one shared numeric progress proxy (`onUpdate`) or CSS custom property `--open-pct` so both glowing seams stay 100% pixel-locked to the aperture edge.
- **Reduced Motion:** Calm instant environment swap (`sliderDisabled: true`, `swapWorked: true`).
- **Recommendation:** **STRONG CANDIDATE FOR PRODUCTION** after locking seam borders to a single progress variable.

---

### Prototype C — Drafting to Archival Sheet (`Systems ↔ Resume`)
- **Component:** [DraftingToArchivalSheet.tsx](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/lab/motion/experiments/DraftingToArchivalSheet.tsx)
- **Video (Real Forward + Reverse):** [proto-c-archival-sheet.mp4](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/docs/design/d6-1-prototypes/proto-c-archival-sheet.mp4) (`673,870 B`)
- **Keyframes (`1440×900`):** `c-00-initial.png` → `c-55-plotter-mid.png` → `c-100-settled.png`
- **Techniques Used:** Dark Systems Hall recedes flat onto the drafting desk (`scale: 0.88`, `opacity: 0.24`), a blue-to-slate-teal registration datum locks across the top, and an authentic **#F6F5F1 archival paper sheet** rises and tilts flat (`rotateX: 14° → 0°`, `scale: 0.82 → 1`) while unfolding downward via a plotter-style `clip-path: inset(0% 0% 96% 0%) → inset(0%)` with a tracking printhead hairline.
- **What Makes It Distinctive:** Feels like pulling a crisp physical document out of an engineering archive onto a reading desk — unmistakable dark-to-light handoff rather than a flash to white.
- **Minor Prototype Polish Notes:**
  - The plotter printhead beam sits right at the clipped boundary of `.archivalSheet`; rendering it as a sibling positioned directly above the clipped sheet edge keeps the cyan glow unclipped throughout `30%–90%`.
  - In `c-100-settled.png`, `Expected Nov / 2028` wraps onto two lines on the right header; add `white-space: nowrap` in production.
  - Production must keep `@media print` completely free of tilt/clip/print-line styles so the verified 2-page A4 Resume PDF remains unchanged.
- **Reduced Motion:** Instant swap to the archival paper sheet (`sliderDisabled: true`, `swapWorked: true`).
- **Recommendation:** **STRONGEST / CLEANEST CANDIDATE** for `Systems ↔ Resume`.

---

### Prototype D — Assembling Hall Scroll (`Systems Scroll Sequence`)
- **Component:** [SystemsScrollChoreography.tsx](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/lab/motion/experiments/SystemsScrollChoreography.tsx)
- **Video (Real Native Scroll `0% → 100% → 0%`):** [proto-d-systems-scroll.mp4](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/docs/design/d6-1-prototypes/proto-d-systems-scroll.mp4) (`1,261,947 B`, `maxScroll: 2213px`, `atEnd: 100%`, `atStart: 0%`)
- **Keyframes (`1440×900`):**
  - `d-00-datum.png` — **Act I (0%–26%):** Blueprint coordinate axes & crisp 2-line Systems headline.
  - `d-44-assembly.png` — **Act II (26%–56%):** Layered 3-plane `Form-To-Flow` evidence assembly (`Import / SheetJS`, `02 // Form-To-Flow / Team of 03`, `Scanner / UTC Dedup`) straightening from perspective tilt with counter-parallax side wipes.
  - `d-72-schematic.png` — **Act III (56%–81%):** Simplified 4-node verified pipeline SVG (`Event Form / CSV` → `PostgreSQL` → `Sharp + QRCode` → `QR Scanner`) drawing connector paths via real `getTotalLength()` + `strokeDashoffset` directly bound to scroll.
  - `d-98-siblings.png` — **Act IV (81%–100%):** Opposing aperture reveal settling cleanly onto sibling dossiers (`CodeFlow Compiler` & `TrustSeal Cryptography`).
- **Visitor Control:** 100% native container scrolling (no wheel hijacking, instantly reversible when scrolling up). Includes deterministic `0%`, `25%`, `50%`, `75%`, `100%` jump controls and range scrub slider.
- **Reduced Motion:** Displays all acts stacked statically for calm reading (`sliderDisabled: true`, `swapWorked: true`).
- **Recommendation:** **STRONG CANDIDATE** for one signature flagship exhibition sequence inside `/systems` (bound to document scroll via `ScrollTrigger` instead of an inner scroll container, keeping regular text sections completely calm and static).

---

## 3. Defects Caught & Fixed During D6.1 Verification

1. **Pre-existing Dev-Only Isolation Leak in [App.tsx](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/App.tsx):** Static `import { MotionLab }` caused Vite/Rolldown to bundle `MotionLab` JS (`+87 kB`) and CSS (`+17 kB`) into production `dist/assets/` even though the route was guarded by `import.meta.env.DEV`. Fixed via `import.meta.env.DEV ? lazy(() => import('./lab/motion/MotionLab')...) : null` (the only non-lab file modified in D6.1). Production build dropped from `92` → **`78` modules**, `index.js` returned to **`633.98 kB`**, `index.css` returned to **`130.25 kB`**, and isolation scan passed **`PROD_JS_LAB_HITS=0 CSS_LAB_HIT=False`**.
2. **Reverse Playback Collision (`GateAperturePortal`, `DimensionalWorldCross`, `DraftingToArchivalSheet`):** Calling `onPlaybackChange('playing')` during `handlePlayReverse` re-triggered `useEffect([playback])` which called `tl.play()`, overwriting `tl.reverse()`. Fixed with a `dirRef` ref tracking `'forward' | 'reverse'`. Verified live across all three (`afterFwd: "100"`, `afterRev: "0"`).
3. **Reduced-Motion Null Target Crash (`DimensionalWorldCross` + warnings in A/B/C):** `useLayoutEffect` ran `gsap.set()` even when `reducedMotion === true` rendered the static fallback DOM, throwing `TypeError: Cannot read properties of null (reading '_gsap')`, and `handlePlayForward`/`Reverse` bailed early on `!tl` before checking `reducedMotion`. Fixed by guarding `if (!root || reducedMotion) return;`, adding `reducedMotion` to deps, and checking `reducedMotion` before `!tl`. Re-verified `4/4` prototypes under `prefers-reduced-motion: reduce`: **`<no console messages found>`**.
4. **Lint Warnings (`react(set-state-in-effect)`):** Removed synchronous `setState` calls inside effects across A/B/C/D. Final `oxlint`: **`0` warnings, `0` errors** (`59` files, `116` rules).
5. **Prototype D `Full Viewport` Reset & HUD Collision:** Added `progressRef` inside `ResizeObserver` so fullscreen toggle preserves scroll position instead of snapping to `0%`, added right padding to HUD when fullscreen so `SCROLL XX%` clears `Exit Fullscreen (Esc)`, and upgraded hardcoded `180` path length to `svgEl.getTotalLength()`.

---

## 4. Verification Summary

- **`npm run lint`:** `0` warnings, `0` errors (`59` files, `64ms`).
- **`npm run build`:** Passed (`78` modules, `987ms`; `dist/assets/index-DG_vVnu_.css` `130.25 kB`, `dist/assets/index-ByH8ulw9.js` `633.98 kB`). Pre-existing `>500 kB` chunk notice unchanged.
- **Production Isolation:** `PROD_JS_LAB_HITS=0`, `CSS_LAB_HIT=False`.
- **Console (Reduced Motion + All 4 Prototypes):** `<no console messages found>`.
- **Mobile Overflow (`390×844` touch):** `overflowX: false` (`sw: 390 === vw: 390`) on all 4 prototypes.
- **Interruption Safety:** Tested live on Prototype A (`fwd` → interrupt at `39%` → `rev` → settled at `0%`).
- **Production Environment Safety:** Zero modifications to `ThresholdPage`, `SystemsPage`, `CaseStudyPage`, `PerspectivesPage`, `ResumePage`, `PersistentNav`, or `src/motion/*`. All 13 original Motion Lab archive experiments preserved untouched.

---

## 5. Recommended Production Rollout Strategy (For After Owner Approval)

If approved, **D6.1-B** should implement these transitions cleanly without blocking React Router navigation or History (`POP` remains a fast subtle pulse):

1. **Snapshot / Dual-Layer Transition Architecture:** Unlike the current D6 `RouteTransitionProvider` (which only overlaid thin beams/washes on top of an already-swapped DOM), true spatial portal/tilt transitions require capturing/holding the **outgoing visual state briefly** (either lightweight CSS/SVG route-signature layers + View Transitions API where supported with GSAP fallback, or a tiny snapshot backdrop fed from the departing environment's hero image + layout frame) so the user visibly watches Threshold's stone pillars zoom past or Systems tilt away as the new route opens.
2. **Threshold → Systems:** Adopt **Prototype A** (`Gate Aperture`) with responsive portrait arch bounds on `max-width: 768px`.
3. **Systems ↔ Perspectives:** Adopt **Prototype B** (`Dimensional World Cross`) using a **single shared progress proxy** so both crimson horizon seams lock 100% pixel-flush to the opening aperture.
4. **Systems ↔ Resume:** Adopt **Prototype C** (`Drafting to Archival Sheet`) with the glowing plotter beam outside the clipped sheet and strict `@media print` bypass.
5. **Systems Scroll:** Integrate **Prototype D** (`Assembling Hall`) as **one** dedicated, visitor-controlled exhibition sequence bound to document scroll (`ScrollTrigger`), keeping all surrounding prose sections calm and readable.

---

## 6. Files Created / Modified

**Created:**
- `src/lab/motion/experiments/D61Prototypes.module.css`
- `src/lab/motion/experiments/GateAperturePortal.tsx`
- `src/lab/motion/experiments/DimensionalWorldCross.tsx`
- `src/lab/motion/experiments/DraftingToArchivalSheet.tsx`
- `src/lab/motion/experiments/SystemsScrollChoreography.tsx`
- `docs/design/D6_1_PROTOTYPE_REVIEW.md`
- `docs/design/d6-1-prototypes/*` (`4` MP4 recordings + `17` PNG captures)

**Modified:**
- `src/lab/motion/MotionLab.tsx` (added **D6.1 Flagship (4)** group; preserved all 13 archive experiments)
- `src/lab/motion/MotionLab.module.css` (minor group label + `min-height: 540px` stage)
- `src/App.tsx` (dev-only `lazy()` isolation fix so `MotionLab` JS/CSS never enters production `dist/`)

**Unchanged:** All production pages/components (`Threshold`, `Systems`, `Perspectives`, `Resume`, `PersistentNav`, `src/motion/*`), all 13 archive lab experiments, `/private/`, remotes, and Git history.
