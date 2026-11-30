'use client';

import React, { useState } from 'react';
import { ImageIcon } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  fallbackHint?: string;
  className?: string;
  aspectClassName?: string;
  objectPosition?: string;
  imgClassName?: string;
}

/**
 * Renderiza la imagen definida en el manifest y, si el archivo físico aún no
 * existe en public/assets/, muestra un placeholder editorial integrado con el diseño.
 */
export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  fallbackLabel,
  fallbackHint,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  objectPosition = '50% 50%',
  imgClassName = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-paper-warm/90 border border-olive/25 p-6 text-center text-ink-muted ${aspectClassName} ${className}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-olive/10 text-olive">
          <ImageIcon className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="font-serif text-base font-semibold text-olive-dark">
          {fallbackLabel}
        </p>
        {fallbackHint && (
          <p className="mt-1 max-w-xs text-xs text-ink-muted/80">{fallbackHint}</p>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${aspectClassName} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setHasError(true)}
        style={{ objectPosition }}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
};