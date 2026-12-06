'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  CalendarClock,
  Ruler,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';
import { CATEGORY_LABELS, toPersianDigits } from '@/src/types/maison';
import { CoutureMedia } from '@/components/CoutureMedia';
import { PriceDisplay } from '@/components/PriceDisplay';

export default function HomePage() {
  const { products, collections, looks, storefrontConfig, addToCart } = useMaison();

  const featuredProducts = products.filter((p) => p.featuredOnHome && p.inStock).slice(0, 4);
  const displayProducts = featuredProducts.length > 0 ? featuredProducts : products.slice(0, 4);
  const featuredLooks = looks.slice(0, 2);

  return (
    <div className="space-y-20 pb-8">
      {/* Hero Editorial Campaign */}
      <section className="relative overflow-hidden border-b border-[#EFE3DD] bg-gradient-to-b from-[#FDF8F6] via-[#FBF4F0] to-[#F6EAE4]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#B07B58]">
              <Sparkles className="h-4 w-4 text-[#C89572]" />
              <span>{storefrontConfig.heroKicker}</span>
            </div>

            <h1 className="mt-4 text-3xl font-bold leading-[1.35] text-[#231D1F] sm:text-4xl lg:text-[42px]">
              {storefrontConfig.heroTitle}
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-8 text-[#6E6064] sm:text-base">
              {storefrontConfig.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/store"
                prefetch
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-l from-[#C89572] to-[#B07B58] px-6 py-3.5 text-sm font-bold text-[#FFFDFC] shadow-lg shadow-[#B07B58]/20 transition hover:brightness-105"
              >
                <span>{storefrontConfig.heroPrimaryCta}</span>
                <ArrowLeft className="h-4 w-4" />
              </Link>

              <Link
                href="/bespoke"
                prefetch
                className="inline-flex items-center gap-2 rounded-2xl border border-[#DFB699] bg-[#FFFDFC] px-6 py-3.5 text-sm font-bold text-[#231D1F] transition hover:bg-[#F4E6E1]"
              >
                <Ruler className="h-4 w-4 text-[#B07B58]" />
                <span>{storefrontConfig.heroSecondaryCta}</span>
              </Link>
            </div>

            {/* 4 Key Value Pillars from Live CMS */}
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {storefrontConfig.featureCards.map((card) => (
                <div
                  key={card.id}
                  className="card-pearl rounded-2xl p-3.5"
                >
                  <div className="text-[11px] font-medium text-[#9E7358]">{card.label}</div>
                  <div className="mt-1 text-sm font-bold text-[#251F21]">{card.value}</div>
                  <div className="mt-1 text-[11px] text-[#7C6F72]">{card.meta}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="group relative overflow-hidden rounded-[28px] border border-[#E7D5CB] bg-[#FFFDFC] p-2.5 shadow-2xl shadow-[#3B231D]/10">
              <div className="relative overflow-hidden rounded-[22px]">
                <CoutureMedia
                  src="/images/hero-vatan-campaign.jpg"
                  alt={storefrontConfig.heroBannerTitle}
                  aspectClass="aspect-[4/4.6]"
                  priority
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#231D1F]/70 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-[#FFFDFC]">
                  <div className="text-lg font-bold">{storefrontConfig.heroBannerTitle}</div>
                  <div className="mt-1 text-xs text-[#EED9CB]">{storefrontConfig.heroBannerSubtitle}</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Collection Pieces */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#B07B58]">{storefrontConfig.featuredSubtitle}</p>
            <h2 className="mt-1.5 text-2xl font-bold text-[#231D1F] sm:text-3xl">
              {storefrontConfig.featuredTitle}
            </h2>
          </div>

          <Link
            href="/store"
            prefetch
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B07B58] transition hover:text-[#231D1F]"
          >
            <span>مشاهده تمامی آثار فروشگاه</span>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {displayProducts.map((product) => (
            <div
              key={product.id}
              className="card-pearl card-pearl-hover group flex flex-col overflow-hidden rounded-2xl"
            >
              <div className="relative">
                <CoutureMedia
                  src={product.image}
                  alt={product.titleFa}
                  aspectClass="aspect-[3/4]"
                />
              </div>

              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center justify-between gap-2 text-[11px] text-[#9E7358]">
                  <span>{CATEGORY_LABELS[product.category]}</span>
                  <span className="tabular-nums">کد {product.sku}</span>
                </div>

                <h3 className="mt-1.5 text-sm font-bold text-[#251F21]">{product.titleFa}</h3>
                <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#7C6F72]">
                  {product.subtitleFa}
                </p>

                <div className="mt-auto pt-4">
                  <div className="flex items-center justify-between gap-2 border-t border-[#F2E6E0] pt-3">
                    <PriceDisplay priceToman={product.priceToman} />
                    <button
                      type="button"
                      onClick={() =>
                        addToCart(
                          product.id,
                          product.sizes[0] ?? '۳۸',
                          product.colors[0] ?? 'عاجی گرم'
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#231D1F] px-3 py-2 text-xs font-medium text-[#FFFDFC] transition hover:bg-[#B07B58]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>افزودن</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Signature Collections Strip */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7">
          <p className="text-xs font-medium text-[#B07B58]">دسته‌بندی مجموعه‌های مزون</p>
          <h2 className="mt-1.5 text-2xl font-bold text-[#231D1F]">کالکشن‌های فصلی و اختصاصی</h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {collections.map((col) => (
            <Link
              key={col.id}
              href="/store"
              prefetch
              className="card-pearl card-pearl-hover group overflow-hidden rounded-2xl"
            >
              <CoutureMedia src={col.coverImage} alt={col.titleFa} aspectClass="aspect-[16/10]" />
              <div className="p-5">
                <div className="text-xs font-medium text-[#B07B58]">{col.season}</div>
                <h3 className="mt-1 text-base font-bold text-[#251F21]">{col.titleFa}</h3>
                <p className="mt-2 text-xs leading-6 text-[#7C6F72]">{col.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Bespoke Craftsmanship Spotlight */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[28px] bg-gradient-to-l from-[#261F22] via-[#231D1F] to-[#2F2528] text-[#FDF7F4] shadow-xl shadow-[#231D1F]/15">
          <div className="grid grid-cols-1 items-center gap-8 p-8 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#DFB699]">{storefrontConfig.craftKicker}</p>
              <h2 className="mt-2.5 text-2xl font-bold leading-relaxed sm:text-3xl">
                {storefrontConfig.craftTitle}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-8 text-[#D6C8C3]">
                {storefrontConfig.craftDescription}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/bespoke"
                  prefetch
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-l from-[#DFB699] to-[#C89572] px-6 py-3 text-sm font-bold text-[#231D1F] transition hover:brightness-105"
                >
                  <Ruler className="h-4 w-4" />
                  <span>ثبت اندازه‌ها و دوخت شخصی</span>
                </Link>
                <Link
                  href="/appointments"
                  prefetch
                  className="inline-flex items-center gap-2 rounded-2xl border border-[#DFB699]/40 px-6 py-3 text-sm font-medium text-[#FDF7F4] transition hover:bg-white/10"
                >
                  <CalendarClock className="h-4 w-4 text-[#DFB699]" />
                  <span>رزرو وقت پرو و مشاوره</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/15">
                <CoutureMedia
                  src="/images/lookbook-dubai-atelier.jpg"
                  alt="کارگاه دوخت مزون نفیسه نیک"
                  aspectClass="aspect-[4/3]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Lookbook Preview */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#B07B58]">مجله استایل و خرید مستقیم</p>
            <h2 className="mt-1.5 text-2xl font-bold text-[#231D1F]">پیشنهادهای استایلینگ مزون</h2>
          </div>

          <Link
            href="/lookbook"
            prefetch
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B07B58] transition hover:text-[#231D1F]"
          >
            <span>مشاهده کامل مجله استایل</span>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
          {featuredLooks.map((look) => (
            <Link
              key={look.id}
              href="/lookbook"
              prefetch
              className="card-pearl card-pearl-hover group grid grid-cols-1 overflow-hidden rounded-2xl sm:grid-cols-5"
            >
              <div className="sm:col-span-2">
                <CoutureMedia
                  src={look.coverImage}
                  alt={look.titleFa}
                  aspectClass="aspect-[4/4] sm:h-full"
                />
              </div>
              <div className="flex flex-col justify-between p-5 sm:col-span-3">
                <div>
                  <div className="text-[11px] font-medium text-[#B07B58]">
                    {look.categoryLabel} · {look.durationLabel}
                  </div>
                  <h3 className="mt-2 text-base font-bold leading-7 text-[#251F21]">
                    {look.titleFa}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-[#7C6F72]">{look.stylistTip}</p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#F2E6E0] pt-3 text-xs font-medium text-[#B07B58]">
                  <span>{toPersianDigits(look.productIds.length)} آیتم قابل سفارش</span>
                  <span>مشاهده استایل ←</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
