'use client';

import React, { useMemo, useState } from 'react';
import { ChevronLeft, Eye, Plus, Ruler, X } from 'lucide-react';
import { AdminShell } from '@/components/AdminShell';
import { PriceDisplay } from '@/components/PriceDisplay';
import { useMaison } from '@/src/context/MaisonContext';
import {
  ORDER_STAGE_SEQUENCE,
  ORDER_STATUS_LABELS,
  ORDER_STATUS_PROGRESS,
  toPersianDigits,
  type BespokeOrder,
  type OrderStatus,
} from '@/src/types/maison';

export default function OrdersPage() {
  const {
    orders,
    updateOrderStatus,
    addOrder,
    getCustomerById,
    getLatestMeasurement,
    measurements,
  } = useMaison();

  const [statusFilter, setStatusFilter] = useState<'ALL' | OrderStatus>('ALL');
  const [search, setSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<BespokeOrder | null>(null);
  const [newOrderModal, setNewOrderModal] = useState(false);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [garmentTitle, setGarmentTitle] = useState('کت تک ساختاریافته سفارشی');
  const [fabricChoice, setFabricChoice] = useState('کرپ دابل‌فیس ایتالیا');
  const [colorChoice, setColorChoice] = useState('مشکی اُبسیدین');
  const [totalAed, setTotalAed] = useState(2600);
  const [dueDateFa, setDueDateFa] = useState('۱۴۰۴/۰۹/۲۰');

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesStatus = statusFilter === 'ALL' || order.status === statusFilter;
      const customer = getCustomerById(order.customerId);
      const q = search.trim().toLowerCase();
      const matchesQuery =
        !q ||
        order.orderCode.toLowerCase().includes(q) ||
        order.garmentTitle.toLowerCase().includes(q) ||
        (customer?.fullName.toLowerCase().includes(q) ?? false);
      return matchesStatus && matchesQuery;
    });
  }, [orders, statusFilter, search, getCustomerById]);

  const advanceStage = (order: BespokeOrder) => {
    const idx = ORDER_STAGE_SEQUENCE.indexOf(order.status);
    if (idx >= 0 && idx < ORDER_STAGE_SEQUENCE.length - 1) {
      updateOrderStatus(order.id, ORDER_STAGE_SEQUENCE[idx + 1]);
    }
  };

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) return;
    addOrder({
      customerName,
      customerPhone,
      customerCity: 'دبی',
      orderType: 'BESPOKE',
      garmentTitle,
      collectionName: 'دوخت سفارشی کارگاه',
      fabricChoice,
      colorChoice,
      sizeLabel: 'دوخت شخصی',
      totalAed: Number(totalAed) || 2600,
      dueDateFa,
      atelierNote: 'ثبت مستقیم در بخش مدیریت سفارش‌های دوخت.',
    });
    setNewOrderModal(false);
    setCustomerName('');
    setCustomerPhone('');
  };

  const selectedCustomer = selectedOrder ? getCustomerById(selectedOrder.customerId) : undefined;
  const selectedMeasurement = selectedOrder
    ? measurements.find((m) => m.id === selectedOrder.measurementId) ??
      (selectedCustomer ? getLatestMeasurement(selectedCustomer.id) : undefined)
    : undefined;

  return (
    <AdminShell
      searchValue={search}
      onSearchChange={setSearch}
      searchPlaceholder="جستجو با کد سفارش، نام مشتری یا مدل لباس..."
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#141414]">مدیریت سفارش‌های دوخت و کارگاه</h1>
          <p className="mt-1 text-xs text-[#71717A]">
            پیگیری و تغییر آنی مراحل دوخت از برش الگو و پرو اول تا سنگ‌دوزی و ارسال نهایی
          </p>
        </div>

        <button
          type="button"
          onClick={() => setNewOrderModal(true)}
          className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#C5A059] px-4 text-xs font-bold text-[#141414] transition-colors hover:bg-[#B79148] whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          <span>سفارش دوخت جدید</span>
        </button>
      </div>

      {/* Production Stage Filter Tabs */}
      <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2">
        <button
          type="button"
          onClick={() => setStatusFilter('ALL')}
          className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
            statusFilter === 'ALL'
              ? 'bg-[#141414] text-[#FAF8F5]'
              : 'border border-[#EAE4DA] bg-white text-[#52525B] hover:border-[#C5A059]'
          }`}
        >
          همه ({toPersianDigits(orders.length)})
        </button>
        {ORDER_STAGE_SEQUENCE.map((stage) => {
          const count = orders.filter((o) => o.status === stage).length;
          return (
            <button
              key={stage}
              type="button"
              onClick={() => setStatusFilter(stage)}
              className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                statusFilter === stage
                  ? 'bg-[#141414] text-[#FAF8F5]'
                  : 'border border-[#EAE4DA] bg-white text-[#52525B] hover:border-[#C5A059]'
              }`}
            >
              {ORDER_STATUS_LABELS[stage]} ({toPersianDigits(count)})
            </button>
          );
        })}
      </div>

      {/* Orders Table */}
      <div className="mt-4 overflow-hidden rounded-2xl border border-[#EAE4DA] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-start text-xs">
            <thead>
              <tr className="border-b border-[#EAE4DA] bg-[#FAF8F5] text-[#71717A]">
                <th className="px-4 py-3.5 text-start font-medium">کد سفارش</th>
                <th className="px-4 py-3.5 text-start font-medium">مشتری</th>
                <th className="px-4 py-3.5 text-start font-medium">مدل و پارچه</th>
                <th className="px-4 py-3.5 text-start font-medium">مرحله کارگاه</th>
                <th className="px-4 py-3.5 text-start font-medium">تحویل</th>
                <th className="px-4 py-3.5 text-start font-medium">مبلغ کل</th>
                <th className="px-4 py-3.5 text-end font-medium">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE4DA]">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-sm text-[#71717A]">
                    سفارشی با این فیلتر پیدا نشد.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => {
                  const customer = getCustomerById(order.customerId);
                  const progress = ORDER_STATUS_PROGRESS[order.status];
                  const isFinal = order.status === 'DELIVERED';

                  return (
                    <tr key={order.id} className="hover:bg-[#FAF8F5]/70">
                      <td className="px-4 py-4 font-bold text-[#141414] tabular-nums" dir="ltr">
                        {order.orderCode}
                      </td>
                      <td className="px-4 py-4">
                        <p className="font-bold text-[#141414]">{customer?.fullName ?? 'مشتری'}</p>
                        <p className="mt-0.5 text-[11px] text-[#71717A]">{customer?.city ?? 'دبی'}</p>
                      </td>
                      <td className="px-4 py-4">
                        <p className="font-medium text-[#141414]">{order.garmentTitle}</p>
                        <p className="mt-0.5 text-[11px] text-[#71717A]">
                          {order.fabricChoice} · {order.colorChoice} · {order.sizeLabel}
                        </p>
                      </td>
                      <td className="px-4 py-4 min-w-[180px]">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            updateOrderStatus(order.id, e.target.value as OrderStatus)
                          }
                          aria-label={`مرحله دوخت ${order.orderCode}`}
                          className="h-8 w-full rounded-lg border border-[#EAE4DA] bg-[#FAF8F5] px-2 text-xs font-medium text-[#141414] outline-none focus:border-[#C5A059] focus:bg-white"
                        >
                          {ORDER_STAGE_SEQUENCE.map((st) => (
                            <option key={st} value={st}>
                              {ORDER_STATUS_LABELS[st]}
                            </option>
                          ))}
                        </select>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#FAF8F5]">
                          <div
                            className="h-full rounded-full bg-[#C5A059]"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </td>
                      <td className="px-4 py-4 tabular-nums text-[#141414] whitespace-nowrap">
                        {order.dueDateFa}
                      </td>
                      <td className="px-4 py-4">
                        <PriceDisplay priceAed={order.totalAed} size="sm" />
                      </td>
                      <td className="px-4 py-4 text-end whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setSelectedOrder(order)}
                            className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#EAE4DA] bg-white px-2.5 text-[11px] font-medium text-[#141414] hover:border-[#C5A059]"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>پرونده</span>
                          </button>
                          {!isFinal ? (
                            <button
                              type="button"
                              onClick={() => advanceStage(order)}
                              className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#141414] px-2.5 text-[11px] font-medium text-[#FAF8F5] hover:bg-[#C5A059] hover:text-[#141414]"
                            >
                              <span>مرحله بعد</span>
                              <ChevronLeft className="h-3.5 w-3.5" />
                            </button>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order & Body Measurement Detail Modal */}
      {selectedOrder ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setSelectedOrder(null)}
            className="fixed inset-0 bg-[#141414]/50 backdrop-blur-[2px]"
          />
          <div className="relative z-10 w-full max-w-xl rounded-2xl border border-[#EAE4DA] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#EAE4DA] pb-4">
              <div>
                <p className="text-xs text-[#A8843E] tabular-nums" dir="ltr">
                  {selectedOrder.orderCode}
                </p>
                <h3 className="text-base font-bold text-[#141414]">{selectedOrder.garmentTitle}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#71717A] hover:bg-[#FAF8F5]"
                aria-label="بستن"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3 rounded-xl bg-[#FAF8F5] p-4">
                <div>
                  <span className="text-[#71717A]">مشتری: </span>
                  <strong className="text-[#141414]">{selectedCustomer?.fullName}</strong>
                </div>
                <div>
                  <span className="text-[#71717A]">تماس: </span>
                  <strong dir="ltr" className="tabular-nums text-[#141414]">
                    {selectedCustomer?.phone}
                  </strong>
                </div>
                <div>
                  <span className="text-[#71717A]">پارچه: </span>
                  <strong className="text-[#141414]">{selectedOrder.fabricChoice}</strong>
                </div>
                <div>
                  <span className="text-[#71717A]">رنگ: </span>
                  <strong className="text-[#141414]">{selectedOrder.colorChoice}</strong>
                </div>
              </div>

              {selectedMeasurement ? (
                <div className="rounded-xl border border-[#EAE4DA] p-4">
                  <div className="flex items-center gap-1.5 font-bold text-[#141414]">
                    <Ruler className="h-4 w-4 text-[#C5A059]" />
                    <span>پرونده اندازه‌های بدن متصل به این سفارش (سانتی‌متر)</span>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2.5 tabular-nums">
                    <div className="rounded-lg bg-[#FAF8F5] p-2.5 text-center">
                      <span className="block text-[11px] text-[#71717A]">دور سینه</span>
                      <strong className="text-sm text-[#141414]">{toPersianDigits(selectedMeasurement.bustCm)}</strong>
                    </div>
                    <div className="rounded-lg bg-[#FAF8F5] p-2.5 text-center">
                      <span className="block text-[11px] text-[#71717A]">دور کمر</span>
                      <strong className="text-sm text-[#141414]">{toPersianDigits(selectedMeasurement.waistCm)}</strong>
                    </div>
                    <div className="rounded-lg bg-[#FAF8F5] p-2.5 text-center">
                      <span className="block text-[11px] text-[#71717A]">دور باسن</span>
                      <strong className="text-sm text-[#141414]">{toPersianDigits(selectedMeasurement.hipCm)}</strong>
                    </div>
                    <div className="rounded-lg bg-[#FAF8F5] p-2.5 text-center">
                      <span className="block text-[11px] text-[#71717A]">سرشانه</span>
                      <strong className="text-sm text-[#141414]">{toPersianDigits(selectedMeasurement.shoulderCm)}</strong>
                    </div>
                    <div className="rounded-lg bg-[#FAF8F5] p-2.5 text-center">
                      <span className="block text-[11px] text-[#71717A]">قد آستین</span>
                      <strong className="text-sm text-[#141414]">{toPersianDigits(selectedMeasurement.sleeveCm)}</strong>
                    </div>
                    <div className="rounded-lg bg-[#FAF8F5] p-2.5 text-center">
                      <span className="block text-[11px] text-[#71717A]">قد لباس</span>
                      <strong className="text-sm text-[#141414]">{toPersianDigits(selectedMeasurement.lengthCm)}</strong>
                    </div>
                  </div>
                  {selectedMeasurement.fitNote ? (
                    <p className="mt-2.5 text-[#52525B]">یادداشت فرم اندام: {selectedMeasurement.fitNote}</p>
                  ) : null}
                </div>
              ) : null}

              {selectedOrder.atelierNote ? (
                <div className="rounded-xl bg-[#FAF8F5] p-3.5 text-[#52525B]">
                  <strong className="text-[#141414]">یادداشت کارگاه: </strong>
                  {selectedOrder.atelierNote}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      {/* Create New Order Modal */}
      {newOrderModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setNewOrderModal(false)}
            className="fixed inset-0 bg-[#141414]/50 backdrop-blur-[2px]"
          />
          <div className="relative z-10 w-full max-w-lg rounded-2xl border border-[#EAE4DA] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#EAE4DA] pb-4">
              <h3 className="text-base font-bold text-[#141414]">ثبت سفارش دوخت اختصاصی جدید</h3>
              <button
                type="button"
                onClick={() => setNewOrderModal(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#71717A] hover:bg-[#FAF8F5]"
                aria-label="بستن"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleCreateOrder} className="mt-4 space-y-4">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium">نام مشتری</label>
                  <input
                    required
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-sm outline-none focus:border-[#C5A059] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium">شماره تماس</label>
                  <input
                    required
                    type="tel"
                    dir="ltr"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-left text-sm tabular-nums outline-none focus:border-[#C5A059] focus:bg-white"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">عنوان مدل</label>
                <input
                  required
                  type="text"
                  value={garmentTitle}
                  onChange={(e) => setGarmentTitle(e.target.value)}
                  className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-sm outline-none focus:border-[#C5A059] focus:bg-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="mb-1 block text-xs font-medium">پارچه</label>
                  <input
                    type="text"
                    value={fabricChoice}
                    onChange={(e) => setFabricChoice(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-xs outline-none focus:border-[#C5A059] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium">رنگ</label>
                  <input
                    type="text"
                    value={colorChoice}
                    onChange={(e) => setColorChoice(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-xs outline-none focus:border-[#C5A059] focus:bg-white"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="mb-1 block text-xs font-medium">مبلغ (درهم AED)</label>
                  <input
                    type="number"
                    value={totalAed}
                    onChange={(e) => setTotalAed(Number(e.target.value))}
                    className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-sm font-bold tabular-nums outline-none focus:border-[#C5A059] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium">تاریخ تحویل</label>
                  <input
                    type="text"
                    value={dueDateFa}
                    onChange={(e) => setDueDateFa(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-sm tabular-nums outline-none focus:border-[#C5A059] focus:bg-white"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2.5 border-t border-[#EAE4DA] pt-4">
                <button
                  type="button"
                  onClick={() => setNewOrderModal(false)}
                  className="h-10 rounded-xl border border-[#EAE4DA] px-4 text-xs font-medium"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="h-10 rounded-xl bg-[#141414] px-5 text-xs font-bold text-[#FAF8F5] hover:bg-[#C5A059] hover:text-[#141414]"
                >
                  ثبت سفارش
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </AdminShell>
  );
}
