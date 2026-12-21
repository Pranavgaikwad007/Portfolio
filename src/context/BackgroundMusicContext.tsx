import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { BACKGROUND_AUDIO_CONFIG } from '../data/audio';

export type MusicStatus = 'off' | 'playing' | 'paused' | 'unavailable';

export interface BackgroundMusicContextValue {
  status: MusicStatus;
  /** True when the visitor previously turned music on in an earlier session (never autoplays with sound). */
  hadSavedPreferenceOn: boolean;
  /** Effective audio source currently configured. */
  activeSrc: string | null;
  toggle: () => void;
  play: () => void;
  pause: () => void;
}

const BackgroundMusicContext = createContext<BackgroundMusicContextValue>({
  status: 'off',
  hadSavedPreferenceOn: false,
  activeSrc: null,
  toggle: () => {},
  play: () => {},
  pause: () => {},
});

function readSavedPreference(): 'on' | 'off' | null {
  if (typeof window === 'undefined') return null;
  try {
    const val = window.localStorage.getItem(BACKGROUND_AUDIO_CONFIG.storageKey);
    if (val === 'on' || val === 'off') return val;
  } catch {
    // Ignore storage access errors in private browsing contexts
  }
  return null;
}

function writeSavedPreference(value: 'on' | 'off') {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(BACKGROUND_AUDIO_CONFIG.storageKey, value);
  } catch {
    // Ignore storage access errors
  }
}

