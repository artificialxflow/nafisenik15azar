'use client';

import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Factory,
  MessageSquarePlus,
  UserCheck,
  X,
} from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';
import {
  PRODUCTION_STAGE_LABELS,
  PRODUCTION_STAGE_PROGRESS,
  PRODUCTION_STAGE_SEQUENCE,
  toPersianDigits,
  type BespokeOrder,
  type ProductionStage,
} from '@/src/types/maison';

export default function ProductionPage() {
  const {
    orders,
    settings,
    adminSearch,
    updateOrderStage,
    updateOrderAssignee,
    addProductionLog,
    getCustomerById,
  } = useMaison();

  const [selectedStage, setSelectedStage] = useState<'ALL' | ProductionStage>('ALL');
  const [selectedTailor, setSelectedTailor] = useState<string>('ALL');
  const [activeLogOrder, setActiveLogOrder] = useState<BespokeOrder | null>(null);
  const [logNote, setLogNote] = useState('');
  const [logAuthor, setLogAuthor] = useState(settings.managerName);

  const filteredOrders = useMemo(() => {
    const q = adminSearch.trim();
    return orders.filter((order) => {
      const matchStage = selectedStage === 'ALL' || order.stage === selectedStage;
      const matchTailor = selectedTailor === 'ALL' || order.assigneeName === selectedTailor;
      const customer = getCustomerById(order.customerId);
      const matchQuery =
        !q ||
        order.orderCode.includes(q) ||
        order.garmentTitle.includes(q) ||
        (customer?.fullName.includes(q) ?? false);
      return matchStage && matchTailor && matchQuery;
    });
  }, [orders, selectedStage, selectedTailor, adminSearch, getCustomerById]);

  const getNextStage = (current: ProductionStage): ProductionStage | null => {
    const idx = PRODUCTION_STAGE_SEQUENCE.indexOf(current);
    if (idx < 0 || idx >= PRODUCTION_STAGE_SEQUENCE.length - 1) return null;
    return PRODUCTION_STAGE_SEQUENCE[idx + 1];
  };

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeLogOrder || !logNote.trim()) return;
    addProductionLog(activeLogOrder.id, logAuthor, logNote);
    setLogNote('');
  };

  const liveLogOrder = activeLogOrder
    ? orders.find((o) => o.id === activeLogOrder.id) ?? activeLogOrder
    : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#231D1F]">خط تولید و کارگاه دوخت</h1>
          <p className="mt-1 text-xs text-[#7C6F72]">
            کنترل مرحله‌به‌مرحله الگوکشی، برش، دوخت، پرو، سنگ‌دوزی و ارجاع به اعضای کارگاه
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedTailor}
            onChange={(e) => setSelectedTailor(e.target.value)}
            className="h-10 rounded-xl border border-[#EFE3DD] bg-[#FFFDFC] px-3.5 text-xs font-medium text-[#251F21] outline-none focus:border-[#C89572]"
          >
            <option value="ALL">همه اعضای کارگاه دوخت</option>
            {settings.tailorStaff.map((staff) => (
              <option key={staff} value={staff}>
                {staff}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 8-Stage Pipeline Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-8">
        {PRODUCTION_STAGE_SEQUENCE.map((stage) => {
          const count = orders.filter((o) => o.stage === stage).length;
          const active = selectedStage === stage;
          return (
            <button
              key={stage}
              type="button"
              onClick={() => setSelectedStage(active ? 'ALL' : stage)}
              className={`rounded-2xl border p-3 text-start transition ${
                active
                  ? 'border-[#C89572] bg-[#231D1F] text-[#FFFDFC] shadow-md'
                  : 'card-pearl hover:border-[#DFB699]'
              }`}
            >
              <div
                className={`text-[11px] font-medium ${active ? 'text-[#DFB699]' : 'text-[#7C6F72]'}`}
              >
                {PRODUCTION_STAGE_LABELS[stage]}
              </div>
              <div className="mt-2 text-lg font-bold tabular-nums">{toPersianDigits(count)}</div>
            </button>
          );
        })}
      </div>

      {/* Production Work Orders List */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {filteredOrders.map((order) => {
          const customer = getCustomerById(order.customerId);
          const progress = PRODUCTION_STAGE_PROGRESS[order.stage];
          const nextStage = getNextStage(order.stage);

          return (
            <div key={order.id} className="card-pearl rounded-2xl p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#9E7358]">
                    <Factory className="h-3.5 w-3.5" />
                    <span className="font-bold tabular-nums">{order.orderCode}</span>
                    <span>·</span>
                    <span>{customer?.fullName ?? 'مشتری'}</span>
                  </div>
                  <h2 className="mt-1.5 text-base font-bold text-[#231D1F]">{order.garmentTitle}</h2>
                  <p className="mt-0.5 text-xs text-[#7C6F72]">
                    {order.fabricChoice} · رنگ {order.colorChoice} · {order.sizeLabel}
                  </p>
                </div>

                <div className="text-end">
                  <div className="text-xs font-bold text-[#B07B58]">
                    {PRODUCTION_STAGE_LABELS[order.stage]}
                  </div>
                  <div className="mt-1 text-[11px] text-[#7C6F72] tabular-nums">
                    موعد تحویل: {order.dueDateFa}
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-4">
                <div className="mb-1.5 flex items-center justify-between text-[11px] text-[#7C6F72]">
                  <span>پیشرفت دوخت و آماده‌سازی</span>
                  <span className="font-bold text-[#251F21] tabular-nums">
                    {toPersianDigits(progress)}٪
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#F4E6E1]">
                  <div
                    className="h-full rounded-full bg-gradient-to-l from-[#DFB699] to-[#B07B58] transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Staff & Stage Controls */}
              <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#F4EAE5] pt-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 flex items-center gap-1 text-[11px] text-[#7C6F72]">
                    <UserCheck className="h-3.5 w-3.5 text-[#B07B58]" />
                    <span>مسئول اجرا در کارگاه</span>
                  </label>
                  <select
                    value={order.assigneeName}
                    onChange={(e) => updateOrderAssignee(order.id, e.target.value)}
                    className="h-9 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-2.5 text-xs text-[#251F21] outline-none focus:border-[#C89572]"
                  >
                    {settings.tailorStaff.map((staff) => (
                      <option key={staff} value={staff}>
                        {staff}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] text-[#7C6F72]">
                    تغییر مستقیم مرحله تولید
                  </label>
                  <select
                    value={order.stage}
                    onChange={(e) =>
                      updateOrderStage(order.id, e.target.value as ProductionStage)
                    }
                    className="h-9 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-2.5 text-xs text-[#251F21] outline-none focus:border-[#C89572]"
                  >
                    {PRODUCTION_STAGE_SEQUENCE.map((st) => (
                      <option key={st} value={st}>
                        {PRODUCTION_STAGE_LABELS[st]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Latest Workshop Note + Action Buttons */}
              {order.productionLogs[0] && (
                <div className="mt-3 rounded-xl bg-[#FBF6F4] px-3.5 py-2.5 text-[11px] leading-5 text-[#6E6064]">
                  <span className="font-bold text-[#251F21]">آخرین گزارش کارگاه: </span>
                  {order.productionLogs[0].note} ({order.productionLogs[0].dateFa})
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setActiveLogOrder(order)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#EFE3DD] bg-[#FFFDFC] px-3 py-2 text-xs font-medium text-[#251F21] hover:border-[#DFB699]"
                >
                  <ClipboardList className="h-3.5 w-3.5 text-[#B07B58]" />
                  <span>گزارش‌های کارگاه ({toPersianDigits(order.productionLogs.length)})</span>
                </button>

                {nextStage ? (
                  <button
                    type="button"
                    onClick={() => updateOrderStage(order.id, nextStage)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#231D1F] px-3.5 py-2 text-xs font-bold text-[#FFFDFC] transition hover:bg-[#B07B58]"
                  >
                    <span>انتقال به «{PRODUCTION_STAGE_LABELS[nextStage]}»</span>
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#059669]">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>تحویل کامل انجام شد</span>
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Production Logs Modal */}
      {liveLogOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#231D1F]/50 p-4 backdrop-blur-[2px]">
          <div className="card-pearl w-full max-w-lg rounded-3xl p-6">
            <div className="mb-4 flex items-center justify-between border-b border-[#EFE3DD] pb-3">
              <div>
                <h3 className="text-base font-bold text-[#251F21]">
                  گزارش مراحل دوخت {liveLogOrder.orderCode}
                </h3>
                <p className="text-xs text-[#7C6F72]">{liveLogOrder.garmentTitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveLogOrder(null)}
                className="flex h-8 w-8 items-center justify-center rounded-xl text-[#7C6F72] hover:bg-[#F4E6E1]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAddLog} className="mb-4 space-y-3 rounded-2xl bg-[#FBF6F4] p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#251F21]">
                <MessageSquarePlus className="h-4 w-4 text-[#B07B58]" />
                <span>ثبت گزارش جدید کارگاه</span>
              </div>
              <select
                value={logAuthor}
                onChange={(e) => setLogAuthor(e.target.value)}
                className="h-9 w-full rounded-xl border border-[#EFE3DD] bg-[#FFFDFC] px-3 text-xs outline-none focus:border-[#C89572]"
              >
                <option value={settings.managerName}>{settings.managerName}</option>
                {settings.tailorStaff.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <textarea
                rows={2}
                required
                value={logNote}
                onChange={(e) => setLogNote(e.target.value)}
                placeholder="توضیح پیشرفت کار، نکات پرو یا اصلاحات الگو را بنویسید..."
                className="w-full rounded-xl border border-[#EFE3DD] bg-[#FFFDFC] p-3 text-xs outline-none focus:border-[#C89572]"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-[#231D1F] py-2 text-xs font-bold text-[#FFFDFC]"
              >
                ثبت در پرونده تولید
              </button>
            </form>

            <div className="max-h-60 space-y-2.5 overflow-y-auto pe-1">
              {liveLogOrder.productionLogs.map((log) => (
                <div
                  key={log.id}
                  className="rounded-xl border border-[#EFE3DD] bg-[#FFFDFC] p-3 text-xs"
                >
                  <div className="flex items-center justify-between text-[11px] text-[#9E7358]">
                    <span className="font-bold">
                      {PRODUCTION_STAGE_LABELS[log.stage]} · {log.author}
                    </span>
                    <span className="tabular-nums">{log.dateFa}</span>
                  </div>
                  <p className="mt-1 leading-6 text-[#5A4F52]">{log.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
