# STAGE D5 — THE RESUME EXPERIENCE: IMPLEMENTATION & VERIFICATION REPORT

**Workspace:** `C:\Users\ADMIN\Desktop\KL\Resume Website Experience` (`main`)
**Route:** `/resume` (local preview: `http://localhost:5173/resume`)
**Status:** Implemented, statically validated, browser-verified across desktop (`1440×900`), tablet (`768×1024`), and mobile (`390×844`), and print-verified as a balanced 2-page A4 PDF. **Awaiting owner visual review and content approval.**

---

## 1. Design Direction — The Editorial Sheet

Rather than creating a fourth dark-mode showcase competing with Threshold, Systems, and Perspectives, `/resume` presents a **typeset archival paper document resting on the obsidian portfolio stage**:

- **Outer stage (screen only):** Near-black tonal recess (`#07080B`) housing a compact utility bar (`← Systems Hall`, `DOCUMENT // 03 — SANITIZED PUBLIC EDITION`, `Print / Save as PDF`), a slim 6-item inline section index (`01 Summary`–`06 Communication & Languages`), and the existing `PersistentNav` (highlighted with the Systems electric-blue rule).
- **Document sheet:** Warm archival paper (`#F6F5F1` on screen, `#FFFFFF` in print), max-width `960px`, subtle `2px` cut-stock radius, soft table shadow on screen, deep charcoal ink (`#14171D` primary, `#2D333F` body, `#505866` muted metadata), `1px`/`2px` hairline rules (`#D4D7DC` / `#1E242E`), and a deepened architectural electric-blue accent (`#006B8F` on screen, `#005D7D` in print) to preserve WCAG AA/AAA text contrast while staying within the portfolio's palette family.
- **Typography:** Uses locally bundled Fontsource faces (`Space Grotesk` for identity & entry titles, `Inter` for summary/body prose, `JetBrains Mono` for section indices, dates, stack metadata, and profile URLs). Zero proficiency bars, percentages, star ratings, rounded card grids, portraits, or decorative animations.

---

## 2. Document Architecture & Order

1. **Masthead & Identity:** `Ruchit Dwara` (`<h1>`), qualified positioning (`Aspiring Cloud Solutions Engineer | Bridging Enterprise Technology & Business`), `B.Tech Computer Science & IT · Expected Nov 2028`, and approved clickable public profile links (`github.com/klh2420090129`, `linkedin.com/in/ruchit-dwara-560210365`).
2. **01 — Profile Summary:** Concise, grounded undergraduate summary focusing on backend engineering, cloud infrastructure foundations, software design, operational problem-solving, and readable documentation.
3. **02 — Education:** Koneru Lakshmaiah Education Foundation (KLH), Hyderabad, India (`B.Tech — Computer Science & Information Technology`, `Expected Nov 2028`, verified coursework) and The Gaudium School, Hyderabad, India (`International Baccalaureate (IB) Diploma Programme`). Zero unverified GPA, grades, or rankings.
4. **03 — Selected Engineering Work:** Framed explicitly as academic, collaborative, and solo project work — **not** paid employment — linking directly to the corresponding `/systems/:slug` dossiers:
   - **Form-To-Flow** (`Collaborative · 3 Contributors`, `K Dheeran, B Deepak, D Ruchit`; role: Backend & Systems Developer)
   - **CodeFlow** (`Solo Repository · 6/6 Commits`, `328` passed pytest checks, `-42.86%` scoped strictly to the Arithmetic Operations preset)
   - **TrustSeal** (`Solo Project · Coursework 24CS3105`, `39` passed pytest checks, `1` warning; simulated `4096-bit` Root CA)
   - **ThreeAddrGen** (`Hackathon Build · PS-06`, `CD Hackathon Team` handle, `65` passed pytest checks; explicit neutral attribution note)
   - Understated closing line noting additional documentation (`Hazardous Cargo`, `LDW & LKA`, `User Story Analyzer`) inside `/systems`.
5. **04 — Technical Capabilities:** Six evidence-qualified categories (`Programming & Languages`, `Backend & APIs`, `Databases & Data`, `Cloud & Infrastructure`, `AI & Data Science`, `Engineering Tools & Practices`) explicitly tagging `Implemented`, `Coursework`, `Used`, `Applied`, and `Certified & Foundational`. `Microsoft Azure AI Fundamentals (AI-900)` is listed under AI & Data Science, with Cloud & Infrastructure strictly noting `Azure cloud ecosystem familiarity (AI-900)` so it is never confused with `AZ-900`.
6. **05 — Verified Certifications:** Reuses `CERTIFICATIONS` directly from [`src/data/systemsData.ts`](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/data/systemsData.ts) (single source of truth matching `/systems`).
7. **06 — Communication & Languages:** Two-column block highlighting technical communication, documentation & research, written/presentation clarity, and cross-functional collaboration alongside exact approved language proficiencies (`Hindi — Native`, `English — C1 / Advanced`, `Telugu — A2 / Elementary`).
8. **Colophon:** Restrained public-edition footer noting direct contact details are omitted pending publication approval and pointing to `/systems`.

