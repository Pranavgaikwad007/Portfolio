import type { Project } from '../types/portfolio';

/**
 * Strictly limited to the seven approved portfolio projects.
 * Private repository internals are intentionally excluded.
 */
export const projects: Project[] = [
  {
    slug: 'pramaansetu',
    number: '01',
    title: 'PramaanSetu',
    tagline: 'Verify · Share · Trust in Healthcare',
    category: 'Full-Stack & Blockchain',
    collaborationType: 'Individual',
    status: 'Deployed',
    visibility: 'public',
    repoUrl: 'https://github.com/Pranavgaikwad007/PramaanSetu',
    repoLabel: 'Pranavgaikwad007/PramaanSetu',
    liveUrl: 'https://pramaansetu-frontend.vercel.app/',
    summary:
      'Blockchain-backed medical report verification and consent-driven sharing platform enabling hospitals to anchor privacy-preserving cryptographic commitments while keeping sensitive clinical data off-chain.',
    problemStatement:
      'Medical reports shared across hospitals, labs, patients, and external verifiers lack tamper-evident proof of authenticity and granular, revocable patient consent.',
    solution:
      'Combines encrypted off-chain storage with SHA-256 hash verification and Solidity smart contracts so independent verifiers can confirm report integrity and issuer authenticity without exposing confidential patient records.',
    features: [
      'Privacy-preserving on-chain commitments (no PII or raw medical files written on-chain)',
      'Real SHA-256 document integrity verification and issuer authorization checks',
      'Consent-first patient sharing with explicit, scoped, time-bound, and revocable grants',
      'Multi-role design covering patients, hospitals/diagnostic labs, clinicians, and public verifiers',
    ],
    architectureHighlights: [
      'Frontend: React 19 + TypeScript (strict) + Vite + Tailwind CSS v4 deployed on Vercel',
      'Backend: FastAPI + SQLAlchemy 2.0 + Alembic + Pydantic + Pytest',
      'Blockchain: Solidity smart contracts with Hardhat + OpenZeppelin',
      'Roadmap note: Phases 0–2 (Foundation & Backend/DB Integration) completed; Auth, Encryption, On-chain anchoring & live verification scheduled next',
    ],
    techStack: [
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'FastAPI',
      'SQLAlchemy',
      'Alembic',
      'Solidity',
      'Hardhat',
      'OpenZeppelin',
      'PostgreSQL',
      'Supabase',
    ],
    notes:
      'Public frontend live on Vercel; phased full-stack + blockchain architecture actively progressing.',
    featured: true,
    screenshot: {
      webp: '/assets/projects/pramaansetu-preview.webp',
      avif: '/assets/projects/pramaansetu-preview.avif',
      alt: 'PramaanSetu live web interface — Healthcare built on trust landing page',
      width: 1280,
      height: 612,
      objectPosition: 'top',
    },
  },
  {
    slug: 'superrr-selector',
    number: '02',
    title: 'SupeRR Selector',
    tagline: 'Cricket Pressure Intelligence Platform · Rajasthan Royals Challenge',
    category: 'Machine Learning & Data Analytics',
    collaborationType: 'Individual',
    status: 'Deployed',
    visibility: 'public',
    repoUrl: 'https://github.com/Pranavgaikwad007/superrr-selector',
    repoLabel: 'Pranavgaikwad007/superrr-selector',
    liveUrl: 'https://superrr-selector.vercel.app/',
    summary:
      'End-to-end machine learning and sports analytics platform identifying the most reliable T20 batters and bowlers under high-pressure match situations using zero-leakage pre-delivery modeling.',
    problemStatement:
      'Aggregate cricket averages flatten match context, treating routine runs in low-leverage overs the same as clutch performances during high-stakes chases and knockouts.',
    solution:
      'Audits 837 senior IPL & T20I matches (194,014 deliveries since 2022) with dual-innings pressure modeling, Empirical Bayes regularization, and 1,000-iteration bootstrap confidence intervals to rank 291 qualified cricketers.',
    features: [
      'Continuous Pressure Index (0–100) across 1st-innings resource deficit and 2nd-innings win probability leverage',
      'Strict pre-delivery state reconstruction with zero future data leakage',
      'Empirical Bayes shrinkage (N0 = 100 balls) preventing small-sample distortion',
      'Interactive React dashboard with pressure tiers, batter/bowler rankings, and confidence intervals',
    ],
    architectureHighlights: [
      'Data & ML Pipeline: Python 3.11+, Pandas, NumPy, Scikit-learn, PyArrow (39 Pytest unit tests passing)',
      'Dashboard Frontend: React + TypeScript + Vite + Tailwind CSS + Recharts deployed on Vercel',
      'Local Inspection App: Streamlit inspection dashboard (`app.py`) and PDF methodology report',
    ],
    techStack: [
      'Python',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'PyArrow',
      'Pytest',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Recharts',
      'Streamlit',
    ],
    featured: true,
    screenshot: {
      webp: '/assets/projects/superr-selector-preview.webp',
      avif: '/assets/projects/superr-selector-preview.avif',
      alt: 'SupeRR Selector Season 2 dashboard — Rajasthan Royals cricket pressure intelligence',
      width: 1280,
      height: 610,
      objectPosition: 'center',
    },
  },
  {
    slug: 'continuum',
    number: '03',
    title: 'Continuum',
    tagline: 'Agentic Project Continuity & Handover Platform',
    category: 'Agentic AI & Full-Stack',
    collaborationType: 'Hackathon Team',
    status: 'Deployed',
    visibility: 'public',
    repoUrl: 'https://github.com/RehanKwatla/Continuum',
    repoLabel: 'RehanKwatla/Continuum',
    liveUrl: 'https://continuum-j7ka.vercel.app/',
    summary:
      'Collaborative hackathon project (CodeZen India 2026 — Team Cipher) that reconstructs project knowledge from authorised sources into evidence-verified claims and versioned, human-approved handovers.',
    problemStatement:
      'Critical project context lives across scattered documents, commits, issues, and decisions—creating serious knowledge loss when team members leave.',
    solution:
      'Connects authorised documentation and GitHub sources through a LangGraph workflow that extracts claims, cites evidence spans, detects conflicts, and routes decisions through human review before producing a deterministic readiness score and handover.',
    features: [
      'Zero-sign-in Public Demo Workspace pre-loaded with synthetic architecture sources and memory claims',
      'Human-governed AI: LangGraph extracts claims, only human reviewers can mark claims Verified',
      'Hardened 10-step upload pipeline (magic-byte sniffing, secret scanning/redaction, SHA-256 deduplication)',
      'Deterministic readiness engine derived from approved claims and open conflicts (never LLM-decided)',
    ],
    architectureHighlights: [
      'Backend: FastAPI + Pydantic v2 + SQLAlchemy 2 + Alembic + PostgreSQL 16 with pgvector + PyMuPDF',
      'AI Workflow: LangGraph + Gemini adapter with explicit 503 guards when no model key is configured',
      'Frontend: React 18 + TypeScript + Tailwind CSS + TanStack Query + Radix UI + Supabase Auth',
      'Testing noted in repo README: 207 backend tests and 44 frontend tests passing',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'LangGraph',
      'Gemini API',
      'PostgreSQL',
      'pgvector',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'TanStack Query',
      'Supabase',
      'Docker',
    ],
    notes:
      'Collaborative project (RehanKwatla/Continuum). Individual sub-task contributions are intentionally not itemized without verified attribution.',
    featured: true,
    screenshot: {
      webp: '/assets/projects/continuum-preview.webp',
      avif: '/assets/projects/continuum-preview.avif',
      alt: 'Continuum live web interface — People leave. Knowledge stays.',
      width: 1280,
      height: 610,
      objectPosition: 'top',
    },
  },
  {
    slug: 'proof',
    number: '04',
    title: 'PROOF',
    tagline: 'Evidence-Driven AI Coding Assessment Platform',
    category: 'AI Engineering & Developer Tools',
    collaborationType: 'Collaborative',
    status: 'Completed',
    visibility: 'public',
    repoUrl: 'https://github.com/RehanKwatla/PROOF',
    repoLabel: 'RehanKwatla/PROOF',
    summary:
      'Collaborative evidence-backed coding assessment platform pairing real-world coding challenges with a policy-gated AI coach and observable event telemetry for grounded skill evaluation reports.',
    problemStatement:
      'Traditional coding assessments either ban AI tools unrealistically or grade only the final submission, missing how candidates reason, debug, and collaborate with AI.',
    solution:
      'Captures navigation, code edits, test iterations, and AI coaching interactions as structured telemetry events, generating deterministic reports where every evaluation finding cites stored event IDs.',
    features: [
      'Policy-gated AI coach with SSE streaming and deterministic Mock Coach fallback',
      'Observable telemetry timeline capturing revisions, failing test runs, and debugging queries',
      'Evidence-grounded evaluation reports classifying AI contributions (applied-as-is, modified, candidate-authored, rejected)',
      'Contract-driven frontend/backend separation with seeded recruiter and candidate demo sessions',
    ],
    architectureHighlights: [
      'Frontend: React 18 + TypeScript + Vite + Tailwind CSS + React Flow (@xyflow/react) + jsPDF',
      'Backend: Node.js + Express + TypeScript + Prisma ORM (SQLite default for demo resilience)',
      'Safety: Isolated ICodeRunner stub ensures untrusted candidate code never executes in the API process',
    ],
    techStack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'Prisma',
      'SQLite',
      'React Flow',
      'jsPDF',
    ],
    notes:
      'Collaborative project (RehanKwatla/PROOF). Built with team; individual commit attribution intentionally kept factual.',
    featured: false,
  },
  {
    slug: 'saferide-ai',
    number: '05',
    title: 'SafeRide AI',
    tagline: 'Helmet Detection & Traffic Safety Monitoring',
    category: 'Computer Vision & Web',
    collaborationType: 'Individual',
    status: 'Prototype',
    visibility: 'public',
    repoUrl: 'https://github.com/Pranavgaikwad007/SafeRide-AI',
    repoLabel: 'Pranavgaikwad007/SafeRide-AI',
    summary:
      '100% client-side computer vision web prototype for real-time helmet compliance detection via webcam or uploaded media, paired with audio-visual violation alerts and an analytics dashboard.',
    problemStatement:
      'Manual monitoring of helmet compliance in traffic settings is slow and error-prone, while backend-heavy vision setups raise deployment friction for rapid prototyping.',
    solution:
      'Runs TensorFlow.js and a Teachable Machine classification model directly in the browser to classify compliant vs. helmetless riders, trigger Web Audio API siren alerts, and log session metrics in an interactive dashboard.',
    features: [
      'Live webcam helmet detection powered by TensorFlow.js & Teachable Machine',
      'Image and video upload support for offline batch inspection',
      'Instant visual warning banner and Web Audio API siren alert on violations',
      'Traffic safety analytics console with session logs, hourly volume, and printable compliance report',
    ],
    architectureHighlights: [
      'Pure browser-based multi-page web app: `index.html`, `detect.html`, `dashboard.html`, `detect.js`, `main.js`, `style.css`',
      'Zero backend required — inference and alert synthesis run entirely client-side',
    ],
    techStack: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'TensorFlow.js',
      'Teachable Machine',
      'Web Audio API',
    ],
    featured: false,
  },
  {
    slug: 'swasthyanet',
    number: '06',
    title: 'SwasthyaNet',
    tagline: 'Rural Healthcare Early-Warning & Screening Network',
    category: 'Healthcare & Web Application',
    collaborationType: 'Collaborative',
    status: 'Deployed',
    visibility: 'private',
    repoLabel: 'Private repository (Pranavgaikwad007/swasthya_net)',
    liveUrl: 'https://swasthyanet-cyan.vercel.app/',
    summary:
      'Deployed healthcare platform connecting rural citizen self-screening, ASHA community triage, and aggregated health-pressure early-warning signals for primary health facilities.',
    problemStatement:
      'Primary health facilities in rural areas often lack timely community-level screening signals to spot emerging health pressure before cases escalate.',
    solution:
      'Unifies citizen self-screening, ASHA worker triage workflows, and aggregated facility-level early-warning views into a single deployed web experience.',
    features: [
      'Rural citizen self-screening workflow',
      'ASHA community triage interface',
      'Aggregated health-pressure early-warning signals for primary health facilities',
    ],
    architectureHighlights: [
      'Live frontend deployed on Vercel (private source repository — internal code and architecture details intentionally withheld).',
      'Public page indicates Leaflet map visualization styling and modern web typography.',
    ],
    techStack: ['Web Application', 'Leaflet Maps', 'Vercel'],
    notes:
      'Source repository is private (`Pranavgaikwad007/swasthya_net`). Only publicly visible deployment information is listed.',
    featured: true,
    screenshot: {
      webp: '/assets/projects/swasthyanet-preview.webp',
      avif: '/assets/projects/swasthyanet-preview.avif',
      alt: 'SwasthyaNet live web interface — Talk to Health Assistant rural screening network',
      width: 1280,
      height: 608,
      objectPosition: 'top',
    },
  },
  {
    slug: 'foodbridge',
    number: '07',
    title: 'FoodBridge',
    tagline: 'Surplus Food Redistribution Platform',
    category: 'Social Impact & Web Prototype',
    collaborationType: 'Collaborative',
    status: 'Prototype',
    visibility: 'private',
    repoLabel: 'Private repository (SarthakPatil18/foodbridge)',
    summary:
      'Collaborative team prototype connecting food donors, delivery riders, and NGOs through role-based dashboards, food claim workflows, and map-based coordination.',
    problemStatement:
      'Surplus edible food goes to waste when donors, volunteer riders, and NGOs lack a shared real-time coordination workflow.',
    solution:
      'Provides dedicated role-based dashboards enabling donors to list surplus food, NGOs to claim donations, and delivery riders to coordinate pickup and handoff.',
    features: [
      'Role-based dashboards for food donors, delivery riders, and NGOs',
      'Surplus food listing and claim workflows',
      'Map-based logistics coordination concept',
    ],
    architectureHighlights: [
      'Source repository is private (`SarthakPatil18/foodbridge`). Internal implementation details and private code are intentionally not exposed.',
    ],
    techStack: ['Role-Based Web App', 'Map-Based Logistics'],
    notes:
      'Collaborative project (private repository). Description derived strictly from public resume summary.',
    featured: false,
    screenshot: {
      webp: '/assets/projects/foodbridge-preview.webp',
      avif: '/assets/projects/foodbridge-preview.avif',
      alt: 'FoodBridge web interface — Food should reach people before it becomes waste.',
      width: 1280,
      height: 608,
      objectPosition: 'top',
    },
  },
];
