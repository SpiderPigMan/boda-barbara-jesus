'use client';

import React, { useEffect, useState } from 'react';
import { ASSETS_MANIFEST } from '@/config/assets.manifest';

interface WatercolorFloralFrameProps {
  position: 'top' | 'bottom';
  className?: string;
}

export const WatercolorFloralFrame: React.FC<WatercolorFloralFrameProps> = ({
  position,
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);
  const isBottom = position === 'bottom';

  const imageSrc = isBottom
    ? ASSETS_MANIFEST.images.floralTopBorder
    : ASSETS_MANIFEST.images.floralBottomBorder;

  // Verificamos si el recurso existe para activar el fallback SVG si falla la carga
  useEffect(() => {
    if (!imageSrc) {
      setImgError(true);
      return;
    }

    setImgError(false);
    const probe = new Image();
    probe.onerror = () => setImgError(true);
    probe.src = imageSrc;
  }, [imageSrc]);

  if (!imgError && imageSrc) {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none overflow-hidden w-full h-28 sm:h-36 md:h-44 ${
          isBottom ? 'mt-auto' : ''
        } ${className}`}
        style={{
          backgroundImage: `url("${imageSrc}")`,
          backgroundRepeat: 'repeat-x',
          backgroundPosition: isBottom ? 'center calc(100% + 14px)' : 'center -8px',
          backgroundSize: 'auto 100%',
        }}
      />
    );
  }

  // Fallback SVG vectorial si aún no existen los archivos PNG en public/assets/
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden w-full ${
        isBottom ? 'rotate-180' : ''
      } ${className}`}
    >
      <svg
        viewBox="0 0 800 180"
        preserveAspectRatio="xMidYMin slice"
        className="w-full h-28 sm:h-36 md:h-44 opacity-90"
      >
        <defs>
          <filter id="watercolorBlur" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" />
          </filter>

          <radialGradient id="lavenderWash" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#9B8BB4" stopOpacity="0.65" />
            <stop offset="70%" stopColor="#B8A9CE" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#9B8BB4" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="blueWash" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#8FAADC" stopOpacity="0.6" />
            <stop offset="75%" stopColor="#B4C7E7" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#8FAADC" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="yellowWash" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E5C158" stopOpacity="0.65" />
            <stop offset="75%" stopColor="#F2DA8D" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#E5C158" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g filter="url(#watercolorBlur)">
          <circle cx="95" cy="35" r="52" fill="url(#blueWash)" />
          <circle cx="215" cy="24" r="44" fill="url(#yellowWash)" />
          <circle cx="410" cy="18" r="48" fill="url(#blueWash)" />
          <circle cx="620" cy="30" r="50" fill="url(#lavenderWash)" />
          <circle cx="725" cy="48" r="55" fill="url(#blueWash)" />
          <circle cx="50" cy="95" r="42" fill="url(#yellowWash)" />
          <circle cx="755" cy="110" r="45" fill="url(#lavenderWash)" />
        </g>

        <g fill="none" stroke="#586E26" strokeLinecap="round" opacity="0.65">
          <path d="M10,135 Q55,75 145,25" strokeWidth="1.8" />
          <path d="M790,145 Q735,80 635,28" strokeWidth="1.8" />
          <path d="M180,5 Q275,38 360,12" strokeWidth="1.4" />
          <path d="M610,8 Q515,42 435,14" strokeWidth="1.4" />
        </g>

        <g fill="#586E26" opacity="0.55">
          <ellipse cx="42" cy="92" rx="14" ry="6" transform="rotate(-38 42 92)" />
          <ellipse cx="75" cy="64" rx="15" ry="6" transform="rotate(-25 75 64)" />
          <ellipse cx="115" cy="42" rx="13" ry="5.5" transform="rotate(-15 115 42)" />
          <ellipse cx="265" cy="24" rx="14" ry="5" transform="rotate(14 265 24)" />
          <ellipse cx="315" cy="22" rx="13" ry="5" transform="rotate(-12 315 22)" />

          <ellipse cx="755" cy="98" rx="14" ry="6" transform="rotate(38 755 98)" />
          <ellipse cx="718" cy="68" rx="15" ry="6" transform="rotate(25 718 68)" />
          <ellipse cx="678" cy="45" rx="13" ry="5.5" transform="rotate(15 678 45)" />
          <ellipse cx="535" cy="26" rx="14" ry="5" transform="rotate(-14 535 26)" />
          <ellipse cx="485" cy="22" rx="13" ry="5" transform="rotate(12 485 22)" />
        </g>

        <g opacity="0.75">
          <circle cx="95" cy="32" r="8" fill="#8FAADC" />
          <circle cx="107" cy="38" r="7" fill="#9BB3E2" />
          <circle cx="88" cy="44" r="7" fill="#7D9AD1" />
          <circle cx="97" cy="38" r="3" fill="#E5C158" />

          <circle cx="685" cy="52" r="8" fill="#9B8BB4" />
          <circle cx="697" cy="58" r="7" fill="#B1A2C7" />
          <circle cx="679" cy="64" r="7" fill="#8978A3" />
          <circle cx="688" cy="58" r="3" fill="#E5C158" />

          <circle cx="48" cy="88" r="4.5" fill="#E5C158" />
          <circle cx="57" cy="82" r="4" fill="#EBD07A" />
          <circle cx="42" cy="98" r="4" fill="#D9B143" />
          <circle cx="54" cy="95" r="3.5" fill="#E5C158" />
        </g>
      </svg>
    </div>
  );
};