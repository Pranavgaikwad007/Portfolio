# Deployment Completion Report

**Portfolio Owner:** Pranav Gaikwad  
**Status:** **Live in Production — Verified & Synchronized**  
**Date:** 2026-12-21  
**Phase 3 / Additional Features:** Not started (strictly out of scope)

---

## 1. Vercel Deployment Summary

| Item | Verified Value |
| :--- | :--- |
| **Vercel Team / Scope** | `pranavgaikwad007's projects` (`pranavgaikwad007`, Hobby) |
| **Vercel Project Name** | `portfolio` (`https://vercel.com/pranavgaikwad007/portfolio`) |
| **Primary Production URL** | **`https://pranavgaikwad-portfolio.vercel.app/`** *(canonical Production domain)* |
| **Previous URL (Redirect)** | `https://portfolio-green-ten-19.vercel.app/` → **`HTTP 308 Permanent Redirect`** to `https://pranavgaikwad-portfolio.vercel.app/` (path-preserving verified on `/` and `/projects/proof`) |
| **Deployment URL** | `https://portfolio-5vxghstm3-pranavgaikwad007.vercel.app/` |
| **Deployment Status** | **`Ready`** (latest deployment for `d1f85a7`) |
| **GitHub Repository URL** | `https://github.com/Pranavgaikwad007/Portfolio` |
| **Production Branch** | `main` |
| **Deployed Commit SHA** | `d1f85a771d1a79c74c68a740636dc15b05df4825` (`d1f85a7`, includes animation/interaction upgrade `1804f47` + docs) |
| **Pre-existing Projects Touched** | None (`portfolioo`, connected to a separate repo `Pranavgaikwad007/portfolioo`, and the other 9 projects were left untouched) |

---

## 2. Build & Development Configuration

| Setting | Configured Value |
| :--- | :--- |
| **Framework Preset** | `Vite` |
| **Root Directory** | `./` (default) |
| **Install Command** | Default (`npm install` using existing `package-lock.json`) |
| **Build Command** | Default (`npm run build` / `vite build`) |
| **Output Directory** | Default (`dist`) |
| **Development Command** | Default (`vite`) |
| **Node.js Version** | `26.x` |
| **Environment Variables** | None required (frontend-only SPA) |
| **SPA Routing** | Preserved `vercel.json` rewrite (`/(.*) → /index.html`) |

---

## 3. Automatic Deployment Integration Status

- **Connected Repository (`Settings → Git`):** `Pranavgaikwad007/Portfolio`
- **Production Branch Tracking (`Settings → Environments`):** `main`
- **Preview Branch Tracking:** All unassigned Git branches
- **Auto-Deploy on Push:** **Enabled** — future pushes to `main` automatically trigger production deployments on Vercel. No duplicate GitHub repository or custom CI workflow was created.

---

## 4. GitHub Repository About Section Update

Verified on `https://github.com/Pranavgaikwad007/Portfolio` after saving and reloading:

- **Website:** `https://pranavgaikwad-portfolio.vercel.app/` (clickable link displayed in About)
- **Description:** `Personal portfolio of a B.Tech Computer Science and AI/ML student, showcasing projects, technical skills, certifications, achievements and experience.` *(kept unchanged)*
- **Unchanged:** Repository name, visibility, topics, README, and unrelated settings.

---

## 5. Animation Issues Identified & Fixed (`3a3091e`)

1. **Hero portrait lacked initial entrance animation (`src/components/home/Hero.tsx`):** Separated outer scroll-linked parallax from an inner entrance transition (`opacity: 0 → 1`, `y: 36 → 0`, `scale: 1.07 → 1`, `1.15s`), staggered hero tagline/wordmark/copy/CTAs/scroll cue behind it, and added a subtle animated scroll cue line.
2. **Motion v12 WAAPI opacity snap-back (`Hero.tsx`, `ScrollChapter.tsx`):** Diagnostics in headless Chrome showed parallax `opacity` dropping to `0.386` at `y=600` and snapping back to `1.0` at `y=900` once Motion's WAAPI animation finished. Switching to `useSpring`-smoothed `useScroll` progress eliminated the snap-back completely.
3. **Subtle/static lower sections (`ScrollChapter.tsx`, `SectionHeading.tsx`, `HomePage.tsx`, `FeaturedProject.tsx`):** Enhanced `ScrollChapter` (`y: 52 → 0`, `scale: 0.974 → 1`, `opacity: 0.26 → 1` with tailored end offsets down to Contact), added hairline rule draw + staggered heading/description reveals in `SectionHeading`, staggered section CTAs, added subtle scroll-linked parallax inside equal-sized `ProjectMedia` screenshot frames, and added ambient glow drift in `ContactSection`.
4. **`MOTION OFF` left 26 hidden elements (`MotionContext.tsx`, `MotionToggle.tsx`, `App.tsx`, `index.css`):** Created a single-source `MotionProvider` (persisting explicit `'on'`/`'off'` while defaulting to `!prefers-reduced-motion`) driving `<MotionConfig reducedMotion={enabled ? 'never' : 'always'}>` plus `.motion-reveal` / `.motion-line` CSS overrides so **`0`** elements remain hidden when Motion is OFF.

---

## 6. Live Production Verification (`https://portfolio-green-ten-19.vercel.app/`)

### Direct HTTP Status & SPA Rewrites
All returned **`HTTP 200`**: `/`, `/about`, `/projects`, `/projects/pramaansetu`, `/projects/swasthyanet`, `/projects/proof`, `/achievements`, `/certifications`, `/experience`, `/skills`, `/contact`, `/assets/resume/pranav-gaikwad-resume.pdf` (`application/pdf`, `8,180` bytes), `/assets/achievements/codersinpune-hackathon-2026.pdf` (`application/pdf`, `91,508` bytes), and `/pdf.worker.min.mjs`.

