# Stage D0 — Systems Experience Direction v1 (`The Architectural Engineering Hall`)

**Status:** Stage D0 Creative & Technical Architecture Specification — Awaiting Owner Review & Approval  
**Scope:** `/systems`, `/systems/:slug` (Featured + Compilers), sticky sub-navigation, `PersistentNav` & `ScrollRestoration` continuity fixes, and `/resume` visual alignment preview.  
**Reference Quality Benchmarks:** Threshold (`/`) *The Stone Gate* (`docs/design/threshold-implementation/`) and Perspectives (`/perspectives`) *The Contemplative Exhibition* (`docs/design/perspectives-implementation/`, `docs/design/perspectives-final-verification/`).

---

## 1. Master Art Direction: "The Architectural Engineering Hall"

### 1.1 Identity Distinction Across the Portfolio
All three environments share one continuous `#090A0D` Obsidian canvas and bundled `Space Grotesk` / `Inter` / `JetBrains Mono` typography, while expressing fundamentally different visual metaphors:

- **Threshold (`/`) — *The Stone Gate*:** Environmental stone painting, atmospheric scrims, and monumental arrival choice.
- **Perspectives (`/perspectives`) — *The Contemplative Exhibition*:** Stillness, rear-facing Observer silhouette, crimson editorial rules, and contemplative reading spreads.
- **Systems (`/systems`, `/systems/:slug`, `/resume`) — *The Architectural Engineering Hall*:** A technical research bureau and engineered dossier hall where real software interfaces, SVG architectural topologies, directional compiler pipelines, and verifiable capability ledgers are mounted with blueprint discipline.

### 1.2 Palette, Surface Triad & Contrast Upgrades
Strictly separate **Systems** (`#00B8E6` electric blue + cool silver/slate) from **Perspectives** (`#C62836` crimson). **Zero crimson badges, borders, or nav underlines inside Systems.**

| Token / Element | Value | Strict Visual & Accessibility Role |
|---|---|---|
| `--bg-obsidian` | `#090A0D` | Primary ground & generous negative-space cadence between sections. |
| `--bg-recessed` | `#060709` | Recessed schematic canvases (`02`–`05`), dual compiler workbench, depth track, `/resume` drafting mat (`1px solid rgba(220,225,232,0.09)`). |
| `--bg-surface` | `#101217` | Reserved exclusively for the elevated **Flagship Bay (`01`)**, active depth tabs, and the **`/resume` document sheet**. Never repeated across 17 cards. |
| `--accent-electric` | `#00B8E6` | Selective technical precision: `2px` leading datum rules, indices (`01 //`), `SOLO` indicator, active compiler trace path, `:focus-visible` `2px` perimeters, and active Systems nav indicator. |
| `--text-muted` *(Upgrade)* | **`#7D8696`** | Replaces inaccessible `#565E6D` (`2.87:1`–`3.03:1`) to achieve **`>= 4.74:1`–`5.49:1` WCAG AA** across all 4 dark surfaces. |
| `COLLABORATIVE` Badge | Silver double-rule badge (`rgba(180,188,200,0.38)` border, `0 0 0 1px rgba(180,188,200,0.10)`, `#DCE1E8` ink) | **`~11.8:1` AAA contrast** while eliminating crimson semantic collision with Perspectives. |
| Border Radius Rule | `0px` on structural bays, ledgers, and matrices; `2px–4px` on micro-controls | Eliminates all `8px` rounded card chrome and glowing cyan borders. |

---

## 2. Global Navigation & Continuity Fixes Required for Systems

