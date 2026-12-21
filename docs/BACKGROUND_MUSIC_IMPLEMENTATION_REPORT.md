# Background Music Player — Implementation & Verification Report

**Portfolio:** Pranav Gaikwad — *Student by Profession. Builder by Passion.*  
**Workspace:** `D:\Pranav_Portfolio`  
**Official Repository:** `https://github.com/Pranavgaikwad007/Portfolio` (`main`, **public** repository)  
**Primary Production URL:** `https://pranavgaikwad-portfolio.vercel.app/`  
**Player Implementation Commit (live):** `502410de1bda8207ef58639dbc89a98b28842d6a` (`docs`: `0d1c6b57587e70275b4326b26990c21d955d86c9`)  
**Updated:** 22 December 2026

---

## 1. Supplied Audio File Inspection

| Property | Verified Value |
| :--- | :--- |
| Original upload filename | `uploaded_media_1797878309691.mp3` |
| Destination path (local) | `public/assets/audio/cornfield-chase.mp3` |
| Bit-exact SHA-256 | `695ADAB3303ABC150F3B7443DF25A438E8D19BEE28C5EDB35A7EF0161B584903` |
| Format / Codec | MPEG1 Layer III (`.mp3`), **no ID3v2 tags** |
| Channels / Sample Rate / Bitrate | Stereo · `48,000 Hz` · `192 kbps` |
| File Size | `1,447,488` bytes (`1.38 MB`) — zero re-encoding or compression |
| Decoded Duration (Chrome) | `60.244188` seconds (`~1:00.24`) |
| `HTMLMediaElement.readyState` | `4` (`HAVE_ENOUGH_DATA`), `error: null` |

---

## 2. Local Integration Changes

- Copied the supplied MP3 bit-for-bit to `public/assets/audio/cornfield-chase.mp3`.
- Updated `assetBundled: true` in `src/data/audio.ts` (volume remains `0.12` / 12%, `fadeInMs: 900`, `fadeOutMs: 180`, `loop: true`, `preload: 'none'`).
- Existing `BackgroundMusicContext.tsx`, `MusicToggle.tsx`, `AppLayout.tsx`, equalizer animations, SEO, routes, PDF viewer, and portfolio design remain completely unchanged.

---

## 3. Real-Audio Chrome Playback Verification (Local `http://127.0.0.1:5173/`)

Verified against the **actual supplied MP3** decoded by headless Chrome (`docs/screenshots/background-music/real-audio/real_audio_qa.json`):

| # | Check | Result |
| :---: | :--- | :--- |
| 1 | Initial load does not autoplay or preload | **PASS** — `status: "off"`, `paused: true`, `preload: "none"`, `srcAttr: null`, `volume: 0` |
| 2 | Clicking Play decodes & starts supplied MP3 | **PASS** — `status: "playing"`, `ariaPressed: "true"`, `readyState: 4`, `error: null`, `duration: 60.244s` |
| 3 | Correct track tooltip & equalizer bars | **PASS** — `"Playing: Cornfield Chase — click to pause"`, `eqBarsCount: 3` |
| 4 | Smooth fade-in to 12% volume | **PASS** — `volume` sampled `0.033` at `280ms` → settled `0.12` |
| 5 | Playback advances continuously | **PASS** — `1.045s` → `2.284s` |
| 6 | SPA navigation across all 8 routes + project detail | **PASS** — `/about` (`2.75s`) → `/projects` (`3.22s`) → `/projects/pramaansetu` (`3.70s`) → `/achievements` (`4.17s`) → `/certifications` (`4.63s`) → `/experience` (`5.10s`) → `/skills` (`5.56s`) → `/contact` (`6.03s`), `activeInstances: 1`, never paused/restarted |
| 7 | Opening Certificate PDF viewer modal | **PASS** — `modalOpen: true` on `/achievements`, continued playing at `7.31s` |
| 8 | Pause & fade-out preserving `currentTime` | **PASS** — paused at `7.840s`, `volume: 0`, `stayed_paused: true` |
| 9 | Resume continues from paused position | **PASS** — resumed from `7.840s` → `9.050s`, `volume: 0.12` |
| 10 | Loop at end of track | **PASS** — seeked to `duration - 0.6s`, looped cleanly to `0.745s` (`paused: false`) |
| 11 | Page reload does NOT autoplay | **PASS** — `savedPref: "on"`, `status: "off"`, `paused: true`, `ariaLabel: "Play background music (click to resume)"` |
| 12 | Mobile `375px` real playback & layout | **PASS** — `status: "playing"`, `volume: 0.12`, `eqBars: 3`, `overflowX: 0`, `pillsOverlap: false` |
| 13 | Duplicate DOM `<audio>` elements & console errors | **PASS** — `domAudioCount: 0`, `qa_errors: []` |

*Note:* React `<StrictMode>` constructs/cleans up an extra throwaway mount in dev (`firstReleasedSrc: null`); only one active audio instance ever loads or plays.

---

## 4. Automated Checks & Build

- `npm.cmd run format:check` — **PASS**
- `npm.cmd run typecheck` — **PASS**
- `npm.cmd run lint` — **PASS**
- `npm.cmd run build` — **PASS** (`5.29s`, `dist/assets/index-TgGau82N.js`: `365.84 kB` raw / `110.39 kB` gzip)

---

## 5. Screenshots

- `docs/screenshots/background-music/real-audio/home-playing-desktop.png`
- `docs/screenshots/background-music/real-audio/home-playing-375px.png`
- `docs/screenshots/background-music/real-audio/prod-playing-desktop.png`
- `docs/screenshots/background-music/real-audio/real_audio_qa.json`
- `docs/screenshots/background-music/real-audio/prod_real_audio_qa.json`

---

## 6. GitHub & Vercel Production Deployment Verification

- **Owner confirmation:** Portfolio owner confirmed permission/license to publish the supplied MP3 in the public GitHub repository (`https://github.com/Pranavgaikwad007/Portfolio`) and deploy to Vercel.
- **Audio integration commit:** `4dee5da551dd11bc75febbd40733597c5da6948f` (`main`, verified matching `git ls-remote origin main`).
- **Live MP3 endpoint:** `https://pranavgaikwad-portfolio.vercel.app/assets/audio/cornfield-chase.mp3` — `HTTP 200` (`audio/mpeg`, `1,447,488` bytes) and `HTTP 206` byte-range streaming (`Accept-Ranges: bytes`, `X-Vercel-Cache: HIT`).
- **Live Chrome production playback (`prod_real_audio_qa.json`):**
  - Initial: `status: "off"`, `paused: true`, `preload: "none"`, `srcAttr: null`
  - Playing: `status: "playing"`, `eqBars: 3`, `duration: 60.244s`, `volume: 0.12`, `readyState: 3`, `loop: true`, `error: null`
  - Tooltip: `"Playing: Cornfield Chase — click to pause"`
  - SPA navigation (`/` → `/projects`): remained `playing`, `time: 0.941s` → `1.840s`
  - Pause / Resume: paused cleanly at `2.060s` (`volume: 0`), resumed to `3.170s` (`volume: 0.12`)
  - Console / unhandled errors: `0` (`qa_errors: []`)
- **Performance impact:** Initial page load still downloads `0` bytes of audio (`preload="none"` + lazy `src` assignment on Play click). The `1.38 MB` MP3 is fetched only when a visitor explicitly presses Play.
- **Remaining note:** On slow connections, the button waits briefly for `audio.play()` to buffer initial frames before switching from `Sound off` to `Sound on`. No duplicate Vercel project or GitHub repository was created.
