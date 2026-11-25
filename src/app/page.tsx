'use client';

import React, { useState } from 'react';
import { EnvelopeOverlay } from '@/components/envelope/EnvelopeOverlay';
import { AudioToggle } from '@/components/ui/AudioToggle';
import { HeroSection } from '@/components/sections/HeroSection';
import { EventDetailsSection } from '@/components/sections/EventDetailsSection';
import { LocationSection } from '@/components/sections/LocationSection';
import { WedShootsSection } from '@/components/sections/WedShootsSection';
import { RsvpModal } from '@/components/rsvp/RsvpModal';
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

      {/* Modal interactivo de confirmación de asistencia (RSVP) */}
      <RsvpModal isOpen={isRsvpOpen} onClose={() => setIsRsvpOpen(false)} />
    </main>
  );
}