### Homepage & Route Verification
| Route | Heading Rendered | Images / Broken |
| :--- | :--- | :---: |
| `/` | `Pranav Gaikwad` | `13` / `0` |
| `/about` | `Beyond the Code. Into Possibility.` | `1` / `0` |
| `/projects` | `Selected Builds. Real Systems.` (`7` projects) | `5` / `0` |
| `/projects/pramaansetu` | `PramaanSetu` | `1` / `0` |
| `/projects/swasthyanet` | `SwasthyaNet` | `1` / `0` |
| `/projects/proof` | `PROOF` *(honest fallback — no screenshot supplied)* | `0` / `0` |
| `/achievements` | `Built Through Challenges. Recognized Along the Way.` (`15` cards) | `15` / `0` |
| `/certifications` | `Learning Never Stops.` (`13` cards) | `13` / `0` |
| `/experience` | `Where Learning Meets Real-World Experience.` | `0` / `0` |
| `/skills` | `Tools I Use. Skills I Build. Ideas I Explore.` | `0` / `0` |
| `/contact` | `Have an Idea? Let’s Make It Happen.` | `0` / `0` |

- **Statistics strip:** `28+`, `18th` *(no `+`)*, `7+`, `12+`.
- **Equal featured project cards @ `1440px`:** All 4 identical (`306 × 464 px`).

### Live Animation Verification (Production)
- **Hero portrait entrance:** `t=350ms` (`opacity: 0.222`, `y: 27.8px`, `scale: 1.054`) → `t=1450ms` (`opacity: 1.000`, `transform: none`).
- **Hero scroll parallax (strictly monotonic, zero snap-back):**
  - `y=0`: portrait `1.000`, copy `1.000`
  - `y=300`: portrait `0.758`, copy `0.658`
  - `y=650`: portrait `0.467`, copy `0.246`
  - `y=1100`: portrait `0.230`, copy `0.064`
- **Lower `ScrollChapter` settlements:** `about` `1.000`, `work` `1.000`, `achievements` `1.000`, `certifications` `1.000`, `Organizations behind my journey` `1.000`, `experience` `1.000`, `contact` `0.987` (mid-spring settling cleanly to `1.0`).
- **`MOTION OFF` (`data-motion="off"`):** **`0` hidden elements**.

### Filters, Search & PDF Viewer (Production)
- `/achievements` search `"CodersInPune"` → `1` matching card.
- `/certifications` total → `13` cards; search `"NASSCOM"` → `1` matching card.
- **React-PDF Viewer (`CodersInPune Hackathon`):** Modal opened (`role="dialog"`), canvas rendered cleanly at **`920 × 627 px`** (`PAGE 1 / 1`), download link points to sanitized `/assets/achievements/codersinpune-hackathon-2026.pdf` (`HTTP 200`, `application/pdf`).

### Desktop, Mobile, Overflow & Console QA
- **Mobile navigation (`390×844`):** Opens cleanly showing all 8 routes (`01 Home` → `08 Contact`).
- **Horizontal overflow:** **`0 px`** at `1920`, `1440`, `1280`, `1024`, `768`, `430`, `390`, and `360` px.
- **Console errors / exceptions / failed requests (`>= 400`):** **`0` / `0` / `0`**.

---

## 7. Local Checks & GitHub Sync

- **Checks passed prior to push (`3a3091e`):** `format:check`, `typecheck`, `lint`, `test` (`22/22` in `9.21s`), and `build`.
- **Privacy & Asset Integrity:** `assets-source/` remains gitignored and untouched; zero private source files, original unredacted certificates, or environment secrets uploaded.
- **Production Screenshots:** Saved in `docs/screenshots/deployment/` (`prod-hero-desktop.png`, `prod-selected-work-desktop.png`, `prod-pdf-viewer-ready.png`, `prod-hero-mobile-390.png`, `prod-mobile-menu-390.png`).

---

## 8. Remaining Notes / Known Items

- **Missing project screenshots (honest fallbacks retained):** `PROOF` and `SafeRide AI` were not included in the supplied screenshot ZIP and continue showing clean typography-led fallback frames (`Preview screenshot pending`).
---

## 9. Custom Domain Migration Verification (`https://pranavgaikwad-portfolio.vercel.app/`)

- **Primary Domain Status:** `pranavgaikwad-portfolio.vercel.app` added to existing `portfolio` project (`Production` / `main`), valid/configured (blue checkmark), SSL active.
- **Old Domain Redirect (`308 Permanent Redirect`):**
  - `https://portfolio-green-ten-19.vercel.app/` → `HTTP 308` → `https://pranavgaikwad-portfolio.vercel.app/`
  - `https://portfolio-green-ten-19.vercel.app/projects/proof` → `HTTP 308` → `https://pranavgaikwad-portfolio.vercel.app/projects/proof`
- **Direct HTTPS `200` Verification:** `/`, `/about`, `/projects`, `/projects/pramaansetu`, `/projects/proof`, `/projects/swasthyanet`, `/achievements`, `/certifications`, `/experience`, `/skills`, `/contact`, `/assets/resume/pranav-gaikwad-resume.pdf`, `/assets/projects/proof-preview.webp`, `/pdf.worker.min.mjs`.
- **Live Browser Verification on New Domain:**
  - All 7 checked routes render expected headings with `0` broken images.
  - `InteractiveWaveField` actively animating (`wave_diff: true`).
  - All 4 featured project cards pixel-identical (`306 × 463 px` @ `1440px`) with `imgLoaded: true` on every card including **PROOF**.
  - React-PDF viewer renders cleanly (`920 × 627 px` canvas).
  - `0` console errors, `0` runtime exceptions.
