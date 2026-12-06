'use client';

import React, { useState } from 'react';
import { Play, ShoppingBag, Sparkles } from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';
import { CoutureMedia } from '@/components/CoutureMedia';
import { PriceDisplay } from '@/components/PriceDisplay';

export default function LookbookPage() {
  const { looks, products, addToCart } = useMaison();
  const [activeLookId, setActiveLookId] = useState<string>(looks[0]?.id ?? '');

  const currentLook = looks.find((l) => l.id === activeLookId) ?? looks[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-[#EFE3DD] pb-7">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-[#B07B58]">
          <Sparkles className="h-4 w-4 text-[#C89572]" />
          <span>مجله استایل و خرید مستقیم</span>
        </div>
        <h1 className="mt-2 text-2xl font-bold text-[#231D1F] sm:text-3xl">
          مجله استایل مزون نفیسه نیک
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-[#7C6F72]">
          ایده‌های استایلینگ، پشت‌پرده دوخت کارگاه و امکان سفارش مستقیم آیتم‌های استفاده‌شده در هر
          استایل.
        </p>
      </div>

      {/* Interactive Featured Look */}
      {currentLook && (
        <div className="card-pearl mt-8 overflow-hidden rounded-3xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative lg:col-span-6">
              <CoutureMedia
                src={currentLook.coverImage}
                alt={currentLook.titleFa}
                aspectClass="aspect-[4/4] lg:h-full"
                priority
              />
              <div className="absolute bottom-4 start-4 inline-flex items-center gap-2 rounded-xl bg-[#231D1F]/80 px-3.5 py-2 text-xs font-medium text-[#FDF7F4] backdrop-blur-md">
                <Play className="h-3.5 w-3.5 text-[#DFB699]" />
                <span>{currentLook.durationLabel}</span>
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
              <div>
                <div className="text-xs font-medium text-[#B07B58]">
                  {currentLook.categoryLabel} · {currentLook.publishedFa}
                </div>
                <h2 className="mt-2 text-xl font-bold leading-9 text-[#231D1F] sm:text-2xl">
                  {currentLook.titleFa}
                </h2>
                <p className="mt-2 text-sm text-[#7C6F72]">{currentLook.subtitleFa}</p>

                <div className="mt-5 rounded-2xl border border-[#EFE3DD] bg-[#FBF6F4] p-4">
                  <div className="text-xs font-bold text-[#B07B58]">نکته استایلیست مزون</div>
                  <p className="mt-1.5 text-xs leading-7 text-[#5A4F52]">
                    {currentLook.stylistTip}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="mb-3 text-sm font-bold text-[#251F21]">خرید مستقیم آیتم‌های این استایل</h3>
                <div className="space-y-3">
                  {currentLook.productIds.map((pid) => {
                    const product = products.find((p) => p.id === pid);
                    if (!product) return null;
                    return (
                      <div
                        key={product.id}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-[#EFE3DD] bg-[#FFFDFC] p-3"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="w-14 shrink-0 overflow-hidden rounded-xl">
                            <CoutureMedia
                              src={product.image}
                              alt={product.titleFa}
                              aspectClass="aspect-[3/4]"
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="truncate text-sm font-bold text-[#251F21]">
                              {product.titleFa}
                            </div>
                            <div className="mt-1">
                              <PriceDisplay priceToman={product.priceToman} size="sm" />
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            addToCart(
                              product.id,
                              product.sizes[0] ?? '۳۸',
                              product.colors[0] ?? 'عاجی گرم'
                            )
                          }
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#231D1F] px-3.5 py-2 text-xs font-medium text-[#FFFDFC] transition hover:bg-[#B07B58]"
                        >
                          <ShoppingBag className="h-3.5 w-3.5" />
                          <span>سفارش</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* All Looks Archive */}
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {looks.map((look) => {
          const active = currentLook?.id === look.id;
          return (
            <button
              key={look.id}
              type="button"
              onClick={() => setActiveLookId(look.id)}
              className={`card-pearl card-pearl-hover group overflow-hidden rounded-2xl text-start ${
                active ? 'ring-2 ring-[#C89572]' : ''
              }`}
            >
              <CoutureMedia src={look.coverImage} alt={look.titleFa} aspectClass="aspect-[4/4.2]" />
              <div className="p-4">
                <div className="text-[11px] font-medium text-[#B07B58]">{look.categoryLabel}</div>
                <h3 className="mt-1 line-clamp-2 text-sm font-bold leading-6 text-[#251F21]">
                  {look.titleFa}
                </h3>
                <div className="mt-2 text-[11px] text-[#7C6F72]">{look.durationLabel}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