1. **`PersistentNav.tsx` & `PersistentNav.module.css`:**
   - Add compact desktop identity link (`R. DWARA` → `/`, matching mobile balance).
   - Remove `Contact (Pending)` from both desktop nav and mobile drawer (until an approved public contact destination is supplied).
   - Route-aware active underline token (`--nav-accent`): `--accent-electric` (`#00B8E6`) on `/systems`, `/systems/*`, and `/resume`; `--accent-crimson` (`#C62836`) on `/perspectives`; `--text-primary` (`#DCE1E8`) on `/`.
   - Strengthen sticky nav backdrop to `rgba(9, 10, 13, 0.94)` + `blur(12px)` so bright screenshots scrolling beneath never bleed blue glow through the header.
   - Fix closed mobile drawer accessibility: set `inert={!menuOpen}`, `aria-controls="mobile-nav-menu"`, reconcile `role="menu"`/`role="menuitem"` or use semantic disclosure links with `>= 44px` height, highlight active mobile route, add outside-click dismissal, and restore `2px solid var(--accent-electric)` `:focus-visible` perimeters on `.external`, `.link`, `.caseLink`, and `.mobileItem`.
2. **`ScrollRestoration.tsx` (POP Scroll Preservation):**
   - Track per-`location.key` scroll coordinates (`sessionStorage` + passive listener) and inspect `useNavigationType()`.
   - When returning (`POP`) from `/systems/:slug` to `/systems`, restore the exact saved scroll position (and immediately ensure scrolled reveal targets render at `opacity: 1`). Pass `{ fromSystems: true }` state on case-study links so in-page `"← Back to Systems"` triggers `navigate(-1)` cleanly when coming from the hall.
3. **Sticky Systems Chapter Sub-Nav (Desktop & Mobile Parity with Perspectives):**
   - Position directly below `PersistentNav` (`top: 58px` desktop, `top: 63px` mobile, `scroll-margin-top: 120px` on chapter sections):
     `01 Overview` (`#overview`) · `02 Featured` (`#featured`) · `03 Compilers` (`#compilers`) · `04 Capabilities` (`#capabilities`) · `05 Foundations` (`#foundations`).
   - Deterministic `getBoundingClientRect().top <= 180` scrollspy with `#00B8E6` GPU `TapPillGlide` underline (`transform: translate3d(...) scaleX(...)`).
   - **Proactive Mobile Improvement:** Apply `padding: 0 2.5rem 0 1.25rem` on `.sectionNavTrack` below `520px` + `inline: 'center'` so even the terminal item (`05 Foundations`) clears the right fade mask completely.

---

## 3. Section-by-Section Creative Direction (`/systems`)

### 3.1 Systems Opening & Professional Identity (`#overview`)
- **Purpose:** Frame honest CS undergraduate trajectory immediately without grandiose titles, while pulling the Flagship exhibition into visual reach on the opening viewport.
- **Positioning Alignment (`Stage D0.1`):** Preserve `"Building software.\nUnderstanding systems."` as the primary Systems `<h1>` rather than replacing it. The private resume subtitle (`"Aspiring Cloud Solutions Engineer | Bridging Enterprise Technology & Business"`) is confirmed as complementary applied-direction copy (strictly non-senior) and queued for owner approval either as a concise secondary descriptor under `#overview` or on `/resume`.
- **Desktop (`1440×900`):** Subtle `24px` blueprint dot-grid in upper-right quadrant (`mask-image: radial-gradient(...)`, `opacity: 0.35`), echoing Threshold's Systems slab. Borderless `12-column` split (`padding-bottom: 2rem`, `border-bottom: 1px solid var(--border-subtle)`): Left `7 cols` (`2px × 40px` electric-blue tick + `ENVIRONMENT // 01 — SYSTEMS`, `<h1>` `"Building software.\nUnderstanding systems."` at `clamp(2.4rem, 4.8vw, 3.85rem)`); Right `5 cols` (`1px` vertical divider, `"Computer Science undergraduate..."` copy `#B4BCC8`, `max-width: 44ch`, mono `FOCUS: BACKEND · CLOUD · COMPILERS · SECURITY` + subtle quick jump to `/resume`).
- **Tablet (`768×1024`):** Keeps `1.15fr / 0.85fr` 2-column split (`~260px` tall) so Flagship begins above the fold.
- **Mobile (`390×844`):** Tight single-column stack (`h1` ~`2.25rem`, generous breathing room) above sticky chapter sub-nav.

