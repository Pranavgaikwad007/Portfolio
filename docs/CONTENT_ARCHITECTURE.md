# Content & Route Architecture

This document defines the frontend-only React + TypeScript architecture, single-source-of-truth data model, and multi-page routing map ready for Phase 1 UI implementation.

---

## 1. Approved Technical Stack

- **UI & Language:** React `19`, TypeScript `~5.7` (`strict: true`, `noUncheckedIndexedAccess: true`)
- **Build & Routing:** Vite `6`, React Router (`react-router-dom` `7`)
- **Styling:** Tailwind CSS `4` (`@tailwindcss/vite`) with primary reference CSS variables in `src/index.css`
- **Motion & Icons:** `motion` (`12`), `gsap` (`3`), `lucide-react`
- **Document Viewing:** `react-pdf` + `pdfjs-dist` (installed for Phase 1 certificate lightbox / PDF viewer)
- **Quality & Testing:** ESLint `9` (flat config), Prettier `3.5`, Vitest `3` + React Testing Library + `jsdom`
- **Hosting Model:** 100% frontend-only static SPA suitable for Vercel (`vercel.json` SPA rewrites configured). No database, auth, Supabase, or backend introduced.

---

## 2. Directory Structure

```text
D:\Pranav_Portfolio\
├── assets-source/          # Original untouched assets (gitignored)
├── .work/                  # Temporary extraction/verification scripts (gitignored)
├── docs/                   # Phase 0.1 architecture & verification docs
├── public/assets/
│   ├── achievements/       # 15 unique achievement certs (webp, avif, pdf)
│   ├── certificates/       # 13 unique course certs (webp, avif, pdf)
│   ├── organizations/      # Ready for verified org marks
│   ├── profile/            # Optimized portrait derivatives (webp, avif, jpg)
│   ├── projects/           # Ready for Phase 1 project screenshots
│   └── resume/             # Sanitized 1-page public resume PDF
└── src/
    ├── components/
    │   ├── layout/         # SiteShell.tsx (placeholder nav & footer)
    │   └── ui/             # PlaceholderBadge.tsx (ready for Phase 1 UI kit)
    ├── data/               # Strongly typed single source of truth
    │   ├── profile.ts
    │   ├── socials.ts
    │   ├── education.ts
    │   ├── organizations.ts
    │   ├── projects.ts     # Strictly 7 approved projects
    │   ├── achievements.ts # 15 verified achievements (incl. CodeZen India 2026)
    │   ├── certifications.ts # 13 verified certifications (excl. Infosys ML)
    │   ├── experience.ts   # Cisco AI Internship, ASTRA, AlgoVeda, AgentCraft 2026
    │   ├── skills.ts       # 4 grouped skill categories
    │   ├── stats.ts        # Pure dynamic runtime counters (no hardcoded totals)
    │   └── index.ts
    ├── hooks/              # useDocumentTitle.ts
    ├── pages/              # All 10 required route placeholders
    ├── test/               # Vitest setup + foundation data/routing tests
    ├── types/portfolio.ts  # Strict domain interfaces
    ├── App.tsx             # React Router configuration
    ├── index.css           # Reference design tokens
    └── main.tsx
```

---

## 3. Required Routes

| Path | Page Component | Purpose |
| :--- | :--- | :--- |
| `/` | `HomePage` | Hero + curated highlights (featured projects, key achievements, certifications, dynamic stats) with `View All` links |
| `/about` | `AboutPage` | Personal overview, MITAOE education, HSC/SSC percentages |
| `/projects` | `ProjectsPage` | Full catalog of the 7 approved projects |
| `/projects/:slug` | `ProjectDetailPage` | Dedicated case study (problem, solution, features, architecture, stack, repo/live links) |
| `/achievements` | `AchievementsPage` | All 15 verified achievements with sanitized certificate preview & partner organizations underneath |
| `/certifications` | `CertificationsPage` | All 13 verified course certifications with sanitized certificate preview, issuer & skills developed underneath |
| `/experience` | `ExperiencePage` | Cisco AICTE AI Internship (Jun–Aug 2026), ASTRA, AlgoVeda MITAOE, AgentCraft 2026 |
| `/skills` | `SkillsPage` | Grouped technical skills |
| `/contact` | `ContactPage` | Location, email, GitHub, LinkedIn, Instagram, sanitized public resume download |
| `*` | `NotFoundPage` | Custom 404 fallback |

---

## 4. Dynamic Statistics Contract

All counts in the UI come exclusively from `getPortfolioStats()` in `src/data/stats.ts`:

- `totalUniqueCertificates`: `achievements.length + certifications.length` → **28**
- `totalAchievements`: **15** (12 Hackathons, 2 Competitions, 1 Internship)
- `totalCertifications`: **13**
- `totalProjects`: **7** (5 public repos, 4 live Vercel deployments)
- `totalOrganizations`: **49**
- `totalSkills`: **40**
- `totalExperienceEntries`: **4**

No static number literals are hardcoded in components.
