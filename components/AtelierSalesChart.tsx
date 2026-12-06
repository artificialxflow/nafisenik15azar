'use client';

import React, { useState } from 'react';
import { FINANCIAL_MONTHLY_SERIES } from '@/src/data/seed';
import { toPersianDigits } from '@/src/types/maison';

export function AtelierSalesChart() {
  const [mode, setMode] = useState<'financial' | 'orders'>('financial');

  const width = 620;
  const height = 220;
  const padX = 36;
  const padY = 26;
  const usableW = width - padX * 2;
  const usableH = height - padY * 2;

  const maxVal =
    mode === 'financial'
      ? Math.max(...FINANCIAL_MONTHLY_SERIES.map((d) => d.incomeToman / 1_000_000)) * 1.15
      : Math.max(...FINANCIAL_MONTHLY_SERIES.map((d) => d.ordersCount)) * 1.25;

  const getPoint = (index: number, value: number) => {
    const x =
      padX + (index / Math.max(1, FINANCIAL_MONTHLY_SERIES.length - 1)) * usableW;
    const y = height - padY - (value / maxVal) * usableH;
    return { x, y };
  };

  const incomePoints = FINANCIAL_MONTHLY_SERIES.map((d, i) =>
    getPoint(i, mode === 'financial' ? d.incomeToman / 1_000_000 : d.ordersCount)
  );
  const expensePoints = FINANCIAL_MONTHLY_SERIES.map((d, i) =>
    getPoint(i, d.expenseToman / 1_000_000)
  );

  const toLinePath = (pts: { x: number; y: number }[]) =>
    pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');

  const incomePath = toLinePath(incomePoints);
  const incomeArea = `${incomePath} L ${incomePoints[incomePoints.length - 1].x.toFixed(1)} ${(
    height - padY
  ).toFixed(1)} L ${incomePoints[0].x.toFixed(1)} ${(height - padY).toFixed(1)} Z`;

  const expensePath = toLinePath(expensePoints);

  return (
    <div className="card-pearl rounded-2xl p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-[#251F21]">روند درآمد، هزینه و سفارش‌های ۶ ماهه</h3>
          <p className="mt-1 text-xs text-[#7C6F72]">
            مقایسه عملکرد مالی مزون بر حسب میلیون تومان و حجم سفارش‌های ثبت‌شده
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] p-1 text-xs">
          <button
            type="button"
            onClick={() => setMode('financial')}
            className={`rounded-lg px-3 py-1.5 font-medium transition ${
              mode === 'financial'
                ? 'bg-[#231D1F] text-[#FFFDFC]'
                : 'text-[#7C6F72] hover:text-[#251F21]'
            }`}
          >
            درآمد و هزینه (میلیون تومان)
          </button>
          <button
            type="button"
            onClick={() => setMode('orders')}
            className={`rounded-lg px-3 py-1.5 font-medium transition ${
              mode === 'orders'
                ? 'bg-[#231D1F] text-[#FFFDFC]'
                : 'text-[#7C6F72] hover:text-[#251F21]'
            }`}
          >
            تعداد سفارش‌ها
          </button>
        </div>
      </div>

      <div className="mb-3 flex items-center gap-5 text-xs text-[#7C6F72]">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#C89572]" />
          {mode === 'financial' ? 'درآمد فروش (میلیون تومان)' : 'تعداد سفارش ماهانه'}
        </span>
        {mode === 'financial' && (
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#7C6F72]" />
            هزینه‌ها و خرید پارچه (میلیون تومان)
          </span>
        )}
      </div>

      <div className="w-full overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="h-56 w-full min-w-[440px]">
          <defs>
            <linearGradient id="roseGoldArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C89572" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#C89572" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
            const y = padY + ratio * usableH;
            return (
              <line
                key={ratio}
                x1={padX}
                y1={y}
                x2={width - padX}
                y2={y}
                stroke="#EFE3DD"
                strokeDasharray="4 4"
              />
            );
          })}

          <path d={incomeArea} fill="url(#roseGoldArea)" />
          <path
            d={incomePath}
            fill="none"
            stroke="#C89572"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {mode === 'financial' && (
            <path
              d={expensePath}
              fill="none"
              stroke="#7C6F72"
              strokeWidth="2"
              strokeDasharray="5 4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {incomePoints.map((pt, idx) => {
            const item = FINANCIAL_MONTHLY_SERIES[idx];
            const valLabel =
              mode === 'financial'
                ? toPersianDigits(Math.round(item.incomeToman / 1_000_000))
                : toPersianDigits(item.ordersCount);
            return (
              <g key={item.month}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="4.5"
                  fill="#FFFDFC"
                  stroke="#B07B58"
                  strokeWidth="2.5"
                />
                <text
                  x={pt.x}
                  y={pt.y - 11}
                  textAnchor="middle"
                  className="fill-[#251F21] text-[11px] font-bold"
                >
                  {valLabel}
                </text>
                <text
                  x={pt.x}
                  y={height - 6}
                  textAnchor="middle"
                  className="fill-[#7C6F72] text-[11px]"
                >
                  {item.month}
                </text>
              </g>
            );
          })}

          {mode === 'financial' &&
            expensePoints.map((pt, idx) => (
              <circle
                key={`exp-${idx}`}
                cx={pt.x}
                cy={pt.y}
                r="3.2"
                fill="#7C6F72"
              />
            ))}
        </svg>
      </div>
    </div>
  );
}
