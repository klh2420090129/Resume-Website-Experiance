# P0 — Public GitHub Asset & Privacy Audit

**Date:** 2026-12-17  
**Workspace:** `Resume Website Experience` (Branch: `main`)  
**Public Remote:** `https://github.com/klh2420090129/Resume-Website-Experiance.git`  
**Audited Git State (`read-only`, zero history or working-tree mutations):**
- **`origin/main` (`a53fb43`, ALREADY PUSHED publicly):** `120` media files + initial repository source (`chore: establish portfolio development baseline`).
- **Local `HEAD` (`7cbd9e1`, `1` commit ahead of `origin/main`, NOT YET PUSHED):** adds `14` baseline screenshots + `.gitignore` (`/private/`) + `3` Stage D0/D0.1 design docs (`134` total tracked media files).
- **Uncommitted Stage D1 Working Tree:** `17` untracked media files (`2` sanitized systems WebPs + `15` verification screenshots), `2` untracked Resume stub files, `1` untracked report (`docs/design/SYSTEMS_D1_FOUNDATION_REPORT.md`), and `15` modified source files in `src/`.
- **Private Ignored Asset Verified Offline:** `private/source-material/resume/Resume_Final.pdf` remains **unopened**, **untracked**, and strictly excluded by `/private/` in `.gitignore` across all branches and commits.

> **Redaction & Non-Exposure Rule:** No personal email addresses, phone numbers, residential/PIN details, teammate personal emails, credential secrets, private keys, attendee records, scannable QR payloads, or `Resume_Final.pdf` text are reproduced in this audit. Exact file paths, line numbers, image regions, and classifications are reported instead.

---

## 1. Executive Risk Summary

| Severity | Finding | Current Git Scope | Impact & Why Action Is Required |
|---|---|---|---|
| **P0 — CRITICAL (Public on GitHub)** | **5 of 11** tracked raw Form-To-Flow PNGs expose the owner's **personal Gmail address** inside the **bottom-left sidebar user badge** (`R` account row), plus unpolished `"sdfg"` / `"sdcw"` dev fixtures and stuck `"Loading guests..."` state. | **Pushed publicly** in `origin/main` (`a53fb43`) & present in `HEAD` (`7cbd9e1`). | Simply deleting these files on `main` or adding them to `.gitignore` leaves all bytes readable in public Git commit `a53fb43` on GitHub. |
| **P0 — HIGH (Unpushed Local Commit)** | `docs/design/SYSTEMS_CREATIVE_AUDIT.md` literally prints the owner's **personal Gmail address 6 times in plaintext prose** (`lines 18, 106, 109, 110, 111, 112`) while auditing those PNGs (and undercounts `"4 of 11"` vs actual `5 of 11`). | **Local `HEAD` only** (`7cbd9e1`; **not yet pushed** to `origin/main`). | **Block pushing `7cbd9e1` until redacted** or amended in local history before pushing. |
| **P1 — MEDIUM (Public PNGs)** | **All 11** PNGs under `docs/visual-assets/screenshots/form-to-flow/` carry a `"Created by ..."` single-author footer attribution in the **bottom-right footer**, contradicting verified 3-contributor team attribution (`K Dheeran`, `B Deepak`, `D Ruchit`), and `3` (`01`, `02`, `mobile-homepage`) have abnormal full-page vertical scroll voids (`5,528–16,254px`). | **Pushed publicly** in `origin/main` (`a53fb43`) & `HEAD` (`7cbd9e1`). | Superseded in production by cleanly cropped WebPs under `public/assets/systems/` (`form-to-flow-hero.webp`, `-scanner.webp`, `-import.webp`). |
| **P2 — LOW / REVIEW** | Tracked planning docs expose local Windows OS path username (`C:\Users\<OS_USERNAME>\...`), exact third-party certificate validation/transcript IDs (`RESUME_SOURCE_RECONCILIATION.md` L45–52), unapproved personal education/language notes (L100–104), and ~15.5 MB of duplicate `.png` files alongside `.webp` in `public/assets/`. | `7cbd9e1` (unpushed) + `a53fb43` (duplicate PNGs) + Stage D1 WT (`SYSTEMS_D1_FOUNDATION_REPORT.md`). | Requires owner review on what metadata should remain public vs redacted prior to Stage D2/push. |
| **CLEAR — VERIFIED ABSENT** | **0** `.mp4`/`.webm` recordings, **0** PDFs, **0** `.pem`/`.key`/`.env`/`.db` files, **0** JWT/API/SMTP secrets, **0** scannable attendee QR payloads, **0** Chrome address bars or Windows taskbars across all `151` tracked/untracked media files. | `a53fb43`, `7cbd9e1`, Stage D1 WT. | Verified via full `git ls-tree`, PNG chunk/EXIF/XMP parsing (`Pillow` + raw chunk inspection), text pattern scan, and visual review. |

