'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface CoutureMediaProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
  caption?: string;
}

export function CoutureMedia({
  src,
  alt,
  aspectClass = 'aspect-[3/4]',
  className = '',
  priority = false,
  caption,
}: CoutureMediaProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#F7EAE4] via-[#FBF6F4] to-[#EFE0D8] ${aspectClass} ${className}`}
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
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
          <svg viewBox="0 0 64 64" className="mb-3 h-12 w-12" fill="none" aria-hidden="true">
            <rect
              x="6"
              y="6"
              width="52"
              height="52"
              rx="16"
              stroke="#C89572"
              strokeWidth="1.4"
              strokeDasharray="3 3"
            />
            <path d="M32 16L43 32L32 48L21 32L32 16Z" stroke="#C89572" strokeWidth="1.5" />
            <circle cx="32" cy="32" r="2.5" fill="#C89572" />
          </svg>
          <span className="text-xs font-medium text-[#7C6F72]">{caption || alt}</span>
          <span className="mt-1 text-[11px] text-[#B07B58]">مزون نفیسه نیک</span>
        </div>
      )}
    </div>
  );
}
