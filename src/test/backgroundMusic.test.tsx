import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Link } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AppRoutes } from '../App';
import { BackgroundMusicProvider } from '../context/BackgroundMusicContext';
import { MotionProvider } from '../context/MotionContext';
import { BACKGROUND_AUDIO_CONFIG } from '../data/audio';

interface MockAudioInstance {
  src: string;
  loop: boolean;
  preload: string;
  volume: number;
  paused: boolean;
  currentTime: number;
  play: ReturnType<typeof vi.fn>;
  pause: ReturnType<typeof vi.fn>;
  load: ReturnType<typeof vi.fn>;
  getAttribute: (name: string) => string | null;
  removeAttribute: (name: string) => void;
  addEventListener: (type: string, cb: () => void) => void;
  removeEventListener: (type: string, cb: () => void) => void;
  emit: (type: string) => void;
}

let createdAudios: MockAudioInstance[] = [];
let playImpl: () => Promise<void> = () => Promise.resolve();

function installAudioMock() {
  createdAudios = [];
  class FakeAudio implements MockAudioInstance {
    src = '';
    loop = false;
    preload = '';
    volume = 1;
    paused = true;
    currentTime = 0;
    private listeners = new Map<string, Set<() => void>>();

    play = vi.fn(() => {
      return playImpl().then(() => {
        this.paused = false;
      });
    });

    pause = vi.fn(() => {
      this.paused = true;
    });

    load = vi.fn();

    constructor() {
      createdAudios.push(this);
    }

    getAttribute(name: string) {
      if (name === 'src') return this.src || null;
      return null;
    }

    removeAttribute(name: string) {
      if (name === 'src') this.src = '';
    }

    addEventListener(type: string, cb: () => void) {
      if (!this.listeners.has(type)) this.listeners.set(type, new Set());
      this.listeners.get(type)?.add(cb);
    }

    removeEventListener(type: string, cb: () => void) {
      this.listeners.get(type)?.delete(cb);
    }

    emit(type: string) {
      for (const cb of this.listeners.get(type) ?? []) cb();
    }
  }

  vi.stubGlobal('Audio', FakeAudio);
}

function renderApp(initialPath = '/') {
  return render(
    <MotionProvider>
      <BackgroundMusicProvider>
        <MemoryRouter initialEntries={[initialPath]}>
          <AppRoutes />
        </MemoryRouter>
      </BackgroundMusicProvider>
    </MotionProvider>,
  );
}

describe('BackgroundMusicProvider & MusicToggle', () => {
  beforeEach(() => {
    window.localStorage.clear();
    playImpl = () => Promise.resolve();
    installAudioMock();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('starts off without autoplaying or preloading audio, even if preference was previously on', () => {
    window.localStorage.setItem(BACKGROUND_AUDIO_CONFIG.storageKey, 'on');
    renderApp('/');

    expect(createdAudios).toHaveLength(1);
    const audio = createdAudios[0]!;
    expect(audio.loop).toBe(true);
    expect(audio.preload).toBe('none');
    expect(audio.play).not.toHaveBeenCalled();

    const btn = screen.getByRole('button', { name: /Play background music/i });
    expect(btn).toHaveAttribute('data-music-status', 'off');
    expect(btn).toHaveAttribute('aria-pressed', 'false');
  });

  it('plays on explicit click, pauses preserving currentTime, and resumes from paused position', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    renderApp('/');

    const audio = createdAudios[0]!;
    const btn = screen.getByRole('button', { name: /Play background music/i });

    // Play
    fireEvent.click(btn);
    await waitFor(() => expect(btn).toHaveAttribute('data-music-status', 'playing'));
    expect(audio.src).toBe(BACKGROUND_AUDIO_CONFIG.src);
    expect(audio.play).toHaveBeenCalledTimes(1);
    expect(window.localStorage.getItem(BACKGROUND_AUDIO_CONFIG.storageKey)).toBe('on');

    // Simulate playback progress then pause
    audio.currentTime = 42.5;
    fireEvent.click(screen.getByRole('button', { name: /Pause background music/i }));
    expect(btn).toHaveAttribute('data-music-status', 'paused');
    expect(window.localStorage.getItem(BACKGROUND_AUDIO_CONFIG.storageKey)).toBe('off');

    // Wait for quick fade-out to finish pause
    await new Promise((r) => setTimeout(r, 260));
    expect(audio.pause).toHaveBeenCalled();
    expect(audio.currentTime).toBe(42.5);

    // Resume preserves currentTime
    fireEvent.click(screen.getByRole('button', { name: /Resume background music/i }));
    await waitFor(() => expect(btn).toHaveAttribute('data-music-status', 'playing'));
    expect(audio.currentTime).toBe(42.5);
    expect(audio.play).toHaveBeenCalledTimes(2);
    vi.useRealTimers();
  });

  it('keeps a single audio instance playing across SPA route navigation', async () => {
    render(
      <MotionProvider>
        <BackgroundMusicProvider>
          <MemoryRouter initialEntries={['/']}>
            <nav aria-label="Test nav">
              <Link to="/about">Go About</Link>
              <Link to="/projects">Go Projects</Link>
            </nav>
            <AppRoutes />
          </MemoryRouter>
        </BackgroundMusicProvider>
      </MotionProvider>,
    );

    const btn = screen.getByRole('button', { name: /Play background music/i });
    fireEvent.click(btn);
    await waitFor(() => expect(btn).toHaveAttribute('data-music-status', 'playing'));

    fireEvent.click(screen.getByText('Go About'));
    expect(
      await screen.findByRole('heading', { level: 1, name: /Beyond the Code/i }),
    ).toBeInTheDocument();
    expect(createdAudios).toHaveLength(1);
    expect(btn).toHaveAttribute('data-music-status', 'playing');

    fireEvent.click(screen.getByText('Go Projects'));
    expect(
      await screen.findByRole('heading', { level: 1, name: /Selected Builds/i }),
    ).toBeInTheDocument();
    expect(createdAudios).toHaveLength(1);
    expect(btn).toHaveAttribute('data-music-status', 'playing');
  });

  it('gracefully enters unavailable state when audio file is missing or fails', async () => {
    playImpl = () => Promise.reject(new DOMException('Source not supported', 'NotSupportedError'));
    renderApp('/');

    const btn = screen.getByRole('button', { name: /Play background music/i });
    fireEvent.click(btn);

    await waitFor(() => expect(btn).toHaveAttribute('data-music-status', 'unavailable'));
    expect(btn).toHaveAttribute('aria-label', expect.stringMatching(/unavailable/i));
    expect(btn).toHaveAttribute('aria-pressed', 'false');
  });

  it('handles autoplay NotAllowedError without throwing or marking unavailable', async () => {
    playImpl = () => Promise.reject(new DOMException('Not allowed', 'NotAllowedError'));
    renderApp('/');

    const btn = screen.getByRole('button', { name: /Play background music/i });
    fireEvent.click(btn);

    await waitFor(() => expect(btn).toHaveAttribute('data-music-status', 'paused'));
  });

  it('respects Motion OFF by stopping equalizer animation classes while keeping control functional', async () => {
    renderApp('/');

    fireEvent.click(screen.getByRole('button', { name: /Turn motion off/i }));
    const btn = screen.getByRole('button', { name: /Play background music/i });
    fireEvent.click(btn);

    await waitFor(() => expect(btn).toHaveAttribute('data-music-status', 'playing'));
    expect(btn.querySelectorAll('.eq-bar')).toHaveLength(0);
  });
});