---

## 2. Classification of Every Tracked & Working-Tree Binary / Media File (`151` Files)

Classification legend:
- **1. Safe to remain public** — Verified clean of PII, credentials, unauthorized attribution conflicts, and secret metadata.
- **2. Needs cropping or redaction** — Contains sensitive sidebar badge, conflicting single-author footer, or excessive scroll voids; requires cropping or replacement with sanitized derivatives.
- **3. Must remain private** — Contains unredacted PII alongside low/broken visual utility; must be removed from public branch & Git history and kept offline/git-ignored.
- **4. Requires owner review** — No leak, or pre-approved provenance/biographical choice needing explicit owner confirmation on public retention.

### 2.1 `docs/visual-assets/screenshots/form-to-flow/*.png` (`11` Files — In `a53fb43` & `HEAD`)
*Chunk/Metadata Scan:* Raw `IHDR, IDAT, IEND` only (`0` PNG text chunks, `0` EXIF, `0` Chrome toolbars, `0` OS taskbars; `2× DPR` captures).

| File Path | Dimensions | Visual Inspection Findings | Classification | Sanitized Replacement Available |
|---|---|---|---|---|
| `05-dashboard.png` | `2534×1458` | **Bottom-left sidebar user badge exposes personal email PII**; dev string `"sdfg"`; mock KPIs / static Activity Stream; bottom-right single-author footer. | **3. Must remain private** | None kept; recapture later using synthetic demo account only if needed. |
| `06-events-list.png` | `2534×1458` | **Bottom-left sidebar user badge exposes personal email PII**; dev strings `"sdfg"`, `"sdcw"`; bottom-right single-author footer. | **3. Must remain private** | None kept; recapture later using synthetic demo account only if needed. |
| `07-event-management.png` | `2534×4112` | Full-page tall capture; **bottom-left sidebar user badge exposes personal email PII**; dev strings `"sdfg"`, `"sdcw"`; truncated inputs; single-author footer. | **3. Must remain private** | None kept; recapture later using synthetic demo account only if needed. |
| `09-attendees.png` | `2534×1458` | **Bottom-left sidebar user badge exposes personal email PII**; table stuck on `"Loading guests..."` (no attendee rows shown); single-author footer. | **3. Must remain private** | None kept; recapture later using populated synthetic guests only if needed. |
| `12-attendee-import.png` | `2534×1596` | **Bottom-left sidebar user badge exposes personal email PII**; bottom-right single-author footer; center upload workspace itself is clean. | **2. Needs cropping or redaction** *(source PNG must leave history)* | **Already created (Stage D1):** `public/assets/systems/form-to-flow-import.webp` (`1440×900`) tightly cropped to clean upload workspace. |
| `11-check-in-scanner.png` | `2534×1458` | Zero email PII, zero real QR tokens, clean scanner viewport, **bottom-right footer single-author conflict**. | **2. Needs cropping or redaction** *(footer strip)* | **Already created (Stage D1):** `public/assets/systems/form-to-flow-scanner.webp` (`1440×900`) cropped cleanly above footer. |
| `01-homepage.png` | `2534×14494` | Extreme full-page height (`14,494px`, large empty scroll void); hero shows fictional `TechFest 2026` / `Rahul Sharma` / non-token QR icon; **bottom-right single-author footer**. | **2. Needs cropping or redaction** | **Already tracked:** `public/assets/systems/form-to-flow-hero.webp` (`1440×900`). |
| `02-about.png` | `2534×5528` | Tall full-page capture with empty central void; **bottom-right single-author footer**; teammate profile cards. | **2. Needs cropping or redaction** | Replace with clean `1440×900` viewport capture without blank void if needed. |
| `03-login.png` | `2534×1458` | Synthetic placeholder (`m@example.com`); **bottom-right single-author footer**. | **2. Needs cropping or redaction** | Low exhibition value; omit or crop above footer. |
| `04-register.png` | `2534×1458` | Synthetic placeholders (`John Doe`, `m@example.com`); **bottom-right single-author footer**. | **2. Needs cropping or redaction** | Low exhibition value; omit or crop above footer. |
| `mobile-homepage.png` | `970×16254` | Extreme full-page mobile scroll (`16,254px`); **bottom-right single-author footer**; synthetic hero only. | **2. Needs cropping or redaction** | Recapture clean `390×844` viewport if mobile hero needed. |

