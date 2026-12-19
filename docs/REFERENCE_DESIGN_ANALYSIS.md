# Reference Design Analysis

This document records verified design, typography, color, layout, motion, and multi-page structural findings extracted from the live primary and secondary reference portfolios.

---

## 1. Primary Visual Design Reference (Highest Priority)

- **URL:** `https://sarthak-sharma-portfolio-six.vercel.app/`
- **Page Title:** `Sarthak Sharma | Product Builder & Technical Educator`
- **Inspection Method:** Live browser inspection at `1440×900` desktop viewport, full bundled CSS extraction (`/_next/static/immutable/chunks/0iq7fb4p5uuum.css`), DOM inspection of `/` and `/work` (`HTTP 200`).
- **Saved Desktop Screenshots (captured on disk):**
  - Hero (`1440×900`): `C:\Users\PRANAV GAIKWAD\.gemini\antigravity\brain\83ebb3df-766f-4f0d-a25f-a32ae01d2084\browser_sandbox\screenshots\step_2_shot_1.png`
  - About / Perspective (`#about`, `1440×900`): `...\step_8_shot_1.png`
  - Selected Work / Cards (`#work`, `1440×900`): `...\step_8_shot_2.png`
  - Contact & Footer (`#contact`, `1440×900`): `...\step_12_shot_1.png`

> **Blocker Note (Transparent Disclosure):** Saving live screenshots for `/work` and the `390×844` mobile viewport failed because the host `C:` drive had only `0.01 GB` free (`There is not enough space on the disk.`). However, `/work` HTML headings/routes and ALL responsive CSS breakpoints (`<=1050px`, `<=1000px`, `<=900px`, `<=700px`, `<=360px`) were successfully fetched and inspected directly. Freeing space on `C:` will allow capturing those two additional screenshots immediately.

### Exact Color Palette (from `:root` CSS variables)

| Token | Value | Role |
| :--- | :--- | :--- |
| `--bg` | `#030303` | Primary page background (deep obsidian black) |
| `--surface` | `#0b0b0b` | Card & section surface |
| `--ink` | `#f1eee8` | Warm off-white primary text |
| `--muted` | `#aaa9a4` | Secondary body copy |
| `--blue` *(actual warm accent)* | `#ff8c59` | Signature warm terracotta/orange accent (selection, focus ring, progress bar, hover states, section markers) |
| `--line` | `#ccdcf524` (`rgba(204, 220, 245, 0.14)`) | Subtle translucent hairlines, vertical grid lines, dividers |
| Nav glass fill | `linear-gradient(115deg,#eee4d710,#eee4d703 44%,#c2c9d60b),#11100fb8` | Floating dark frosted glass navigation bar |
| Proof strip fill | `#101010e8` | Subtle elevated band below hero |

### Exact Typography & Scale

- **Display Serif:** `Instrument Serif` (weight `400`, both `normal` and `italic` `.woff2`) — used for hero wordmark `h1`, navbar brand, section `h2` headlines, and project card `h3` headings. Italicized accent words use subtle metallic gradient (`linear-gradient(110deg, #f1f1f1, silver)`).
- **Body Sans:** `DM Sans` (variable `100–1000`, `font-display: swap`) — clean UI copy, nav links, body paragraphs, buttons.
- **Technical Mono:** Monospace labels (`7px–11px`, uppercase, `letter-spacing: 1px–2px`) — eyebrows (`01 / PRESENCE`), card indices (`01`, `02`, `03`), hero kickers, footer metadata, motion toggle.
- **Verified Sizes:**
  - `h1`: `clamp(72px, 8.5vw, 146px)`, `line-height: 1.02`, `letter-spacing: -0.075em`, `font-weight: 480`
  - `h2`: `clamp(40px, 4.8vw, 78px)`, `line-height: 1.08`, `letter-spacing: -0.055em`, `font-weight: 450`
  - `h3` (project captions): `clamp(28px, 2.8vw, 46px)`, `letter-spacing: -1.5px`, `line-height: 1.15`
  - Body `p`: `13px–17px`, `line-height: 1.75`
  - Nav links: `12px`, `#d5d0c8` (hover `#fff5e5`)
  - Navbar brand: `26px`, `Instrument Serif`, `letter-spacing: -0.6px`

### Navigation Bar, Hero & Portrait Treatment

