'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, LayoutDashboard, Ruler, ShoppingBag } from 'lucide-react';
import { StorefrontShell } from '@/components/StorefrontShell';
import { CoutureMedia } from '@/components/CoutureMedia';
import { PriceDisplay } from '@/components/PriceDisplay';
import { useMaison } from '@/src/context/MaisonContext';
import { CATEGORY_LABELS, toPersianDigits } from '@/src/types/maison';

export default function HomePage() {
  const { products, currency, setCurrency, addToCart, settings } = useMaison();
  const featuredProducts = products.slice(0, 6);

  return (
    <StorefrontShell>
      {/* Section 1: Editorial Campaign Hero */}
      <section className="mx-auto max-w-[1280px] px-5 pt-8 pb-12 sm:px-8 sm:pt-12">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-[#EAE4DA] bg-white p-7 sm:p-10 lg:col-span-5"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE4DA] pb-4 text-xs text-[#71717A]">
                <span>مزون و خانه مد دبی · کالکشن وطن</span>
                <div
                  role="group"
                  aria-label="انتخاب ارز نمایش"
                  className="inline-flex items-center rounded-lg bg-[#FAF8F5] p-0.5 border border-[#EAE4DA]"
                >
                  <button
                    type="button"
                    onClick={() => setCurrency('TOMAN')}
                    className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
                      currency === 'TOMAN'
                        ? 'bg-[#141414] text-[#FAF8F5]'
                        : 'text-[#52525B] hover:text-[#141414]'
                    }`}
                  >
                    تومان
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrency('AED')}
                    className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
                      currency === 'AED'
                        ? 'bg-[#141414] text-[#FAF8F5]'
                        : 'text-[#52525B] hover:text-[#141414]'
                    }`}
                  >
                    درهم AED
                  </button>
                </div>
              </div>

              <h1 className="mt-7 text-[clamp(2rem,3.4vw,3.1rem)] font-bold leading-[1.28] text-[#141414] text-balance">
                اصالت دوخت ایرانی، شکوه مینیمال دبی
              </h1>

              <p className="mt-4 text-sm leading-7 text-[#52525B] sm:text-base">
                مجموعه‌های آماده (Ready-to-Wear) و لباس‌های شب و عروس با دوخت انحصاری بر اساس
                اندازه‌های دقیق شما در مزون نفیسه نیک؛ با نمایش زنده قیمت به تومان و معادل درهم امارات.
              </p>

              <p className="mt-3 text-xs font-medium text-[#A8843E]" dir="ltr">
                Be a Queen With Me — NAFISE NIK MAISON · DUBAI
              </p>
            </div>

            <div className="mt-8 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/store"
                  prefetch
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#141414] px-6 text-sm font-medium text-[#FAF8F5] transition-colors hover:bg-[#27272A] whitespace-nowrap"
                >
                  <span>مشاهده کالکشن‌ها</span>
                  <ArrowLeft className="h-4 w-4 text-[#C5A059]" />
                </Link>
                <Link
                  href="/bespoke"
                  prefetch
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#C5A059] bg-[#FAF8F5] px-5 text-sm font-medium text-[#141414] transition-colors hover:bg-[#F5EFE2] whitespace-nowrap"
                >
                  <Ruler className="h-4 w-4 text-[#A8843E]" />
                  <span>سایزتو بگیر</span>
                </Link>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#EAE4DA] text-xs">
                <Link
                  href="/appointments"
                  prefetch
                  className="inline-flex items-center gap-1.5 font-medium text-[#52525B] transition-colors hover:text-[#141414]"
                >
                  <Calendar className="h-3.5 w-3.5 text-[#C5A059]" />
                  <span>رزرو وقت پرو VIP دبی یا آنلاین</span>
                </Link>
                <Link
                  href="/dashboard"
                  prefetch
                  className="inline-flex items-center gap-1.5 font-bold text-[#A8843E] transition-colors hover:text-[#141414]"
                >
                  <LayoutDashboard className="h-3.5 w-3.5" />
                  <span>پنل مدیریت مزون</span>
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Editorial Hero Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative min-h-[340px] overflow-hidden rounded-2xl border border-[#EAE4DA] lg:col-span-7"
          >
            <CoutureMedia
              src="/images/hero-vatan-campaign.jpg"
              alt="کمپین کالکشن وطن مزون نفیسه نیک دبی"
              subtitle="Vatan Heritage Campaign · Dubai"
              className="h-full w-full lg:min-h-[490px]"
              imageClassName="lg:h-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414]/75 via-[#141414]/15 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-2 p-6 text-[#FAF8F5] sm:flex-row sm:items-end sm:p-8">
              <div>
                <p className="text-xs text-[#C5A059]">کمپین پاییز و زمستان ۱۴۰۴ · گالری دبی</p>
                <h2 className="mt-1 text-xl font-bold sm:text-2xl">کالکشن وطن — هنر گلدوزی دست‌ساز</h2>
              </div>
              <Link
                href="/lookbook"
                prefetch
                className="inline-flex h-10 items-center justify-center rounded-xl bg-white/95 px-4 text-xs font-bold text-[#141414] transition-colors hover:bg-[#C5A059] whitespace-nowrap shrink-0"
              >
                مشاهده لوک‌بوک و استایلینگ
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Quantitative Craft Strip Below Hero */}
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            {
              label: 'نرخ لحظه‌ای ارز مزون',
              value: `${toPersianDigits(settings.aedToTomanRate.toLocaleString('en-US'))} تومان`,
              meta: 'هر ۱ درهم امارات · قابل ویرایش',
            },
            {
              label: 'تحویل دوخت شخصی',
              value: '۷ تا ۱۴ روز کاری',
              meta: 'با الگوی انحصاری نام مشتری',
            },
            {
              label: 'جلسات پرو و استایلینگ',
              value: 'حضوری دبی و آنلاین',
              meta: 'جمیرا · مشاوره مستقیم ویدیویی',
            },
            {
              label: 'ارسال بین‌المللی',
              value: 'امارات و سراسر ایران',
              meta: 'بسته‌بندی اختصاصی کاور مزون',
            },
          ].map((fact) => (
            <div
              key={fact.label}
              className="rounded-2xl border border-[#EAE4DA] bg-white px-5 py-4"
            >
              <p className="text-xs text-[#71717A]">{fact.label}</p>
              <p className="mt-1.5 text-base font-bold text-[#141414] tabular-nums">{fact.value}</p>
              <p className="mt-1 text-[11px] text-[#A8843E]">{fact.meta}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Featured Ready-to-Wear Collection Grid */}
      <section className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#EAE4DA] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium text-[#A8843E]">مجموعه‌های برگزیده فصل</p>
            <h2 className="mt-1.5 text-2xl font-bold text-[#141414] sm:text-3xl">
              کالکشن آماده و دوخت سفارشی
            </h2>
          </div>
          <Link
            href="/store"
            prefetch
            className="inline-flex items-center gap-2 text-sm font-medium text-[#141414] underline decoration-[#C5A059] underline-offset-8 transition-colors hover:text-[#A8843E] whitespace-nowrap"
          >
            <span>مشاهده همه آثار فروشگاه</span>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#EAE4DA] bg-white transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="aspect-[3/4] w-full overflow-hidden">
                <CoutureMedia
                  src={product.image}
                  alt={product.titleFa}
                  subtitle={product.titleEn}
                  className="h-full w-full"
                  imageClassName="group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#71717A]">
                    <span>{CATEGORY_LABELS[product.category]}</span>
                    <span aria-hidden="true">·</span>
                    <span dir="ltr" className="tabular-nums">
                      {product.sku}
                    </span>
                    {product.isBespoke ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#A8843E]">قابل دوخت شخصی</span>
                      </>
                    ) : null}
                  </div>

                  <h3 className="mt-2 text-base font-bold text-[#141414]">{product.titleFa}</h3>
                  <p className="mt-1 text-xs leading-6 text-[#71717A] line-clamp-2">
                    {product.subtitleFa}
                  </p>
                </div>

                <div className="mt-5 flex items-end justify-between gap-3 border-t border-[#EAE4DA] pt-4">
                  <PriceDisplay priceAed={product.priceAed} size="md" />
                  <button
                    type="button"
                    onClick={() =>
                      addToCart(product.id, product.sizes[0] ?? '38', product.colors[0] ?? 'عاجی')
                    }
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#141414] px-3.5 text-xs font-medium text-[#FAF8F5] transition-colors hover:bg-[#C5A059] hover:text-[#141414] whitespace-nowrap shrink-0"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>افزودن</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 3: Dubai Atelier Craftsmanship & Bespoke Experience */}
      <section className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="overflow-hidden rounded-2xl border border-[#EAE4DA] lg:col-span-6">
            <CoutureMedia
              src="/images/lookbook-dubai-atelier.jpg"
              alt="آتلیه دوخت اختصاصی نفیسه نیک در دبی"
              subtitle="Dubai Bespoke Atelier"
              className="h-full min-h-[320px] w-full"
            />
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#EAE4DA] bg-white p-7 sm:p-10 lg:col-span-6">
            <div>
              <p className="text-xs font-medium text-[#A8843E]">تجربه دوخت اختصاصی و پرو VIP</p>
              <h2 className="mt-2 text-2xl font-bold leading-snug text-[#141414] sm:text-3xl text-balance">
                لباس شما، دقیقاً بر اساس آناتومی و سلیقه شما خلق می‌شود
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#52525B]">
                در کارگاه اختصاصی مزون نفیسه نیک در دبی، هر سفارش لباس شب، عروس یا ست کت و شلوار
                سفارشی از مرحله الگوکشی تا برش، پرو اول و سنگ‌دوزی دست‌ساز در پرونده اختصاصی شما
                ثبت و پیگیری می‌شود.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#EAE4DA] pt-6 sm:grid-cols-2">
                <div>
                  <h3 className="text-sm font-bold text-[#141414]">۰۱. سایزگیری دقیق آنلاین</h3>
                  <p className="mt-1 text-xs leading-6 text-[#71717A]">
                    با راهنمای تعاملی «سایزتو بگیر»، اندازه‌های خود را یک‌بار ثبت کنید تا برای همیشه در
                    آرشیو VIP شما محفوظ بماند.
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#141414]">۰۲. پرو حضوری دبی یا ویدیویی</h3>
                  <p className="mt-1 text-xs leading-6 text-[#71717A]">
                    رزرو مستقیم نوبت در مزون جمیرا دبی یا جلسه ویدیویی انتخاب پارچه برای مشتریان
                    ایران و سراسر جهان.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/bespoke"
                prefetch
                className="inline-flex h-11 items-center justify-center rounded-xl bg-[#C5A059] px-6 text-sm font-bold text-[#141414] transition-colors hover:bg-[#B79148] whitespace-nowrap"
              >
                شروع ثبت سفارش دوخت شخصی
              </Link>
              <Link
                href="/appointments"
                prefetch
                className="inline-flex h-11 items-center justify-center rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-5 text-sm font-medium text-[#141414] transition-colors hover:bg-white whitespace-nowrap"
              >
                رزرو وقت پرو VIP
              </Link>
            </div>
          </div>
        </div>
      </section>
    </StorefrontShell>
  );
}
