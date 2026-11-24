'use client';

import React, { useState } from 'react';
import { EnvelopeOverlay } from '@/components/envelope/EnvelopeOverlay';
import { AudioToggle } from '@/components/ui/AudioToggle';
import { HeroSection } from '@/components/sections/HeroSection';
import { EventDetailsSection } from '@/components/sections/EventDetailsSection';
import { LocationSection } from '@/components/sections/LocationSection';
import { WedShootsSection } from '@/components/sections/WedShootsSection';
import { useAudioController } from '@/hooks/useAudioController';
import { ASSETS_MANIFEST } from '@/config/assets.manifest';

export default function HomePage() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [isRsvpOpen, setIsRsvpOpen] = useState(false);

  const { isPlaying, hasInteracted, playWithFade, togglePlay } = useAudioController({
    src: ASSETS_MANIFEST.audio.welcomeSong,
  });

  return (
    <main className="relative min-h-dvh overflow-x-hidden">
      {/* Pantalla inicial del sobre verde oliva con sello de lacre */}
      <EnvelopeOverlay
        onOpenStart={() => {
          void playWithFade();
        }}
        onOpenComplete={() => {
          setIsEnvelopeOpen(true);
        }}
      />

      {/* Botón flotante para pausar/reanudar la canción */}
      <AudioToggle
        isPlaying={isPlaying}
        isVisible={isEnvelopeOpen || hasInteracted}
        songTitle={ASSETS_MANIFEST.audio.songTitle}
        onToggle={() => {
          void togglePlay();
        }}
      />

      {/* Contenido completo de la invitación */}
      <article className="mx-auto w-full">
        <HeroSection />
        <EventDetailsSection onOpenRsvp={() => setIsRsvpOpen(true)} />
        <LocationSection />
        <WedShootsSection />
      </article>

      {/* Placeholder temporal para validar apertura del modal RSVP antes de Fase 4 */}
      {isRsvpOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-40 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-2xl border border-gold/50 bg-paper p-6 text-center shadow-xl">
            <h3 className="font-serif text-2xl font-semibold text-olive-dark">
              Confirmación de Asistencia
            </h3>
            <p className="mt-2 text-sm text-ink-muted">
              El buscador de invitados y el envío por correo se implementarán en la Fase 4.
            </p>
            <button
              type="button"
              onClick={() => setIsRsvpOpen(false)}
              className="mt-5 rounded-full bg-olive px-5 py-2 text-sm font-medium text-paper hover:bg-olive-dark cursor-pointer"
            >
              Cerrar vista previa
            </button>
          </div>
        </div>
      )}
    </main>
  );
}