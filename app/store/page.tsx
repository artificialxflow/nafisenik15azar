'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { Ruler, Search, ShoppingBag, X } from 'lucide-react';
import { StorefrontShell } from '@/components/StorefrontShell';
import { CoutureMedia } from '@/components/CoutureMedia';
import { PriceDisplay } from '@/components/PriceDisplay';
import { useMaison } from '@/src/context/MaisonContext';
import { CATEGORY_LABELS, toPersianDigits } from '@/src/types/maison';
import type { Product, ProductCategory } from '@/src/types/maison';

const CATEGORY_TABS: Array<{ id: 'ALL' | ProductCategory; label: string }> = [
  { id: 'ALL', label: 'همه آثار' },
  { id: 'READY_TO_WEAR', label: 'کالکشن وطن' },
  { id: 'SUIT_SET', label: 'ست کت و شلوار' },
  { id: 'BLAZER', label: 'کت تک' },
  { id: 'EVENING_GOWN', label: 'لباس شب' },
  { id: 'BRIDAL', label: 'عروس سفارشی' },
];

export default function StorePage() {
  const { products, currency, setCurrency, addToCart } = useMaison();
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | ProductCategory>('ALL');
  const [query, setQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [chosenSize, setChosenSize] = useState<string>('');
  const [chosenColor, setChosenColor] = useState<string>('');

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'ALL' || product.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        product.titleFa.toLowerCase().includes(q) ||
        product.titleEn.toLowerCase().includes(q) ||
        product.fabric.toLowerCase().includes(q) ||
        product.sku.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [products, selectedCategory, query]);

  const openProductModal = (product: Product) => {
    setActiveProduct(product);
    setChosenSize(product.sizes[0] ?? '38');
    setChosenColor(product.colors[0] ?? 'عاجی گرم');
  };

  return (
    <StorefrontShell>
      <section className="mx-auto max-w-[1280px] px-5 pt-10 pb-6 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#EAE4DA] pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium text-[#A8843E]">فروشگاه آنلاین مزون نفیسه نیک</p>
            <h1 className="mt-1.5 text-2xl font-bold text-[#141414] sm:text-3xl">
              کالکشن‌های آماده و آثار سفارشی
            </h1>
            <p className="mt-2 text-sm text-[#71717A]">
              نمایش {toPersianDigits(filteredProducts.length)} قطعه از مجموعه‌های دبی · قیمت‌گذاری همزمان به
              تومان و درهم امارات
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative min-w-[230px] flex-1 sm:flex-initial">
              <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="جستجو در نام مدل، پارچه یا کد..."
                className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-white ps-10 pe-3.5 text-xs text-[#141414] outline-none focus:border-[#C5A059]"
              />
            </div>

            <div className="inline-flex items-center rounded-xl border border-[#EAE4DA] bg-white p-1">
              <button
                type="button"
                onClick={() => setCurrency('TOMAN')}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  currency === 'TOMAN'
                    ? 'bg-[#141414] text-[#FAF8F5]'
                    : 'text-[#52525B] hover:text-[#141414]'
                }`}
              >
                تومان ایران
              </button>
              <button
                type="button"
                onClick={() => setCurrency('AED')}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  currency === 'AED'
                    ? 'bg-[#141414] text-[#FAF8F5]'
                    : 'text-[#52525B] hover:text-[#141414]'
                }`}
              >
                درهم (AED)
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2">
          {CATEGORY_TABS.map((tab) => {
            const active = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCategory(tab.id)}
                className={`rounded-xl px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#141414] text-[#FAF8F5]'
                    : 'border border-[#EAE4DA] bg-white text-[#52525B] hover:border-[#C5A059] hover:text-[#141414]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#EAE4DA] bg-white p-12 text-center">
            <p className="text-base font-bold text-[#141414]">آیتمی با این فیلتر یافت نشد</p>
            <p className="mt-1.5 text-sm text-[#71717A]">
              عبارت جستجو را تغییر دهید یا تمام کالکشن‌ها را مشاهده کنید.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('ALL');
                setQuery('');
              }}
              className="mt-5 h-10 rounded-xl bg-[#141414] px-5 text-xs font-medium text-white"
            >
              نمایش همه محصولات
            </button>
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#EAE4DA] bg-white transition-transform duration-200 hover:-translate-y-0.5"
              >
                <button
                  type="button"
                  onClick={() => openProductModal(product)}
                  className="aspect-[3/4] w-full overflow-hidden text-start focus-visible:outline-none"
                >
                  <CoutureMedia
                    src={product.image}
                    alt={product.titleFa}
                    subtitle={product.titleEn}
                    className="h-full w-full"
                    imageClassName="group-hover:scale-[1.03]"
                  />
                </button>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#71717A]">
                      <span>{CATEGORY_LABELS[product.category]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">تحویل {toPersianDigits(product.leadTimeDays)} روز</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => openProductModal(product)}
                      className="mt-2 block text-start text-base font-bold text-[#141414] transition-colors hover:text-[#A8843E]"
                    >
                      {product.titleFa}
                    </button>
                    <p className="mt-1 text-xs text-[#71717A] leading-6">{product.subtitleFa}</p>

                    <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] text-[#52525B]">
                      <span>سایزها:</span>
                      <span className="tabular-nums text-[#141414]">{product.sizes.join(' / ')}</span>
                    </div>
                  </div>

                  <div className="mt-5 flex items-end justify-between gap-3 border-t border-[#EAE4DA] pt-4">
                    <PriceDisplay priceAed={product.priceAed} />
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openProductModal(product)}
                        className="inline-flex h-10 items-center justify-center rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-xs font-medium text-[#141414] transition-colors hover:border-[#C5A059]"
                      >
                        جزئیات
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          addToCart(
                            product.id,
                            product.sizes[0] ?? '38',
                            product.colors[0] ?? 'عاجی گرم'
                          )
                        }
                        className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#141414] px-3.5 text-xs font-medium text-[#FAF8F5] transition-colors hover:bg-[#C5A059] hover:text-[#141414] whitespace-nowrap"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        <span>خرید</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Product Detail & Variant Purchase Modal */}
      <AnimatePresence>
        {activeProduct ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProduct(null)}
              className="fixed inset-0 bg-[#141414]/50 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-2xl border border-[#EAE4DA] bg-white shadow-2xl md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setActiveProduct(null)}
                className="absolute start-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-xl border border-[#EAE4DA] bg-white/95 text-[#141414] hover:bg-[#FAF8F5]"
                aria-label="بستن جزئیات"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="md:col-span-5">
                <CoutureMedia
                  src={activeProduct.image}
                  alt={activeProduct.titleFa}
                  className="h-full min-h-[320px] w-full"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#71717A]">
                    <span>{CATEGORY_LABELS[activeProduct.category]}</span>
                    <span aria-hidden="true">·</span>
                    <span dir="ltr" className="tabular-nums">
                      {activeProduct.sku}
                    </span>
                  </div>

                  <h2 className="mt-2 text-2xl font-bold text-[#141414]">
                    {activeProduct.titleFa}
                  </h2>
                  <p className="mt-1 text-xs text-[#A8843E]" dir="ltr">
                    {activeProduct.titleEn}
                  </p>

                  <div className="mt-4">
                    <PriceDisplay priceAed={activeProduct.priceAed} size="lg" />
                  </div>

                  <p className="mt-4 text-sm leading-7 text-[#52525B]">
                    {activeProduct.description}
                  </p>

                  <div className="mt-4 rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] p-3.5 text-xs leading-6 text-[#52525B]">
                    <span className="font-bold text-[#141414]">پارچه: </span>
                    {activeProduct.fabric}
                    {activeProduct.stylingNote ? (
                      <p className="mt-1.5">
                        <span className="font-bold text-[#A8843E]">نکته استایلیست: </span>
                        {activeProduct.stylingNote}
                      </p>
                    ) : null}
                  </div>

                  {/* Size Selector */}
                  <div className="mt-5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#141414]">انتخاب سایز</span>
                      <Link
                        href="/bespoke"
                        prefetch
                        onClick={() => setActiveProduct(null)}
                        className="inline-flex items-center gap-1 text-[#A8843E] hover:underline"
                      >
                        <Ruler className="h-3.5 w-3.5" />
                        <span>راهنمای سایزتو بگیر</span>
                      </Link>
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {activeProduct.sizes.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setChosenSize(size)}
                          className={`h-10 min-w-[46px] rounded-xl border px-3 text-xs font-medium transition-colors tabular-nums ${
                            chosenSize === size
                              ? 'border-[#141414] bg-[#141414] text-white'
                              : 'border-[#EAE4DA] bg-white text-[#141414] hover:border-[#C5A059]'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Color Selector */}
                  <div className="mt-4">
                    <span className="block text-xs font-bold text-[#141414]">انتخاب رنگ</span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {activeProduct.colors.map((color) => (
                        <button
                          key={color}
                          type="button"
                          onClick={() => setChosenColor(color)}
                          className={`h-9 rounded-xl border px-3.5 text-xs font-medium transition-colors ${
                            chosenColor === color
                              ? 'border-[#C5A059] bg-[#F5EFE2] text-[#141414]'
                              : 'border-[#EAE4DA] bg-white text-[#52525B] hover:border-[#C5A059]'
                          }`}
                        >
                          {color}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-[#EAE4DA] pt-5">
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(activeProduct.id, chosenSize, chosenColor);
                      setActiveProduct(null);
                    }}
                    className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#141414] px-6 text-sm font-medium text-white transition-colors hover:bg-[#27272A]"
                  >
                    <ShoppingBag className="h-4 w-4 text-[#C5A059]" />
                    <span>افزودن به سبد خرید</span>
                  </button>
                  <Link
                    href="/bespoke"
                    prefetch
                    onClick={() => setActiveProduct(null)}
                    className="inline-flex h-12 items-center justify-center rounded-xl border border-[#C5A059] bg-[#FAF8F5] px-4 text-xs font-bold text-[#141414] hover:bg-[#F5EFE2]"
                  >
                    سفارش با سایز شخصی
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </StorefrontShell>
  );
}
