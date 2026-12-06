'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { toPersianDigits } from '@/src/types/maison';

export type MeasurementZoneKey =
  | 'shoulderCm'
  | 'bustCm'
  | 'waistCm'
  | 'hipCm'
  | 'sleeveCm'
  | 'lengthCm';

export const MEASUREMENT_GUIDE: Record<
  MeasurementZoneKey,
  { title: string; tip: string; range: string }
> = {
  shoulderCm: {
    title: 'عرض سرشانه',
    tip: 'متر را از برجستگی استخوان سرشانه راست تا استخوان سرشانه چپ در پشت گردن عبور دهید.',
    range: '۳۶ تا ۴۴ سانتی‌متر',
  },
  bustCm: {
    title: 'دور سینه',
    tip: 'متر را کاملاً افقی و بدون فشار از برجسته‌ترین بخش سینه و زیر بغل عبور دهید.',
    range: '۸۰ تا ۱۱۲ سانتی‌متر',
  },
  waistCm: {
    title: 'دور کمر',
    tip: 'باریک‌ترین قسمت طبیعی کمر (معمولاً ۲ سانتی‌متر بالای ناف) را در حالت تنفس عادی اندازه بگیرید.',
    range: '۶۰ تا ۹۶ سانتی‌متر',
  },
  hipCm: {
    title: 'دور باسن',
    tip: 'پاها را جفت کنید و متر را از برجسته‌ترین قسمت باسن به‌صورت کاملاً تراز با زمین عبور دهید.',
    range: '۸۶ تا ۱۱۸ سانتی‌متر',
  },
  sleeveCm: {
    title: 'قد آستین',
    tip: 'دست را کمی خم نگه دارید و از نقطه اتصال سرشانه تا استخوان مچ دست را اندازه‌گیری کنید.',
    range: '۵۵ تا ۶۵ سانتی‌متر',
  },
  lengthCm: {
    title: 'قد لباس',
    tip: 'از بالاترین نقطه سرشانه در کنار گردن تا محل دلخواه پایین لباس (با احتساب پاشنه کفش برای لباس شب).',
    range: '۷۰ تا ۱۶۰ سانتی‌متر',
  },
};

interface MeasurementDiagramProps {
  activeZone: MeasurementZoneKey;
  onSelectZone: (zone: MeasurementZoneKey) => void;
  values: Record<MeasurementZoneKey, number>;
}

