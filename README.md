# Ruchit Dwara — Resume Website Experience

An interactive portfolio and archival resume experience built around a single guiding concept: **Three distinct worlds. One continuous experience.**

Designed and engineered with **React 19**, **TypeScript**, **Vite**, and **GSAP**, the application presents four visually distinct environments connected by custom spatial route transitions while keeping production bundles lean, accessible, and print-ready.

---

## Environments

| Route | Environment | Identity & Purpose |
| :--- | :--- | :--- |
| `/` | **Threshold** | Atmospheric arrival through the stone-gate twilight landscape, featuring the guided journey overlay and destination portal slabs into Systems and Perspectives. |
| `/systems` | **Systems** | Brutalist architectural observatory showcasing engineering projects, the scroll-driven 4-act **Assembling Hall**, compiler workbenches, technical capabilities, and deep-dive case study dossiers (`/systems/:slug`). |
| `/perspectives` | **Perspectives** | Nocturnal gallery featuring **The Horizon** (static Observer), **Reflections** over a sticky twilight valley mural, the **Visual Exhibition** with lightbox inspection, **Field Notes**, and closing chapter. |
| `/resume` | **Resume** | Sanitized public edition presented as an ivory archival sheet resting on a smoked walnut and honed slate drafting desk, paired with a print-verified 2-page A4 layout, an interactive **Credential Archive**, and a top-layer **Certificate Viewer**. |

---

## Key Features

- **Environmental Art Direction (D8.1):** Original, locally stored WebP environmental plates and precision vector drafting overlays (`public/assets/environments/`) tailored to each world with zero external stock URLs.
- **Custom Spatial Motion Architecture:**
  - **Stone Gate** transition between Threshold and Systems.
  - **Dimensional World Cross** transition between Systems and Perspectives.
  - **Archival Sheet** transition between Systems and Resume.
  - **Assembling Hall** native-scroll 4-act sequence inside Systems.
  - Full `prefers-reduced-motion` support preserving complete static environments and layouts.
- **Interactive Credential Archive & Viewer:** Includes the five intentionally public source certificate PDFs and optimized page previews under `public/assets/certificates/`, with zoom, page switching, verification links, and keyboard-accessible native `<dialog>` viewing.
- **A4 Print Output:** `@media print` hides navigation, desk backdrops, and screen-only archive controls to preserve a clean two-page A4 resume document.
- **Motion Lab Isolation:** Experimental prototypes under `src/lab/motion/` are strictly dev-only (`/__lab/motion`) and excluded from production builds.

---

## Tech Stack

- **Framework:** React 19 + React Router 7
- **Language:** TypeScript
- **Build Tool:** Vite 8
- **Animation:** GSAP 3 + ScrollTrigger
- **Styling:** CSS Modules + custom design tokens (`src/styles/tokens.css`)
- **Typography:** Space Grotesk, Inter, and JetBrains Mono (`@fontsource`)
- **Linting:** Oxlint

---

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run linter
npm run lint

# Type-check and build for production
npm run build

# Preview production build
npm run preview
```

---

## Privacy & Repository Hygiene

- Original private source folders (`/private/`, `/Certificates/`) and local verification/evidence directories (`docs/design/*-evidence/`, `docs/design/*-verification/`) are excluded via `.gitignore`.
- Only the **five intentionally public** certificates and their rendered page previews inside `public/assets/certificates/` are tracked for the live Credential Archive and Certificate Viewer.
- No private Resume PDFs, credentials, or signing keys are tracked in this repository.
