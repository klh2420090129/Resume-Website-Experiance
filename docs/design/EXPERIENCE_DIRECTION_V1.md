# Experience Direction v1 — Portfolio Architecture & Design Blueprint

**Status:** Proposed v1 — Awaiting Owner Approval (Planning Specification — No Creative Redesign Applied Yet)  
**Scope:** Threshold (`/`), Systems (`/systems`, `/systems/:slug`), Perspectives (`/perspectives`), Global Navigation, and `/resume`.

---

## 1. Master Art Direction

### 1.1 Palette & Semantic Surface Discipline
All three environments share one continuous **Obsidian World** while using accent hue and surface geometry to distinguish function:

| Token | Hex / Value | Role & Strict Semantic Assignment |
|---|---|---|
| `--bg-obsidian` | `#090A0D` | Primary void canvas across all environments |
| `--bg-recessed` | `#060709` | Recessed schematic planes, diagram backgrounds, and exhibition mats |
| `--bg-surface` | `#101217` | Architectural structural slabs and primary content panels |
| `--bg-elevated` | `#171A21` | Interactive focus, active tabs, and raised frames |
| `--text-primary` | `#DCE1E8` | Silver-ivory display headings and primary body ink |
| `--text-silver` | `#B4BCC8` | Secondary lead copy, section metadata, and navigation |
| `--text-secondary` | `#8A93A2` | Supporting descriptions and annotations |
| `--text-muted` | `#565E6D` | Index codes (`01 //`), structural hairlines, and non-focal labels |
| `--accent-electric` | `#00B8E6` | **Systems / Technical Precision / Solo Engineering** (routes, compiler flows, active technical state) |
| `--accent-crimson` | `#C62836` | **Perspectives / Human Presence / Threshold Choice** (contemplative focal edges, editorial accent, Guided Journey) |
| `--hairline-subtle` | `rgba(220, 225, 232, 0.09)` | Primary architectural divider replacing heavy card borders |

### 1.2 Typography & Hierarchy
Load **Space Grotesk** (`500`, `600`), **Inter** (`400`, `500`), and **JetBrains Mono** (`400`, `500`) explicitly so the typographic system renders identically across OSes:
- **Display (`--font-display`):** `Space Grotesk`, tight tracking (`-0.03em` to `-0.035em`), crisp geometric authority, left-aligned in all editorial layouts.
- **Reading Prose (`--font-sans`):** `Inter`, `1rem` (`16px` base), `line-height: 1.65`, constrained to `56ch–68ch` reading columns.
- **Technical Metadata (`--font-mono`):** `JetBrains Mono`, `0.72rem–0.78rem`, uppercase tracking (`0.1em–0.16em`) for index codes, pipeline nodes, and plate specifications.

### 1.3 Compositional Anti-Card Rules
1. **Kill the Generic Box Habit:** Never stack rounded `#101217` cards across consecutive sections. Alternate **full-bleed environmental stages**, **recessed `#060709` diagram canvases**, **flush hairline-divided ledgers (`border-radius: 0`)**, and **clean typographic columns**.
2. **Never Expose Unfinished Scaffolding to Visitors:** Remove `Contact (Pending)` from nav, remove dashed `ASSET PENDING` frames, hide empty `Reflections`/`FieldNotes` from live nav until authored, and never display `"pending"` text inside `Investigate` tabs.

---

## 2. Distinct Environmental Identities