---

## 3. Source Reconciliation & Certification Status

- **Source Used:** [`docs/design/RESUME_SOURCE_RECONCILIATION.md`](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/docs/design/RESUME_SOURCE_RECONCILIATION.md) and [`src/data/systemsData.ts`](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/data/systemsData.ts).
- **Private PDF Untouched:** `private/source-material/resume/Resume_Final.pdf` was **never opened, read, copied, inspected, or referenced**. No email, phone number, residential street/PIN, portrait, student roll number, certificate verification ID, or local Windows path appears in code, build output, or print preview.

### Included Certifications (5 Approved Public Baseline)
1. AWS Certified Cloud Practitioner — Amazon Web Services (`Issued September 26, 2026` · `Expires September 26, 2029`)
2. Microsoft Certified: Azure AI Fundamentals (AI-900) — Microsoft (`Earned February 13, 2026`)
3. NVIDIA Fundamentals of Accelerated Data Science — NVIDIA (`Issued February 19, 2026`)
4. Google AI Essentials — Google · Coursera Specialization (5 Courses) (`Completed August 12, 2025`)
5. Getting Started with Git and GitHub — IBM · Coursera (`Completed August 19, 2025`)

### Excluded / Pending Owner Approval
- **Pending Owner Selection (Verified in reconciliation, NOT added automatically):**
  - `AWS Academy Graduate — Cloud Foundations` (Training Badge, March 31, 2026)
  - `Essential Google Cloud Infrastructure: Foundation` (Google Cloud / Coursera, December 9, 2025)
  - `Pinnacle Labs — Web Development Virtual Internship` (June 1 – July 1, 2026, issued July 8, 2026)
- **Excluded (No Certificate Evidence Found):**
  - `Microsoft Certified: Azure Fundamentals (AZ-900)`
  - `KL Social Internship Certificate`
- **Other Items Awaiting Explicit Owner Decision:**
  - Whether to publish a sanitized public contact email on `/resume`
  - Whether to add a redacted/sanitized downloadable PDF artifact later
  - Whether to publish the `7-year US cross-cultural background` note noted in `RESUME_SOURCE_RECONCILIATION.md` §5 (intentionally omitted during D5)
  - Whether to promote any of the three pending credentials above into Section 05

---

## 4. Files Created / Modified

