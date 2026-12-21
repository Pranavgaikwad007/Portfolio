export interface BackgroundAudioConfig {
  /** Preferred path for a legally licensed Cornfield Chase MP3 supplied by the portfolio owner. */
  src: string;
  /** Optional legally licensed fallback instrumental URL/path. Null until supplied. */
  fallbackSrc: string | null;
  /** Human-readable track title displayed in accessible metadata once a licensed track is configured. */
  intendedTrackTitle: string;
  /** Intended composer credit for documentation and future licensed drop-in. */
  intendedComposer: string;
  /** Comfortable ambient default volume (12%). */
  defaultVolume: number;
  /** Smooth fade-in duration in milliseconds. */
  fadeInMs: number;
  /** Crisp fade-out duration in milliseconds before pausing. */
  fadeOutMs: number;
  /** Whether a verified audio file is currently bundled in public/assets/audio/. */
  assetBundled: boolean;
  /** Browser storage key for visitor preference ('on' | 'off'). */
  storageKey: string;
}

/**
 * Centralized background music configuration.
 *
 * Licensing note:
 * No copyrighted recording is committed to this repository.
 * To enable playback, place your legally licensed MP3 at:
 *   public/assets/audio/cornfield-chase.mp3
 * and set `assetBundled: true` (or supply a licensed `fallbackSrc`).
 */
export const BACKGROUND_AUDIO_CONFIG: BackgroundAudioConfig = {
  src: '/assets/audio/cornfield-chase.mp3',
  fallbackSrc: null,
  intendedTrackTitle: 'Cornfield Chase',
  intendedComposer: 'Hans Zimmer (Interstellar)',
  defaultVolume: 0.12,
  fadeInMs: 900,
  fadeOutMs: 180,
  assetBundled: false,
  storageKey: 'pg-music-pref',
};
