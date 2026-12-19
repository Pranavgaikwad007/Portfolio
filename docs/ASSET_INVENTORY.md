# Public Asset Inventory & Privacy Audit

All original source files remain **100% untouched** inside `D:\Pranav_Portfolio\assets-source\` (verified byte-for-byte via SHA-256 against the pre-Phase 0.1 baseline). Both `assets-source/` and `.work/` are excluded from Git tracking via `.gitignore`.

---

## 1. Directory Summary (`public/assets/`)

| Folder | Files | Total Size | Contents |
| :--- | ---: | ---: | :--- |
| `public/assets/profile/` | 7 | `302.4 KB` | Optimized hero portrait (`avif`, `webp` at `1448`, `960`, `640` px + `jpg` fallback) |
| `public/assets/achievements/` | 45 | `3,616.7 KB` | 15 unique achievement certs × 3 formats (`.webp`, `.avif`, flattened `.pdf`) |
| `public/assets/certificates/` | 39 | `2,188.4 KB` | 13 unique course/assessment certs × 3 formats (`.webp`, `.avif`, flattened `.pdf`) |
| `public/assets/resume/` | 1 | `8.0 KB` | Single-page sanitized public resume PDF (no phone number or internal IDs) |
| `public/assets/projects/` | 0 | `0 KB` | Reserved for Phase 1 verified project screenshots |
| `public/assets/organizations/` | 0 | `0 KB` | Reserved for verified organization marks (none fabricated) |
| **Total** | **92** | **~5.97 MB** | Every referenced path in `src/data/*.ts` verified on disk |

---

## 2. Dynamic Certificate Count Verification

- **Raw certificate PDF occurrences inspected:** 31 (15 direct + 11 in `All Certificates Zip file.zip` + 5 in `SIP CERTIFICATES.zip`)
- **Exact SHA-256 duplicate pairs removed:** 3 (`DATATHON_2026_CERTIFICATE.pdf`, `Gold Luxury Certificate Of Completion LOGO Competition.pdf`, `ISRO Bharatiya Antariksh Hackathon 2026.pdf`)
- **Unique verified certificates:** **28**
  - **Achievements (`public/assets/achievements/`):** **15** (12 Hackathons + 2 Competitions + 1 Internship)
  - **Certifications (`public/assets/certificates/`):** **13** (Courses & Assessments; `NASSCOM CERTIFICATE.pdf` kept as 1 item with 2 pages in its sanitized PDF)
- **Exclusions applied:**
  - Infosys Machine Learning coursework **excluded** (no supporting certificate file).
  - Questionable `1934 hrs` duration on the CII certificate **omitted** from card metadata.
  - ASTRA Logo Design Competition win corrected to **21 September 2025**.
  - CodeZen India 2026 included and verified.

---

## 3. Permanent Redaction & Sanitization Log

All public certificate PDFs are **flattened, image-only PDFs** generated from rendered pixels so no hidden PDF text layer, embedded metadata, or removable overlay survives.

| Asset | Sensitive Fields Permanently Removed | Verification |
| :--- | :--- | :--- |
| `certificates/cii-applied-ml-ai-2026.{webp,avif,pdf}` | Father's name, Date of Birth, Enrolment Number, QR code (cropped outer white margins) | Visually inspected + automated 0-text-layer check passed |
| `achievements/cisco-aicte-ai-virtual-internship-2026.{webp,avif,pdf}` | Student ID | Visually inspected + automated 0-text-layer check passed |
| `achievements/codersinpune-hackathon-2026.{webp,avif,pdf}` | Browser print header/footer whitespace cropped cleanly | Visually inspected |
| `certificates/ibm-learn-javascript-2026.{webp,avif,pdf}` | Browser print header/footer whitespace cropped cleanly | Visually inspected |
| `resume/pranav-gaikwad-resume.pdf` | Personal phone number removed; regenerated from scratch as a clean 1-page public PDF | Visually inspected + automated regex check passed |

---

## 4. Profile Photograph Optimization

| File | Dimensions | Format | Purpose |
| :--- | :---: | :---: | :--- |
| `pranav-profile.avif` / `.webp` | `1448 × 1086` | AVIF / WebP | Desktop hero / high-DPI (`54 KB` WebP, `61 KB` AVIF — 95% reduction vs `1.10 MB` PNG) |
| `pranav-profile-960.avif` / `.webp` | `960 × 720` | AVIF / WebP | Tablet / standard viewport |
| `pranav-profile-640.avif` / `.webp` | `640 × 480` | AVIF / WebP | Mobile hero |
| `pranav-profile.jpg` | `1448 × 1086` | Progressive JPEG | Legacy fallback |

Original `assets-source/Profile photograph.png` remains untouched.

---

## 5. Automated Integrity & Privacy Checks

Run via `python D:\Pranav_Portfolio\.work\verify_phase01.py`:

- `[PASS]` `assets-source/` integrity: all **19** original files byte-identical (SHA-256 verified).
- `[PASS]` Privacy scan: **0** occurrences of phone number, DOB, enrolment number, student ID, or `1934 hrs` across all `src/` files and all **29** public PDFs.
- `[PASS]` Asset path resolution: all **92** asset paths referenced in `src/data/*.ts` exist under `public/`.
