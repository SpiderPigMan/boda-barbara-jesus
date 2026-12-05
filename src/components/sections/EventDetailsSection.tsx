'use client';

import React from 'react';
import { motion } from 'motion/react';
import { CalendarCheck2 } from 'lucide-react';
import { ASSETS_MANIFEST } from '@/config/assets.manifest';

interface EventDetailsSectionProps {
  onOpenRsvp: () => void;
}

export const EventDetailsSection: React.FC<EventDetailsSectionProps> = ({
  onOpenRsvp,
}) => {
  return (
    <section
      aria-labelledby="couple-names-heading"
      className="mx-auto max-w-xl px-6 py-8 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        {/* Cita introductoria de la Tierra Media */}
        <blockquote className="mx-auto max-w-md text-lg sm:text-xl leading-relaxed text-ink">
          &ldquo;Como los grandes caminos que cruzan la Tierra Media, nuestros pasos se han
          unido en un solo sendero. Nos encantaría que nos acompañes en el inicio de esta
          gran aventura.&rdquo;
        </blockquote>

        {/* Separador ornamental élfico minimalista */}
        <div
          aria-hidden="true"
          className="my-7 flex items-center justify-center gap-3 text-gold"
        >
          <span className="h-px w-14 bg-gradient-to-r from-transparent to-gold/70" />
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-olive/70">
            <path d="M12 2C9 6 7 10 12 22C17 10 15 6 12 2Z" />
          </svg>
          <span className="h-px w-14 bg-gradient-to-l from-transparent to-gold/70" />
        </div>

        {/* Nombres en caligrafía idéntica a la invitación física */}
        <h1
          id="couple-names-heading"
          className="flex flex-col items-center justify-center leading-none"
        >
          <span className="font-script text-6xl sm:text-7xl text-olive">
            Bárbara
          </span>
          <span className="my-1 font-serif text-3xl sm:text-4xl font-normal text-lavender">
            &amp;
          </span>
          <span className="font-script text-6xl sm:text-7xl text-olive">
            Jesús
          </span>
        </h1>

        {/* Fecha y Hora en disposición simétrica de 3 columnas */}
        <div className="mt-10 grid grid-cols-3 items-center gap-2 sm:gap-4 text-ink">
          <div className="border-y border-olive/25 py-2.5 text-lg sm:text-2xl font-medium">
            Sábado
          </div>

          <div className="flex flex-col items-center justify-center leading-tight">
            <span className="text-3xl sm:text-4xl font-semibold text-ink">
              06
            </span>
            <span className="text-xl sm:text-2xl font-medium text-ink">
              Marzo
            </span>
          </div>

          <div className="border-y border-olive/25 py-2.5 text-lg sm:text-2xl font-medium">
            13:00 H
          </div>
        </div>

        {/* CTA Principal: Confirmación de Asistencia (RSVP) */}
        <div className="mt-10">
          <button
            type="button"
            onClick={onOpenRsvp}
            className="inline-flex items-center gap-2.5 rounded-full bg-olive px-7 py-3.5 text-base font-medium tracking-wide text-paper shadow-md transition-all hover:bg-olive-dark hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-gold active:scale-[0.98] cursor-pointer"
          >
            <CalendarCheck2 className="h-5 w-5 text-gold-light" aria-hidden="true" />
            <span>Confirmar asistencia</span>
          </button>
          <p className="mt-4 text-sm sm:text-base font-bold text-olive-dark underline decoration-gold decoration-1 underline-offset-4">
            {ASSETS_MANIFEST.rsvp.deadlineText}
          </p>
        </div>
      </motion.div>
    </section>
  );
};