### 3.2 Flagship Exhibition — Form-To-Flow (`#featured`, `01 // FLAGSHIP`)
- **Purpose:** Give `Form-To-Flow` unmistakable visual dominance over `02`–`05` while accurately crediting collaborative 3-person authorship (`D Ruchit`, `K Dheeran`, `B Deepak`) and fixing its factual stack (`Next.js 16`, `React 19`, `TypeScript`, `PostgreSQL`, `Prisma 7`, `NextAuth v5`, `Sharp`, `QRCode`, `Nodemailer`, `XLSX` — zero Express!).
- **Desktop (`1440×900`):** Elevated `#101217` → `#060709` flush exhibition bay (`border-radius: 0`, `border: 1px solid var(--border-strong)`, top `2px` `#00B8E6` `18%` datum rule):
  - **Left (`42%`):** `01 // FLAGSHIP` + silver double-rule `COLLABORATIVE` badge, title, tagline, concise role contribution summary, verified 9-item stack strip (`2px` flat chips), and primary `#00B8E6` `OPEN CASE STUDY →` link.
  - **Right (`58%`):** **Instrumented Browser Viewport Frame** (`#060709` well, `border: 1px solid rgba(220,225,232,0.14)`, `26px` chrome bar reading `SYS.01 // FORM-TO-FLOW` / `NEXT.JS 16 · PRISMA · QR CHECK-IN`) framing `form-to-flow-hero.webp` at true `16:10` (`loading="eager"`, `fetchPriority="high"`, explicit `width={1440} height={900}` + CSS `aspect-ratio: 16 / 10`). Framing removes visual competition with `/systems` hero copy and eliminates Chrome DevTools lazy-image issues.
- **Tablet (`768×1024`):** Two-tier bay (`1fr`): concise title/badge header above full-width `16:10` instrumented frame, followed by contribution & verified stack strip.
- **Mobile (`390×844`):** Full-width top/bottom hairline bay (`padding: 1.5rem 0` without restrictive side card box margins): title → crisp `16:10` instrumented screenshot near screen top → contribution → stack → `44px` `OPEN CASE STUDY →` bar.

### 3.3 Four Secondary Exhibitions (`02`–`05`)
- **Purpose:** Break 17-card monotony, restore missing verified `stack` arrays, and eliminate all 4 `ASSET PENDING` placeholders using honest, recessed `#060709` SVG system topologies. Every project preserves accurate solo/collaborative boundaries and explicit scope limitations.
- **Desktop (`1440×900`):** Hairline-divided `12-column` architectural matrix (`border: 1px solid var(--border-subtle)`, `border-radius: 0`, shared `1px` interior grid rules, obsidian background — visually subordinate to Flagship):
  - **Row 1 (`7 cols` / `5 cols`):**
    - **`02 // SOLO` — Hazardous Cargo Freight Planning Platform** *(Horizontal `52% / 48%` internal split)*: Copy/stack (`Java 21`, `Spring Boot`, `Gateway/Eureka`, `Kafka`, `OR-Tools CP-SAT`, `MySQL/H2`, `React/TS`) left | Recessed `#060709` SVG **Async Optimization & Validator Pipeline** right (`Spring Gateway + Eureka/JWT` —*(Kafka)*→ `OR-Tools 3-Stage CP-SAT` → `Java Geometry/Support/Hazmat Validator`; explicit scope bar: *Single-compartment · Static floor-support · Non-certified*).
    - **`03 // COLLABORATIVE` — Faculty–Student Appointment Management System** *(Vertical bay)*: Explicitly surfaces `LocalStorage (client appointmentService.js)` vs `Express + MongoDB + Google OAuth/JWT` backend separation in default view + recessed **Split-Boundary SVG Schematic** (`PERSISTENCE BOUNDARY // NOT WIRED END-TO-END`) + stack pills.
  - **Row 2 (`5 cols` / `7 cols`):**
    - **`04 // SOLO` — Unified Infrastructure Monitoring Dashboard** *(Vertical bay)*: Explicitly notes *Simulated Telemetry & Heuristic Forecasting* + stack (`React`, `TS`, `Tailwind`, `Recharts`, `Node/Express`, `Socket.IO`, `MongoDB Atlas / In-Memory`, `Docker`) + SVG **Telemetry & Fallback Bus Schematic**.
    - **`05 // SOLO` — TrustSeal** *(Horizontal `52% / 48%` split)*: Explicitly notes *Simulated 4096-bit Root CA / Not Certified PKI* + stack (`Python`, `FastAPI`, `PyCA cryptography`, `SQLAlchemy`, `SQLite`, `React`, `TS`) + SVG **3-Layer Cryptographic Trust Schematic** (`SHA-512` + `RSA-PSS` + `X.509 v3 Root CA -> SQLite Audit Export`).
