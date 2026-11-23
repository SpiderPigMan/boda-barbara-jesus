'use client';

import React from 'react';

interface WaxSealProps {
  onClick: () => void;
  disabled?: boolean;
  className?: string;
}

export const WaxSeal: React.FC<WaxSealProps> = ({
  onClick,
  disabled = false,
  className = '',
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label="Abrir invitación de boda de Bárbara y Jesús"
      className={`group relative inline-flex items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-light transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer disabled:cursor-default ${className}`}
    >
      {/* Halo luminoso sutil al pasar el cursor */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-gold/25 blur-md transition-opacity duration-300 opacity-60 group-hover:opacity-100"
      />

      <svg
        viewBox="0 0 160 160"
        className="relative w-28 h-28 sm:w-32 sm:h-32 drop-shadow-[0_8px_16px_rgba(0,0,0,0.45)]"
        role="img"
        aria-hidden="true"
      >
        <defs>
          {/* Gradiente principal de cera dorada metálica */}
          <radialGradient id="goldWaxBase" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#EAD298" />
            <stop offset="45%" stopColor="#C5A059" />
            <stop offset="85%" stopColor="#9B7934" />
            <stop offset="100%" stopColor="#7A5D22" />
          </radialGradient>

          {/* Gradiente interior hundido del cuño */}
          <radialGradient id="goldWaxInner" cx="65%" cy="70%" r="70%">
            <stop offset="0%" stopColor="#D6B46C" />
            <stop offset="60%" stopColor="#A8843B" />
            <stop offset="100%" stopColor="#7C5E21" />
          </radialGradient>

          {/* Filtro de relieve para el grabado */}
          <filter id="emboss" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="1" stdDeviation="0.8" floodColor="#FFF5D6" floodOpacity="0.6" />
            <feDropShadow dx="0" dy="-1" stdDeviation="0.8" floodColor="#4A360D" floodOpacity="0.7" />
          </filter>
        </defs>

        {/* Contorno orgánico irregular de lacre derramado */}
        <path
          d="M80,8 C96,7 112,13 125,22 C138,31 149,45 152,61 C156,77 152,95 144,110 C136,125 123,139 107,146 C91,153 72,154 56,148 C40,142 25,130 16,115 C7,100 5,81 9,64 C13,47 23,31 37,21 C51,11 64,9 80,8 Z"
          fill="url(#goldWaxBase)"
        />

        {/* Reborde interior del sello */}
        <circle
          cx="80"
          cy="80"
          r="56"
          fill="url(#goldWaxInner)"
          stroke="#E5C883"
          strokeWidth="1.5"
          strokeOpacity="0.65"
        />

        {/* Anillo fino decorativo interior */}
        <circle
          cx="80"
          cy="80"
          r="50"
          fill="none"
          stroke="#6E5219"
          strokeWidth="1"
          strokeDasharray="2 2"
          opacity="0.7"
        />

        {/* Grupo grabado en bajorrelieve: Árbol de la Vida + Iniciales B y J */}
        <g filter="url(#emboss)" fill="#594111" stroke="#594111">
          {/* Raíces del Árbol de la Vida */}
          <path
            d="M80,104 C75,109 67,113 60,114 M80,104 C85,109 93,113 100,114 M80,104 C78,110 74,115 71,117 M80,104 C82,110 86,115 89,117"
            fill="none"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Tronco principal */}
          <path
            d="M78,105 C78.5,93 78.5,82 77.5,72 L82.5,72 C81.5,82 81.5,93 82,105 Z"
            strokeWidth="0.5"
          />

          {/* Ramas y copa estilizada */}
          <path
            d="M80,74 C72,67 63,65 57,68 M80,74 C88,67 97,65 103,68 M80,72 C73,61 68,54 62,53 M80,72 C87,61 92,54 98,53 M80,72 C77,59 76,49 74,44 M80,72 C83,59 84,49 86,44 M80,70 L80,41"
            fill="none"
            strokeWidth="1.7"
            strokeLinecap="round"
          />

          {/* Pequeñas hojas / frutos en las puntas de las ramas */}
          <circle cx="57" cy="68" r="1.5" />
          <circle cx="103" cy="68" r="1.5" />
          <circle cx="62" cy="53" r="1.6" />
          <circle cx="98" cy="53" r="1.6" />
          <circle cx="74" cy="44" r="1.6" />
          <circle cx="86" cy="44" r="1.6" />
          <circle cx="80" cy="40" r="1.8" />
          <circle cx="68" cy="59" r="1.3" />
          <circle cx="92" cy="59" r="1.3" />

          {/* Inicial B (Izquierda) */}
          <text
            x="45"
            y="88"
            textAnchor="middle"
            fontFamily="var(--font-serif), Georgia, serif"
            fontSize="22"
            fontWeight="700"
            stroke="none"
          >
            B
          </text>

          {/* Inicial J (Derecha) */}
          <text
            x="115"
            y="88"
            textAnchor="middle"
            fontFamily="var(--font-serif), Georgia, serif"
            fontSize="22"
            fontWeight="700"
            stroke="none"
          >
            J
          </text>
        </g>
      </svg>
    </button>
  );
};