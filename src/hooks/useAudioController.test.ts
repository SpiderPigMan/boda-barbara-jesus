import { renderHook, act } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useAudioController } from './useAudioController';

describe('useAudioController Hook', () => {
  it('initializes in paused state before user interaction', () => {
    const { result } = renderHook(() =>
      useAudioController({ src: '/assets/audio/test.mp3' })
    );

    expect(result.current.isPlaying).toBe(false);
    expect(result.current.hasInteracted).toBe(false);
  });

  it('starts playback with fade-in when playWithFade is triggered', async () => {
    const playSpy = vi.spyOn(window.HTMLMediaElement.prototype, 'play');
    playSpy.mockClear();

    const { result } = renderHook(() =>
      useAudioController({ src: '/assets/audio/test.mp3', fadeDurationMs: 100 })
    );

    await act(async () => {
      await result.current.playWithFade();
    });

    expect(playSpy).toHaveBeenCalledTimes(1);
    expect(result.current.isPlaying).toBe(true);
    expect(result.current.hasInteracted).toBe(true);
  });

  it('toggles between play and pause states', async () => {
    const pauseSpy = vi.spyOn(window.HTMLMediaElement.prototype, 'pause');
    const { result } = renderHook(() =>
      useAudioController({ src: '/assets/audio/test.mp3' })
    );

    await act(async () => {
      await result.current.playWithFade();
    });
    expect(result.current.isPlaying).toBe(true);

    pauseSpy.mockClear();

    await act(async () => {
      await result.current.togglePlay();
    });
    expect(pauseSpy).toHaveBeenCalledTimes(1);
    expect(result.current.isPlaying).toBe(false);
  });
});