- **Tablet (`768×1024`):** Clean symmetric **`2×2` hairline grid (`repeat(2, 1fr)`)** (`~340px` cols) with uniform schematic height (`140px`) and bottom-aligned `OPEN CASE STUDY →` links.
- **Mobile (`390×844`):** Single-column flush hairline-separated ledger rows (`border-top: 1px solid var(--border-subtle)`), keeping stacked `128px` SVG schematics cleanly scalable (`viewBox` responsive) with `44px` tap links.

### 3.4 Technical Spotlight — Compiler Design (`#compilers`: `CodeFlow` & `ThreeAddrGen`)
- **Purpose:** Showcase solo systems-language engineering inside **one unified `#060709` recessed blueprint workbench** (`border-top`/`bottom: 1px solid var(--border-strong)`, faint `24px` blueprint coordinates), interactive phase exploration, and working `/systems/codeflow` & `/systems/threeaddrgen` links.
- **Desktop (`1440×900`):** Two equal columns split by `1px` center vertical datum rule (`padding: 2.25rem 2.5rem`):
  - **Left — `CodeFlow` (`Solo · Python + Flask/JS IDE`):** Clarifies MiniLang core + optional multi-language frontend adapters (`Python`, `C`, `JS`, `Java`, `C++`), replacing generic 7 chips with an interactive **2-Tier 12-Phase Connected SVG/Step Trace**:
    `[01 Lexer → 02 LL(1) Parser → 03 Typed AST → 04 Semantic & Symbol Table → 05 TAC IR → 06 Basic Blocks]`
    `→ [07 CFG Graph (jump/T/F) → 08 Optimizer (Prop/Fold/DCE) → 09 Opt Trace → 10 Stack Bytecode → 11 Custom Stack VM → 12 Execution Trace]`.
    Includes lightweight interactive toggle (`12-Phase Pipeline` | `Optimizer / CFG Trace` showing `let x=10; let y=20; let z=x+y*2;` TAC reduction) + `Inspect Compiler Dossier →` (`/systems/codeflow`).
  - **Right — `ThreeAddrGen` (`Solo · Python 3.12 Stdlib + Vanilla Web Lab`):** Replaces linear chips with a **Branching + Feedback Loop Schematic**:
    `01 Lexer → 02 Parser & AST` branching simultaneously into `03a Postfix Generator (RPN)` and `03b SDT Annotator (synthesized E.addr/E.type + inherited scope_level)` before converging into `04 TAC Quadruples & Backpatching Engine`, accented by a sleek `#4DD2F4` **curved SVG feedback arc** (`makelist → merge → backpatch` for short-circuit booleans & control flow) + sample snippet selector (`If-Else` | `While` | `Boolean &&/||`) + `Inspect Compiler Dossier →` (`/systems/threeaddrgen`).
- **Tablet (`768×1024`):** Stacks the two compiler bays cleanly full-width (`1fr`) inside `#060709` with `1px` divider so horizontal 6-node SVG pipelines retain full clarity across `~680px`.
- **Mobile (`390×844`):** Compact 2-column numbered execution steps (`01`→`02`...) with clear directional arrows, concise SVG backpatch/CFG diagram, interactive snippet/phase inspect drawer, and `44px` dossier link.

