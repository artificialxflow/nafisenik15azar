'use client';

import React, { useState } from 'react';
import { SALES_ANALYTICS_SERIES } from '@/src/data/seed';
import { useMaison } from '@/src/context/MaisonContext';
import { formatAed, formatToman, toPersianDigits } from '@/src/types/maison';

export function AtelierSalesChart() {
  const { currency, settings } = useMaison();
  const [metric, setMetric] = useState<'revenue' | 'orders'>('revenue');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(SALES_ANALYTICS_SERIES.length - 1);

  const values = SALES_ANALYTICS_SERIES.map((d) =>
    metric === 'revenue'
      ? currency === 'TOMAN'
        ? Math.round((d.revenueAed * settings.aedToTomanRate) / 1_000_000)
        : d.revenueAed
      : d.ordersCount
  );

  const maxVal = Math.max(...values, 1);
  const yCeiling = Math.ceil(maxVal * 1.15);

  const width = 640;
  const height = 240;
  const padTop = 20;
  const padBottom = 34;
  const padX = 36;
  const plotW = width - padX * 2;
  const plotH = height - padTop - padBottom;

  const points = SALES_ANALYTICS_SERIES.map((d, idx) => {
    const x = padX + (idx / (SALES_ANALYTICS_SERIES.length - 1)) * plotW;
    const y = padTop + plotH - (values[idx] / yCeiling) * plotH;
    return { ...d, val: values[idx], x, y };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`;

  const activePoint = hoveredIdx !== null ? points[hoveredIdx] : points[points.length - 1];

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-[#EAE4DA] bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-[#141414]">تحلیل فروش و سفارش‌های دوخت</h2>
          <p className="mt-1 text-xs text-[#71717A]">
            روند عملکرد ۶ ماه اخیر مزون دبی و فروشگاه آنلاین
          </p>
        </div>

        <div className="inline-flex items-center rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setMetric('revenue')}
            className={`rounded-lg px-3 py-1.5 font-medium transition-colors whitespace-nowrap ${
              metric === 'revenue'
                ? 'bg-[#141414] text-[#FAF8F5]'
                : 'text-[#52525B] hover:text-[#141414]'
            }`}
          >
            درآمد ({currency === 'TOMAN' ? 'میلیون تومان' : 'درهم'})
          </button>
          <button
            type="button"
            onClick={() => setMetric('orders')}
            className={`rounded-lg px-3 py-1.5 font-medium transition-colors whitespace-nowrap ${
              metric === 'orders'
                ? 'bg-[#141414] text-[#FAF8F5]'
                : 'text-[#52525B] hover:text-[#141414]'
            }`}
          >
            تعداد سفارش
          </button>
        </div>
      </div>

      {/* Selected Point Summary Bar */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FAF8F5] px-4 py-2.5 text-xs">
        <span className="font-bold text-[#141414]">ماه {activePoint.month} ۱۴۰۴</span>
        <div className="flex items-center gap-4 tabular-nums">
          <span className="text-[#52525B]">
            تعداد سفارش:{' '}
            <strong className="text-[#141414]">{toPersianDigits(activePoint.ordersCount)}</strong>
          </span>
          <span className="text-[#52525B]">
            فروش کل:{' '}
            <strong className="text-[#A8843E]">
              {currency === 'TOMAN'
                ? formatToman(activePoint.revenueAed * settings.aedToTomanRate)
                : formatAed(activePoint.revenueAed)}
            </strong>
          </span>
        </div>
      </div>

      {/* Interactive SVG Area Chart */}
      <div className="mt-4 w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-[235px] w-full min-w-[440px]"
          role="img"
          aria-label="نمودار تحلیل فروش ۶ ماه اخیر مزون نفیسه نیک"
        >
          <defs>
            <linearGradient id="champagneArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C5A059" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#C5A059" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Horizontal Gridlines */}
          {[0, 0.25, 0.5, 0.75, 1].map((step) => {
            const y = padTop + plotH - step * plotH;
            const gridVal = Math.round(step * yCeiling);
            return (
              <g key={step}>
                <line
                  x1={padX}
                  y1={y}
                  x2={width - padX}
                  y2={y}
                  stroke="#EAE4DA"
                  strokeWidth="1"
                  strokeDasharray={step === 0 ? undefined : '4 4'}
                />
                <text
                  x={width - padX + 8}
                  y={y + 4}
                  fontSize="10"
                  fill="#71717A"
                  textAnchor="start"
                >
                  {toPersianDigits(gridVal)}
                </text>
              </g>
            );
          })}

          {/* Area Fill & Stroke */}
          <path d={areaPath} fill="url(#champagneArea)" />
          <path
            d={linePath}
            fill="none"
            stroke="#C5A059"
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Interactive Nodes */}
          {points.map((point, idx) => {
            const active = hoveredIdx === idx;
            return (
              <g
                key={point.month}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
                onClick={() => setHoveredIdx(idx)}
              >
                <line
                  x1={point.x}
                  y1={padTop}
                  x2={point.x}
                  y2={padTop + plotH}
                  stroke={active ? '#C5A059' : 'transparent'}
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={active ? 6.5 : 4.5}
                  fill={active ? '#141414' : '#FFFFFF'}
                  stroke="#C5A059"
                  strokeWidth="2.5"
                />
                <text
                  x={point.x}
                  y={height - 10}
                  fontSize="11"
                  fontWeight={active ? '700' : '400'}
                  fill={active ? '#141414' : '#71717A'}
                  textAnchor="middle"
                >
                  {point.month}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
