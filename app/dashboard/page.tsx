'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpLeft,
  Calendar,
  Clock,
  Download,
  Plus,
  Scissors,
  TrendingUp,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { AdminShell } from '@/components/AdminShell';
import { AtelierSalesChart } from '@/components/AtelierSalesChart';
import { useMaison } from '@/src/context/MaisonContext';
import {
  APPOINTMENT_STATUS_LABELS,
  APPOINTMENT_TYPE_LABELS,
  ORDER_STATUS_LABELS,
  ORDER_STATUS_PROGRESS,
  formatAed,
  formatToman,
  toPersianDigits,
} from '@/src/types/maison';

export default function DashboardPage() {
  const {
    orders,
    customers,
    appointments,
    settings,
    currency,
    addOrder,
    updateAppointmentStatus,
    getCustomerById,
    notify,
  } = useMaison();

  const [compactMode, setCompactMode] = useState(false);
  const [widgetFilter, setWidgetFilter] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  // Quick Order Modal fields
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [garmentTitle, setGarmentTitle] = useState('پیراهن شب دراپه‌دوزی سفارشی');
  const [fabricChoice, setFabricChoice] = useState('ساتن ابریشم فرانسوی');
  const [colorChoice, setColorChoice] = useState('طلایی شامپاینی');
  const [totalAed, setTotalAed] = useState(3800);

  const totalRevenueAed = useMemo(
    () => orders.reduce((acc, ord) => acc + ord.totalAed, 0),
    [orders]
  );

  const activeSewingOrders = useMemo(
    () => orders.filter((ord) => ord.status !== 'DELIVERED'),
    [orders]
  );

  const avgProductionProgress = useMemo(() => {
    if (orders.length === 0) return 0;
    const sum = orders.reduce((acc, ord) => acc + ORDER_STATUS_PROGRESS[ord.status], 0);
    return Math.round(sum / orders.length);
  }, [orders]);

  const stageCounts = useMemo(() => {
    return {
      CUTTING: orders.filter((o) => o.status === 'CUTTING' || o.status === 'SUBMITTED').length,
      FIRST_FITTING: orders.filter((o) => o.status === 'FIRST_FITTING').length,
      BEADING: orders.filter((o) => o.status === 'BEADING').length,
      READY_TO_SHIP: orders.filter((o) => o.status === 'READY_TO_SHIP').length,
    };
  }, [orders]);

  const handleExportCsv = () => {
    const header = ['OrderCode', 'Customer', 'Garment', 'Status', 'TotalAED', 'TotalToman', 'DueDate'];
    const rows = orders.map((o) => {
      const c = getCustomerById(o.customerId);
      return [
        o.orderCode,
        c?.fullName ?? '',
        o.garmentTitle,
        ORDER_STATUS_LABELS[o.status],
        String(o.totalAed),
        String(Math.round(o.totalAed * settings.aedToTomanRate)),
        o.dueDateFa,
      ].join(',');
    });
    const csv = `\uFEFF${header.join(',')}\n${rows.join('\n')}`;
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'nafisenik-atelier-orders.csv';
    link.click();
    URL.revokeObjectURL(url);
    notify('گزارش سفارش‌های مزون با فرمت CSV دانلود شد.');
  };

  const handleQuickOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) return;
    addOrder({
      customerName,
      customerPhone,
      customerCity: 'دبی',
      orderType: 'BESPOKE',
      garmentTitle,
      collectionName: 'دوخت اختصاصی آتلیه',
      fabricChoice,
      colorChoice,
      sizeLabel: 'دوخت شخصی',
      totalAed: Number(totalAed) || 3500,
      dueDateFa: '۱۴۰۴/۰۹/۲۴',
      atelierNote: 'ثبت مستقیم از داشبورد مدیریت مزون.',
    });
    setModalOpen(false);
    setCustomerName('');
    setCustomerPhone('');
  };

  const kpiCards = [
    {
      id: 'revenue',
      title: 'مجموع فروش و دریافتی',
      primary:
        currency === 'TOMAN'
          ? formatToman(totalRevenueAed * settings.aedToTomanRate)
          : formatAed(totalRevenueAed),
      secondary:
        currency === 'TOMAN'
          ? `معادل ${formatAed(totalRevenueAed)}`
          : `معادل ${formatToman(totalRevenueAed * settings.aedToTomanRate)}`,
      trend: '+۱۸٪ این ماه',
      icon: Wallet,
      iconBg: 'bg-[#F5EFE2] text-[#A8843E]',
    },
    {
      id: 'active-orders',
      title: 'سفارش‌های فعال کارگاه',
      primary: `${toPersianDigits(activeSewingOrders.length)} سفارش`,
      secondary: `از مجموع ${toPersianDigits(orders.length)} پرونده ثبت‌شده`,
      trend: 'جاری در آتلیه',
      icon: Scissors,
      iconBg: 'bg-[#141414]/8 text-[#141414]',
    },
    {
      id: 'customers',
      title: 'مشتریان باشگاه VIP',
      primary: `${toPersianDigits(customers.length)} نفر`,
      secondary: `${toPersianDigits(customers.filter((c) => c.tier !== 'STANDARD').length)} عضو رویال و VIP`,
      trend: 'آرشیو سایز فعال',
      icon: Users,
      iconBg: 'bg-[#EEF4FF] text-[#2563EB]',
    },
    {
      id: 'leadtime',
      title: 'میانگین زمان دوخت و تحویل',
      primary: '۹ روز کاری',
      secondary: 'شامل الگوکشی و پرو اول دبی',
      trend: 'طبق برنامه',
      icon: Clock,
      iconBg: 'bg-[#F3EEFF] text-[#7C3AED]',
    },
  ].filter(
    (card) => !widgetFilter.trim() || card.title.includes(widgetFilter.trim())
  );

  return (
    <AdminShell
      searchValue={widgetFilter}
      onSearchChange={setWidgetFilter}
      searchPlaceholder="فیلتر ویجت‌ها و جستجوی سریع..."
    >
      {/* Nexapoint-Inspired Page Header Row */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#141414]">داشبورد مدیریتی مزون</h1>
          <p className="mt-1 text-xs text-[#71717A]">
            {settings.activeBranchLabel} · امروز سه‌شنبه ۲ آذر ۱۴۰۴ · نرخ هر درهم{' '}
            <span className="tabular-nums font-medium text-[#141414]">
              {toPersianDigits(settings.aedToTomanRate.toLocaleString('en-US'))} تومان
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#EAE4DA] bg-white px-4 text-xs font-medium text-[#141414] transition-colors hover:border-[#C5A059] whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5 text-[#71717A]" />
            <span>خروجی گزارش</span>
          </button>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#C5A059] px-4 text-xs font-bold text-[#141414] transition-colors hover:bg-[#B79148] whitespace-nowrap"
          >
            <Plus className="h-4 w-4" />
            <span>ثبت سفارش دوخت جدید</span>
          </button>
        </div>
      </div>

      {/* Nexapoint-Style Filter & Compact Mode Strip */}
      <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
        <input
          type="text"
          value={widgetFilter}
          onChange={(e) => setWidgetFilter(e.target.value)}
          placeholder="فیلتر ویجت‌های داشبورد..."
          className="h-9 w-56 rounded-xl border border-[#EAE4DA] bg-white px-3.5 text-xs text-[#141414] outline-none focus:border-[#C5A059]"
        />
        <button
          type="button"
          onClick={() => setCompactMode((prev) => !prev)}
          className={`h-9 rounded-xl border px-3.5 text-xs font-medium transition-colors whitespace-nowrap ${
            compactMode
              ? 'border-[#141414] bg-[#141414] text-white'
              : 'border-[#EAE4DA] bg-white text-[#141414] hover:border-[#C5A059]'
          }`}
        >
          {compactMode ? 'نمای استاندارد' : 'نمای فشرده'}
        </button>
      </div>

      {/* 4 Uniform Rounded-2xl KPI Cards */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.id}
              className={`rounded-2xl border border-[#EAE4DA] bg-white transition-colors hover:border-[#C5A059]/60 ${
                compactMode ? 'p-4' : 'p-5'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.iconBg}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#15803D]">
                  <TrendingUp className="h-3 w-3" />
                  <span>{card.trend}</span>
                </span>
              </div>

              <p className="mt-4 text-xs text-[#71717A]">{card.title}</p>
              <p className="mt-1.5 text-lg font-bold text-[#141414] tabular-nums">{card.primary}</p>
              {!compactMode ? (
                <p className="mt-1.5 text-[11px] text-[#71717A] tabular-nums">{card.secondary}</p>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Bottom 2-Column Main Analytics & Atelier Production Status Grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Right 8 Cols: Sales & Orders Chart */}
        <div className="xl:col-span-8">
          <AtelierSalesChart />
        </div>

        {/* Left 4 Cols: Atelier Production Pipeline Card (matching Nexapoint وضعیت تولید) */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#EAE4DA] bg-white p-6 xl:col-span-4">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#141414]">وضعیت خط دوخت کارگاه</h2>
              <span className="text-sm font-bold text-[#A8843E] tabular-nums">
                {toPersianDigits(avgProductionProgress)}٪
              </span>
            </div>
            <p className="mt-1 text-xs text-[#71717A]">
              میانگین پیشرفت سفارش‌های فعال از برش تا آماده ارسال
            </p>

            {/* Progress Bar */}
            <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#FAF8F5] border border-[#EAE4DA]">
              <div
                className="h-full rounded-full bg-[#C5A059] transition-all duration-300"
                style={{ width: `${avgProductionProgress}%` }}
              />
            </div>

            {/* Stage Breakdown */}
            <div className="mt-6 space-y-3">
              {[
                { label: 'ثبت‌شده و در مرحله برش الگو', count: stageCounts.CUTTING },
                { label: 'در انتظار یا انجام پرو اول', count: stageCounts.FIRST_FITTING },
                { label: 'سنگ‌دوزی و جزئیات دست‌ساز', count: stageCounts.BEADING },
                { label: 'کنترل کیفیت و آماده ارسال', count: stageCounts.READY_TO_SHIP },
              ].map((stage) => (
                <div
                  key={stage.label}
                  className="flex items-center justify-between rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3.5 py-2.5 text-xs"
                >
                  <span className="text-[#18181B]">{stage.label}</span>
                  <span className="font-bold text-[#141414] tabular-nums">
                    {toPersianDigits(stage.count)} سفارش
                  </span>
                </div>
              ))}
            </div>
          </div>

          <Link
            href="/orders"
            prefetch
            className="mt-6 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-[#FAF8F5] text-xs font-bold text-[#A8843E] transition-colors hover:bg-[#141414] hover:text-[#FAF8F5]"
          >
            <span>مشاهده جزئیات کامل کارگاه دوخت</span>
            <ArrowUpLeft className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Upcoming VIP Fitting Appointments Table */}
      <div className="mt-6 rounded-2xl border border-[#EAE4DA] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE4DA] pb-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-[#C5A059]" />
            <h2 className="text-base font-bold text-[#141414]">نوبت‌های پرو VIP و مشاوره پیش‌رو</h2>
          </div>
          <Link
            href="/appointments"
            prefetch
            className="text-xs font-medium text-[#A8843E] hover:underline"
          >
            ثبت نوبت جدید در فرم رزرو
          </Link>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-start text-xs">
            <thead>
              <tr className="border-b border-[#EAE4DA] text-[#71717A]">
                <th className="pb-3 text-start font-medium">کد نوبت</th>
                <th className="pb-3 text-start font-medium">مشتری</th>
                <th className="pb-3 text-start font-medium">نوع جلسه</th>
                <th className="pb-3 text-start font-medium">موضوع</th>
                <th className="pb-3 text-start font-medium">تاریخ و ساعت</th>
                <th className="pb-3 text-start font-medium">وضعیت</th>
                <th className="pb-3 text-end font-medium">تغییر وضعیت</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE4DA]">
              {appointments.map((apt) => {
                const customer = getCustomerById(apt.customerId);
                return (
                  <tr key={apt.id} className="hover:bg-[#FAF8F5]/70">
                    <td className="py-3.5 font-bold text-[#141414] tabular-nums" dir="ltr">
                      {apt.bookingCode}
                    </td>
                    <td className="py-3.5 font-medium text-[#141414]">
                      {customer?.fullName ?? 'مشتری مزون'}
                    </td>
                    <td className="py-3.5 text-[#52525B]">{APPOINTMENT_TYPE_LABELS[apt.type]}</td>
                    <td className="py-3.5 text-[#52525B]">{apt.purpose}</td>
                    <td className="py-3.5 tabular-nums text-[#141414]">
                      {apt.dateFa} · {apt.timeSlot}
                    </td>
                    <td className="py-3.5 font-medium text-[#A8843E]">
                      {APPOINTMENT_STATUS_LABELS[apt.status]}
                    </td>
                    <td className="py-3.5 text-end">
                      <select
                        value={apt.status}
                        onChange={(e) =>
                          updateAppointmentStatus(
                            apt.id,
                            e.target.value as 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED'
                          )
                        }
                        aria-label={`تغییر وضعیت نوبت ${apt.bookingCode}`}
                        className="h-8 rounded-lg border border-[#EAE4DA] bg-white px-2 text-xs text-[#141414] outline-none focus:border-[#C5A059]"
                      >
                        <option value="PENDING">در انتظار تأیید</option>
                        <option value="CONFIRMED">تأییدشده</option>
                        <option value="COMPLETED">انجام‌شده</option>
                        <option value="CANCELLED">لغوشده</option>
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Create Bespoke Order Modal */}
      {modalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 bg-[#141414]/50 backdrop-blur-[2px]"
          />
          <div className="relative z-10 w-full max-w-lg rounded-2xl border border-[#EAE4DA] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#EAE4DA] pb-4">
              <h3 className="text-base font-bold text-[#141414]">ثبت سفارش دوخت جدید در کارگاه</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#71717A] hover:bg-[#FAF8F5]"
                aria-label="بستن"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleQuickOrder} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#18181B]">نام مشتری</label>
                  <input
                    required
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="مثلاً: شیوا کاظمی"
                    className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-sm outline-none focus:border-[#C5A059] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#18181B]">شماره تماس</label>
                  <input
                    required
                    type="tel"
                    dir="ltr"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+971 50 ..."
                    className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-left text-sm tabular-nums outline-none focus:border-[#C5A059] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#18181B]">عنوان مدل / لباس</label>
                <input
                  required
                  type="text"
                  value={garmentTitle}
                  onChange={(e) => setGarmentTitle(e.target.value)}
                  className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-sm outline-none focus:border-[#C5A059] focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#18181B]">پارچه</label>
                  <input
                    type="text"
                    value={fabricChoice}
                    onChange={(e) => setFabricChoice(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-xs outline-none focus:border-[#C5A059] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#18181B]">رنگ</label>
                  <input
                    type="text"
                    value={colorChoice}
                    onChange={(e) => setColorChoice(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-xs outline-none focus:border-[#C5A059] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#18181B]">مبلغ (درهم AED)</label>
                  <input
                    type="number"
                    min={500}
                    value={totalAed}
                    onChange={(e) => setTotalAed(Number(e.target.value))}
                    className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-sm font-bold tabular-nums outline-none focus:border-[#C5A059] focus:bg-white"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2.5 border-t border-[#EAE4DA] pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="h-10 rounded-xl border border-[#EAE4DA] px-4 text-xs font-medium text-[#141414]"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="h-10 rounded-xl bg-[#141414] px-5 text-xs font-bold text-[#FAF8F5] hover:bg-[#C5A059] hover:text-[#141414]"
                >
                  ثبت در صف کارگاه
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </AdminShell>
  );
}
