# Creative Direction Audit — Portfolio Experience

**Audit Scope:** Full baseline inspection across `/`, `/systems`, `/systems/form-to-flow`, `/perspectives`, and `/resume` at Desktop (`1440×900`, `DPR 1`) and Mobile (`390×844`, `DPR 2`), synthesized from four specialist reviews (Visual Director, Motion Director, Experience Architect, Technical Auditor) and verified against 27 captured browser screenshots under `docs/design/baseline/`.

---

## 1. Executive Summary & Root Causes

While the portfolio's structural routing, core color palette, and five environmental paintings establish strong DNA, **the current live execution reads like an unfinished template rather than a cohesive cinematic world**. Six root defects explain the gap between intent and live rendering:

1. **Leftover Vite Boilerplate (`src/index.css`) Actively Breaks Layout, Alignment, Scale & Contrast:**
   `src/main.tsx` (`lines 4–5`) imports `src/index.css` *after* `src/styles/tokens.css`. As visually confirmed in `desktop-01-threshold-top.png`, `desktop-04-systems-top.png`, and `desktop-14-perspectives-horizon-top.png`:
   - `#root` hard-clamps width to `1126px` with `border-inline: 1px solid var(--border)`, drawing vertical grey border lines down both sides of the `1440px` canvas, slicing directly through the stone gateway artwork on `/` and boxing in sticky `PersistentNav`.
   - `#root { text-align: center; }` forces centered alignment onto headings and prose inside left-aligned flex/grid containers (e.g., centered `"Between systems and perspectives."` beneath left-aligned `RUCHIT DWARA`, and centered card copy above left-aligned `OPEN CASE STUDY →`).
   - `:root` sets `font: 18px/145% var(--sans)` above `1024px`, inflating all `rem` measurements by `1.125×`.
   - In `prefers-color-scheme: light` browsers, `h1, h2 { color: var(--text-h); }` (`#08060d`) overrides headings lacking explicit CSS Module `color` declarations, risking ~1.03:1 near-black text on `#090A0D`.
2. **Declared Typography Is Never Loaded:**
   `src/styles/tokens.css` (`lines 37–39`) specifies `'Space Grotesk'`, `'Inter'`, and `'JetBrains Mono'`, yet neither `index.html`, `package.json`, nor any stylesheet loads them. All typography silently falls back to `system-ui` (Segoe UI) and OS monospace (`Consolas`).
3. **One Copy-Pasted Motion Across Three Worlds:**
   Despite `gsap@3.15.1` being installed and 13 Motion Lab experiments approved, production runs a single repeated GSAP `clipPath: inset(0% 0% 100% 0%)` wipe on `/`, `/systems`, and `/perspectives`. Everything below the fold and every route switch is a static hard cut.
4. **The "17-Card Epidemic" & Exposed Scaffolding:**
   `/systems` and `/systems/:slug` render nearly every section inside identical `#101217` rounded boxes (`border-radius: 8px`, `1px solid`), while exposing 4 `ASSET PENDING // ...` dashed wireframes, 2 empty `Reflections`/`FieldNotes` boxes, 29/30 `"pending"` `Investigate` case-study cells, disabled `Contact (Pending)` nav text, and a dead-end `/resume` stub.
5. **Artwork Provenance & Asset Inventory:**
   Four of five WebP environmental artworks (`threshold-env-bg.webp`, `observer-horizon.webp`, `exhibition-vertical-02.webp`, `exhibition-stillness-03.webp`) contain visible 4-point Gemini provenance marks (`desktop-01-threshold-top.png`, `desktop-14-perspectives-horizon-top.png`, `desktop-16-perspectives-exhibition-gallery.png`), which are intentionally preserved along with original masters in `Assets/` and PNG derivatives under `public/assets/` pending separate asset auditing.
6. **Navigation & Scroll Restoration Friction:**
   `ScrollRestoration` resets `window.scrollTo(0, 0)` even on Back/Forward (`POP`), `#hash` anchors tuck behind sticky `PersistentNav`, desktop nav lacks an identity anchor, and the mobile `OriginAwareMenu` lacks `inert`/`tabIndex={-1}` when closed and click-outside dismissal.

---

## 2. Baseline Browser Verification & Screenshot Inventory

- **Console Errors:** `0` across all 5 routes on Desktop and Mobile.
- **Browser Issues Notice:** `/systems` logs `[issue] Lazy-loaded images should have explicit dimensions (count: 1)`.
- **Network Requests:** `0` failed requests; all 6 `.webp` assets returned `200`/`304`.
- **Horizontal Overflow:** `0` (`scrollWidth === clientWidth`: `1425px` on scrollable `1440×900` desktop pages, `1440px` on `/resume`, `390px` on `390×844` mobile).

### Captured Baseline Screenshots (`docs/design/baseline/`)

