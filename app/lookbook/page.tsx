'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Play, ShoppingBag, X } from 'lucide-react';
import { StorefrontShell } from '@/components/StorefrontShell';
import { CoutureMedia } from '@/components/CoutureMedia';
import { PriceDisplay } from '@/components/PriceDisplay';
import { useMaison } from '@/src/context/MaisonContext';
import type { MediaLook } from '@/src/types/maison';

export default function LookbookPage() {
  const { looks, products, addToCart } = useMaison();
  const [activeLook, setActiveLook] = useState<MediaLook | null>(null);

  const getLinkedProducts = (look: MediaLook) =>
    look.productIds
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <StorefrontShell>
      <section className="mx-auto max-w-[1280px] px-5 pt-10 pb-8 sm:px-8">
        <div className="border-b border-[#EAE4DA] pb-6">
          <p className="text-xs font-medium text-[#A8843E]">مجله استایل و ویدیو استایلینگ · Shop the Look</p>
          <h1 className="mt-1.5 text-2xl font-bold text-[#141414] sm:text-3xl">
            لوک‌بوک و راهنمای استایلینگ نفیسه نیک
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-[#52525B]">
            هر استایل را همراه با یادداشت‌های تخصصی نفیسه نیک ببینید و آیتم‌های استفاده‌شده در هر لوک را
            مستقیماً به سبد خرید اضافه کنید.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {looks.map((look) => {
            const linked = getLinkedProducts(look);
            return (
              <article
                key={look.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#EAE4DA] bg-white"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <CoutureMedia
                    src={look.coverImage}
                    alt={look.titleFa}
                    className="h-full w-full"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414]/75 via-[#141414]/15 to-transparent" />
                  <button
                    type="button"
                    onClick={() => setActiveLook(look)}
                    className="absolute inset-0 flex items-center justify-center group"
                    aria-label={`مشاهده جزئیات استایل ${look.titleFa}`}
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#141414]/85 text-[#C5A059] border border-[#C5A059]/60 transition-transform duration-200 group-hover:scale-105">
                      <Play className="h-5 w-5 fill-[#C5A059]" />
                    </span>
                  </button>
                  <div className="absolute inset-x-0 bottom-0 p-5 text-[#FAF8F5]">
                    <p className="text-xs text-[#C5A059]">
                      {look.categoryLabel} · {look.durationLabel} · {look.publishedFa}
                    </p>
                    <h2 className="mt-1 text-lg font-bold">{look.titleFa}</h2>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-medium text-[#71717A]">{look.subtitleFa}</p>
                    <p className="mt-3 text-sm leading-7 text-[#52525B]">{look.stylistTip}</p>
                  </div>

                  {/* Shop the Look Linked Items */}
                  <div className="mt-6 border-t border-[#EAE4DA] pt-5">
                    <p className="text-xs font-bold text-[#141414]">آیتم‌های این استایل (خرید مستقیم)</p>
                    <div className="mt-3 space-y-3">
                      {linked.map((product) => (
                        <div
                          key={product.id}
                          className="flex items-center justify-between gap-3 rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] p-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <CoutureMedia
                              src={product.image}
                              alt={product.titleFa}
                              className="h-14 w-12 shrink-0 rounded-lg"
                            />
                            <div className="min-w-0">
                              <h3 className="text-xs font-bold text-[#141414] truncate">
                                {product.titleFa}
                              </h3>
                              <PriceDisplay priceAed={product.priceAed} size="sm" className="mt-1" />
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              addToCart(
                                product.id,
                                product.sizes[0] ?? '38',
                                product.colors[0] ?? 'عاجی گرم'
                              )
                            }
                            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#141414] px-3.5 text-xs font-medium text-white transition-colors hover:bg-[#C5A059] hover:text-[#141414] whitespace-nowrap shrink-0"
                          >
                            <ShoppingBag className="h-3.5 w-3.5" />
                            <span>افزودن</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Styling Story & Shop the Look Modal */}
      <AnimatePresence>
        {activeLook ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveLook(null)}
              className="fixed inset-0 bg-[#141414]/60 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl border border-[#EAE4DA] bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#EAE4DA] px-6 py-4">
                <div>
                  <p className="text-xs text-[#A8843E]">
                    {activeLook.categoryLabel} · {activeLook.durationLabel}
                  </p>
                  <h3 className="text-base font-bold text-[#141414]">{activeLook.titleFa}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveLook(null)}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#EAE4DA] text-[#141414] hover:bg-[#FAF8F5]"
                  aria-label="بستن"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative aspect-[16/9] w-full">
                <CoutureMedia
                  src={activeLook.coverImage}
                  alt={activeLook.titleFa}
                  className="h-full w-full"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141414]/90 to-transparent p-6 text-[#FAF8F5]">
                  <p className="text-xs font-medium text-[#C5A059]">یادداشت استایلینگ نفیسه نیک</p>
                  <p className="mt-1.5 text-sm leading-7">{activeLook.stylistTip}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FAF8F5] px-6 py-4">
                <span className="text-xs text-[#71717A]">
                  آیتم‌های این لوک آماده سفارش در سایز استاندارد و دوخت شخصی هستند.
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const first = getLinkedProducts(activeLook)[0];
                    if (first) {
                      addToCart(first.id, first.sizes[0] ?? '38', first.colors[0] ?? 'عاجی گرم');
                    }
                    setActiveLook(null);
                  }}
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#141414] px-5 text-xs font-medium text-white hover:bg-[#C5A059] hover:text-[#141414]"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>خرید قطعه اصلی این استایل</span>
                </button>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </StorefrontShell>
  );
}
