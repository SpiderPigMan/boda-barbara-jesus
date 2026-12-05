'use client';

import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { Camera, ExternalLink, Download } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { ASSETS_MANIFEST } from '@/config/assets.manifest';
import { WatercolorFloralFrame } from '@/components/ui/WatercolorFloralFrame';

export const WedShootsSection: React.FC = () => {
  const qrContainerRef = useRef<HTMLDivElement | null>(null);

  const handleDownloadQr = () => {
    const svgElement = qrContainerRef.current?.querySelector('svg');
    if (!svgElement) return;

    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgElement);
    const canvas = document.createElement('canvas');
    const size = 600;
    canvas.width = size;
    canvas.height = size;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
      ctx.fillStyle = '#FAF8F2';
      ctx.fillRect(0, 0, size, size);
      ctx.drawImage(img, 40, 40, size - 80, size - 80);
      URL.revokeObjectURL(url);

      const pngUrl = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.href = pngUrl;
      downloadLink.download = 'QR-WedShoots-Barbara-y-Jesus.png';
      downloadLink.click();
    };

    img.src = url;
  };

  return (
    <section
      aria-labelledby="wedshoots-heading"
      className="relative pt-6 pb-0 text-center"
    >
      <div className="mx-auto max-w-xl px-6 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="rounded-2xl border border-gold/40 bg-paper-warm/75 p-6 sm:p-8 shadow-sm"
        >
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-olive/10 text-olive">
            <Camera className="h-6 w-6" aria-hidden="true" />
          </div>

          <h2
            id="wedshoots-heading"
            className="font-serif text-2xl sm:text-3xl font-semibold text-olive-dark"
          >
            Comparte tus recuerdos
          </h2>

          <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-ink">
            Queremos ver la boda a través de vuestros ojos. Sube tus fotos y vídeos a
            nuestro álbum compartido en <strong>WedShoots</strong> o escanea este código QR
            el día de la celebración.
          </p>

          {/* Contenedor del Código QR Vectorial */}
          <div className="mt-6 flex flex-col items-center">
            <div
              ref={qrContainerRef}
              className="rounded-2xl border-2 border-gold/60 bg-paper p-4 shadow-inner"
            >
              <QRCodeSVG
                value={ASSETS_MANIFEST.links.wedShootsAlbum}
                size={168}
                bgColor="#FAF8F2"
                fgColor="#3F501A"
                level="M"
              />
            </div>

            <button
              type="button"
              onClick={handleDownloadQr}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-olive-dark transition-colors cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Escanea el QR para descargar la app de WebShoots</span>
            </button>
          </div>

          {/* Enlace directo a WedShoots */}
          <div className="mt-6">
            <a
              href={ASSETS_MANIFEST.links.wedShootsAlbum}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-olive bg-transparent px-6 py-3 text-base font-medium text-olive-dark transition-all hover:bg-olive hover:text-paper focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <span>Accede a nuestro álbum desde el móvil</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        <footer className="mt-10 text-sm italic text-ink-muted">
          Bárbara &amp; Jesús · 06 de Marzo · Finca Jardín de Acadi
        </footer>
      </div>

      {/* Guirnalda floral inferior invertida */}
      <WatercolorFloralFrame position="bottom" />
    </section>
  );
};