| Route | Desktop (`1440×900`) Captures | Mobile (`390×844`) Captures |
|---|---|---|
| `/` | `desktop-01-threshold-top.png`, `desktop-02-threshold-portals.png`, `desktop-03-threshold-guided-journey.png` | `mobile-01-threshold-top.png`, `mobile-02-threshold-menu-open.png` |
| `/systems` | `desktop-04-systems-top.png`, `desktop-05-systems-form-to-flow.png`, `desktop-06-systems-asymmetric-grid.png`, `desktop-07-systems-compiler-spotlight.png`, `desktop-08-systems-capabilities.png`, `desktop-09-systems-certifications-additional.png` | `mobile-03-systems-top.png`, `mobile-04-systems-form-to-flow.png`, `mobile-05-systems-compiler-spotlight.png` |
| `/systems/form-to-flow` | `desktop-10-case-study-understand-top.png`, `desktop-11-case-study-understand-sections.png`, `desktop-12-case-study-explore-top.png`, `desktop-13-case-study-explore-sections.png` | `mobile-06-case-study-top.png` |
| `/perspectives` | `desktop-14-perspectives-horizon-top.png`, `desktop-15-perspectives-reflections-exhibition.png`, `desktop-16-perspectives-exhibition-gallery.png`, `desktop-17-perspectives-notes-beyond.png` | `mobile-07-perspectives-top.png`, `mobile-08-perspectives-exhibition.png` |
| `/resume` | `desktop-18-resume.png` | `mobile-09-resume.png` |

---

## 3. Route-by-Route Visual, Motion & UX Findings

### A. Threshold (`/`)
- **Works:** Full-bleed stone archway artwork (`threshold-env-bg.webp`) sets the obsidian/crimson/blue-slate atmosphere; `THRESHOLD // 00` editorial naming works well; Guided Journey Escape/focus trap functions properly.
- **Visual & Layout Issues (`desktop-01`, `desktop-02`, `mobile-01`):**
  - Leftover `1126px` `#root` side borders slice vertically across the stone pillars.
  - Because `ThresholdIdentity` sits in a normal vertical flow (`scrollHeight: 1134px`), the `SYSTEMS` and `PERSPECTIVES` cards already appear inside the `900px` opening viewport, making **Explore Freely** (`scrollIntoView`) produce almost no visible scroll travel (`scrollY: 234`).
  - On `390×844` mobile (`mobile-01`), the horizontal left-to-right scrim exposes the bright sunset canyon right behind `"the things that shape my perspective."`, reducing contrast.
  - `DestinationPortals` render as two opaque generic surface cards (`border-radius: 8px`) covering the lower artwork while repeating links already in the top nav.
  - `GuidedJourney` (`desktop-03`) repeats portal copy inside a plain dark box, resets no `step` state on reopen, and traps users on Step `02 / 03` (`Systems`) without an immediate `Enter Systems` action.
- **Motion Issues:** Flat single-block `clipPath` entrance (`useEffect`, causing 1-frame FOUC risk); zero backdrop depth evolution on scroll; identical portal hovers; abrupt modal cut.

### B. Systems (`/systems`)
- **Works:** Headline & accurate positioning copy (`"Building software. Understanding systems."`); clear Solo vs Collaborative attribution badges; `Form-To-Flow` `1440×900` screenshot (`509×318` rendered cleanly at `16:10`).
- **Visual & Layout Issues (`desktop-04` through `desktop-09`, `mobile-03`–`05`):**
  - Every section (`Flagship`, 4 secondary projects, 2 compilers, 3 capability groups, 5 certifications, 2 additional projects = **17 cards**) shares the exact same `#101217` rounded card box.
  - Projects `02`–`05` (`desktop-06`) drop their `stack` arrays entirely and show four `110px`-tall dashed `ASSET PENDING // ...` boxes.
  - Semantic accent collision: `Threshold` maps Crimson to Perspectives and Electric Blue to Systems, yet `/systems` uses Crimson for `COLLABORATIVE` badges and NVIDIA's certification card border without explanation.
  - `CERTIFICATIONS` puts 5 items in a 2-column grid (`desktop-09`), stranding `Git and GitHub Certification` as an orphan card; also displays unverified future dates (`September 26, 2026`, `February 13, 2026`, `February 19, 2026`).
  - `TechnicalSpotlight` (`desktop-07`) renders compiler pipelines as flat unordered chips without directional flow arrows (`→`) or clickable depth.
  - Page ends abruptly after `Additional Selected Work` with no closing bridge to `Perspectives` or `Resume`.
- **Motion Issues:** Zero scroll progression, zero pipeline sequencing, instant `.caseLink` hover underline snap, and zero transition into `/systems/:slug`.