### 3.5 Technical Capabilities Ledger (`#capabilities`)
- **Purpose:** Replace 3 generic un-evidenced pill boxes with an auditable **Engineering Capability Ledger** distinguishing direct build mastery from exploratory learning and separating resume-listed foundations from project-verified implementations (`RESUME_SOURCE_RECONCILIATION.md` §4).
- **4-Tier Epistemic Classification + Interactive `TapPillGlide` Filter (`All | Built | Used | Studied | Certified`):**
  1. **`BUILT & IMPLEMENTED`** (solid `#00B8E6` datum square): `Next.js 16 / React 19 / TypeScript`, `Node.js / Express REST APIs`, `Prisma / PostgreSQL / MongoDB / MySQL`, `Java 21 / Spring Boot`, `Python / FastAPI`, `Lexing, LL(1) Parsing, AST, SDT, TAC, CFG, Optimization, Backpatching, Stack VM`, `Auth (NextAuth v5 / OAuth / JWT / RBAC)`.
  2. **`USED IN PROJECTS`** (silver hairline pip): `PyCA cryptography (SHA-512, RSA-PSS, X.509 v3)`, `OR-Tools CP-SAT`, `Kafka`, `Socket.IO`, `Docker`, `Nodemailer / Sharp / QRCode / XLSX`, `Scikit-learn (TF-IDF, Logistic Regression) / spaCy`, `SQLAlchemy / SQLite`, `Recharts / HTML5 Canvas`.
  3. **`STUDIED / EXPLORED`** (slate pip): `Distributed Load-Planning Models`, `Simulated Telemetry & Heuristic Forecasting`, `Hardware-in-the-Loop (SIL) ADAS Concepts`, `Restricted C-like Grammars`, `C / Linux / Networking Fundamentals (Cisco Packet Tracer — subject to owner approval)`.
  4. **`CERTIFIED LEARNING`** (ledger outline pip): `AWS Cloud Practitioner & Cloud Foundations`, `Azure AI Fundamentals (AI-900)`, `Accelerated Data Science Fundamentals (NVIDIA)`, `Google Cloud Infrastructure Foundation (if selected)`, `Google AI Essentials & IBM Git/GitHub`.
- **Desktop (`1440×900`) & Tablet (`768×1024`):** Clean borderless **4-band or 3-domain hairline matrix** where each entry lists `Capability` · `Classification Tier` · `Evidence Link(s)` (clicking `CodeFlow` scrolls to `#compilers`; clicking `Form-To-Flow` opens `/systems/form-to-flow`).
- **Mobile (`390×844`):** Stacked domain blocks with crisp horizontal hairline rows, keeping tier tag and project evidence inline cleanly without tiny pill clutter.

### 3.6 Professional Foundation (`#foundations`)
- **Purpose:** Pair honest undergraduate academic context with verified certifications in a balanced **2-Tier Matrix** with **zero crimson collision** and **zero orphan card**, while reserving denser biographical metadata (IB Diploma details, Languages, full coursework, cross-cultural note) for `/resume` pending owner approval.
- **Academic Baseline Bar:** Slim full-width `1px`-bordered datum band (`ACADEMIC TRACK // KONERU LAKSHMAIAH EDUCATION FOUNDATION (KLH), HYDERABAD · B.TECH CS & IT (EXPECTED NOV 2028) · COURSEWORK: OS, DATABASES, NETWORKS, SOFTWARE ENG., ENTERPRISE WEB` — conditional on owner approval of institutional naming; zero unverified GPAs).
- **2-Tier Credential Grid (`6-col` grid on Desktop & Tablet -> `span 2` Row 1, `span 3` Row 2):**
  - **Row 1 (3-Column Verified Technical Certifications, `2px` top `#00B8E6` datum rule, ready for future authentic `48×48px` issuer emblems without placeholder boxes):**
    1. `AWS Certified Cloud Practitioner` (`Amazon Web Services` · Issued Sept 26, 2026 / Exp Sept 26, 2029)
    2. `Microsoft Certified: Azure AI Fundamentals (AI-900)` (`Microsoft` · Earned Feb 13, 2026)
    3. `NVIDIA Fundamentals of Accelerated Data Science` (`NVIDIA` · Issued Feb 19, 2026 — **crimson removed**)
  - **Row 2 (2-Column Verified Foundational Credentials, `1px` slate rule, symmetrical 50/50 alignment):**
    4. `Google AI Essentials` (`Google · Coursera Specialization` — Completed Aug 12, 2025)
    5. `Getting Started with Git and GitHub` (`IBM · Coursera` — Completed Aug 19, 2025; resolves invalid `"Version Control"` issuer)
