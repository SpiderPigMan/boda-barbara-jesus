'use client';

import React, { useState } from 'react';
import { EnvelopeOverlay } from '@/components/envelope/EnvelopeOverlay';
import { AudioToggle } from '@/components/ui/AudioToggle';
import { useAudioController } from '@/hooks/useAudioController';
import { ASSETS_MANIFEST } from '@/config/assets.manifest';

export default function HomePage() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);

  const { isPlaying, hasInteracted, playWithFade, togglePlay } = useAudioController({
    src: ASSETS_MANIFEST.audio.welcomeSong,
  });

  return (
    <main className="relative min-h-dvh overflow-x-hidden">
      {/* Capa de apertura interactiva (Sobre verde oliva + Sello de lacre) */}
      <EnvelopeOverlay
        onOpenStart={() => {
          void playWithFade();
        }}
        onOpenComplete={() => {
          setIsEnvelopeOpen(true);
        }}
      />

      {/* Botón flotante para pausar/reanudar la música tras abrir el sobre */}
      <AudioToggle
        isPlaying={isPlaying}
        isVisible={isEnvelopeOpen || hasInteracted}
        songTitle={ASSETS_MANIFEST.audio.songTitle}
        onToggle={() => {
          void togglePlay();
        }}
      />

      {/* Vista previa temporal del contenido interior (se reemplazará en la Fase 3) */}
      <div className="mx-auto flex min-h-dvh max-w-2xl flex-col items-center justify-center px-6 py-16 text-center">
        <p className="max-w-md text-lg italic leading-relaxed text-ink-muted">
          &ldquo;Como los grandes caminos que cruzan la Tierra Media, nuestros pasos se han
          unido en un solo sendero. Nos encantaría que nos acompañes en el inicio de esta
          gran aventura.&rdquo;
        </p>

        <h1 className="mt-8 font-script text-6xl sm:text-7xl text-olive">
          Bárbara <span className="text-4xl text-lavender">&amp;</span> Jesús
        </h1>

        <div className="mt-8 flex items-center gap-6 text-xl font-medium tracking-wide text-ink">
          <span>Sábado</span>
          <span className="border-x border-olive/30 px-6 text-2xl font-semibold text-olive-dark">
            06 Marzo
          </span>
          <span>13:00 H</span>
        </div>

        <p className="mt-10 text-xs uppercase tracking-[0.2em] text-ink-muted">
          [Vista previa Fase 2 — Listo para construir las secciones en Fase 3]
        </p>
      </div>
    </main>
  );
}