### C. Case Study (`/systems/form-to-flow`)
- **Works:** `Understand` / `Explore` depth switching dynamically updates all 6 sections cleanly (`desktop-10`–`13`); `Form-To-Flow` hero renders cleanly.
- **Visual & UX Issues:**
  - Inline-styled depth buttons (`understand` / `explore` / `investigate`) snap text abruptly without `TapPillGlide`, stack pills, or `roleSummary`.
  - **29 of 30 `Investigate` fields across the 5 projects contain `"pending"` placeholder strings**, making the deepest technical mode less informative than `Understand` or `Explore`.
  - All 6 sections use an identical `2×3` card grid (`desktop-11`, `desktop-13`) instead of an editorial reading hierarchy; no bottom return link or `Prev / Next Case Study` navigation exists.
  - Visiting `/systems/codeflow` or `/systems/threeaddrgen` yields `"Case Study Not Found"`.
  - Sticky nav `backdrop-filter: blur(8px)` bleeds a blue glow from the scrolled screenshot beneath it (`desktop-11`).

### D. Perspectives (`/perspectives`)
- **Works:** `Observer` rear-facing silhouette (`observer-horizon.webp`) establishes the right contemplative mood; distinct 5-chapter outline; `BeyondFrame` gives a calm exit back to `Threshold` and `Systems`.
- **Visual & Layout Issues (`desktop-14`–`17`, `mobile-07`–`08`):**
  - `Observer` in `Horizon` (`desktop-14`) sits inside a constrained `1fr` box with an oval feather (`mask-image`) that cuts off visibly at the top/bottom edges rather than dissolving seamlessly across the environment.
  - `Reflections` (`desktop-15`) and `Field Notes` (`desktop-17`) render huge padded empty boxes (`"Space intentionally left unpopulated."`), meaning 2 of 5 `.sectionNav` tabs jump to empty placeholder containers.
  - `VisualExhibition` (`desktop-16`) wraps finished artwork inside `1px dashed` boxes with `1.5rem` padding, making real art look like upload dropzones. Because `pieceTall` (`3:4`, 5 cols) is taller than `pieceSquare` (`4:3`, 7 cols) and uses `justify-content: space-between`, `Stillness Study` exhibits a ~120px black gap above its title. Clicking a piece only changes its border to red.
  - `observer-horizon.webp`, `exhibition-horizon-01.webp`, and `exhibition-stillness-03.webp` all depict variations of the same alpine aqueduct valley, reducing visual variety across sections.
  - `.sectionNav` is non-sticky, lacks scroll-spy tracking, uses cyan hover inside a crimson world, and sections lack `scroll-margin-top`.

### E. Navigation & `/resume`
- **`PersistentNav` (`desktop-01`, `mobile-02`):** Desktop header lacks an identity anchor; `Contact (Pending)` sits nearly invisible in both desktop and mobile menus; `.mobileMenu` uses `role="menu"` without `role="menuitem"`, keeps closed links in Tab order (`aria-hidden` without `inert`/`tabIndex={-1}`), lacks outside-click close, and measures `getBoundingClientRect()` on a pre-scaled `0.85` container.
- **`/resume` (`desktop-18`, `mobile-09`):** Dead-end stub with one `"Return to Threshold"` link despite `GuidedJourney` stating Systems provides resume access.

---

## 4. Technical & Asset Constraints Summary

1. **CSS Cascade Fix First:** Removing Vite's `src/index.css` import and moving clean dark-mode `:root` / `#root` rules + `@media (prefers-reduced-motion: reduce)` repair into `src/styles/tokens.css` unblocks every full-bleed layout and contrast issue simultaneously.
2. **Real Font Delivery:** Bundle `@fontsource/space-grotesk`, `@fontsource/inter`, and `@fontsource/jetbrains-mono` locally so `--font-display`, `--font-sans`, and `--font-mono` resolve deterministically without external font dependencies.
3. **Asset Provenance & Gap Inventory:**
   - Retain original masters in `Assets/`, visible provenance marks on the environmental WebPs, and PNG derivatives under `public/assets/` until audited separately.
   - **Still Missing Authentic Materials:** Genuine screenshots/architecture diagrams for Featured Projects `02`–`05` (additional `Form-To-Flow` screens `11-check-in-scanner.png` and `12-attendee-import.png` already exist in `docs/visual-assets/screenshots/form-to-flow/`), official AWS/Azure/NVIDIA credential badges, real authored `Investigate` notes, real `Reflections`/`FieldNotes` (if desired), real Resume PDF/content, real Contact destination, and confirmation of 2026 certification dates.
4. **Motion Lab Preserved:** Verified `src/lab/motion/*` (`/__lab/motion`) is cleanly isolated via `import.meta.env.DEV` and excluded from `dist/`. Do not expand the Motion Lab further.