### 2.2 Public Production & Template Assets (`public/**` & `src/assets/*` — `18` Files)

| File(s) | Dimensions & Format | Audit Findings | Classification |
|---|---|---|---|
| `public/assets/systems/form-to-flow-hero.webp` (`a53fb43`) | `1440×900` WebP (`60,044 B`) | No EXIF/XMP, zero PII, zero footer conflict, fictional `TechFest 2026`/`Rahul Sharma` sample data & decorative 3-square icon (not a real QR token). Retain paired UI disclaimer clarifying `"Live Sync Google Sheets Connected"` label vs CSV/XLSX parser. | **1. Safe to remain public** |
| `public/assets/systems/form-to-flow-scanner.webp` *(uncommitted D1)* | `1440×900` WebP (`23,266 B`) | No EXIF/XMP, cropped cleanly from `11-check-in-scanner.png`, zero QR tokens, zero footer conflict, zero PII. | **1. Safe to remain public** |
| `public/assets/systems/form-to-flow-import.webp` *(uncommitted D1)* | `1440×900` WebP (`34,620 B`) | No EXIF/XMP, tightly cropped from `12-attendee-import.png`, excludes left sidebar email PII & bottom footer cleanly. | **1. Safe to remain public** |
| `public/assets/perspectives/exhibition-horizon-01.{webp,png}` (`a53fb43`) | `1680×720` (`178 KB` / `2.81 MB`) | `caBX` stripped; `21:9` center crop removed visible bottom-right Gemini mark cleanly. | **1. Safe to remain public** *(note `.png` duplicate adds `2.81 MB` to `dist/`)* |
| `public/assets/threshold/threshold-env-bg.{webp,png}`, `public/assets/perspectives/{observer-horizon,exhibition-vertical-02,exhibition-stillness-03}.{webp,png}` (`a53fb43`) | `1920×1080`, `1200×900`, `900×1200`, `1200×900` | `caBX` C2PA chunk stripped; zero EXIF/PII; 4 visible bottom-right 4-point Gemini marks intentionally preserved per prior Phase 4B provenance instruction. Combined `public/` PNG duplicates total ~15.5 MB copied into Vite `dist/`. | **4. Requires owner review** *(confirm keeping marks + whether redundant `.png` files should move out of `public/` later)* |
| `public/favicon.svg`, `public/icons.svg`, `src/assets/hero.png`, `src/assets/react.svg`, `src/assets/vite.svg` (`a53fb43`) | SVGs + `343×361` PNG | Zero comments, zero EXIF, zero PII. Leftover Vite starter templates (`favicon.svg` active in `index.html`). | **1. Safe to remain public** |

