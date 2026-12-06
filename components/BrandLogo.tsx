import React from 'react';
import { cn } from '@/lib/utils';

interface BrandLogoProps {
  variant?: 'light' | 'dark' | 'compact';
  className?: string;
}

export function BrandLogo({ variant = 'dark', className }: BrandLogoProps) {
  const isLightOnDark = variant === 'light';
  const isCompact = variant === 'compact';

  return (
    <div className={cn('inline-flex items-center gap-3 select-none whitespace-nowrap shrink-0', className)}>
      <svg
        width={isCompact ? 34 : 40}
        height={isCompact ? 34 : 40}
        viewBox="0 0 52 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="26" cy="26" r="24" stroke="#C5A059" strokeWidth="1.35" />
        <circle cx="26" cy="26" r="20.5" stroke="#C5A059" strokeOpacity="0.32" strokeWidth="0.75" />
        <path d="M26 4.4L27.5 6.6L26 8L24.5 6.6L26 4.4Z" fill="#C5A059" />
        <path
          d="M16.5 34.5V17.5L25.5 31.2V17.5"
          stroke="#C5A059"
          strokeWidth="1.75"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M26.5 34.5V20.8L35.5 34.5V17.5"
          stroke={isLightOnDark ? '#FAF8F5' : '#141414'}
          strokeWidth="1.65"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>

      {isCompact ? (
        <span className="text-base font-bold text-[#141414] whitespace-nowrap">نفیسه نیک</span>
      ) : (
        <div className="flex flex-col leading-tight">
          <span
            className={cn(
              'text-base font-bold whitespace-nowrap',
              isLightOnDark ? 'text-[#FAF8F5]' : 'text-[#141414]'
            )}
          >
            نفیسه نیک
          </span>
          <span
            dir="ltr"
            className={cn(
              'text-[10px] font-medium tracking-[0.18em] whitespace-nowrap',
              isLightOnDark ? 'text-[#C5A059]' : 'text-[#A8843E]'
            )}
          >
            NAFISE NIK • DUBAI
          </span>
        </div>
      )}
    </div>
  );
}
