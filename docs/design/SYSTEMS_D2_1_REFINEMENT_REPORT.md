# Stage D2.1 — Systems Architectural Hall: Visual Refinement Report

**Stage:** D2.1 (Visual Hierarchy, Reading Order & Mobile Navigation Discoverability Pass)  
**Date:** 2026-12-17  
**Workspace:** `C:\Users\ADMIN\Desktop\KL\Resume Website Experience`  
**Local Preview:** `http://localhost:5173/systems`  
**Baseline Preserved:** Original Stage D2 captures in `docs/design/systems-d2-verification/` remain untouched (`20` files).  
**Git Status:** Uncommitted working tree preserved (`0` staged commits, `0` pushes, `0` history rewrites).

---

## 1. Refinements Implemented & Rationale

### A. Opening Identity — Balanced Two-Line Desktop Headline
- **Problem in D2 Baseline:** At `1440×900`, `"Building software. Understanding systems."` wrapped the single word `"systems."` onto an isolated third line inside the narrower left column.
- **Refinement (`SystemsIntro.tsx`, `SystemsPage.module.css`):** Widened the asymmetric `.introGrid` proportion slightly from `7fr / 5fr` to `minmax(0, 1.52fr) minmax(0, 1fr)`, tuned `.headline` to `clamp(2rem, 1.35rem + 2.4vw, 3.35rem)` (`53.6px` computed on desktop `1440px`), and wrapped each sentence in `.headlinePhrase` applied only above `1120px` (`display: block; white-space: nowrap`) so desktop renders cleanly across two balanced lines (`655px` wide, `113px` height, `1` line rect per sentence) while tablet (`768px`) and mobile (`390px`) wrap naturally.

### B. Flagship Exhibition (`Form-To-Flow`) — Restrained Hierarchy
- **Problem in D2 Baseline:** The explanatory column on the right stacked long contribution prose, 10 boxed pill badges, and a boxed boundary inset at nearly equal visual weight, pushing the right bay taller than the `16:10` capture bay.
- **Refinement (`FeaturedExhibition.tsx`, `SystemsPage.module.css`):** Elevated project identity and concise role ownership (`Built with K Dheeran and B Deepak...`) cleanly above a typographic dot-delimited stack strip (`.techInlineList`) and a left-hairline `IMPLEMENTED VS. STUBBED BOUNDARIES` disclosure keeping every honesty caveat visible (`1-way .csv/.xlsx/.xls upload`, mocked `0.4` KPI, `stats sent: 0` stub, `smtp.ethereal.email` fallback). Detailed schema, server-action, and API forensics remain preserved in `systemsData.ts` for `/systems/form-to-flow`. Measured column balance on `1440×900`: left bay `564px` vs right bay `546px`.

### C. TrustSeal — Corrected Five-Step Reading Order
- **Problem in D2 Baseline:** CSS `order: -1` placed TrustSeal's visual/topology chrome ahead of its project title and explanation.
- **Refinement (`FeaturedExhibition.tsx`, `SystemsPage.module.css`):** Replaced `.exhibitRowCinematic` (`order: -1`) with `.exhibitRowTrustSeal` flowing identically in DOM and visual sequence:
  1. Project identity & title (`PLATE // 03`, `SOLO VERIFIED`, `TrustSeal`, solo attribution note).
  2. Technical context & inline stack summary.
  3. Live Verification Evidence (`Scenario 01: AUTHENTIC` <-> `Scenario 02: TAMPERED` switcher) on the primary stage beside
  4. Architecture Topology (`SystemsSchematic schematic="trustseal"`) without hiding either view.
  5. Verification boundaries and `Open Case Study (03) ->` footer.

### D. Compiler Workbenches (`CodeFlow` & `ThreeAddrGen`) — Visual Breathing Room
- **Problem in D2 Baseline:** Both workbenches repeated the test count twice in the header (`badgeLabel` + `testMetric`), `CodeFlow`'s four inspector buttons wrapped across two rows, and 12 pill chips repeated stages already visible inside `CodeFlowDiagram`.
- **Refinement (`TechnicalSpotlight.tsx`, `SystemsPage.module.css`):** Simplified header badges to `SOLO VERIFIED` / `HACKATHON BUILD // PS-06` alongside the single verified test count (`328 passed` / `65 passed`), widened the schematic bay slightly (`minmax(0, 1.48fr) minmax(0, 1fr); gap: 1.75rem`), tuned `.instrumentTab` padding so all four `CodeFlow` tabs sit on one crisp row (`cfTabsSingleRow: true`), and condensed `CodeFlow`'s 12 micro-pills into a four-line stage digest (`01–04`, `05–07`, `08–09`, `10–12`) while preserving `ThreeAddrGen`'s branching `03a`/`03b`/`04` comparison and honest mobile overflow caveats (`894 px > 390 px` and `659 px > 390 px`).

### E. Capabilities Ledger — Editorial Ruled Specification Rows
- **Problem in D2 Baseline:** Every capability entry inside `Built / Used / Studied / Certified` rendered as a separate bordered box (`.ledgerRow`), creating repeated rectangle stacks.
- **Refinement (`SystemsPage.module.css`):** Stripped background fills and box borders from `.ledgerRow` (`backgroundColor: rgba(0, 0, 0, 0)`), converting entries into horizontal `1px` hairline-ruled specification rows aligning title left and monospace repository evidence right with expanded vertical breathing room (`padding: 2.15rem 0` per tier).