### 2.1 THRESHOLD (`/`) — *The Stone Gate*
- **Emotional Intent:** Arrival before commitment—quiet expanse, architectural scale, and deliberate choice between two paths without dashboard clutter.
- **Desktop Composition (`1440×900`):**
  - **First-Fold Hero (`min-height: calc(100svh - 56px)`):** `threshold-env-bg.webp` spans the hero container (`position: relative`, **not** `position: fixed`), keeping the glowing right-hand stone archway unobstructed. A two-axis gradient scrim anchors deep `#090A0D` behind the left `52%` column (`max-width: 620px`) and dissolves smoothly into `#090A0D` at the bottom edge so portals never sit atop busy rock textures.
  - **Identity & Opening:** `RUCHIT DWARA —— THRESHOLD // 00` sits integrated above `"Between systems / and perspectives."`, supporting copy, and **Guided Journey** + **Explore Freely** CTAs.
  - **Architectural Portals (`#destinations` below the fold):** Replace the twin rounded cards with **two flush full-width architectural slabs** split by a central `1px` hairline (`border-radius: 0`, top accent rule):
    - **01 // SYSTEMS** (Left): Subtle `24px` blueprint dot-grid backdrop, `--accent-electric` hover sweep, factual scope line (`5 Case Studies · 2 Compilers · Cloud Foundations`).
    - **02 // PERSPECTIVES** (Right): Subdued horizontal dusk vignette slice (`exhibition-horizon-01.webp` at low opacity), `--accent-crimson` edge warmth, factual scope line (`Horizon · Visual Exhibition`).
- **Mobile Composition (`390×844`):** Stack a top-darkened vertical scrim (`linear-gradient(180deg, rgba(9,10,13,0.92) 0%, rgba(9,10,13,0.78) 55%, #090A0D 100%)`) so body text never crosses bright canyon sky; stack the two portal slabs cleanly with `>= 48px` tap areas.
- **Signature Moment:** Staged typographic arrival (`identityRule` draws left-to-right → masked two-line headline rise) paired with subtle scroll parallax (`-3%` vertical drift + scrim deepening) toward the portals; lightweight **Guided Journey** orientation with direct exit links on *both* Step 2 (`Systems`) and Step 3 (`Perspectives`).

### 2.2 SYSTEMS (`/systems` & `/systems/:slug`) — *The Architectural Engineering Hall*
- **Emotional Intent:** Precision, systems rigor, and transparent engineering attribution—a technical bureau dossier rather than a SaaS gallery.
- **Color Discipline:** Strictly **Electric Blue (`#00B8E6`)** and silver/slate ink. Differentiate `SOLO` (solid electric-cyan border) vs `COLLABORATIVE` (silver/slate double-rule pill) without borrowing Perspectives' crimson.
- **Layout Rhythm Across Sections (Eliminating the 17-Card Grid):**
  1. **Systems Intro:** Asymmetric `1.2fr / 0.8fr` editorial split over a faint hairline coordinate rule (`1px`), establishing honest undergraduate positioning.
  2. **Featured Exhibition (`01` Flagship + `02`–`05` Asymmetric):**
     - **01 Flagship (`Form-To-Flow`):** Large `60% / 40%` split placing `form-to-flow-hero.webp` inside an instrumented dark browser frame (`app://form-to-flow` title bar + deep elevation shadow).
     - **02–05 Secondary Projects:** Maintain the `7/5` + `5/7` asymmetrical rhythm, **render `project.stack` pills on every project**, and replace dashed `ASSET PENDING` boxes with clean monochrome recessed `#060709` SVG architectural/telemetry schematics (routing constraint graph for *Freight*, API/persistence boundary diagram for *Appointment*, multi-channel telemetry pulse for *Monitoring*, and seal/verify flow for *TrustSeal*) until live product screenshots are captured.
  3. **Technical Spotlight (`CodeFlow` & `ThreeAddrGen`):** Place both solo compilers side-by-side over a recessed `#060709` blueprint plate with connected `→` pipeline stages and a crimson-slate feedback loop illustrating `ThreeAddrGen`'s backpatching. Support dedicated case-study routes (`/systems/codeflow`, `/systems/threeaddrgen`) or inline architectural expansion.
  4. **Technical Capabilities:** Strip all 3 card wrappers; render a crisp **3-column hairline ledger** (`border-top: 1px solid var(--border-strong)` + vertical `1px` dividers).
  5. **Professional Foundation (Certifications):** Replace the 5-card orphan grid with a **2-tier layout**: Row 1 (`3-column` featured strip for **AWS Certified Cloud Practitioner**, **Microsoft Azure AI-900**, and **NVIDIA Accelerated Data Science**); Row 2 (`2-column` compact hairline rows for **Google AI Essentials** and **Git & GitHub**). *(Owner to confirm 2026 dates.)*
  6. **Closing Environment Bridge:** Mirror `BeyondFrame` at the base of `/systems` with direct transition links to **Threshold**, **Perspectives**, and **Resume**.
