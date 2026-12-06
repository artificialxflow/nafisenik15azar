'use client';

import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
  subtitle?: string;
}

export function BrandLogo({ variant = 'dark', compact = false, subtitle = 'مزون و خانه مد' }: BrandLogoProps) {
  const isLight = variant === 'light';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border transition-all duration-300 ${
          isLight
            ? 'border-[#DFB699]/40 bg-gradient-to-br from-[#34292D] to-[#231D1F] shadow-sm shadow-black/25'
            : 'border-[#DFB699]/60 bg-gradient-to-br from-[#2B2225] to-[#1E181A] shadow-sm shadow-[#B07B58]/15'
        }`}
      >
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
          <path
            d="M20 7.5L29 20L20 32.5L11 20L20 7.5Z"
            stroke="#DFB699"
            strokeWidth="1.4"
          />
          <path
            d="M20 13L24.8 20L20 27L15.2 20L20 13Z"
            fill="#C89572"
            fillOpacity="0.28"
            stroke="#DFB699"
            strokeWidth="1.1"
          />
          <circle cx="20" cy="20" r="2" fill="#EBD0BB" />
          <path
            d="M14.5 10.5L20 6.5L25.5 10.5"
            stroke="#EBD0BB"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {!compact && (
        <div className="flex flex-col leading-tight">
          <span
            className={`text-[15px] font-bold whitespace-nowrap ${
              isLight ? 'text-[#FDF7F4]' : 'text-[#251F21]'
            }`}
          >
            نفیسه نیک
          </span>
          <span
            className={`text-[11px] font-medium whitespace-nowrap ${
              isLight ? 'text-[#DFB699]' : 'text-[#9E7358]'
            }`}
          >
            {subtitle}
          </span>
        </div>
      )}
    </div>
  );
}