- **Created:** [`src/data/resumeData.ts`](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/data/resumeData.ts) — Typed, sanitized resume dataset importing `CERTIFICATIONS` from `systemsData.ts`.
- **Updated:** [`src/pages/ResumePage.tsx`](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/pages/ResumePage.tsx) — Full Resume Sheet layout, `window.print()` trigger, inline section jump links, and temporary `document.title = 'Ruchit Dwara — Resume'` lifecycle hook (restores previous title on unmount so Save as PDF suggests a clean filename).
- **Updated:** [`src/pages/ResumePage.module.css`](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/pages/ResumePage.module.css) — Editorial paper-on-obsidian styles, responsive breakpoints (`900px`, `768px`, `480px`), `prefers-reduced-motion: reduce`, and `@page` / `@media print` A4 stylesheet.
- **Minimal Targeted Edit:** [`src/components/navigation/PersistentNav.module.css`](file:///c:/Users/ADMIN/Desktop/KL/Resume%20Website%20Experience/src/components/navigation/PersistentNav.module.css) — Added `@media print { .nav { display: none !important; } }` (zero screen changes on any route).

*Threshold, Perspectives, Systems, Motion Lab, `/private/`, and `root_ca_private.pem` were not modified.*

---

## 5. Verification Results

### Static, Build & Hygiene Checks (Post-Final-Edit)
- `npm run lint` (`oxlint`): **`0` warnings, `0` errors** (`51` files, `116` rules).
- `npm run build` (`tsc -b && vite build`): **`0` errors** (`87` modules transformed in `805ms`).
- Privacy/hygiene scan (`dist/assets/*.js`): **`BUNDLE_HYGIENE_HITS=0`** across `__lab/motion`, `Resume_Final`, `root_ca_private`, `Algorand`, `CivicFlow`, `AZ-900`, `KL Social`, `raw-evidence`, `/private/`, `@gmail`, `@klh`, `seven years`.
- Source privacy scan (`resumeData.ts`, `ResumePage.tsx`, `ResumePage.module.css`): **`RESUME_SRC_HITS=0`**.
- Note: Vite continues reporting a single-chunk size warning (`622.13 kB` in `dist/assets/index-fmux_B7G.js`), pre-existing before D5.

### Browser, Responsive & Accessibility Verification (`http://localhost:5173/resume`)
- **Desktop (`1440×900`):** `scrollWidth: 1425 <= 1440` (`0px` horizontal overflow), sheet width `960px` (`height: 3042px` initial run), `h1Count: 1`, `headingCount: 15`, `skippedLevels: []`, `hasImg: 0`, `printBtnH: 44px`, computed colors `rgb(246, 245, 241)` sheet / `rgb(45, 51, 63)` body / `rgb(0, 107, 143)` accent, `B.Tech Computer Science & IT · Expected Nov 2028` cleanly single-line after polish.
- **Tablet (`768×1024`):** `scrollWidth: 753 <= 768`, section nav wraps cleanly across 2 rows with zero clipped labels, stacked masthead and capability rows cleanly readable.
- **Mobile (`390×844`, touch):** `scrollWidth: 390 === 390`, `← Systems Hall` and document metadata stack cleanly with the stray `/` divider hidden, full-width `44px` `Print / Save as PDF` button, wrapped section links (`44px` tap height), crisp readable sheet reflow.
- **Keyboard & Reduced Motion:** Under `prefers-reduced-motion: reduce`, verified `printBtn` receives visible `solid` focus outline and `0s` transition duration, `#certifications` anchor jump aligns to `84px` (`scroll-margin-top`), and `document.title` updates to `Ruchit Dwara — Resume` and restores cleanly to `Ruchit Dwara — Between Systems and Perspectives` on leaving `/resume`.
- **Cross-Route Non-Regression & Runtime Health:** Verified `/` (`sw: 1425`), `/systems` (`sw: 1425`), and `/perspectives` (`sw: 1425`) render identically with restored title; `list_console_messages` (preserved errors/warnings) returned `<no console messages found>`; `list_network_requests` scan returned `NET_ERROR_COUNT=0`.

### Actual Print / Save as PDF Verification (Isolated Headless Chrome)
Rendered with isolated temporary user-data profile (`--headless=new --no-pdf-header-footer --print-to-pdf`, saved strictly in conversation scratch directory outside the repo):
- **Page Count & Balance:** **`2` A4 pages** (`10mm 12mm` margins, `87,400 B`), visually inspected at high resolution:
  - **Page 1:** Side-by-side Masthead (`Ruchit Dwara` + positioning + `Expected Nov 2028` left, `GITHUB` / `LINKEDIN` right), `01 Profile Summary`, `02 Education`, `03 Selected Engineering Work` (`Form-To-Flow`, `CodeFlow`, `TrustSeal` — complete, unsplit).
  - **Page 2:** `ThreeAddrGen` + archive note, `04 Technical Capabilities` (6 ruled rows), `05 Verified Certifications` (all 5 entries together, unsplit), `06 Communication & Languages` (side-by-side), Colophon.
- **Chrome Stripping & Color:** Pure `#FFFFFF` background, zero portfolio nav, zero print button, zero shadows, subtle `#005D7D` index accents preserved.
- **Clickable Hyperlinks Confirmed (`/URI` Annotations in PDF):**
  - `https://github.com/klh2420090129`
  - `https://www.linkedin.com/in/ruchit-dwara-560210365/`
  - Internal links `/systems`, `/systems/form-to-flow`, `/systems/codeflow`, `/systems/trustseal`, `/systems/threeaddrgen` (note: resolve against `http://localhost:5173` during local preview and will resolve automatically to the production origin when deployed).

### Saved Verification Captures (`docs/design/resume-d5-verification/`)
- `01-resume-desktop-top.png` (post-final-edit, `1440×900`)
- `02-resume-desktop-work.png` (`1440×900` — captured before the 3-line `academicStatus` / `AI-900` wording clarification)
- `03-resume-desktop-capabilities-certs.png` (`1440×900` — captured before the `AI-900` line clarification in Capabilities)
- `04-resume-desktop-communication-footer.png` (`1440×900` — unchanged by final micro-edit)
- `05-resume-tablet-768.png` (post-final-edit, `768×1024`)
- `06-resume-mobile-390.png` (post-final-edit, `390×844`)

*(Note: No separate PDF artifact was written into the repository tree; the temporary verification PDF resides exclusively in the agent scratch directory.)*

---

## 6. Remaining Limitations & Git State

- **Git State:** `main...origin/main [ahead 1]`, `STAGED_COUNT=0` (zero commits, pushes, staging, or history rewrites; all D1–D4 work preserved).
- **Known Limitations:**
  - Direct contact info (email / phone) and downloadable standalone PDF remain intentionally absent pending owner approval.
  - Internal `/systems/*` hyperlinks inside the printed PDF point to the current origin (`localhost:5173` when printed locally).
  - Pre-existing single-bundle chunk size notice (`622.13 kB`) remains deferred outside D5 scope.

**Stopped for owner visual review and content approval before proceeding to Global Motion & Transition Architecture.**
