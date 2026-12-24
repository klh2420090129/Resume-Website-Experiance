# STAGE D6 — GLOBAL MOTION & TRANSITION ARCHITECTURE

**Workspace:** `C:\Users\ADMIN\Desktop\KL\Resume Website Experience`
**Core Concept:** *Three distinct worlds. One continuous experience.* (With Resume as the connected professional document sheet.)

---

## 1. Existing Motion Inventory & Issues Identified

Before D6:
- **Preserved Strengths:**
  - `ThresholdPage.tsx`: Strong 5-beat GSAP arrival timeline (`envImage`, `identityRule`, `identityMeta`, `headlineLines`, `supporting`, `actions`) plus subtle scroll parallax (`-3%`) and scrim deepening inside `gsap.matchMedia()` + `gsap.context()`.
  - `PersistentNav.tsx`: Dynamic `getBoundingClientRect()` origin-aware mobile drawer (adapted earlier from `OriginAwareMenu`).
  - `SystemsPage.tsx` & `PerspectivesPage.tsx`: GPU-composited sliding active chapter indicator (`translate3d` + `scaleX`) with scrollspy and edge fade cues.
  - `ScrollRestoration.tsx`: Composite `${key}:${pathname}` history scroll storage preventing cross-route scroll bleed.
- **Weaknesses & Missing Architecture:**
  - **Zero route transitions:** Switching environments in `App.tsx` performed instantaneous hard DOM swaps with no continuity or environmental identity handoff.
  - **Abrupt Systems intro & static body:** `SystemsPage.tsx` applied a single full-block `clipPath` wipe to `SystemsIntro`, while `FeaturedExhibition`, `TechnicalSpotlight`, `SystemsFoundationSections`, `ResumePage`, and all six reading rooms (`CaseStudyPage`) had zero scroll choreography, transition feedback, or entrance staging.
  - **`PersistentNav` underline snapped abruptly** between routes instead of gliding with environment accent color shifts.
  - **Potential `POP`/hash opacity trap in Perspectives:** `Reflections.tsx`, `VisualExhibition.tsx`, and `FieldNotes.tsx` ran `gsap.fromTo(..., { opacity: 0 }, scrollTrigger: { once: true })` without checking whether elements were already above/inside the viewport on Back/Forward or `#hash` load.
  - **Unstaged Resume arrival & Destination Portals:** Neither `DestinationPortals` nor `ResumePage`'s paper sheet responded to navigation/scroll.

---

## 2. Three Motion Pillars

1. **STILLNESS (Resting State):** Stable, legible compositions; static architectural grids; static rear-facing **Observer** (zero wobble, tracking, or tilt); restrained affordance cues; zero infinite decorative loops or floating particles.
2. **EVOLUTION (Scroll & State Response):** Environment-matched scroll reveals and hairline rule drawing **strictly on below-fold elements** so `POP` restores and `#hash` deep links never trap content at `opacity: 0`. Tab/depth/phase switches use crisp `180–240ms` state transitions with zero layout shift.
3. **TRANSFORMATION (Route Continuity):** Non-blocking, interruptible, `pointer-events: none` transition curtain (`RouteTransitionProvider`) reacting to `(fromEnv, toEnv, navigationType)` immediately upon route change — never delaying React Router mounting, focus, scrolling, or Back/Forward history.

---

## 3. Motion Lab Evaluation Matrix (13 Existing Experiments)

All 13 original experiments remain preserved intact under `src/lab/motion/experiments/` with **zero** Motion Lab imports into production.

| Experiment | Design Purpose | Technical Stability / Mobile / RM | Decision | Production Application |
| :--- | :--- | :--- | :--- | :--- |
| `ClipPathReveal` | Masked architectural plate reveal | Stable; good on GPU with simple `inset()` | **Adapt** | Soft vertical aperture reveal on `VisualExhibition` plates & directional route wipes |
| `MagneticButton` | Subtle tactile CTA response | Stable; fine-pointer only | **Adapt** | Standalone `MagneticControl` (`±6px` max) on Threshold entry buttons only |
| `TapPillGlide` | Gliding active selection indicator | Stable; GPU `translate3d`/`scaleX` | **Adapt** | Sliding environment-colored underline in `PersistentNav` desktop row |
| `OriginAwareMenu` | Trigger-relative drawer expansion | Stable; verified in `PersistentNav` | **Retain** | Already implemented in `PersistentNav` mobile menu |
| `PageFlythrough3D` | Scroll-linked 3D corridor | Conflicts with normal reading scroll | **Reject** | Would hijack scrolling across content environments |
| `LiquidCursorReveal` | Pointer-driven mask inspection | Distracting over technical screenshots | **Reject** | Competes with stillness & evidence clarity |
| `ParticleDisintegration` | Canvas text dissolution | Higher CPU sampling cost on mobile | **Reject** | Unnecessary decorative spectacle |
| `ObjectClickMomentum` | Physics-based node nudging | Playful sandbox feel | **Reject** | Off-tone for engineering/contemplative environments |
| `GenieScroll` | Two-fragment scroll convergence | Requires restructuring approved layouts | **Reject** | No authentic need on current D2–D5 sections |
| `ProductFlip3D` | Event-ticket 3D card flip | Gimmicky outside ticketing demos | **Reject** | No matching object in approved public pages |
| `CylinderCarousel` | Fixed 6-item 3D cylinder | Hurts scanning & mobile ergonomics | **Reject** | Degrades clarity compared to ruled editorial grids |
| `ButtonToProgress` | Async button state morph | No async form submissions exist | **Reject** | Resume uses native print dialog |
| `VelocityTilt` | Pointer-driven 3D card tilt | Conflicts with static Observer & document ethos | **Reject** | Undermines precision of technical plates and paper sheet |

