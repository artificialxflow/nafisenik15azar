'use client';

import React from 'react';
import { formatToman } from '@/src/types/maison';

interface PriceDisplayProps {
  priceToman: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function PriceDisplay({ priceToman, size = 'md', className = '' }: PriceDisplayProps) {
  const sizeClass =
    size === 'lg'
      ? 'text-lg font-bold text-[#251F21]'
      : size === 'sm'
      ? 'text-xs font-bold text-[#251F21]'
      : 'text-sm font-bold text-[#251F21]';

  return (
    <span className={`tabular-nums whitespace-nowrap ${sizeClass} ${className}`}>
      {formatToman(priceToman)}
    </span>
  );
}