- **Case Study Reading Room (`/systems/:slug`):**
  - Dedicated `CaseStudyPage.module.css` (`3 / 9` column layout on desktop): sticky left metadata rail (`Index`, `Collaboration`, `Role Summary`, `Stack`, `6-Section Index`, `Prev / Next Case Study`, `Back to Systems`) + `66ch` prose column on the right separated by `1px` rules (no boxed grid cards).
  - Multi-screen gallery strip on `Form-To-Flow` promoting authentic `11-check-in-scanner.png` and `12-attendee-import.png` captures alongside `01-homepage`.
  - GPU-refactored **`TapPillGlide`** (`Understand | Explore | Investigate`), displaying only depth tabs backed by real authored content (never exposing `"pending"` stub text).
- **Signature Moment:** **`TapPillGlide`** layered resolution switching + sequential left-to-right **Compiler Pipeline illumination** + optional **`LiquidCursorReveal`** on `Form-To-Flow` *only if* paired with a genuine backend/workflow architecture overlay.

### 2.3 PERSPECTIVES (`/perspectives`) — *The Contemplative Exhibition*
- **Emotional Intent:** Stillness, mystery, and unhurried visual presence—an exhibition gallery rather than a personal bio page.
- **Observer Visual Discipline:**
  - `<Observer />` remains **100% static, non-tracking, and non-interactive** (no cursor following, no parallax wiggle, no hover zoom).
  - Remove the oval sticker mask. Set `Horizon` as a `42% / 58%` asymmetrical composition where `observer-horizon.webp` bleeds off the right viewport edge and dissolves gently into `#090A0D` along its left and bottom edges via linear-intersect CSS masks.
- **Curated Chapter Sequencing (Zero Empty Boxes):**
  - Keep `REFLECTIONS = []` and `FIELD_NOTES = []` intact in `src/data/perspectivesData.ts` so Ruchit can populate authentic writing anytime, **but omit unpopulated sections from the visible page and `.sectionNav`** (renumbering visible chapters cleanly: `01 Horizon`, `02 Exhibition`, `03 Beyond`) until real content exists.
  - Convert `.sectionNav` into a sticky translucent sub-bar (`top: 56px`) with `IntersectionObserver` scroll-spy and a crimson **`TapPillGlide`** indicator; apply `scroll-margin-top: 120px` to all anchors.
- **Visual Exhibition (`03`):**
  - Remove `1px dashed` dropzone borders and `1.5rem` internal padding. Present `Horizon Study I` (`21:9`), `Vertical Fragment` (`3:4`), and `Stillness Study` (`4:3`) flush inside crisp `1px solid rgba(220,225,232,0.12)` dark gallery frames with quiet lower plate labels (`PLATE 01 — HORIZON STUDY I [21:9]`).
  - Fix the `pieceTall` vs `pieceSquare` height mismatch by locking row alignment cleanly (`align-items: start` + `margin-top: auto` on caption, or `12` / `6+6` balanced grid proportions on desktop and `max-height: 68svh` on mobile/tablet).
  - Clicking/activating any plate opens a **Full-Bleed Inspection Lightbox** (Escape/Arrow keys, backdrop blur, plate proportion/title) rather than merely changing a border color.
- **Signature Moment:** **Earned Stillness**—an understated luminance settle on the Horizon silhouette surrounded by generous negative space, transitioning into quiet lightbox contemplation in the Exhibition.

### 2.4 Global Navigation & `/resume`
- **Desktop `PersistentNav`:** Add a compact left identity mark (`R. DWARA` → `/`), remove `Contact (Pending)` until a real destination is provided, and tint the active bottom indicator by environment (`#00B8E6` on `/systems*`, `#C62836` on `/perspectives`, `#DCE1E8` on `/`).
- **Mobile `OriginAwareMenu`:** Fix `inert` / `tabIndex={-1}` when closed, add click-outside dismissal, calculate `transformOrigin` from unscaled menu geometry, highlight the active route, and restore focus to trigger only on `Escape`/toggle close.
- **Scroll Restoration:** Inspect `useNavigationType()` so Back/Forward (`POP`) preserves scroll position when returning from `/systems/:slug` to `/systems`, while `PUSH` transitions coordinate cleanly with route reveals.
- **`/resume`:** Replace the placeholder stub with a clean two-column **Document Sheet + Control Rail** view summarizing verified education/skills/projects/certifications from `systemsData.ts` alongside a future `Download PDF` / `Print` action (`ButtonToProgress` only once a real PDF asset exists).

