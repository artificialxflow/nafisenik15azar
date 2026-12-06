'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowUpLeft,
  Calendar,
  ChevronDown,
  LayoutDashboard,
  Menu,
  Ruler,
  Scissors,
  Search,
  Settings,
  ShoppingBag,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { useMaison } from '@/src/context/MaisonContext';
import { cn } from '@/lib/utils';

const ADMIN_NAV = [
  { href: '/dashboard', label: 'داشبورد', icon: LayoutDashboard },
  { href: '/orders', label: 'سفارش‌های دوخت', icon: Scissors },
  { href: '/customers', label: 'مشتریان VIP و سایزها', icon: Users },
  { href: '/settings', label: 'تنظیمات و نرخ ارز', icon: Settings },
];

const STOREFRONT_SHORTCUTS = [
  { href: '/', label: 'صفحه اصلی ویترین', icon: Sparkles },
  { href: '/store', label: 'فروشگاه آنلاین', icon: ShoppingBag },
  { href: '/bespoke', label: 'فرم سایزتو بگیر', icon: Ruler },
  { href: '/appointments', label: 'رزرو وقت پرو', icon: Calendar },
];

interface AdminShellProps {
  children: React.ReactNode;
  searchValue?: string;
  onSearchChange?: (val: string) => void;
  searchPlaceholder?: string;
}

export function AdminShell({
  children,
  searchValue,
  onSearchChange,
  searchPlaceholder = 'جستجو در سفارش‌ها، مشتریان، مدل‌ها...',
}: AdminShellProps) {
  const pathname = usePathname();
  const { currency, setCurrency, settings, updateSettings } = useMaison();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [branchMenuOpen, setBranchMenuOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState('');

  const controlledSearch = searchValue !== undefined ? searchValue : localSearch;
  const handleSearch = (val: string) => {
    if (onSearchChange) {
      onSearchChange(val);
    } else {
      setLocalSearch(val);
    }
  };

  const branches = ['مزون دبی · جمیرا', 'شعبه آنلاین ایران و بین‌الملل', 'کارگاه دوخت مرکزی دبی'];

  const SidebarContent = (
    <div className="flex h-full flex-col bg-[#141414] text-[#FAF8F5]">
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
        <Link href="/dashboard" prefetch className="focus-visible:outline-none">
          <BrandLogo variant="light" />
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-[#A1A1AA] hover:bg-white/10 hover:text-white lg:hidden"
          aria-label="بستن منو"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3.5 py-5">
        <p className="px-3 text-[11px] font-medium text-[#71717A]">دسترسی سریع مزون</p>
        <nav aria-label="منوی مدیریت مزون" className="mt-2.5 space-y-1">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap',
                  active
                    ? 'bg-[#C5A059] font-bold text-[#141414]'
                    : 'text-[#D4D4D8] hover:bg-white/[0.06] hover:text-white'
                )}
              >
                <Icon
                  className={cn(
                    'h-[18px] w-[18px] shrink-0',
                    active ? 'text-[#141414]' : 'text-[#A1A1AA]'
                  )}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-7 border-t border-white/10 pt-5">
          <p className="px-3 text-[11px] font-medium text-[#71717A]">بخش مشتریان (ویترین)</p>
          <nav aria-label="لینک‌های ویترین" className="mt-2.5 space-y-1">
            {STOREFRONT_SHORTCUTS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3.5 py-2 text-xs font-medium text-[#A1A1AA] transition-colors hover:bg-white/[0.06] hover:text-[#FAF8F5] whitespace-nowrap"
                >
                  <Icon className="h-4 w-4 shrink-0 text-[#C5A059]/80" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="border-t border-white/10 p-3.5">
        <Link
          href="/"
          prefetch
          className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-medium text-[#C5A059] transition-colors hover:bg-white/[0.06]"
        >
          <span>بازگشت به ویترین سایت</span>
          <ArrowUpLeft className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#FAF8F5] text-[#18181B]">
      {/* Fixed Obsidian Right Sidebar (Desktop RTL) */}
      <aside className="hidden w-[264px] shrink-0 lg:block">
        <div className="sticky top-0 h-screen">{SidebarContent}</div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-[#141414]/50 backdrop-blur-[2px]"
          />
          <aside className="relative z-10 h-full w-[264px] shadow-2xl">{SidebarContent}</aside>
        </div>
      ) : null}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Nexapoint-Inspired Crisp White Top Utility Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#EAE4DA] bg-white px-4 sm:px-7">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#EAE4DA] text-[#141414] lg:hidden"
              aria-label="باز کردن منو"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Branch Switcher matching Nexapoint workspace selector */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setBranchMenuOpen((prev) => !prev)}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-xs font-medium text-[#141414] transition-colors hover:border-[#C5A059] whitespace-nowrap"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#F5EFE2] text-[11px] font-bold text-[#A8843E]">
                  ن
                </span>
                <span className="hidden sm:inline">{settings.activeBranchLabel}</span>
                <ChevronDown className="h-3.5 w-3.5 text-[#71717A]" />
              </button>

              {branchMenuOpen ? (
                <div className="absolute start-0 top-12 z-40 w-56 rounded-xl border border-[#EAE4DA] bg-white p-1.5 shadow-lg">
                  {branches.map((branch) => (
                    <button
                      key={branch}
                      type="button"
                      onClick={() => {
                        updateSettings({ activeBranchLabel: branch });
                        setBranchMenuOpen(false);
                      }}
                      className={cn(
                        'flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs transition-colors',
                        settings.activeBranchLabel === branch
                          ? 'bg-[#FAF8F5] font-bold text-[#141414]'
                          : 'text-[#52525B] hover:bg-[#FAF8F5]'
                      )}
                    >
                      <span>{branch}</span>
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          {/* Center Search Bar matching Nexapoint UI */}
          <div className="relative hidden max-w-md flex-1 md:block">
            <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A]" />
            <input
              type="text"
              value={controlledSearch}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder={searchPlaceholder}
              className="h-10 w-full rounded-full border border-[#EAE4DA] bg-[#FAF8F5] ps-10 pe-4 text-xs text-[#141414] outline-none transition-colors focus:border-[#C5A059] focus:bg-white"
            />
          </div>

          {/* Left Profile & Currency Switcher */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="inline-flex items-center rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] p-0.5">
              <button
                type="button"
                onClick={() => setCurrency('TOMAN')}
                className={cn(
                  'rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap',
                  currency === 'TOMAN'
                    ? 'bg-[#141414] text-[#FAF8F5]'
                    : 'text-[#52525B] hover:text-[#141414]'
                )}
              >
                تومان
              </button>
              <button
                type="button"
                onClick={() => setCurrency('AED')}
                className={cn(
                  'rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap',
                  currency === 'AED'
                    ? 'bg-[#141414] text-[#FAF8F5]'
                    : 'text-[#52525B] hover:text-[#141414]'
                )}
              >
                AED
              </button>
            </div>

            <div className="hidden h-7 w-[1px] bg-[#EAE4DA] sm:block" />

            <div className="flex items-center gap-2.5">
              <div className="hidden text-end sm:block">
                <p className="text-xs font-bold text-[#141414]">نفیسه نیک</p>
                <p className="text-[11px] text-[#71717A]">مدیر مزون و آتلیه</p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C5A059]/40 bg-[#F5EFE2] text-xs font-bold text-[#A8843E]">
                NN
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-5 sm:p-7">{children}</main>
      </div>
    </div>
  );
}