- **Floating Glass Navbar:** `position: fixed; top: 16px; max-width: 1120px; height: 68px; border-radius: 22px; backdrop-filter: blur(20px) saturate(135%)` with subtle `1px` light border (`#e7e1d52b`) and specular top highlight. Hides gracefully on downward scroll (`translateY(calc(-100% - 24px))`).
- **Hero Layout (`100svh`, `min-height: 850px`, `max-height: 1150px`):**
  - 6-column vertical hairline grid overlay fading out smoothly (`mask-image: linear-gradient(#000, #0000 92%)`).
  - Centered monochrome portrait with warm rim lighting seamlessly blended into `#030303` via bottom gradient fade (`linear-gradient(#0000 46%, #030303 98%)`). **Pranav's supplied `Profile photograph.png` already has a pure `#000000` background, B&W contrast, and warm golden rim lighting — making it a natural match for this exact composition.**
  - Huge centered `Instrument Serif` name overlay (regular first name + italic surname), concise subtitle, pill CTA (`Explore my work ↓`) + underlined arrow link (`Start a conversation ↗`).
  - Corner monospace micro-labels + bottom-left vertical amber scroll line + bottom-right fixed `MOTION ON` toggle.

### Interactive Elements, Scroll & Motion

- **Top Progress Bar:** Fixed `2px` `#ff8c59` bar scaling horizontally with scroll progress.
- **Smooth Scroll & Reveals:** Lenis smooth scroll + scroll-triggered vertical reveals (`data-reveal="true"`, `translateY(35px)`).
- **Motion Preference Toggle:** Bottom-right floating `MOTION ON / OFF` button toggling `html[data-motion]`.
- **Interactive Buttons:**
  - `.pill-link`: Rounded glass pill that fills `#ff8c59` with `#0c0c0c` text on hover (`translateY(-2px)`).
  - `.text-link`: Bottom hairline link with arrow whose gap widens and turns `#ff8c59` on hover.
  - `.work-artwork-arrow`: `48×48` circular glass arrow button rotating `45deg` on hover.
- **Project Showcase:** 2-column `.work-gallery` grid with featured lead item spanning full width (`1 / -1`), subtle `clip-path` image reveal, monospace index + category + `Instrument Serif` title + summary + arrow CTA.
- **Footer:** Oversized wordmark, horizontal social links with `↗`, circular back-to-top button (`↑`), thin divider, and 3-column monospace legal/location bar.
- **Responsive Breakpoints:** `<=1050px`, `<=1000px`, `<=900px` (collapses nav into `.menu-toggle` hamburger + glass dropdown; hero `min-height: 760px`), `<=700px` (stacked grids), `<=360px`.
- **Note on `/work`:** Inspected via HTML (`HTTP 200`, title `Selected work — Sarthak Sharma`, `h1: Built to matter.`) — clean dedicated index linking to individual case-study pages (`/work/<slug>`).

---

## 2. Secondary Structural Reference (Multi-Page Architecture)

- **URL:** `https://portfoliosukrut.vercel.app/index.html`
- **Inspection Method:** Full HTTP crawl of homepage and all 7 internal pages (`HTTP 200` on all 8 URLs).
- **Blocker Note:** Screenshot capture blocked by host `C:` drive free space (`0.01 GB`). All HTML structures, navigation maps, headings, and interactive section patterns were retrieved cleanly.

### Discovered Routes & Page Map

| Route | Title | Purpose / Sections |
| :--- | :--- | :--- |
| `/index.html` | `Sukrut Dusane \| AI/ML Engineer & Full-Stack Developer` | Curated homepage highlights: Hero, Currently Building, Featured Projects, Experience & Education, Competitions, Certifications, Contact CTA |
| `/about.html` | `About` | Engineering philosophy / 4 approach pillars |
| `/projects.html` | `Projects` | Dedicated catalog with structured case-study breakdown modal/view (Architecture Pipeline, Problem, Solution, Implementation, Tech Stack) |
| `/skills.html` | `Skills & Technologies` | 4-group skill dashboard with interactive skill detail breakdown |
| `/qualifications.html` | `Experience & Education` | Technical roles/internships timeline + academic record |
| `/participations.html` | `Competitions` | Competition/hackathon cards with inline Certificate Preview modal |
| `/certifications.html` | `Certifications` | Categorized certifications grid (AI/GenAI, ML & Data, Programming & Systems) with direct certificate links |
| `/contact.html` | `Contact` | Direct reach-out, developer profiles, resume access |

### Combined Architecture Strategy for Pranav's Portfolio

- **Visual Layer (from Primary Reference):** Obsidian `#030303` canvas, `#0b0b0b` surfaces, `#f1eee8` warm ink, `#ff8c59` terracotta accent, `Instrument Serif` + `DM Sans` + `JetBrains Mono`, floating glass navbar, portrait-blended hero, scroll progress bar, motion toggle, editorial project gallery, and refined footer.
- **Structural Layer (from Secondary Reference):** Dedicated multi-page React Router architecture with all 10 required routes (`/`, `/about`, `/projects`, `/projects/:slug`, `/achievements`, `/certifications`, `/experience`, `/skills`, `/contact`, and custom 404). Homepage presents curated highlights linking directly to each dedicated subpage.
- **Originality Commitment:** Zero assets, text, or proprietary code copied from either reference owner. All content, photography, certificates, and project data belong strictly to Pranav Gaikwad.
