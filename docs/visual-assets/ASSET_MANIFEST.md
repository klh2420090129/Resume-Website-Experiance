# Portfolio Visual Asset Manifest

This manifest documents every visual asset slot across **Threshold**, **Systems**, and **Perspectives**, distinguishing **Original Environmental Artwork** from **Genuine Application Screenshots / Technical Evidence** and **Authentic Credential Artwork**.

**Preferred Browser-Delivery Format**: `WebP` (`quality=89`), with `PNG` derivatives preserved alongside.

---

## 1. Threshold (`/`)

| Asset ID | Component / Location | Purpose | Aspect Ratio | Recommended Dimensions | Focal Point & Crop | Desktop / Mobile Treatment | Asset Type | Destination (`public/assets/...`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `THRESHOLD_ENV_BG` | `ThresholdPage.tsx` / `.page` | Subtle obsidian architectural backdrop behind hero | `16:9` | `1920 × 1080` | Center-right negative space; left side clear for headline | Full-bleed subtle backdrop on desktop; cropped/dimmed on mobile | Original Environmental Artwork | `public/assets/threshold/threshold-env-bg.webp` (330,724 B; PNG: 5,020,694 B) |

---

## 2. Systems (`/systems` & `/systems/:slug`)

### Featured Work (Primary Exhibition)

| Asset ID | Component / Location | Purpose | Aspect Ratio | Recommended Dimensions | Focal Point & Crop | Desktop / Mobile Treatment | Asset Type | Destination (`public/assets/...`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `FORM_TO_FLOW_HERO_PLATE` | `FeaturedExhibition.tsx` & `CaseStudyPage.tsx` (`systemsData.ts`) | Flagship presentation for Form-To-Flow | `16:10` | `1600 × 1000` | Center UI/workflow focal area | Right-column flagship plate on desktop; full-width stacked on mobile | Genuine Application Screenshot | `public/assets/systems/form-to-flow-hero.webp` |
| `FREIGHT_SYSTEM_PLATE` | `FeaturedExhibition.tsx` & `CaseStudyPage.tsx` (`systemsData.ts`) | Hazardous Cargo Freight Planning Platform visual | `16:9` | `1280 × 720` | Center-top | Wide card plate on desktop; stacked on mobile | Genuine Application Screenshot or Technical Diagram | `public/assets/systems/freight-system.webp` |
| `APPOINTMENT_API_PLATE` | `FeaturedExhibition.tsx` & `CaseStudyPage.tsx` (`systemsData.ts`) | Faculty–Student Appointment Management System visual | `16:9` | `1280 × 720` | Center | Narrow card plate on desktop; stacked on mobile | Genuine Application Screenshot or Technical Diagram | `public/assets/systems/appointment-api.webp` |
| `MONITORING_TELEMETRY_PLATE` | `FeaturedExhibition.tsx` & `CaseStudyPage.tsx` (`systemsData.ts`) | Unified Infrastructure Monitoring Dashboard visual | `16:9` | `1280 × 720` | Center telemetry view | Narrow card plate on desktop; stacked on mobile | Genuine Application Screenshot | `public/assets/systems/monitoring-telemetry.webp` |
| `TRUSTSEAL_CRYPTO_PLATE` | `FeaturedExhibition.tsx` & `CaseStudyPage.tsx` (`systemsData.ts`) | TrustSeal verification/sealing visual | `16:9` | `1280 × 720` | Center | Wide card plate on desktop; stacked on mobile | Genuine Application Screenshot or Technical Diagram | `public/assets/systems/trustseal-crypto.webp` |

### Technical Spotlight & Professional Foundation

| Asset ID | Component / Location | Purpose | Aspect Ratio | Recommended Dimensions | Focal Point & Crop | Desktop / Mobile Treatment | Asset Type | Destination (`public/assets/...`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `CERT_AWS_CCP` | `SystemsFoundationSections.tsx` | AWS Certified Cloud Practitioner badge | `1:1` | `400 × 400` | Center emblem | Inline badge on desktop & mobile | Authentic Credential Artwork | `public/assets/systems/certs/aws-ccp.png` |
| `CERT_AZURE_AI900` | `SystemsFoundationSections.tsx` | Microsoft Azure AI Fundamentals (AI-900) badge | `1:1` | `400 × 400` | Center emblem | Inline badge on desktop & mobile | Authentic Credential Artwork | `public/assets/systems/certs/azure-ai900.png` |
| `CERT_NVIDIA_DS` | `SystemsFoundationSections.tsx` | NVIDIA Fundamentals of Accelerated Data Science badge | `1:1` | `400 × 400` | Center emblem | Inline badge on desktop & mobile | Authentic Credential Artwork | `public/assets/systems/certs/nvidia-ds.png` |

---

## 3. Perspectives (`/perspectives`)

| Asset ID | Component / Location | Purpose | Aspect Ratio | Recommended Dimensions | Focal Point & Crop | Desktop / Mobile Treatment | Asset Type | Destination (`public/assets/...`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `OBSERVER_HORIZON` | `Observer.tsx` inside `Horizon.tsx` | Rear-facing anonymous silhouette contemplating the horizon | `4:3` | `1200 × 900` | Center-bottom silhouette facing upper-center horizon | Right column on desktop; full-width below headline on mobile | Original Environmental Artwork | `public/assets/perspectives/observer-horizon.webp` (164,982 B; PNG: 2,489,951 B) |
| `HORIZON_STUDY_01` | `VisualExhibition.tsx` (`perspectivesData.ts`) | Wide exhibition plate | `21:9` | `1680 × 720` | Centred 21:9 crop (`X: 2, Y: 183, W: 2716, H: 1164`) | Full-width 12-col span on desktop; full-width on mobile | Original Environmental Artwork | `public/assets/perspectives/exhibition-horizon-01.webp` (178,312 B; PNG: 2,810,507 B) |
| `VERTICAL_FRAGMENT_02` | `VisualExhibition.tsx` (`perspectivesData.ts`) | Tall supporting exhibition piece | `3:4` | `900 × 1200` | Center | 5-col span on desktop; full-width on mobile | Original Environmental Artwork | `public/assets/perspectives/exhibition-vertical-02.webp` (238,304 B; PNG: 2,761,423 B) |
| `STILLNESS_STUDY_03` | `VisualExhibition.tsx` (`perspectivesData.ts`) | Square/wide supporting exhibition piece | `4:3` | `1200 × 900` | Center | 7-col span on desktop; full-width on mobile | Original Environmental Artwork | `public/assets/perspectives/exhibition-stillness-03.webp` (159,288 B; PNG: 2,495,658 B) |