---

## 3. Motion Language Specification

| Motion State | Core Purpose | Applied Techniques & Strict Guardrails |
|---|---|---|
| **STILLNESS** | Preserve authority, contrast, and contemplation | `<Observer />` settles once via slow opacity fade (`1.0s`, `power2.out`) and never moves thereafter. Zero continuous background/particle/glow animations anywhere on the site. |
| **EVOLUTION** | Connect scrolling and inspection to meaning | Masked line-by-line hero typography (`useLayoutEffect` + `gsap.context`), subtle `Threshold` backdrop depth shift (`translate3d` `-3%`), GPU `TapPillGlide` (`transform` only) for `CaseStudyPage` depth & sticky `Perspectives` nav, sequential compiler pipeline illumination, and `±2.5°` ref-driven `VelocityTilt` on flagship exhibition frame only. |
| **TRANSFORMATION** | Signal crossing between distinct environments | Coordinated `View Transitions API` (`document.startViewTransition` with GSAP cross-veil fallback) across `/` ↔ `/systems` ↔ `/perspectives` ↔ `/systems/:slug`; aperture `ClipPathReveal` scoped strictly to media plates (not headings); smooth modal + step transitions on `GuidedJourney`; inspection lightbox on `VisualExhibition`. |

**Non-Negotiable Engineering Guardrails:**
- Centralize `usePrefersReducedMotion()` and `gsap.matchMedia()` so OS toggles apply dynamically and disable all transforms/scroll parallax/transitions cleanly.
- Never use `PageFlythrough3D`, `CylinderCarousel`, `ParticleDisintegration`, or `ObjectClickMomentum` in production; keep the Motion Lab strictly frozen under dev-only `/__lab/motion`.
- Refactor all `pointermove`/`scroll` motion from React `setState` to CSS custom properties / `gsap.quickTo` and GPU-composited `transform`/`opacity` only.

---

## 4. Prioritized Production Sequence

1. **Stage A — Foundation Cleanup & Typography (P0):** Remove Vite `src/index.css` import & starter overrides, repair `tokens.css` reduced-motion rules, load `Space Grotesk` / `Inter` / `JetBrains Mono`, retain PNG assets until audited separately, remove `Contact (Pending)`, fix `PersistentNav` mobile focus/`inert` & `ScrollRestoration` `POP` behavior.
2. **Stage B — Asset & Content Hygiene (P0/P1):** Retain visible artwork provenance marks and original masters in `Assets/`, audit PNG assets separately before any pruning, promote `11-check-in-scanner.png` & `12-attendee-import.png` for `Form-To-Flow`, confirm 2026 certification dates + `/resume` asset with owner, hide unpopulated `Reflections`/`FieldNotes` and `"pending"` `Investigate` tabs from live visitor UI.
3. **Stage C — Threshold & Perspectives Redesign (P1):** Implement `100svh` Threshold hero + two-axis scrim + flush architectural portal slabs + upgraded `GuidedJourney`; implement asymmetrical edge-dissolved `Horizon`, sticky crimson `TapPillGlide` sub-nav, matte-less `VisualExhibition` + Lightbox.
4. **Stage D — Systems & Case Study Transformation (P1/P2):** Replace the 17-card monotony with instrumented flagship frame, monochrome SVG schematics for projects `02`–`05`, sequential compiler pipeline spotlight, 3-column capability ledger, 2-tier certification layout, dedicated `CaseStudyPage` reading room with GPU `TapPillGlide`, and `/resume` sheet view.
5. **Stage E — Motion Polish & Browser Sign-Off (P2):** Apply environment-specific `useLayoutEffect` entrances, `View Transitions` route continuity, `prefers-reduced-motion` verification, and final `1440×900` / `768×1024` / `390×844` visual QA.