- **Deferred / Hold Credentials (`Stage D0.1`):** Do **not** infer completion for `AZ-900` (`In Progress` on resume, absent from `Certificates/`) or publish `KL Social Internship` (no certificate file on disk). Confirm with owner before surfacing `AWS Academy Graduate — Cloud Foundations` (`Mar 31, 2026`), `Essential Google Cloud Infrastructure: Foundation` (`Dec 9, 2025`), or `Pinnacle Labs` Web Development internship (`June–July 2026`).
- **Mobile (`390×844`):** Single-column hairline ledger rows (`2px` left `#00B8E6` accent on Tier 1, `1px` slate edge on Tier 2).

### 3.7 Additional Selected Work (`Solo Explorations`)
- **Desktop & Tablet:** Hairline-divided `2-column` archive band (zero rounded boxes) with `EXPLORATION // 01` & `02`, updated real tech stacks (`Python`, `Streamlit`, `spaCy`, `Scikit-learn`, `SQLite` / `React`, `TS`, `Vite`, `HTML5 Canvas`, `Recharts`, `Web Audio`, `OpenLane`), and prominent non-LLM / educational-only disclaimers.
- **Mobile (`390×844`):** Clean flush vertical archive entries.

### 3.8 Closing Environment Bridge
- Mirrors Perspectives' `BeyondFrame.tsx` at the base of `/systems` (`border-top: 1px solid var(--border-subtle)`, generous breathing space):
  - Eyebrow `ENVIRONMENT BRIDGE // CONTINUATION` (`#00B8E6`)
  - Headline: `"Inspect the document or cross environments."`
  - Actions (`44px` min-height, `2px` corners): **Open Resume Sheet →** (`/resume`, electric-blue edge), **Enter Perspectives →** (`/perspectives`, crimson edge hover), **Return to Threshold** (`/`).

---

## 4. Case Study Reading Room Specification (`/systems/:slug`)

### 4.1 Unified Routing & Zero-Pending Content Contract
- Expand `CaseStudyPage` lookup to resolve **both** `FEATURED_PROJECTS` (`01`–`05`) and `COMPILER_SPOTLIGHT` (`codeflow`, `threeaddrgen`), normalizing optional `availableDepths: DepthLevel[]`.
- Refactor `systemsData.ts` so `investigate` is optional (`Partial<Record<DepthLevel, ...>>`):
  - **Author substantive, source-verified `investigate` material** for `Form-To-Flow` (from local reference repo: NextAuth JWT session + Prisma schema constraints + sharp/qrcode pass pipeline + scan idempotency + known mock stats/Ethereal limits), `TrustSeal` (from `IAS/TrustSeal`: SHA-512 / RSA-PSS / X.509 v3 params & simulated CA boundary), `CodeFlow`, and `ThreeAddrGen`.
  - Where `02` Freight, `03` Appointment, or `04` Monitoring lack source repos locally and need deeper owner notes, keep ONLY verified `Understand` + `Explore` tabs active (`TapPillGlide` dynamically renders `[Understand, Explore]` rather than exposing `"pending"` strings!) — honoring `"Only display depth levels backed by actual content. Never expose placeholders."`

