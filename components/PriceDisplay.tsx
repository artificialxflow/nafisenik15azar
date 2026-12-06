'use client';

import React from 'react';
import { useMaison } from '@/src/context/MaisonContext';
import { formatAed, formatToman } from '@/src/types/maison';
import { cn } from '@/lib/utils';

interface PriceDisplayProps {
  priceAed: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  align?: 'start' | 'end';
}

export function PriceDisplay({
  priceAed,
  size = 'md',
  className,
  align = 'start',
}: PriceDisplayProps) {
  const { currency, settings } = useMaison();
  const priceToman = Math.round(priceAed * settings.aedToTomanRate);

  const primaryText = currency === 'TOMAN' ? formatToman(priceToman) : formatAed(priceAed);
  const secondaryText = currency === 'TOMAN' ? formatAed(priceAed) : formatToman(priceToman);

  const primarySizeClass =
    size === 'lg' ? 'text-xl font-bold' : size === 'sm' ? 'text-sm font-bold' : 'text-base font-bold';
  const secondarySizeClass = size === 'lg' ? 'text-xs' : 'text-[11px]';

  return (
    <div
      className={cn(
        'flex flex-col tabular-nums',
        align === 'end' ? 'items-end' : 'items-start',
        className
      )}
    >
      <span className={cn(primarySizeClass, 'text-[#141414] whitespace-nowrap')}>{primaryText}</span>
      <span className={cn(secondarySizeClass, 'text-[#71717A] whitespace-nowrap mt-0.5')}>
        معادل {secondaryText}
      </span>
    </div>
  );
}
