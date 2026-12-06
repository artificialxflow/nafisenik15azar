'use client';

import React, { useMemo, useState } from 'react';
import { CreditCard, Eye, Plus, Ruler, X } from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';
import {
  PRODUCTION_STAGE_LABELS,
  PRODUCTION_STAGE_SEQUENCE,
  formatToman,
  toPersianDigits,
  type BespokeOrder,
  type OrderType,
  type ProductionStage,
} from '@/src/types/maison';

export default function OrdersPage() {
  const {
    orders,
    adminSearch,
    settings,
    addOrder,
    updateOrderStage,
    recordOrderPayment,
    getCustomerById,
    getLatestMeasurement,
  } = useMaison();

  const [stageFilter, setStageFilter] = useState<'ALL' | ProductionStage>('ALL');
  const [selectedOrder, setSelectedOrder] = useState<BespokeOrder | null>(null);
  const [paymentOrder, setPaymentOrder] = useState<BespokeOrder | null>(null);
  const [payAmount, setPayAmount] = useState('');
  const [payMethod, setPayMethod] = useState('کارت‌خوان مزون');
  const [payNote, setPayNote] = useState('');

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCity, setCustomerCity] = useState('تهران');
  const [orderType, setOrderType] = useState<OrderType>('BESPOKE');
  const [garmentTitle, setGarmentTitle] = useState('');
  const [fabricChoice, setFabricChoice] = useState('کرپ پشمی اعلا');
  const [colorChoice, setColorChoice] = useState('عاجی استخوانی');
  const [totalToman, setTotalToman] = useState('38000000');
  const [paidToman, setPaidToman] = useState('19000000');
  const [dueDateFa, setDueDateFa] = useState('۱۴۰۴/۰۹/۲۲');

  const filteredOrders = useMemo(() => {
    const q = adminSearch.trim();
    return orders.filter((order) => {
      const matchStage = stageFilter === 'ALL' || order.stage === stageFilter;
      const customer = getCustomerById(order.customerId);
      const matchQuery =
        !q ||
        order.orderCode.includes(q) ||
        order.garmentTitle.includes(q) ||
        (customer?.fullName.includes(q) ?? false);
      return matchStage && matchQuery;
    });
  }, [orders, stageFilter, adminSearch, getCustomerById]);

  const totals = useMemo(() => {
    const totalValue = orders.reduce((s, o) => s + o.totalToman, 0);
    const totalPaid = orders.reduce((s, o) => s + o.paidToman, 0);
    const remaining = Math.max(0, totalValue - totalPaid);
    return { totalValue, totalPaid, remaining };
  }, [orders]);

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentOrder) return;
    const val = Number(payAmount);
    if (val <= 0) return;
    recordOrderPayment(paymentOrder.id, val, payMethod, payNote);
    setPaymentOrder(null);
    setPayAmount('');
    setPayNote('');
  };

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !garmentTitle.trim()) return;
    addOrder({
      customerName,
      customerPhone: customerPhone || '۰۹۱۲۰۰۰۰۰۰۰',
      customerCity,
      orderType,
      garmentTitle,
      collectionName: orderType === 'BESPOKE' ? 'سفارش دوخت شخصی' : 'فروش کالکشن آماده',
      fabricChoice,
      colorChoice,
      sizeLabel: orderType === 'BESPOKE' ? 'دوخت شخصی' : 'سایز ۳۸',
      totalToman: Number(totalToman) || 30000000,
      paidToman: Number(paidToman) || 0,
      assigneeName: settings.tailorStaff[0] || 'سحر مرادی',
      dueDateFa,
    });
    setShowCreateModal(false);
    setCustomerName('');
    setCustomerPhone('');
    setGarmentTitle('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#231D1F]">فروش و سفارش‌ها</h1>
          <p className="mt-1 text-xs text-[#7C6F72]">
            مدیریت فاکتورهای فروش، ثبت بیعانه و تسویه حساب خودکار متصل به دفتر حسابداری
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreateModal(true)}
          className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-l from-[#C89572] to-[#B07B58] px-4 text-xs font-bold text-[#FFFDFC] shadow-md shadow-[#B07B58]/20 transition hover:brightness-105"
        >
          <Plus className="h-4 w-4" />
          <span>ثبت سفارش فروش جدید</span>
        </button>
      </div>

      {/* Financial Summary Bar */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="card-pearl rounded-2xl p-4">
          <div className="text-xs text-[#7C6F72]">مجموع کل فروش ثبت‌شده</div>
          <div className="mt-1.5 text-lg font-bold text-[#231D1F] tabular-nums">
            {formatToman(totals.totalValue)}
          </div>
        </div>
        <div className="card-pearl rounded-2xl p-4">
          <div className="text-xs text-[#7C6F72]">مجموع بیعانه و دریافتی‌ها</div>
          <div className="mt-1.5 text-lg font-bold text-[#059669] tabular-nums">
            {formatToman(totals.totalPaid)}
          </div>
        </div>
        <div className="card-pearl rounded-2xl p-4">
          <div className="text-xs text-[#7C6F72]">مانده مطالبات از مشتریان</div>
          <div className="mt-1.5 text-lg font-bold text-[#B07B58] tabular-nums">
            {formatToman(totals.remaining)}
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setStageFilter('ALL')}
          className={`rounded-xl px-3.5 py-2 text-xs font-medium transition ${
            stageFilter === 'ALL'
              ? 'bg-[#231D1F] text-[#FFFDFC]'
              : 'border border-[#EFE3DD] bg-[#FFFDFC] text-[#7C6F72] hover:border-[#DFB699]'
          }`}
        >
          همه سفارش‌ها ({toPersianDigits(orders.length)})
        </button>
        {PRODUCTION_STAGE_SEQUENCE.map((st) => {
          const count = orders.filter((o) => o.stage === st).length;
          return (
            <button
              key={st}
              type="button"
              onClick={() => setStageFilter(st)}
              className={`rounded-xl px-3 py-2 text-xs font-medium transition ${
                stageFilter === st
                  ? 'bg-[#231D1F] text-[#FFFDFC]'
                  : 'border border-[#EFE3DD] bg-[#FFFDFC] text-[#7C6F72] hover:border-[#DFB699]'
              }`}
            >
              {PRODUCTION_STAGE_LABELS[st]} ({toPersianDigits(count)})
            </button>
          );
        })}
      </div>

      {/* Orders Table */}
      <div className="card-pearl overflow-hidden rounded-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-start text-xs">
            <thead className="border-b border-[#EFE3DD] bg-[#FBF6F4] text-[#7C6F72]">
              <tr>
                <th className="px-4 py-3.5 text-start font-medium">کد سفارش</th>
                <th className="px-4 py-3.5 text-start font-medium">مشتری و لباس</th>
                <th className="px-4 py-3.5 text-start font-medium">مرحله تولید</th>
                <th className="px-4 py-3.5 text-start font-medium">مبلغ کل</th>
                <th className="px-4 py-3.5 text-start font-medium">دریافتی / مانده</th>
                <th className="px-4 py-3.5 text-start font-medium">تحویل</th>
                <th className="px-4 py-3.5 text-start font-medium">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F4EAE5]">
              {filteredOrders.map((order) => {
                const customer = getCustomerById(order.customerId);
                const remaining = Math.max(0, order.totalToman - order.paidToman);

                return (
                  <tr key={order.id} className="transition hover:bg-[#FCF8F6]">
                    <td className="px-4 py-3.5 font-bold text-[#251F21] tabular-nums whitespace-nowrap">
                      {order.orderCode}
                      <div className="mt-0.5 text-[11px] font-normal text-[#7C6F72]">
                        {order.orderType === 'BESPOKE' ? 'دوخت شخصی' : 'آماده'}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="font-bold text-[#251F21]">{order.garmentTitle}</div>
                      <div className="mt-0.5 text-[11px] text-[#7C6F72]">
                        {customer?.fullName ?? 'مشتری'} · {order.fabricChoice} ({order.colorChoice})
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <select
                        value={order.stage}
                        onChange={(e) =>
                          updateOrderStage(order.id, e.target.value as ProductionStage)
                        }
                        className="rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-2.5 py-1.5 text-xs font-medium text-[#251F21] outline-none focus:border-[#C89572]"
                      >
                        {PRODUCTION_STAGE_SEQUENCE.map((st) => (
                          <option key={st} value={st}>
                            {PRODUCTION_STAGE_LABELS[st]}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3.5 font-bold text-[#251F21] tabular-nums whitespace-nowrap">
                      {formatToman(order.totalToman)}
                    </td>
                    <td className="px-4 py-3.5 tabular-nums whitespace-nowrap">
                      <div className="font-medium text-[#059669]">
                        دریافتی: {formatToman(order.paidToman)}
                      </div>
                      <div
                        className={`mt-0.5 text-[11px] ${
                          remaining > 0 ? 'font-bold text-[#B07B58]' : 'text-[#7C6F72]'
                        }`}
                      >
                        {remaining > 0 ? `مانده: ${formatToman(remaining)}` : 'تسویه کامل'}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-[#5A4F52] tabular-nums whitespace-nowrap">
                      {order.dueDateFa}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedOrder(order)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#EFE3DD] bg-[#FFFDFC] px-2.5 py-1.5 text-[11px] font-medium text-[#251F21] hover:border-[#DFB699]"
                        >
                          <Eye className="h-3.5 w-3.5 text-[#B07B58]" />
                          <span>جزئیات</span>
                        </button>

                        {remaining > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              setPaymentOrder(order);
                              setPayAmount(String(remaining));
                            }}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#231D1F] px-2.5 py-1.5 text-[11px] font-medium text-[#FFFDFC] hover:bg-[#B07B58]"
                          >
                            <CreditCard className="h-3.5 w-3.5" />
                            <span>ثبت پرداخت</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail & Measurement Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#231D1F]/50 p-4 backdrop-blur-[2px]">
          <div className="card-pearl w-full max-w-xl rounded-3xl p-6">
            <div className="mb-4 flex items-center justify-between border-b border-[#EFE3DD] pb-3">
              <div>
                <h3 className="text-base font-bold text-[#251F21]">
                  پرونده سفارش {selectedOrder.orderCode}
                </h3>
                <p className="text-xs text-[#7C6F72]">{selectedOrder.garmentTitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="flex h-8 w-8 items-center justify-center rounded-xl text-[#7C6F72] hover:bg-[#F4E6E1]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {(() => {
              const customer = getCustomerById(selectedOrder.customerId);
              const meas = getLatestMeasurement(selectedOrder.customerId);
              return (
                <div className="space-y-4 text-xs">
                  <div className="grid grid-cols-2 gap-3 rounded-2xl bg-[#FBF6F4] p-4">
                    <div>
                      <span className="text-[#7C6F72]">مشتری:</span>{' '}
                      <strong className="text-[#251F21]">{customer?.fullName}</strong>
                    </div>
                    <div className="tabular-nums">
                      <span className="text-[#7C6F72]">تماس:</span>{' '}
                      <strong className="text-[#251F21]">{customer?.phone}</strong>
                    </div>
                    <div>
                      <span className="text-[#7C6F72]">پارچه و رنگ:</span>{' '}
                      <strong className="text-[#251F21]">
                        {selectedOrder.fabricChoice} · {selectedOrder.colorChoice}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[#7C6F72]">مسئول دوخت:</span>{' '}
                      <strong className="text-[#251F21]">{selectedOrder.assigneeName}</strong>
                    </div>
                  </div>

                  {meas && (
                    <div className="rounded-2xl border border-[#EFE3DD] p-4">
                      <div className="mb-2.5 flex items-center gap-1.5 font-bold text-[#B07B58]">
                        <Ruler className="h-4 w-4" />
                        <span>اندازه‌های ثبت‌شده بدن (سانتی‌متر)</span>
                      </div>
                      <div className="grid grid-cols-4 gap-2 text-center tabular-nums">
                        {[
                          { k: 'سینه', v: meas.bustCm },
                          { k: 'کمر', v: meas.waistCm },
                          { k: 'باسن', v: meas.hipCm },
                          { k: 'سرشانه', v: meas.shoulderCm },
                          { k: 'آستین', v: meas.sleeveCm },
                          { k: 'قد لباس', v: meas.lengthCm },
                          { k: 'قد کل', v: meas.heightCm },
                        ].map((m) => (
                          <div key={m.k} className="rounded-xl bg-[#FBF6F4] p-2">
                            <div className="text-[11px] text-[#7C6F72]">{m.k}</div>
                            <div className="mt-0.5 font-bold text-[#251F21]">
                              {toPersianDigits(m.v)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedOrder.atelierNote && (
                    <div className="rounded-2xl bg-[#FBF6F4] p-3.5 text-[#5A4F52]">
                      <span className="font-bold text-[#251F21]">یادداشت کارگاه: </span>
                      {selectedOrder.atelierNote}
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* Record Payment Modal */}
      {paymentOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#231D1F]/50 p-4 backdrop-blur-[2px]">
          <div className="card-pearl w-full max-w-md rounded-3xl p-6">
            <div className="mb-4 flex items-center justify-between border-b border-[#EFE3DD] pb-3">
              <h3 className="text-base font-bold text-[#251F21]">
                ثبت دریافت وجه برای سفارش {paymentOrder.orderCode}
              </h3>
              <button
                type="button"
                onClick={() => setPaymentOrder(null)}
                className="flex h-8 w-8 items-center justify-center rounded-xl text-[#7C6F72] hover:bg-[#F4E6E1]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handlePaymentSubmit} className="space-y-4 text-sm">
              <div className="rounded-xl bg-[#FBF6F4] p-3 text-xs text-[#6E6064] tabular-nums">
                مانده قابل دریافت:{' '}
                <strong className="text-[#B07B58]">
                  {formatToman(Math.max(0, paymentOrder.totalToman - paymentOrder.paidToman))}
                </strong>
              </div>

              <div>
                <label className="mb-1 block text-xs text-[#7C6F72]">مبلغ پرداختی (تومان)</label>
                <input
                  type="number"
                  required
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                  className="h-11 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 outline-none focus:border-[#C89572] tabular-nums"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-[#7C6F72]">روش پرداخت</label>
                <select
                  value={payMethod}
                  onChange={(e) => setPayMethod(e.target.value)}
                  className="h-11 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 outline-none focus:border-[#C89572]"
                >
                  <option value="کارت‌خوان مزون">کارت‌خوان مزون</option>
                  <option value="انتقال شبا">انتقال شبا</option>
                  <option value="کارت به کارت">کارت به کارت</option>
                  <option value="نقدی">نقدی</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs text-[#7C6F72]">توضیح سند (اختیاری)</label>
                <input
                  type="text"
                  value={payNote}
                  onChange={(e) => setPayNote(e.target.value)}
                  placeholder="مثلاً: تسویه نهایی هنگام تحویل"
                  className="h-11 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 outline-none focus:border-[#C89572]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-l from-[#C89572] to-[#B07B58] py-3 text-xs font-bold text-[#FFFDFC]"
              >
                ثبت پرداخت و درج خودکار در حسابداری
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Create Order Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#231D1F]/50 p-4 backdrop-blur-[2px]">
          <div className="card-pearl w-full max-w-lg rounded-3xl p-6">
            <div className="mb-4 flex items-center justify-between border-b border-[#EFE3DD] pb-3">
              <h3 className="text-base font-bold text-[#251F21]">ثبت سفارش فروش جدید</h3>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="flex h-8 w-8 items-center justify-center rounded-xl text-[#7C6F72] hover:bg-[#F4E6E1]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateOrder} className="space-y-3.5 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="نام مشتری"
                  className="h-10 rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 outline-none focus:border-[#C89572]"
                />
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="شماره تماس"
                  className="h-10 rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 outline-none focus:border-[#C89572] tabular-nums"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={garmentTitle}
                  onChange={(e) => setGarmentTitle(e.target.value)}
                  placeholder="عنوان لباس"
                  className="h-10 rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 outline-none focus:border-[#C89572]"
                />
                <select
                  value={orderType}
                  onChange={(e) => setOrderType(e.target.value as OrderType)}
                  className="h-10 rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 outline-none focus:border-[#C89572]"
                >
                  <option value="BESPOKE">دوخت شخصی</option>
                  <option value="READY_TO_WEAR">کالکشن آماده</option>
                </select>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <input
                  type="text"
                  value={fabricChoice}
                  onChange={(e) => setFabricChoice(e.target.value)}
                  placeholder="پارچه"
                  className="h-10 rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 outline-none focus:border-[#C89572]"
                />
                <input
                  type="text"
                  value={colorChoice}
                  onChange={(e) => setColorChoice(e.target.value)}
                  placeholder="رنگ"
                  className="h-10 rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 outline-none focus:border-[#C89572]"
                />
                <input
                  type="text"
                  value={customerCity}
                  onChange={(e) => setCustomerCity(e.target.value)}
                  placeholder="شهر"
                  className="h-10 rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 outline-none focus:border-[#C89572]"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="mb-1 block text-[11px] text-[#7C6F72]">مبلغ کل (تومان)</label>
                  <input
                    type="number"
                    value={totalToman}
                    onChange={(e) => setTotalToman(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 outline-none focus:border-[#C89572] tabular-nums"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] text-[#7C6F72]">بیعانه (تومان)</label>
                  <input
                    type="number"
                    value={paidToman}
                    onChange={(e) => setPaidToman(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 outline-none focus:border-[#C89572] tabular-nums"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] text-[#7C6F72]">تاریخ تحویل</label>
                  <input
                    type="text"
                    value={dueDateFa}
                    onChange={(e) => setDueDateFa(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 outline-none focus:border-[#C89572] tabular-nums"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-[#231D1F] py-3 text-xs font-bold text-[#FFFDFC]"
              >
                ثبت سفارش و ارسال به کارگاه
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