### 4.2 Editorial `3 / 9` Reading Room Layout (`CaseStudyPage.module.css`)
- **Header + `TapPillGlide`:** Smart `← Back to Systems` (`navigate(-1)` when `{ fromSystems: true }`), `CASE STUDY // 0X` + Attribution badge (`SOLO` electric / `COLLABORATIVE` silver), `<h1>`, tagline, and **GPU `TapPillGlide`** (`min-height: 44px` on Desktop, Tablet, Mobile; `scaleX` + `translate3d` active indicator in `#00B8E6`).
- **Desktop (`1440×900`) Layout (`300px` Sticky Rail + `minmax(0, 1fr)` Reading Column):**
  - **Left Sticky Rail (`top: 84px`):** `ROLE / CONTRIBUTION` (`roleSummary`), `TECH STACK` pills, **6-Chapter Jump Index** (`01 Overview`..`06 Reflections` with scrollspy), `SCOPE / LIMITATIONS` badge, and prev/next case-study navigation.
  - **Right Column (`max-width: 68ch` prose, hairline-separated chapters, ZERO cards):**
    1. **Primary Instrumented Plate (`max-height: 460px`):** `Form-To-Flow` hero screenshot (explicit `width`/`height`, `loading="eager"`) OR interactive/recessed `#060709` SVG schematic for `02`–`05` / `codeflow` / `threeaddrgen`.
    2. **Six Hairline-Separated Chapters (`border-top: 1px solid var(--border-subtle)`, `padding: 2rem 0`):** Crisp typographic hierarchy with `#00B8E6` chapter codes (`03 // SYSTEM ARCHITECTURE`), clean bulleted trade-offs/decisions, and highlighted architectural limitation callouts (`LocalStorage vs MongoDB`, `Ethereal fallback`, `Simulated telemetry`, `Non-certified model`).
    3. **Secondary Verified Capture Gallery (Form-To-Flow only):** Curated horizontally-aligned evidence frames (`form-to-flow-hero.webp`, footer-cropped `11-check-in-scanner.png`, workspace-cropped `12-attendee-import.png` — excluding PII/fixture shots `05`/`06`/`07`/`09`) opening in an Electric-Blue accessible inspection lightbox (`Escape` / `Prev` / `Next` / focus return).
    4. **Bottom Dossier Continuity Strip:** `← Previous` | `Return to Systems Hall` | `Next →`.
- **Tablet (`768×1024`) & Mobile (`390×844`):** Collapse rail cleanly into top Role/Stack metadata summary strip + `68ch` / full-width single-column hairline chapters, `44px` `TapPillGlide` controls, and responsive `viewBox` SVG schematics.

---

## 5. `/resume` Alignment Specification (Preview for Post-Systems Stage)

Replace broken `EnvironmentPlaceholder` with a sanitized **Engineering Document Sheet + Control Rail** sourced strictly from verified portfolio data (`systemsData.ts`) and owner-approved sections from [RESUME_SOURCE_RECONCILIATION.md](./RESUME_SOURCE_RECONCILIATION.md) — ready for its dedicated post-Systems implementation milestone:
- **Public Privacy Boundary:** Never host, link, or embed `private/source-material/resume/Resume_Final.pdf`; strip private telephone, email, residential/PIN info, and portrait photo unless a separate sanitized artifact is explicitly supplied. Keep `/resume` focused on full-scope academic, credential, language, communication, and systems summary details, while `/systems#foundations` stays cleaner and less dense.
- **Desktop (`1440×900`):** `300px` sticky left rail (`DOCUMENT // 03 — RESUME`, `<h1>Resume</h1>`, `"Print / Save Sheet"` action with `@media print` dark-ink-on-white stylesheet, GitHub/LinkedIn links, environment links; **omit `Download PDF` until a real sanitized PDF exists**) paired with an `820px` `#101217` paper sheet mounted inside a `#060709` recessed mat (Role Summary / `"Aspiring Cloud Solutions Engineer"` framing if approved, Education — `KLH Hyderabad B.Tech CS & IT Expected Nov 2028` + Coursework + `The Gaudium School IB Diploma`, Systems & Compilers with `/systems/:slug` links, Tiered Capabilities, Verified Certifications, Languages `English C1 / Hindi Native / Telugu A2`, and owner-approved cross-cultural note).
- **Tablet & Mobile:** Responsive top control header + clean document stack with `>= 44px` buttons, comfortable print typography, and zero horizontal overflow.

---

## 6. Deferred Global Motion Plan (Stage E Candidate Pass)