### 2.3 Artwork Source Masters (`Assets/*.png` — `5` Files in `a53fb43` & `HEAD`)
- Files: `HORIZON_STUDY_01.png` (`2720×1530`), `THRESHOLD_ENV_BG.png` (`2720×1530`), `Narrator.png` (`2336×1752`), `STILLNESS_STUDY_03.png` (`2336×1752`), `VERTICAL_FRAGMENT_02.png` (`1752×2336`), ~38.3 MB total.
- **Metadata Findings:** Contain standard `IHDR, IDAT, IEND` plus 25,262-byte **`caBX`** JUMBF/C2PA provenance boxes (`Google LLC / Google C2PA Media Services`, `Created by Google Generative AI`, SynthID/visible watermark assertions, timestamps `2026-12-16`). **Zero** user email, account ID, prompt text, or personal PII inside `caBX` or PIL info.
- **Classification:** **4. Requires owner review** (zero privacy risk; note 38.3 MB raw source PNGs live inside the Git repo root despite already having compressed `public/assets/` WebP deliverables).

### 2.4 Design Verification Screenshots (`docs/design/**/*.png` — `117` Files)
- **`docs/design/baseline/` (27, `a53fb43`), `foundation-verification/` (12, `a53fb43`), `threshold-implementation/` (9, `a53fb43`), `perspectives-implementation/` (10, `a53fb43`), `reflections-implementation/` (9, `a53fb43`), `field-notes-implementation/` (14, `a53fb43`), `perspectives-final-verification/` (7, `a53fb43`), `systems-baseline/` (14, `7cbd9e1`), `systems-foundation-verification/` (15, uncommitted D1):**
  - **Audit Findings:** Zero browser toolbars, zero OS taskbars, zero personal email/account PII, zero secrets. Only standard `sRGB iCCP` ICC profiles (`0` text chunks, `0` EXIF). `systems-baseline/` contains 4 full-page captures (`1425×1922`, `1425×1874`, `780×3864`, `753×1884`) without PII. Note `baseline/desktop-01-threshold-top.png` and `threshold-implementation/01-desktop-opening-scene.png` render the pre-scrim/post-scrim visible bottom-right Gemini mark from `threshold-env-bg.webp`.
  - **Classification:** **1. Safe to remain public** across all `117` verification PNGs.

---

## 3. Text, Markdown & Source Code Exposure Audit

| File Path & Line(s) | Git State | Finding Description *(values omitted intentionally)* | Classification |
|---|---|---|---|
| `docs/design/SYSTEMS_CREATIVE_AUDIT.md` **L18, 106, 109, 110, 111, 112** | `7cbd9e1` *(unpushed local commit)* | Literally prints the owner's **personal Gmail address** 6 times in prose while cataloging Form-To-Flow PNG findings (also understates `"4 of 11"` vs actual `5 of 11` PNGs). | **3. Must remain private** *(redact plaintext email before any push to `origin/main`)* |
| `docs/design/RESUME_SOURCE_RECONCILIATION.md` **L6, 21, 41, 43, 56**; `SYSTEMS_CREATIVE_AUDIT.md` **L5, 143**; `SYSTEMS_D1_FOUNDATION_REPORT.md` **L4, 34** | `7cbd9e1` *(first 2)*; Stage D1 WT *(3rd)* | Prints local Windows profile OS path (`C:\Users\<OS_USERNAME>\Desktop\KL\...`). Not a credential, but unnecessarily reveals local OS username/folder layout. | **2. Needs cropping or redaction** |
| `docs/design/RESUME_SOURCE_RECONCILIATION.md` **L45–52** | `7cbd9e1` *(unpushed)* | Prints exact AWS/Microsoft Learn/NVIDIA/Coursera/IBM/Google/Pinnacle validation & credential verification IDs, Credly shortlink, Microsoft Learn transcript identifier suffix, and certificate PDF filenames containing roll number. | **4. Requires owner review** |
| `docs/design/RESUME_SOURCE_RECONCILIATION.md` **L100–104, 130, 145** | `7cbd9e1` *(unpushed)* | Documents unapproved personal profile details reconciled from private resume (university, IB high school, languages, 7-year US residency note). Zero phone, email, home street, or photo included. | **4. Requires owner review** |
| `src/components/navigation/PersistentNav.tsx` (`a53fb43`, `7cbd9e1`, WT) | `a53fb43` & current | External profile links (`github.com/klh2420090129`, `linkedin.com/in/ruchit-dwara-560210365/`). Intentional public links supplied by owner; note GitHub handle contains KLH student ID string. | **1. Safe to remain public** *(owner-provided)* |
| `docs/design/SYSTEMS_CREATIVE_AUDIT.md` L85; `SYSTEMS_D1_FOUNDATION_REPORT.md` L86; `src/data/systemsData.ts` | `7cbd9e1` & Stage D1 WT | Publicly attributes collaborative teammates (`K Dheeran`, `B Deepak`, `D Ruchit`) from Form-To-Flow's deployed `/about` page. | **4. Requires owner review** *(confirm naming preference)* |
| `.gitignore`, `src/**`, `index.html`, `package.json` | `a53fb43`..WT | **0** private keys, **0** JWT secrets, **0** API/DB/SMTP strings, **0** raw `Resume_Final.pdf` text, **0** attendee lists. | **1. Safe to remain public** |

