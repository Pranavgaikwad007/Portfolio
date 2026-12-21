import { Music2, VolumeOff, VolumeX } from 'lucide-react';
import { motion } from 'motion/react';
import { useBackgroundMusic } from '../../context/BackgroundMusicContext';
import { useMotionPreference } from '../../context/MotionContext';
import { BACKGROUND_AUDIO_CONFIG } from '../../data/audio';

function EqualizerBars({ playing, motionEnabled }: { playing: boolean; motionEnabled: boolean }) {
  return (
    <span className="inline-flex h-2.5 items-end gap-[2px]" aria-hidden="true">
      <span
        className={`w-[2px] rounded-full bg-[var(--accent)] ${
          playing && motionEnabled ? 'eq-bar eq-bar-1' : 'h-[45%]'
        }`}
      />
      <span
        className={`w-[2px] rounded-full bg-[var(--accent)] ${
          playing && motionEnabled ? 'eq-bar eq-bar-2' : 'h-[90%]'
        }`}
      />
      <span
        className={`w-[2px] rounded-full bg-[var(--accent)] ${
          playing && motionEnabled ? 'eq-bar eq-bar-3' : 'h-[60%]'
        }`}
      />
    </span>
  );
}

export function MusicToggle() {
  const { status, hadSavedPreferenceOn, toggle } = useBackgroundMusic();
  const { enabled: motionEnabled } = useMotionPreference();

  const isPlaying = status === 'playing';
  const isUnavailable = status === 'unavailable';
  const isPaused = status === 'paused';

  const ariaLabel = isPlaying
    ? 'Pause background music'
    : isPaused
      ? 'Resume background music'
      : isUnavailable
        ? `Background music unavailable. Add a licensed audio file at ${BACKGROUND_AUDIO_CONFIG.src} to enable playback.`
        : hadSavedPreferenceOn
          ? 'Play background music (click to resume)'
          : 'Play background music';

  const tooltip = isPlaying
    ? BACKGROUND_AUDIO_CONFIG.assetBundled
      ? `Playing: ${BACKGROUND_AUDIO_CONFIG.intendedTrackTitle} — click to pause`
      : 'Playing ambient audio — click to pause'
    : isPaused
      ? 'Music paused — click to resume'
      : isUnavailable
        ? `Music unavailable — add licensed MP3 at ${BACKGROUND_AUDIO_CONFIG.src}`
        : `Sound off — click to play (${BACKGROUND_AUDIO_CONFIG.intendedTrackTitle})`;

  const shortLabel = isPlaying
    ? 'Sound on'
    : isPaused
      ? 'Paused'
      : isUnavailable
        ? 'No audio'
        : 'Sound off';

  return (
    <motion.button
      type="button"
      onClick={toggle}
      initial={motionEnabled ? { opacity: 0, y: 8 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: motionEnabled ? 0.55 : 0, delay: motionEnabled ? 0.9 : 0 }}
      aria-pressed={isPlaying}
      aria-label={ariaLabel}
      title={tooltip}
      data-music-status={status}
      className={`font-mono-label inline-flex items-center gap-1.5 rounded-[3px] border bg-[#0e0e0e]/92 px-2.5 py-1.5 text-[8.5px] tracking-[0.14em] backdrop-blur-md transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)] sm:gap-2 sm:px-3 sm:py-2 sm:text-[9px] ${
        isPlaying
          ? 'border-[var(--accent)]/60 text-[var(--ink)]'
          : isUnavailable
            ? 'border-[var(--line)] text-[var(--muted)] opacity-85'
            : 'border-[var(--line)] text-[var(--ink-soft)]'
      }`}
    >
      {isPlaying ? (
        <EqualizerBars playing={isPlaying} motionEnabled={motionEnabled} />
      ) : isUnavailable ? (
        <VolumeOff className="h-2.5 w-2.5 shrink-0 text-[var(--muted)]" aria-hidden="true" />
      ) : isPaused ? (
        <VolumeX className="h-2.5 w-2.5 shrink-0 text-[var(--muted)]" aria-hidden="true" />
      ) : (
        <Music2 className="h-2.5 w-2.5 shrink-0 text-[var(--accent)]/85" aria-hidden="true" />
      )}
      <span className="hidden sm:inline">{shortLabel}</span>
      <span className="sr-only sm:hidden">{shortLabel}</span>
    </motion.button>
  );
}
