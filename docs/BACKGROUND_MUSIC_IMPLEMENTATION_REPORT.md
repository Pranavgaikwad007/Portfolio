# Background Music Player — Implementation & Verification Report

**Portfolio:** Pranav Gaikwad — *Student by Profession. Builder by Passion.*  
**Workspace:** `D:\Pranav_Portfolio`  
**Official Repository:** `https://github.com/Pranavgaikwad007/Portfolio` (`main`)  
**Primary Production URL:** `https://pranavgaikwad-portfolio.vercel.app/`  
**Implementation Commit:** `502410de1bda8207ef58639dbc89a98b28842d6a`  
**Live Entry Bundle:** `/assets/index-8UAgd2Ty.js`  
**Completed:** 21 December 2026

---

## 1. Music Source & Licensing Status

- **Workspace audit:** Searched `D:\Pranav_Portfolio` (including `assets-source/` and `public/assets/`) for `.mp3`, `.wav`, `.ogg`, `.m4a`, `.flac`, and `.aac`. **Zero audio files were supplied.**
- **Copyright compliance:** Did **not** download or commit copyrighted *Cornfield Chase* (Hans Zimmer / Interstellar) audio from unauthorized sources, and did **not** bundle any unverified placeholder recording pretending to be Hans Zimmer.
- **Configurable drop-in path:** `public/assets/audio/cornfield-chase.mp3` (documented in `src/data/audio.ts` and `public/assets/audio/README.md`).
- **How to enable playback:** Place a legally obtained, licensed MP3 at `public/assets/audio/cornfield-chase.mp3`, set `assetBundled: true` in `src/data/audio.ts` (or set a licensed `fallbackSrc`), commit/push, and Vercel auto-deploys it.
- **Current live behavior:** Gracefully reports the **Music unavailable** (`No audio`) state after an explicit Play click — zero `404` console spam on page load (uses `preload="none"` + lazy `src` assignment on gesture) and zero unhandled promise rejections.

---

## 2. Files Created & Modified

### Created
- `src/data/audio.ts` — Centralized config (`src`, `fallbackSrc: null`, `intendedTrackTitle`, `intendedComposer`, `defaultVolume: 0.12`, `fadeInMs: 900`, `fadeOutMs: 180`, `assetBundled: false`, `storageKey: 'pg-music-pref'`).
- `public/assets/audio/README.md` — Drop-in instructions and licensing notice.
- `src/context/BackgroundMusicContext.tsx` — Single persistent app-root provider managing one shared `HTMLAudioElement`, smooth fade-in/out, loop, `statusRef` anti-stale-closure `ended` backup, `NotAllowedError` detection across realms, and graceful `unavailable` fallback.
- `src/components/shared/MusicToggle.tsx` — Minimal dark-editorial pill with `#ff8c59` icon, 3 subtle equalizer bars (animated strictly when `playing && motionEnabled`), dynamic ARIA labels, and concise tooltip.
- `src/test/backgroundMusic.test.tsx` — 6 automated unit/integration tests.
- `docs/screenshots/background-music/` & `docs/screenshots/background-music/prod/` — Desktop and mobile QA screenshots + JSON reports.

### Modified
- `src/App.tsx` — Mounted `<BackgroundMusicProvider>` at the root outside `<BrowserRouter>` and `<AppRoutes>`.
- `src/components/layout/AppLayout.tsx` — Docked `<MusicToggle />` and `<MotionToggle />` together in a shared fixed bottom-right flex container with safe-area offset (`bottom-[max(0.875rem,env(safe-area-inset-bottom))] right-3.5 sm:bottom-5 sm:right-5`).
- `src/components/shared/MotionToggle.tsx` — Removed duplicate `fixed` positioning so both controls align side-by-side with zero overlap.
- `src/components/home/Hero.tsx` & `src/components/layout/Footer.tsx` — Widened desktop right padding clearance from `sm:pr-28` to `sm:pr-56` for the twin pill dock.
- `src/index.css` — Added lightweight `@keyframes eq-bar-pulse` / `.eq-bar` equalizer styles, disabled cleanly under `html[data-motion='off']` and `prefers-reduced-motion: reduce`.

---

## 3. Playback Architecture & Accessibility

