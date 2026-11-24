'use client';

import React from 'react';
import { motion } from 'motion/react';
import { MapPin, ExternalLink, Compass } from 'lucide-react';
import { ASSETS_MANIFEST } from '@/config/assets.manifest';
import { ResilientImage } from '@/components/ui/ResilientImage';

export const LocationSection: React.FC = () => {
  return (
    <section
      aria-labelledby="location-heading"
      className="mx-auto max-w-xl px-6 py-10 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="rounded-2xl border border-olive/20 bg-paper-warm/65 p-6 sm:p-8 shadow-sm"
      >
        {/* Pin superior color lavanda como en la invitación física */}
        <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-lavender/20 text-lavender">
          <MapPin className="h-6 w-6" aria-hidden="true" />
        </div>

        <h2
          id="location-heading"
          className="font-serif text-2xl sm:text-3xl font-semibold text-olive-dark"
        >
          Finca Jardín de Acadi
        </h2>

        <address className="mt-2 not-italic text-base sm:text-lg leading-relaxed text-ink">
          Camino de Batres, 7
          <br />
          Cubas de la Sagra, Madrid
        </address>

        {/* Fotografía de la Finca */}
        <div className="mt-6 overflow-hidden rounded-xl border border-gold/40 shadow-sm">
          <ResilientImage
            src={ASSETS_MANIFEST.images.venuePhoto}
            alt="Finca Jardín de Acadi en Cubas de la Sagra"
            fallbackLabel="Finca Jardín de Acadi"
            fallbackHint="Coloca la foto de la finca en public/assets/images/finca-acadi-placeholder.jpg"
            aspectClassName="aspect-[16/10]"
          />
        </div>

        {/* Ilustración interactiva estilo mapa cartográfico hacia Google Maps */}
        <div className="mt-6">
          <a
            href={ASSETS_MANIFEST.links.googleMapsVenue}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir ubicación de Finca Jardín de Acadi en Google Maps"
            className="group relative block overflow-hidden rounded-xl border-2 border-gold/55 bg-[#F3ECD8] p-5 transition-all hover:border-olive hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-olive"
          >
            {/* Ilustración SVG de sendero cartográfico Tierra Media */}
            <svg
              viewBox="0 0 400 120"
              className="w-full h-24 opacity-85 transition-transform duration-500 group-hover:scale-[1.03]"
              aria-hidden="true"
            >
              {/* Líneas topográficas suaves */}
              <path
                d="M-10,30 Q90,10 180,35 T410,25"
                fill="none"
                stroke="#C5A059"
                strokeWidth="1"
                strokeOpacity="0.35"
              />
              <path
                d="M-10,95 Q120,115 240,85 T410,100"
                fill="none"
                stroke="#C5A059"
                strokeWidth="1"
                strokeOpacity="0.35"
              />

              {/* Sendero punteado de aventura */}
              <path
                d="M35,88 C105,85 135,38 205,48 C275,58 300,32 355,35"
                fill="none"
                stroke="#586E26"
                strokeWidth="2.5"
                strokeDasharray="6 6"
                strokeLinecap="round"
              />

              {/* Punto de partida */}
              <circle cx="35" cy="88" r="5" fill="#8FAADC" stroke="#3A3D32" strokeWidth="1.5" />

              {/* Rosa de los vientos decorativa */}
              <g transform="translate(85, 32)" opacity="0.55" stroke="#586E26" fill="none">
                <circle cx="0" cy="0" r="14" strokeWidth="1" />
                <path d="M0,-18 L0,18 M-18,0 L18,0" strokeWidth="1" />
              </g>

              {/* Marcador destino (Finca) */}
              <g transform="translate(355, 35)">
                <circle cx="0" cy="0" r="12" fill="#9B8BB4" fillOpacity="0.3" />
                <circle cx="0" cy="0" r="6" fill="#586E26" stroke="#FAF8F2" strokeWidth="2" />
              </g>
            </svg>

            <div className="mt-1 flex items-center justify-center gap-2 text-sm sm:text-base font-semibold text-olive-dark group-hover:text-olive">
              <Compass className="h-4 w-4 text-gold-dark" aria-hidden="true" />
              <span>Cómo llegar (Ver mapa en Google Maps)</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
            </div>
          </a>
        </div>
      </motion.div>
    </section>
  );
};