All motion gated by `useLayoutEffect` + `gsap.context` + `gsap.matchMedia()`, GPU properties (`transform`, `opacity`, `clip-path`) only, zero React `setState` in scroll/pointer handlers, and bypassing arrival choreography immediately when `POP` scroll restoration lands down-page:

- **STILLNESS:** Capabilities Ledger, Certifications Matrix, `68ch` case-study prose, static architectural baselines (`0` glowing particles, `0` background loops).
- **EVOLUTION:** `TapPillGlide` (sticky chapter sub-nav, depth switcher, capability filter), `SystemsIntro` coordinate rule draw + masked line reveal, `TechnicalSpotlight` left-to-right stage illumination + `ThreeAddrGen` backpatching arc trace (`ScrollTrigger once: true`), subtle `±2.5°` ref-driven `VelocityTilt` on `01 // FLAGSHIP` frame only (`pointer: fine` only), `ButtonToProgress` strictly reserved for future real Resume PDF transfer.
- **TRANSFORMATION:** Scoped `ClipPathReveal` strictly on image/schematic media frames (never headings), Electric-Blue Lightbox on case-study evidence gallery, and gentle `View Transitions` cross-dissolve between `/` ↔ `/systems` ↔ `/systems/:slug` ↔ `/perspectives` ↔ `/resume`.
- **Excluded From Production:** `PageFlythrough3D`, `CylinderCarousel`, `ParticleDisintegration`, `ObjectClickMomentum`, `MagneticButton`, `GenieScroll`, `ProductFlip3D`, and unanchored `LiquidCursorReveal`.

---

## 7. Prioritized Production Implementation Roadmap

1. **Stage D1 — Foundation Continuity, Navigation & Contrast Hygiene (P0):**
   Fix `PersistentNav` (`aria-hidden`/`inert`, `aria-controls`, role cleanup, `:focus-visible`, route-aware `--nav-accent`, `R. DWARA` mark, remove `Contact (Pending)`, backdrop opacity `0.94`), `ScrollRestoration` `POP` scroll preservation, `--text-muted` upgrade to `#7D8696`, silver `COLLABORATIVE` badge contrast, and `systemsData.ts` factual cleanup (fix `Form-To-Flow` Express error, add `02`–`05` stacks, fix `CodeFlow` 12 phases + `ThreeAddrGen` branch, clear `"pending"` depth stubs).
2. **Stage D2 — Systems Architectural Hall Layout & Schematics (`/systems`, P1):**
   Replace 17 cards with Opening + Sticky Sub-Nav, Instrumented Flagship Bay (`loading="eager"` + `aspect-ratio`), Hairline-Divided `02`–`05` Matrix + `#060709` SVG Topologies, Recessed Dual Compiler Blueprint Workbench (with interactive stage/trace preview), 4-Tier Evidenced Capability Ledger, 2-Tier Academic/Certification Matrix, Additional Work Archive, and Closing Environment Bridge.
3. **Stage D3 — Case Study Editorial Reading Room & Compiler Dossiers (`/systems/:slug`, P1/P2):**
   Build `3 / 9` sticky-rail reading room with GPU `TapPillGlide` (`44px`), conditional authored depth rendering, SVG schematic/gallery integration (with clean cropped `11-check-in-scanner` & `12-attendee-import` if owner approves vs re-capture), Electric-Blue Lightbox, unlocked `/systems/codeflow` & `/systems/threeaddrgen` routes, and `Prev / Hall / Next` continuity.
4. **Stage D4 — Browser QA & Systems Sign-Off (`1440×900`, `768×1024`, `390×844`, `reduce`):**
   Verify WCAG AA contrast, tab order (closing hidden drawer focus leak), zero DevTools lazy-image issues, zero `"pending"` strings, accurate factual copy, and owner visual approval.
5. **Stage E (Post-Systems) — `/resume` Sheet & Global Motion Choreography Pass:**
   Build `/resume` Architectural Document Sheet + clean print CSS (adding real PDF download when supplied) followed by unified global `Evolution` / `Transformation` motion polish across the completed portfolio.