---

## 4. Why `.gitignore` & Normal Commits Are Insufficient — Git Remediation Guidance

> **Crucial Git Mechanics Check:**
> - `.gitignore` **only ignores untracked files**. Adding `/docs/visual-assets/screenshots/form-to-flow/` or `git rm` in a new commit **does NOT delete** already-committed blobs from `a53fb43` on `origin/main` or from local `7cbd9e1`. Anyone inspecting commit history on public GitHub can still view `a53fb43:docs/visual-assets/screenshots/form-to-flow/05-dashboard.png` (and `06`, `07`, `09`, `12`).
> - By contrast, because **`7cbd9e1` has NOT been pushed to `origin/main`**, `docs/design/SYSTEMS_CREATIVE_AUDIT.md`'s plaintext email leak exists **only locally right now** and has **not** reached public GitHub yet.
> - **No private keys or tokens were leaked anywhere**, so no secret rotation or credential revocation is triggered inside this portfolio repository. (External unattached repo hygiene notes for Monitoring/TrustSeal are tracked in Project Inventory.)

### Recommended Owner-Approved Remediation Plan *(Wait for Owner Approval — Do Not Execute Automatically)*

1. **Before pushing anything to `origin/main`:**
   - **Step A (Prevent `7cbd9e1` plaintext leak reaching GitHub):** Scrub the literal personal email occurrences + OS username paths + optional cert verification IDs from `docs/design/SYSTEMS_CREATIVE_AUDIT.md`, `docs/design/RESUME_SOURCE_RECONCILIATION.md`, and `docs/design/SYSTEMS_D1_FOUNDATION_REPORT.md` (already uncommitted).
   - **Step B (Purge pushed raw Form-To-Flow PNGs from public `a53fb43` history):** With explicit owner authorization, remove `docs/visual-assets/screenshots/form-to-flow/*.png` (all 11 raw PNGs — keeping only the sanitized WebPs in `public/assets/systems/` and moving raw captures to `/private/raw-evidence/` outside Git tracking) and rewrite local commits (`a53fb43` + `7cbd9e1`) cleanly (e.g., `git filter-repo` or rebuilding the clean 2-commit baseline) followed by a single authorized `git push --force-with-lease origin main`. Note GitHub may briefly cache orphaned commit views until garbage collection or support purge if needed.
   - **Step C (Archive policy going forward):** Store all unsanitized raw captures containing account badges or third-party footers strictly inside `/private/` (git-ignored) and commit only verified, cropped/sanitized `.webp` evidence derivatives to `docs/design/systems-evidence/` and `public/assets/systems/`.
