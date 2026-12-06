'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { LayoutDashboard, Menu, ShoppingBag, X } from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';
import { toPersianDigits } from '@/src/types/maison';
import { BrandLogo } from './BrandLogo';
import { CartDrawer } from './CartDrawer';

const NAV_ITEMS = [
  { href: '/', label: 'صفحه اصلی' },
  { href: '/store', label: 'فروشگاه و کالکشن‌ها' },
  { href: '/bespoke', label: 'سایزتو بگیر' },
  { href: '/appointments', label: 'رزرو وقت پرو' },
  { href: '/lookbook', label: 'مجله استایل' },
];

export function StorefrontShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { cart, setCartOpen, settings } = useMaison();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="flex min-h-screen flex-col text-[#251F21]">
      <header className="sticky top-0 z-40 border-b border-[#EFE3DD]/85 bg-[#FFFDFC]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" prefetch className="shrink-0">
            <BrandLogo variant="dark" />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="منوی اصلی ویترین">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch
                  className={`relative rounded-xl px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                    active ? 'text-[#231D1F]' : 'text-[#7C6F72] hover:text-[#231D1F]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="storefront-active-nav"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-[#F4E6E1]"
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative inline-flex h-10 items-center gap-2 rounded-xl border border-[#EFE3DD] bg-[#FFFDFC] px-3.5 text-sm font-medium text-[#251F21] whitespace-nowrap transition hover:border-[#DFB699] hover:bg-[#FBF6F4]"
              aria-label="باز کردن سبد خرید"
            >
              <ShoppingBag className="h-4 w-4 text-[#B07B58]" />
              <span className="hidden sm:inline">سبد سفارش</span>
              {cartCount > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C89572] px-1.5 text-[11px] font-bold text-[#FFFDFC] tabular-nums">
                  {toPersianDigits(cartCount)}
                </span>
              )}
            </button>

            <Link
              href="/dashboard"
              prefetch
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#231D1F] px-4 text-sm font-medium text-[#FDF7F4] whitespace-nowrap shadow-sm shadow-[#231D1F]/15 transition hover:bg-[#352C2F]"
            >
              <LayoutDashboard className="h-4 w-4 text-[#DFB699]" />
              <span>پنل مدیریت مزون</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#EFE3DD] text-[#251F21] lg:hidden"
              aria-label="منوی موبایل"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-[#EFE3DD] bg-[#FFFDFC] lg:hidden"
            >
              <div className="space-y-1 px-4 py-4">
                {NAV_ITEMS.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      prefetch
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                        active
                          ? 'bg-[#F4E6E1] text-[#231D1F]'
                          : 'text-[#7C6F72] hover:bg-[#FBF6F4] hover:text-[#231D1F]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-20 border-t border-[#EFE3DD] bg-[#231D1F] text-[#F5ECE7]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
          <div className="md:col-span-2">
            <BrandLogo variant="light" />
            <p className="mt-4 max-w-md text-sm leading-7 text-[#CBBFB9]">
              {settings.maisonName}؛ طراح و تولیدکننده کالکشن‌های آماده، لباس‌های شب و عروس سفارشی و
              استایلینگ اختصاصی با ظرافت دوخت دست‌ساز.
            </p>
            <p className="mt-3 text-sm font-medium text-[#DFB699]">{settings.taglineFa}</p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#FFFDFC]">بخش‌های ویترین</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CBBFB9]">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} prefetch className="transition hover:text-[#DFB699]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#FFFDFC]">ارتباط با مزون</h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-6 text-[#CBBFB9]">
              <li>{settings.addressFa}</li>
              <li className="tabular-nums">{settings.phoneFa}</li>
              <li>{settings.workingHoursFa}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-[#A5989B] sm:flex-row sm:px-6 lg:px-8">
            <span>تمامی حقوق طراحی و محتوا متعلق به {settings.maisonName} است.</span>
            <span>کلیه مبالغ به تومان درج شده است</span>
          </div>
        </div>
      </footer>

      <CartDrawer />
    </div>
  );
}
