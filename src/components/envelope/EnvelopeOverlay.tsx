'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WaxSeal } from './WaxSeal';

interface EnvelopeOverlayProps {
  onOpenStart: () => void;
  onOpenComplete: () => void;
}

export const EnvelopeOverlay: React.FC<EnvelopeOverlayProps> = ({
  onOpenStart,
  onOpenComplete,
}) => {
  const [stage, setStage] = useState<'closed' | 'opening' | 'dismissed'>('closed');

  // Bloqueo estricto del scroll vertical mientras el sobre cubre la pantalla
  useEffect(() => {
    if (stage !== 'dismissed') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [stage]);

  const handleSealClick = () => {
    if (stage !== 'closed') return;

    // Ejecución síncrona en el evento del usuario para habilitar autoplay en móviles
    onOpenStart();
    setStage('opening');
  };

  const handleTransitionComplete = () => {
    if (stage === 'opening') {
      setStage('dismissed');
      onOpenComplete();
    }
  };

  return (
    <AnimatePresence>
      {stage !== 'dismissed' && (
        <motion.div
          data-testid="envelope-overlay"
          initial={{ opacity: 1 }}
          animate={{
            opacity: stage === 'opening' ? 0 : 1,
            y: stage === 'opening' ? -30 : 0,
          }}
          transition={{
            duration: 0.9,
            delay: stage === 'opening' ? 0.85 : 0,
            ease: [0.22, 1, 0.36, 1],
          }}
          onAnimationComplete={handleTransitionComplete}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-paper-warm/95 px-4 backdrop-blur-sm h-dvh select-none"
        >
          {/* Texto guía sutil superior */}
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: stage === 'closed' ? 1 : 0, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 text-center text-sm sm:text-base italic tracking-widest text-olive-dark/80"
          >
            Tienes una invitación desde la Tierra Media...
          </motion.p>

          {/* Contenedor 3D del Sobre Verde Oliva */}
          <div className="perspective-1000 relative w-full max-w-md aspect-[4/3] sm:aspect-[16/11]">
            <div className="relative h-full w-full rounded-md bg-olive-envelope shadow-[0_25px_50px_-12px_rgba(35,45,15,0.55)] overflow-hidden border border-olive-dark/40">
              {/* Textura orgánica sutil sobre el papel verde oliva */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.35) 1px, transparent 0)',
                  backgroundSize: '16px 16px',
                }}
              />

              {/* Tarjeta interior que asoma ligeramente al abrirse */}
              <motion.div
                initial={{ y: 20 }}
                animate={{ y: stage === 'opening' ? -45 : 20 }}
                transition={{ duration: 0.8, delay: 0.25, ease: 'easeOut' }}
                className="absolute inset-x-6 top-6 bottom-4 rounded-sm bg-paper p-6 text-center shadow-inner flex flex-col items-center justify-center border border-gold/30"
              >
                <span className="font-script text-3xl sm:text-4xl text-olive">
                  Bárbara &amp; Jesús
                </span>
                <span className="mt-2 text-xs uppercase tracking-[0.25em] text-ink-muted">
                  06 · Marzo
                </span>
              </motion.div>

              {/* Solapas laterales e inferior del sobre (SVG geométrico con sombras de pliegue) */}
              <svg
                viewBox="0 0 400 300"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 z-10 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="leftFlapGrad" x1="0%" y1="0%" x2="100%" y2="50%">
                    <stop offset="0%" stopColor="#4A5D23" />
                    <stop offset="100%" stopColor="#3E4E1C" />
                  </linearGradient>
                  <linearGradient id="rightFlapGrad" x1="100%" y1="0%" x2="0%" y2="50%">
                    <stop offset="0%" stopColor="#4A5D23" />
                    <stop offset="100%" stopColor="#3E4E1C" />
                  </linearGradient>
                  <linearGradient id="bottomFlapGrad" x1="50%" y1="100%" x2="50%" y2="0%">
                    <stop offset="0%" stopColor="#556B2A" />
                    <stop offset="100%" stopColor="#445620" />
                  </linearGradient>
                </defs>

                {/* Solapa izquierda */}
                <polygon points="0,0 205,155 0,300" fill="url(#leftFlapGrad)" />
                {/* Solapa derecha */}
                <polygon points="400,0 195,155 400,300" fill="url(#rightFlapGrad)" />
                {/* Solapa inferior con sombra superior sutil */}
                <polygon
                  points="0,300 200,138 400,300"
                  fill="url(#bottomFlapGrad)"
                  stroke="#2F3B14"
                  strokeWidth="0.8"
                  strokeOpacity="0.4"
                />
              </svg>

              {/* Solapa superior articulada en 3D */}
              <motion.div
                initial={{ rotateX: 0 }}
                animate={{ rotateX: stage === 'opening' ? 180 : 0 }}
                transition={{ duration: 0.75, ease: [0.4, 0, 0.2, 1] }}
                style={{ transformOrigin: 'top center', zIndex: stage === 'opening' ? 5 : 20 }}
                className="preserve-3d pointer-events-none absolute inset-x-0 top-0 h-[58%]"
              >
                <svg
                  viewBox="0 0 400 175"
                  preserveAspectRatio="none"
                  className="h-full w-full drop-shadow-[0_6px_10px_rgba(0,0,0,0.3)]"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="topFlapGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                      <stop offset="0%" stopColor="#586E26" />
                      <stop offset="100%" stopColor="#435421" />
                    </linearGradient>
                  </defs>
                  <polygon points="0,0 400,0 200,170" fill="url(#topFlapGrad)" />
                  {/* Ribete dorado fino en el borde de la solapa */}
                  <polyline
                    points="2,1 200,168 398,1"
                    fill="none"
                    stroke="#C5A059"
                    strokeWidth="1.2"
                    strokeOpacity="0.45"
                  />
                </svg>
              </motion.div>

              {/* Sello de Lacre Dorado centrado en la punta de la solapa */}
              <motion.div
                animate={{
                  opacity: stage === 'opening' ? 0 : 1,
                  scale: stage === 'opening' ? 0.85 : 1,
                }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0 z-30 flex items-center justify-center pt-4"
              >
                <WaxSeal onClick={handleSealClick} disabled={stage !== 'closed'} />
              </motion.div>
            </div>
          </div>

          {/* Indicación de acción inferior */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: stage === 'closed' ? 1 : 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-6 text-xs uppercase tracking-[0.22em] text-olive-dark/75"
          >
            Pulsa el sello para abrir
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};