export function MeasurementDiagram({
  activeZone,
  onSelectZone,
  values,
}: MeasurementDiagramProps) {
  const isActive = (key: MeasurementZoneKey) => activeZone === key;
  const activeGuide = MEASUREMENT_GUIDE[activeZone];

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-[#EAE4DA] bg-white p-6">
      <div className="flex items-center justify-between border-b border-[#EAE4DA] pb-4">
        <div>
          <h3 className="text-base font-bold text-[#141414]">راهنمای تصویری اندازه‌گیری</h3>
          <p className="mt-1 text-xs text-[#71717A]">
            روی هر خط طلایی کلیک کنید تا روش دقیق اندازه‌گیری نمایش داده شود.
          </p>
        </div>
        <span className="text-xs font-medium text-[#A8843E] tabular-nums">واحد: سانتی‌متر</span>
      </div>

      <div className="my-6 flex flex-col items-center justify-center">
        <svg
          viewBox="0 0 280 410"
          className="h-[340px] w-full max-w-[270px]"
          role="img"
          aria-label="الگوی راهنمای اندازه‌گیری بدن مزون نفیسه نیک"
        >
          {/* Minimal Couture Dress Form Silhouette */}
          <path
            d="M140 34 C128 34 123 44 125 56 C126 63 130 68 130 74 C118 78 96 86 88 96 C80 106 74 138 69 178 C67 192 75 196 81 186 C86 174 92 140 97 122 L101 164 C101 174 104 184 99 198 C91 218 88 238 92 260 C97 288 102 326 105 376 L175 376 C178 326 183 288 188 260 C192 238 189 218 181 198 C176 184 179 174 179 164 L183 122 C188 140 194 174 199 186 C205 196 213 192 211 178 C206 138 200 106 192 96 C184 86 162 78 150 74 C150 68 154 63 155 56 C157 44 152 34 140 34 Z"
            fill="#FAF8F5"
            stroke="#D6CCBD"
            strokeWidth="1.6"
          />

          {/* Subtle center seam line */}
          <line
            x1="140"
            y1="74"
            x2="140"
            y2="376"
            stroke="#EAE4DA"
            strokeWidth="1"
            strokeDasharray="3 4"
          />

          {/* Shoulder Line */}
          <g
            onClick={() => onSelectZone('shoulderCm')}
            className="cursor-pointer"
          >
            <line
              x1="88"
              y1="94"
              x2="192"
              y2="94"
              stroke={isActive('shoulderCm') ? '#C5A059' : '#71717A'}
              strokeWidth={isActive('shoulderCm') ? '3' : '1.6'}
              strokeDasharray={isActive('shoulderCm') ? undefined : '4 3'}
            />
            <circle cx="88" cy="94" r="4.5" fill={isActive('shoulderCm') ? '#C5A059' : '#141414'} />
            <circle cx="192" cy="94" r="4.5" fill={isActive('shoulderCm') ? '#C5A059' : '#141414'} />
          </g>

          {/* Bust Line */}
          <g onClick={() => onSelectZone('bustCm')} className="cursor-pointer">
            <path
              d="M99 138 Q140 148 181 138"
              fill="none"
              stroke={isActive('bustCm') ? '#C5A059' : '#71717A'}
              strokeWidth={isActive('bustCm') ? '3' : '1.6'}
            />
            <circle cx="99" cy="138" r="4.5" fill={isActive('bustCm') ? '#C5A059' : '#141414'} />
            <circle cx="181" cy="138" r="4.5" fill={isActive('bustCm') ? '#C5A059' : '#141414'} />
          </g>

          {/* Waist Line */}
          <g onClick={() => onSelectZone('waistCm')} className="cursor-pointer">
            <path
              d="M103 182 Q140 190 177 182"
              fill="none"
              stroke={isActive('waistCm') ? '#C5A059' : '#71717A'}
              strokeWidth={isActive('waistCm') ? '3' : '1.6'}
            />
            <circle cx="103" cy="182" r="4.5" fill={isActive('waistCm') ? '#C5A059' : '#141414'} />
            <circle cx="177" cy="182" r="4.5" fill={isActive('waistCm') ? '#C5A059' : '#141414'} />
          </g>

          {/* Hip Line */}
          <g onClick={() => onSelectZone('hipCm')} className="cursor-pointer">
            <path
              d="M91 236 Q140 247 189 236"
              fill="none"
              stroke={isActive('hipCm') ? '#C5A059' : '#71717A'}
              strokeWidth={isActive('hipCm') ? '3' : '1.6'}
            />
            <circle cx="91" cy="236" r="4.5" fill={isActive('hipCm') ? '#C5A059' : '#141414'} />
            <circle cx="189" cy="236" r="4.5" fill={isActive('hipCm') ? '#C5A059' : '#141414'} />
          </g>

          {/* Sleeve Length Line */}
          <g onClick={() => onSelectZone('sleeveCm')} className="cursor-pointer">
            <line
              x1="78"
              y1="99"
              x2="58"
              y2="188"
              stroke={isActive('sleeveCm') ? '#C5A059' : '#71717A'}
              strokeWidth={isActive('sleeveCm') ? '3' : '1.6'}
            />
            <circle cx="78" cy="99" r="4" fill={isActive('sleeveCm') ? '#C5A059' : '#141414'} />
            <circle cx="58" cy="188" r="4" fill={isActive('sleeveCm') ? '#C5A059' : '#141414'} />
          </g>

          {/* Dress Total Length Line */}
          <g onClick={() => onSelectZone('lengthCm')} className="cursor-pointer">
            <line
              x1="224"
              y1="84"
              x2="224"
              y2="376"
              stroke={isActive('lengthCm') ? '#C5A059' : '#71717A'}
              strokeWidth={isActive('lengthCm') ? '3' : '1.6'}
              strokeDasharray="5 4"
            />
            <circle cx="224" cy="84" r="4.5" fill={isActive('lengthCm') ? '#C5A059' : '#141414'} />
            <circle cx="224" cy="376" r="4.5" fill={isActive('lengthCm') ? '#C5A059' : '#141414'} />
          </g>
        </svg>
      </div>

      {/* Quick Zone Selector Buttons */}
      <div className="grid grid-cols-3 gap-2">
        {(Object.keys(MEASUREMENT_GUIDE) as MeasurementZoneKey[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => onSelectZone(key)}
            className={cn(
              'flex flex-col items-center justify-center rounded-xl border px-2 py-2 text-xs transition-colors',
              isActive(key)
                ? 'border-[#C5A059] bg-[#141414] text-[#FAF8F5]'
                : 'border-[#EAE4DA] bg-[#FAF8F5] text-[#18181B] hover:border-[#C5A059]/60'
            )}
          >
            <span className="font-medium whitespace-nowrap">{MEASUREMENT_GUIDE[key].title}</span>
            <span
              className={cn(
                'mt-0.5 tabular-nums text-[11px]',
                isActive(key) ? 'text-[#C5A059]' : 'text-[#71717A]'
              )}
            >
              {toPersianDigits(values[key])} سم
            </span>
          </button>
        ))}
      </div>

      {/* Active Tip Callout */}
      <div className="mt-4 rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold text-[#141414]">{activeGuide.title}</span>
          <span className="text-xs text-[#A8843E] tabular-nums">{activeGuide.range}</span>
        </div>
        <p className="mt-1.5 text-xs leading-6 text-[#52525B]">{activeGuide.tip}</p>
      </div>
    </div>
  );
}