export function BackgroundMusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeFrameRef = useRef<number | null>(null);
  const triedFallbackRef = useRef<boolean>(false);
  const sourceRef = useRef<string>(BACKGROUND_AUDIO_CONFIG.src);
  const statusRef = useRef<MusicStatus>('off');
  const [status, setStatusState] = useState<MusicStatus>('off');
  const [activeSrc, setActiveSrc] = useState<string | null>(BACKGROUND_AUDIO_CONFIG.src);
  const [hadSavedPreferenceOn] = useState<boolean>(() => readSavedPreference() === 'on');

  const setStatus = useCallback((next: MusicStatus) => {
    statusRef.current = next;
    setStatusState(next);
  }, []);

  const cancelFade = useCallback(() => {
    if (fadeFrameRef.current !== null) {
      cancelAnimationFrame(fadeFrameRef.current);
      fadeFrameRef.current = null;
    }
  }, []);

  const fadeVolume = useCallback(
    (target: number, durationMs: number, onComplete?: () => void) => {
      const audio = audioRef.current;
      if (!audio) {
        onComplete?.();
        return;
      }
      cancelFade();

      const startVolume = Number.isFinite(audio.volume) ? audio.volume : 0;
      const delta = target - startVolume;

      if (durationMs <= 0 || Math.abs(delta) < 0.002) {
        audio.volume = Math.max(0, Math.min(1, target));
        onComplete?.();
        return;
      }

      const startTime = performance.now();
      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        // Smooth ease-out curve for natural ambient transitions
        const eased = 1 - (1 - progress) * (1 - progress);
        const nextVol = startVolume + delta * eased;
        if (audioRef.current) {
          audioRef.current.volume = Math.max(0, Math.min(1, nextVol));
        }
        if (progress < 1) {
          fadeFrameRef.current = requestAnimationFrame(step);
        } else {
          fadeFrameRef.current = null;
          onComplete?.();
        }
      };

      fadeFrameRef.current = requestAnimationFrame(step);
    },
    [cancelFade],
  );

  // Create exactly one persistent HTMLAudioElement at the application root.
  useEffect(() => {
    if (typeof Audio === 'undefined') return;

    const audio = new Audio();
    audio.loop = true;
    audio.preload = 'none';
    audio.volume = 0;
    audioRef.current = audio;

    const handleEnded = () => {
      // Defensive backup in case a browser ignores audio.loop
      if (audio.loop && statusRef.current !== 'paused') {
        audio.currentTime = 0;
        audio.play().catch(() => {
          setStatus('paused');
        });
      }
    };

    const handleError = () => {
      // Avoid console noise on mount — only react after user explicitly tries to play.
      if (!audio.getAttribute('src')) return;

      if (!triedFallbackRef.current && BACKGROUND_AUDIO_CONFIG.fallbackSrc) {
        triedFallbackRef.current = true;
        sourceRef.current = BACKGROUND_AUDIO_CONFIG.fallbackSrc;
        setActiveSrc(BACKGROUND_AUDIO_CONFIG.fallbackSrc);
        audio.src = BACKGROUND_AUDIO_CONFIG.fallbackSrc;
        audio.load();
        return;
      }

      cancelFade();
      setStatus('unavailable');
    };

    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      cancelFade();
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      audioRef.current = null;
    };
    // Intentionally run once for app-lifetime single shared audio instance.
  }, [cancelFade, setStatus]);

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) {
      setStatus('unavailable');
      return;
    }

    cancelFade();

    // Assign src lazily on first user gesture so missing optional audio never logs a 404 on load.
    if (!audio.getAttribute('src')) {
      audio.src = sourceRef.current;
      audio.load();
    }

    // Keep volume at 0 before starting if coming from paused/off so fade-in feels seamless.
    if (audio.paused) {
      audio.volume = 0;
    }

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setStatus('playing');
          writeSavedPreference('on');
          fadeVolume(BACKGROUND_AUDIO_CONFIG.defaultVolume, BACKGROUND_AUDIO_CONFIG.fadeInMs);
        })
        .catch((err: unknown) => {
          const errName =
            typeof err === 'object' && err !== null && 'name' in err
              ? String((err as { name?: unknown }).name)
              : '';
          if (errName === 'NotAllowedError') {
            // Browser blocked autoplay without valid gesture; fail silently without throwing.
            setStatus('paused');
            return;
          }
          // Missing file, decode error, or unsupported source -> graceful unavailable state.
          if (!triedFallbackRef.current && BACKGROUND_AUDIO_CONFIG.fallbackSrc) {
            triedFallbackRef.current = true;
            sourceRef.current = BACKGROUND_AUDIO_CONFIG.fallbackSrc;
            setActiveSrc(BACKGROUND_AUDIO_CONFIG.fallbackSrc);
            audio.src = BACKGROUND_AUDIO_CONFIG.fallbackSrc;
            audio.load();
            audio
              .play()
              .then(() => {
                setStatus('playing');
                writeSavedPreference('on');
                fadeVolume(BACKGROUND_AUDIO_CONFIG.defaultVolume, BACKGROUND_AUDIO_CONFIG.fadeInMs);
              })
              .catch(() => setStatus('unavailable'));
            return;
          }
          setStatus('unavailable');
        });
    }
  }, [cancelFade, fadeVolume, setStatus]);

  const pause = useCallback(() => {
    const audio = audioRef.current;
    writeSavedPreference('off');
    if (!audio) {
      setStatus('paused');
      return;
    }

    setStatus('paused');
    fadeVolume(0, BACKGROUND_AUDIO_CONFIG.fadeOutMs, () => {
      audio.pause();
    });
  }, [fadeVolume, setStatus]);

  const toggle = useCallback(() => {
    if (status === 'playing') {
      pause();
      return;
    }
    // Reset failed state cleanly on explicit retry so a newly added file works without reload.
    if (status === 'unavailable' && audioRef.current) {
      triedFallbackRef.current = false;
      sourceRef.current = BACKGROUND_AUDIO_CONFIG.src;
      setActiveSrc(BACKGROUND_AUDIO_CONFIG.src);
      audioRef.current.removeAttribute('src');
    }
    play();
  }, [status, play, pause]);

  const value = useMemo(
    () => ({ status, hadSavedPreferenceOn, activeSrc, toggle, play, pause }),
    [status, hadSavedPreferenceOn, activeSrc, toggle, play, pause],
  );

  return (
    <BackgroundMusicContext.Provider value={value}>{children}</BackgroundMusicContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useBackgroundMusic() {
  return useContext(BackgroundMusicContext);
}
