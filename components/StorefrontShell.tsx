'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { useMaison } from '@/src/context/MaisonContext';
import { toPersianDigits } from '@/src/types/maison';
import { cn } from '@/lib/utils';

const STOREFRONT_NAV = [
  { href: '/store', label: 'فروشگاه' },
  { href: '/bespoke', label: 'دوخت شخصی' },
  { href: '/appointments', label: 'رزرو پرو' },
  { href: '/lookbook', label: 'مجله استایل' },
  { href: '/dashboard', label: 'پنل مزون' },
];

export function StorefrontShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { cart, setCartOpen, settings } = useMaison();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-[#18181B]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-[#EAE4DA] bg-[#FAF8F5]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8">
          {/* Zone 1: Single-line brand mark */}
          <Link href="/" prefetch className="shrink-0 focus-visible:outline-none">
            <BrandLogo variant="compact" />
          </Link>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="ناوبری اصلی"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52525B]"
          >
            {STOREFRONT_NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch
                  className={cn(
                    'relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#141414]',
                    active && 'text-[#141414] font-bold'
                  )}
                >
                  {item.label}
                  {active ? (
                    <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#C5A059]" />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#141414] px-4 text-xs font-medium text-[#FAF8F5] transition-colors hover:bg-[#27272A] whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="h-4 w-4 text-[#C5A059]" />
              <span>سبد خرید</span>
              {totalItems > 0 ? (
                <span className="tabular-nums text-[#C5A059] font-bold">
                  ({toPersianDigits(totalItems)})
                </span>
              ) : null}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#EAE4DA] bg-white text-[#141414] md:hidden"
              aria-label="منوی ناوبری"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen ? (
          <div className="border-t border-[#EAE4DA] bg-white px-5 py-4 md:hidden">
            <nav className="flex flex-col gap-2">
              {STOREFRONT_NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors',
                    pathname === item.href
                      ? 'bg-[#FAF8F5] text-[#141414] font-bold'
                      : 'text-[#52525B] hover:bg-[#FAF8F5]'
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        ) : null}
      </header>

      <main className="flex-1">{children}</main>

      {/* Editorial Obsidian Footer */}
      <footer className="mt-20 border-t border-[#262626] bg-[#141414] text-[#FAF8F5]">
        <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <BrandLogo variant="light" />
              <p className="mt-4 max-w-md text-sm leading-7 text-[#A1A1AA]">
                خانه مد و مزون اختصاصی نفیسه نیک در دبی؛ خلق پوشاک ساختاریافته، کالکشن‌های اصیل و
                لباس‌های شب و عروس با دوخت انحصاری بر پایه شعار{' '}
                <span className="text-[#C5A059]" dir="ltr">
                  Be a Queen With Me
                </span>
                .
              </p>
              <div className="mt-5 space-y-1.5 text-xs text-[#A1A1AA]">
                <p>{settings.dubaiAddressFa}</p>
                <p>{settings.workingHoursFa}</p>
                <p dir="ltr" className="text-right tabular-nums text-[#C5A059]">
                  {settings.dubaiPhone}
                </p>
              </div>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-sm font-bold text-white">بخش مشتریان</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1AA]">
                <li>
                  <Link href="/store" prefetch className="transition-colors hover:text-[#C5A059]">
                    فروشگاه و کالکشن آماده
                  </Link>
                </li>
                <li>
                  <Link href="/bespoke" prefetch className="transition-colors hover:text-[#C5A059]">
                    سفارش دوخت شخصی (سایزتو بگیر)
                  </Link>
                </li>
                <li>
                  <Link
                    href="/appointments"
                    prefetch
                    className="transition-colors hover:text-[#C5A059]"
                  >
                    رزرو وقت پرو VIP دبی و آنلاین
                  </Link>
                </li>
                <li>
                  <Link href="/lookbook" prefetch className="transition-colors hover:text-[#C5A059]">
                    مجله استایل و لوک‌بوک
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-sm font-bold text-white">سامانه داخلی آتلیه دوخت</h3>
              <p className="mt-4 text-sm leading-6 text-[#A1A1AA]">
                مدیریت یکپارچه سفارش‌های دوخت، مراحل کارگاه، تقویم نوبت‌های پرو و آرشیو اندازه‌های
                مشتریان VIP.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/dashboard"
                  prefetch
                  className="inline-flex h-10 items-center justify-center rounded-xl bg-[#C5A059] px-5 text-xs font-bold text-[#141414] transition-colors hover:bg-[#D2AE67]"
                >
                  ورود به داشبورد مدیریت مزون
                </Link>
                <Link
                  href="/orders"
                  prefetch
                  className="inline-flex h-10 items-center justify-center rounded-xl border border-white/15 px-4 text-xs font-medium text-[#FAF8F5] transition-colors hover:border-[#C5A059]"
                >
                  پیگیری کارگاه دوخت
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#71717A] sm:flex-row">
            <p>© ۱۴۰۴ مزون و برند مد نفیسه نیک (Nafise Nik Maison) — تمامی حقوق محفوظ است.</p>
            <p className="tabular-nums">دبی · تهران · ارسال بین‌المللی</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
