'use client';

import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AudioToggleProps {
  isPlaying: boolean;
  isVisible: boolean;
  songTitle?: string;
  onToggle: () => void;
}

export const AudioToggle: React.FC<AudioToggleProps> = ({
  isPlaying,
  isVisible,
  songTitle = 'Música de ambiente',
  onToggle,
}) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="fixed bottom-5 right-5 z-40"
        >
          <button
            type="button"
            onClick={onToggle}
            aria-label={isPlaying ? 'Pausar música' : 'Reproducir música'}
            title={songTitle}
            className="group flex items-center gap-2.5 rounded-full border border-gold/60 bg-paper/90 px-3.5 py-2.5 text-olive-dark shadow-lg backdrop-blur-md transition-all hover:border-gold hover:bg-paper focus:outline-none focus-visible:ring-2 focus-visible:ring-olive"
          >
            {/* Icono con detalle foliar/élfico sutil */}
            <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-olive/10 text-olive">
              {isPlaying ? (
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
              )}
              {isPlaying && (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 animate-ping rounded-full bg-gold/30"
                />
              )}
            </span>

            <span className="hidden sm:inline text-xs font-medium tracking-wide uppercase text-ink">
              {isPlaying ? 'Sonando' : 'Pausado'}
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};