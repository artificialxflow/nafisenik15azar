'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Check, Ruler, Search, ShoppingBag } from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';
import {
  CATEGORY_LABELS,
  toPersianDigits,
  type ProductCategory,
} from '@/src/types/maison';
import { CoutureMedia } from '@/components/CoutureMedia';
import { PriceDisplay } from '@/components/PriceDisplay';

const CATEGORY_OPTIONS: { key: 'ALL' | ProductCategory; label: string }[] = [
  { key: 'ALL', label: 'همه آثار مزون' },
  { key: 'READY_TO_WEAR', label: CATEGORY_LABELS.READY_TO_WEAR },
  { key: 'SUIT_SET', label: CATEGORY_LABELS.SUIT_SET },
  { key: 'BLAZER', label: CATEGORY_LABELS.BLAZER },
  { key: 'EVENING_GOWN', label: CATEGORY_LABELS.EVENING_GOWN },
  { key: 'BRIDAL', label: CATEGORY_LABELS.BRIDAL },
];

export default function StorePage() {
  const { products, addToCart } = useMaison();
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | ProductCategory>('ALL');
  const [search, setSearch] = useState('');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [selectedColors, setSelectedColors] = useState<Record<string, string>>({});

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCat = selectedCategory === 'ALL' || p.category === selectedCategory;
      const q = search.trim();
      const matchSearch =
        !q ||
        p.titleFa.includes(q) ||
        p.subtitleFa.includes(q) ||
        p.fabric.includes(q) ||
        p.sku.includes(q);
      return matchCat && matchSearch;
    });
  }, [products, selectedCategory, search]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-5 border-b border-[#EFE3DD] pb-7 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-[#B07B58]">فروشگاه و کالکشن‌های مزون نفیسه نیک</p>
          <h1 className="mt-1.5 text-2xl font-bold text-[#231D1F] sm:text-3xl">
            کالکشن‌های آماده و دوخت سفارشی
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#7C6F72]">
            تمامی آثار با انتخاب سایز استاندارد یا دوخت بر اساس اندازه‌های شخصی شما قابل سفارش هستند.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9E8E92]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="جستجو در نام لباس، پارچه یا کد اثر..."
            className="h-11 w-full rounded-xl border border-[#EFE3DD] bg-[#FFFDFC] pe-4 ps-10 text-sm text-[#251F21] outline-none transition focus:border-[#C89572]"
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        {CATEGORY_OPTIONS.map((cat) => {
          const active = selectedCategory === cat.key;
          return (
            <button
              key={cat.key}
              type="button"
              onClick={() => setSelectedCategory(cat.key)}
              className={`rounded-xl px-4 py-2 text-xs font-medium transition ${
                active
                  ? 'bg-[#231D1F] text-[#FFFDFC] shadow-sm'
                  : 'border border-[#EFE3DD] bg-[#FFFDFC] text-[#7C6F72] hover:border-[#DFB699] hover:text-[#231D1F]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="card-pearl mt-10 rounded-2xl p-12 text-center">
          <p className="text-sm font-bold text-[#251F21]">محصولی با این فیلتر یافت نشد.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('ALL');
              setSearch('');
            }}
            className="mt-4 rounded-xl bg-[#231D1F] px-4 py-2 text-xs font-medium text-[#FFFDFC]"
          >
            نمایش همه محصولات
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const activeSize = selectedSizes[product.id] ?? product.sizes[0] ?? '۳۸';
            const activeColor = selectedColors[product.id] ?? product.colors[0] ?? 'عاجی گرم';

            return (
              <div
                key={product.id}
                className="card-pearl card-pearl-hover group flex flex-col overflow-hidden rounded-2xl"
              >
                <div className="relative">
                  <CoutureMedia
                    src={product.image}
                    alt={product.titleFa}
                    aspectClass="aspect-[4/4.6]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#9E7358]">
                    <span>{CATEGORY_LABELS[product.category]}</span>
                    <span className="tabular-nums">
                      کد {product.sku} · تحویل {toPersianDigits(product.leadTimeDays)} روز کاری
                    </span>
                  </div>

                  <h2 className="mt-2 text-base font-bold text-[#251F21]">{product.titleFa}</h2>
                  <p className="mt-1 text-xs leading-6 text-[#7C6F72]">{product.description}</p>

                  <div className="mt-3 text-xs text-[#6E6064]">
                    <span className="font-medium text-[#251F21]">جنس پارچه:</span> {product.fabric}
                  </div>

                  {/* Size Picker */}
                  <div className="mt-4">
                    <div className="mb-1.5 text-[11px] font-medium text-[#7C6F72]">انتخاب سایز</div>
                    <div className="flex flex-wrap gap-1.5">
                      {product.sizes.map((sz) => {
                        const isPicked = activeSize === sz;
                        return (
                          <button
                            key={sz}
                            type="button"
                            onClick={() =>
                              setSelectedSizes((prev) => ({ ...prev, [product.id]: sz }))
                            }
                            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition tabular-nums ${
                              isPicked
                                ? 'bg-[#231D1F] text-[#FFFDFC]'
                                : 'border border-[#EFE3DD] bg-[#FBF6F4] text-[#7C6F72] hover:border-[#DFB699]'
                            }`}
                          >
                            {sz}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Color Picker */}
                  <div className="mt-3">
                    <div className="mb-1.5 text-[11px] font-medium text-[#7C6F72]">انتخاب رنگ</div>
                    <div className="flex flex-wrap gap-1.5">
                      {product.colors.map((clr) => {
                        const isPicked = activeColor === clr;
                        return (
                          <button
                            key={clr}
                            type="button"
                            onClick={() =>
                              setSelectedColors((prev) => ({ ...prev, [product.id]: clr }))
                            }
                            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                              isPicked
                                ? 'bg-[#F4E6E1] text-[#231D1F] ring-1 ring-[#C89572]'
                                : 'border border-[#EFE3DD] bg-[#FFFDFC] text-[#7C6F72] hover:border-[#DFB699]'
                            }`}
                          >
                            {isPicked && <Check className="h-3 w-3 text-[#B07B58]" />}
                            <span>{clr}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-auto pt-5">
                    <div className="flex items-center justify-between border-t border-[#F2E6E0] pt-4">
                      <div>
                        <PriceDisplay priceToman={product.priceToman} size="lg" />
                        <div className="mt-0.5 text-[11px] text-[#7C6F72] tabular-nums">
                          {product.inStock
                            ? `موجود (${toPersianDigits(product.stockCount)} عدد)`
                            : 'تولید فقط به صورت سفارشی'}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {product.isBespoke && (
                          <Link
                            href="/bespoke"
                            prefetch
                            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DFB699] bg-[#FBF6F4] text-[#B07B58] transition hover:bg-[#F4E6E1]"
                            title="ثبت با اندازه‌های شخصی"
                          >
                            <Ruler className="h-4 w-4" />
                          </Link>
                        )}
                        <button
                          type="button"
                          disabled={!product.inStock}
                          onClick={() => addToCart(product.id, activeSize, activeColor)}
                          className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-l from-[#C89572] to-[#B07B58] px-4 text-xs font-bold text-[#FFFDFC] shadow-sm transition hover:brightness-105 disabled:opacity-50"
                        >
                          <ShoppingBag className="h-4 w-4" />
                          <span>افزودن به سبد</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
