'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ASSETS_MANIFEST } from '@/config/assets.manifest';
import { ResilientImage } from '@/components/ui/ResilientImage';
import { WatercolorFloralFrame } from '@/components/ui/WatercolorFloralFrame';

export const HeroSection: React.FC = () => {
  return (
    <section
      aria-label="Bienvenida Bárbara y Jesús"
      className="relative flex flex-col items-center pt-0 pb-8"
    >
      {/* Guirnalda superior en acuarela */}
      <WatercolorFloralFrame position="top" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: 'easeOut' }}
        className="relative -mt-6 sm:-mt-10 z-10 w-full max-w-md px-6"
      >
        {/* Marco arqueado sutil estilo puerta de La Comarca */}
        <div className="relative rounded-t-[140px] rounded-b-2xl border-2 border-gold/50 bg-paper p-2.5 shadow-[0_18px_40px_-15px_rgba(63,80,26,0.22)]">
          <div className="overflow-hidden rounded-t-[130px] rounded-b-xl border border-olive/20">
            <ResilientImage
              src={ASSETS_MANIFEST.images.coupleHero}
              alt="Fotografía de Bárbara y Jesús"
              fallbackLabel="Foto de Bárbara & Jesús"
              fallbackHint="Coloca vuestra foto en public/assets/images/couple-placeholder.jpg"
              aspectClassName="aspect-[4/5]"
              objectPosition="95% 35%"
              imgClassName="contrast-[0.60] brightness-[0.85] saturate-[0.9]"

            />
          </div>
        </div>
      </motion.div>
    </section>
  );
};