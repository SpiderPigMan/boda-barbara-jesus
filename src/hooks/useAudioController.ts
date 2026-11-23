'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

interface UseAudioControllerOptions {
  src: string;
  targetVolume?: number;
  fadeDurationMs?: number;
}

export function useAudioController({
  src,
  targetVolume = 0.65,
  fadeDurationMs = 1800,
}: UseAudioControllerOptions) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const clearFadeInterval = useCallback(() => {
    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    const audio = new Audio(src);
    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = 0;
    audioRef.current = audio;

    return () => {
      clearFadeInterval();
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, [src, clearFadeInterval]);

  const fadeInVolume = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    clearFadeInterval();
    const steps = 20;
    const stepTime = fadeDurationMs / steps;
    const volumeIncrement = targetVolume / steps;

    fadeIntervalRef.current = setInterval(() => {
      if (!audioRef.current) {
        clearFadeInterval();
        return;
      }

      const nextVolume = Math.min(audioRef.current.volume + volumeIncrement, targetVolume);
      audioRef.current.volume = Number(nextVolume.toFixed(3));

      if (nextVolume >= targetVolume) {
        clearFadeInterval();
      }
    }, stepTime);
  }, [clearFadeInterval, fadeDurationMs, targetVolume]);

  const playWithFade = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    setHasInteracted(true);
    try {
      audio.volume = 0.05;
      await audio.play();
      setIsPlaying(true);
      fadeInVolume();
    } catch {
      // Manejo silencioso si el archivo placeholder aún no existe o el navegador bloquea el recurso
      setIsPlaying(false);
    }
  }, [fadeInVolume]);

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    clearFadeInterval();

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        audio.volume = targetVolume;
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  }, [clearFadeInterval, isPlaying, targetVolume]);

  return {
    isPlaying,
    hasInteracted,
    playWithFade,
    togglePlay,
  };
}