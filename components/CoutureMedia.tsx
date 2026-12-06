'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface CoutureMediaProps {
  src: string;
  alt: string;
  subtitle?: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}

export function CoutureMedia({
  src,
  alt,
  subtitle,
  className,
  imageClassName,
  priority = false,
}: CoutureMediaProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-gradient-to-br from-[#F6F1E7] via-[#EFE7D8] to-[#E6D9C2]',
        className
      )}
    >
      {!hasError ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={cn(
            'object-cover transition-transform duration-500 ease-out',
            imageClassName
          )}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
          <svg
            width="64"
            height="64"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="mb-3 opacity-80"
            aria-hidden="true"
          >
            <circle cx="32" cy="32" r="28" stroke="#C5A059" strokeWidth="1.2" />
            <path d="M32 10L34 13L32 15L30 13L32 10Z" fill="#C5A059" />
            <path d="M21 43V22L31.5 38V22" stroke="#C5A059" strokeWidth="1.8" />
            <path d="M32.5 43V26L43 43V22" stroke="#141414" strokeWidth="1.6" />
          </svg>
          <p className="text-sm font-bold text-[#141414]">{alt}</p>
          {subtitle ? <p className="mt-1 text-xs text-[#71717A]">{subtitle}</p> : null}
        </div>
      )}
    </div>
  );
}