### F. Mobile Chapter Navigation — Scroll Continuation Edge Fade
- **Problem in D2 Baseline:** The seven-item horizontal sticky bar truncated cleanly at `"04"` on `390×844` without hinting that more chapters exist horizontally.
- **Refinement (`SystemsPage.tsx`, `SystemsPage.module.css`):** Added `.sectionNavFrame` tracking `scrollLeft` bounds (`data-fade-left`, `data-fade-right`) to toggle non-interactive (`pointer-events: none`) obsidian edge gradients paired with a hairline electric-blue directional edge accent when off-screen chapters remain. Active centered labels never sit behind the fade, keyboard `Tab` order stays unchanged, horizontal page overflow stays `0px`, and fade transitions obey `prefers-reduced-motion: reduce`.

---

## 2. Files Modified

- [`src/components/systems/SystemsIntro.tsx`](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/components/systems/SystemsIntro.tsx) — Added responsive `.headlinePhrase` span pairs preserving exact copy.
- [`src/components/systems/FeaturedExhibition.tsx`](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/components/systems/FeaturedExhibition.tsx) — Refined Form-To-Flow spec hierarchy and implemented TrustSeal 5-step architectural order.
- [`src/components/systems/TechnicalSpotlight.tsx`](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/components/systems/TechnicalSpotlight.tsx) — Consolidated compiler headers, condensed CodeFlow 4-group stage digest, and widened schematic focus.
- [`src/pages/SystemsPage.tsx`](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/pages/SystemsPage.tsx) — Added scroll-bound fade detection (`trackFade`) on sticky `.sectionNavFrame`.
- [`src/pages/SystemsPage.module.css`](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/pages/SystemsPage.module.css) — Styled all six refinements (`introGrid`, `flagshipSpecCol`, `exhibitRowTrustSeal`, `compilerBodyGrid`, ruled `ledgerRow`, `sectionNavFrame::before/::after`, and responsive breakpoints).

*(Zero changes to `Threshold`, `Perspectives`, `/__lab/motion`, `PersistentNav`, `systemsData.ts`, `CaseStudyPage.tsx`, `ResumePage.tsx`, or `/private/**`.)*

---

## 3. Verification Summary (After Final Edits)

- **Static & Build:**
  - `npm run lint` (`oxlint`, `43` files, `116` rules): **`0` warnings, `0` errors**.
  - `npm run build` (`tsc -b && vite build`): **`78` modules built cleanly in `787ms`**.
- **Desktop (`1440×900`):** `scrollWidth: 1425 <= 1440` (`0px` horizontal overflow); 2-line balanced `h1` (`53.6px`, `1` line rect per phrase); `Form-To-Flow` left/right heights balanced (`564px / 546px`); `TrustSeal` reading order `header < stage < footer` confirmed top-to-bottom; `CodeFlow` inspector tabs verified single-row (`cfTabsSingleRow: true`); Capabilities `All Tiers -> Certified -> All Tiers` filter verified with transparent ruled rows (`rgba(0, 0, 0, 0)`).
- **Navigation, History & Reduced Motion:** Verified `/systems` (`y: 5920`) -> `/systems/codeflow` -> Browser Back (`restoredScrollY: 5920`) -> Forward (`/systems/codeflow`) -> Back; `prefers-reduced-motion: reduce` rendered `#overview` immediately at `opacity: 1` with all `7` sticky section targets resolved; **`0` console errors / `0` console issues / `0` failed requests**.
- **Tablet (`768×1024`) & Mobile (`390×844`):** Tablet `scrollWidth: 753 <= 768`; Mobile `scrollWidth: 390 === 390` (`secNavTop: 62.59px` cleanly beneath `PersistentNav`); scroll fade transitions verified cleanly from start (`left: false, right: true`) -> middle (`left: true, right: true`) -> end (`left: true, right: false`).
- **Route Non-Regression:** Verified `/`, `/perspectives`, and `/systems/form-to-flow` rendered cleanly (`1440×900`) with `0` console errors and `0px` horizontal overflow.
- **Screenshots Saved:** `13` PNG captures (`01`–`13`) under `docs/design/systems-d2-1-verification/`.

---

## 4. Rejected Alternatives & Remaining Notes

- **Rejected:** Adding left/right arrow `<button>` controls beside the sticky mobile nav strip (avoided extra tap-target clutter; clean gradient/hairline edge fades communicate scrollability naturally), using proficiency bars or condensed skill grids in `#capabilities`, or hiding technical stack/limitation specifics on Form-To-Flow instead of moving deep schema dissection to Stage D3.
- **Remaining Scope Notes:** `/systems/:slug` deep reading-room layouts (`CaseStudyPage.tsx`) remain deferred for Stage D3. On desktop scroll views showing both Flagship capture + TrustSeal simultaneously, no overlapping elements occur; TrustSeal's side-by-side Evidence + Architecture desktop band keeps both Scenario captures and the 3-layer gate schematic scannable without tab switching.

**Next Step:** Inspect `docs/design/systems-d2-1-verification/` or `http://localhost:5173/systems` and confirm Stage D2.1 visual sign-off before proceeding to Stage D3.