---

## 4. Shared Transition & Timing System (`src/motion/`)

- **`motionConfig.ts`:** Central timing tokens (`micro: 0.16s`, `ui: 0.24s`, `editorial: 0.56s`, `entrance: 0.72s`, `contemplative: 0.95s`), easing curves (`instrument: power3.out`, `contemplative: power2.out`, `document: power2.out`, `curtain: expo.inOut`), route environment classifier (`threshold`, `systems`, `dossier`, `perspectives`, `resume`), and transition recipe selector:
  - `threshold → systems`: **Blue Aperture Wipe** — horizontal `#00B8E6` hairline seam sweeping left-to-right (`0.42s`).
  - `threshold → perspectives`: **Crimson Veil Parting** — slower vertical `#C62836` gallery seam (`0.54s`).
  - `systems ↔ perspectives`: **Dual-World Cross-Axis Wipe** — outgoing accent sweeps across obsidian into incoming world accent (`0.50s`).
  - `systems → resume`: **Desk Settle** — subtle warm paper veil (`#F6F5F1`) yielding to `#006B8F` rule (`0.38s`).
  - `resume → systems`: **Slate Retreat** — quiet obsidian/blue return (`0.36s`).
  - `systems ↔ dossier` / `dossier ↔ dossier`: **Corridor Hairline Shift** — directional electric-blue sweep forward/back (`0.32s`).
  - `any → threshold`: **Return to Gate** — neutral silver/obsidian release (`0.44s`).
  - `POP` (Back/Forward): Subtle `0.22s` accent hairline pulse only — never blocks restored scroll views.
- **`RouteTransitionProvider.tsx`:** Observes `useLocation()` + `useNavigationType()`, tracks a single cancellable `gsap.timeline` ref (interrupted navigation kills the prior timeline cleanly), mounts `TransitionVeil` with `pointer-events: none` (`z-index: 45`, strictly below modals/lightboxes at `z-index: 60`), and hides completely under `prefers-reduced-motion: reduce` and `@media print`.
- **`useScrollChoreography.ts`:** Shared POP-safe & hash-safe GSAP helper checking `getBoundingClientRect().top > window.innerHeight * 0.94` before setting initial hidden state, guaranteeing zero stuck invisible blocks on Back/Forward or anchor loads, with clean `gsap.matchMedia()` + `gsap.context()` teardown.

---

## 5. Environment-Specific Choreography

- **Threshold (`/`):** Approved 5-beat arrival preserved; `MagneticControl` (`±6px`, fine pointer only) on primary entry actions; scroll-linked `DestinationPortals` slab reveal with accent seams; smooth `GuidedJourney` step body transitions.
- **Systems (`/systems` & `/systems/:slug`):** Multi-beat `SystemsIntro` drafting reveal (replacing full-block `clipPath` wipe); architectural rule draw + staggered exhibition/compiler/capability/foundation reveals; crisp CSS crossfade on capture/topology/filter switches; subtle progressive highlight pass on `SystemsSchematics`; smooth `DepthProse` & `CodeFlow` 12-phase inspector updates; subtle lightbox entrance.
- **Perspectives (`/perspectives`):** Unhurried `Horizon` emergence (Observer stays **100% static, rear-facing, anonymous, non-tracking**); gentle whole-scene atmospheric drift on scroll; POP-safe vertical `clip-path` aperture reveals on `VisualExhibition` plates; POP-safe `Reflections` / `FieldNotes` / `BeyondFrame` entries; smooth `ExhibitionLightbox` open transition.
- **Resume (`/resume`):** Dignified settling emergence (`y: 14 -> 0`, `opacity: 0.72 -> 1`, `0.48s`) on the archival sheet only, skipped on `POP`, zero individual paragraph animation, and 100% disabled in `@media print` and reduced motion.

---

## 6. Accessibility & Performance Guardrails

- Complete `prefers-reduced-motion: reduce` compliance: zero veil sweeps, zero parallax, zero magnetic movement, zero animated scroll jumps, instant state swaps (`--duration-fast: 0ms`, `--duration-base: 0ms`).
- Exclusively GPU-friendly `transform`, `opacity`, and selective simple `inset()` `clip-path` properties; zero full-screen `<canvas>` effects, zero infinite `requestAnimationFrame` loops, zero external font/network requests.
- `ScrollTrigger.refresh()` invoked safely after route changes and font readiness.
- Print stylesheet (`@media print`) strictly hides `TransitionVeil` and disables all sheet entrance styles so the 2-page A4 Resume PDF remains pixel-identical.