- **Zero autoplay with sound:** Always starts in `'off'` state even if `pg-music-pref` was previously `'on'`.
- **Smooth ambient fades:** `requestAnimationFrame` ease-out fade-in from `0` → `0.12` (12%) over `900ms`, and crisp `180ms` fade-out before calling `audio.pause()` (preserving exact `audio.currentTime` for seamless resume).
- **Single persistent instance:** One `new Audio()` instance held in `useRef` above the router; navigating across `/`, `/about`, `/projects`, `/projects/:slug`, `/achievements`, `/certifications`, `/experience`, `/skills`, `/contact`, and PDF viewer modals never restarts playback or creates duplicate audio elements.
- **Reduced motion & `Motion OFF`:** Equalizer bars stop animating cleanly under both `data-motion='off'` and `@media (prefers-reduced-motion: reduce)`; control entrance skips animation when motion is off.
- **Keyboard & ARIA:** Native `<button type="button">` with visible focus outline, `aria-pressed={isPlaying}`, dynamic `aria-label` per state (`Play` / `Pause` / `Resume` / `Unavailable`), and `title` tooltip.
- **Privacy-conscious preference storage:** Stores only `'on' | 'off'` under `localStorage['pg-music-pref']` inside `try/catch`; never auto-enables audio when saved preference is `'off'`.

---

## 4. Verification & Testing Results

### Automated Checks
- `npm.cmd run format:check` — **PASS**
- `npm.cmd run typecheck` (`tsc -b --noEmit`) — **PASS**
- `npm.cmd run lint` (`eslint .`) — **PASS** (`0` errors, `0` warnings)
- `npx.cmd vitest run --no-file-parallelism` — **PASS** (`3` files, **`29/29`** tests passing, including all `6/6` background music tests)
- `npm.cmd run build` — **PASS** (`dist/assets/index-BVYl73A1.js`: `365.83 kB` raw / `110.39 kB` gzip; only `+5.9 kB` raw / `+2.0 kB` gzip vs Phase 3 baseline, zero chunk warnings)

*Real bugs caught & fixed during testing:*
1. `handleEnded` closure read stale `status` → switched to `statusRef`.
2. `DOMException instanceof Error` returned `false` in `jsdom` for `NotAllowedError` → checked `err.name` safely across JS realms.
3. Removed non-default Tailwind v4 `xs:` class and unused `Volume2` import from `MusicToggle.tsx`.

### Local & Live Production Browser QA
Tested with headless Chrome CDP on both `http://127.0.0.1:5173` and `https://pranavgaikwad-portfolio.vercel.app`:

| Check | Local | Live Production |
| :--- | :---: | :---: |
| Initial status | `'off'` (`aria-pressed="false"`) | `'off'` (`aria-pressed="false"`) |
| Unhandled rejections / console errors | `0` | `0` |
| Click Play (no licensed MP3 bundled) | `'unavailable'` (graceful) | `'unavailable'` (graceful) |
| SPA navigation persistence (`/` → `/projects`) | Present, status preserved | Present, status preserved |
| DOM duplicate `<audio>` elements | `0` | `0` |
| Horizontal overflow (`1440, 1280, 1024, 768, 430, 390, 375, 360` px) | `0 px` all 8 widths | `0 px` all 8 widths |
| Docked pill overlap (`pillsOverlap`) | `false` all 8 widths | `false` all 8 widths |
| Footer overlap (`1440, 390, 375, 360` px) | `false` | `false` |

---

## 5. GitHub & Vercel Deployment Verification

- **Commit:** `502410de1bda8207ef58639dbc89a98b28842d6a` (`main`)
- **Remote verification:** `git rev-parse HEAD` == `git ls-remote origin main` == `502410de1bda8207ef58639dbc89a98b28842d6a`
- **Production URL:** `https://pranavgaikwad-portfolio.vercel.app/` (existing Vercel project `portfolio`, no duplicate project or domain created)
- **Live deploy status:** Ready (`/assets/index-8UAgd2Ty.js` verified serving live on Poll 1)
- **Copyright safety:** Zero unlicensed or copyrighted audio files committed.

---

## 6. Remaining Limitations

1. **Audible soundtrack pending licensed file:** Until you place a legally licensed MP3 at `public/assets/audio/cornfield-chase.mp3` (and set `assetBundled: true`), clicking the music control intentionally shows the honest `No audio` / **Music unavailable** state.
2. **Real-audio live acoustic check:** Play, pause, resume position preservation, fade-in/fade-out, and loop were verified via mocked `Audio` unit/integration tests; real MP3 audible listening should be checked once you drop in your licensed file.
3. **Browser autoplay policy:** Even after enabling music once, browsers block audible autoplay after a full page reload until the visitor clicks the music button again.
