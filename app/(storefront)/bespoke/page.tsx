'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Ruler, Sparkles } from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';
import { formatToman, toPersianDigits } from '@/src/types/maison';

const COLOR_OPTIONS = [
  'رزگلد شامپاینی',
  'عاجی استخوانی',
  'مشکی مخملی',
  'سفید صدفی',
  'صورتی ابریشمی',
  'برنزی گرم',
];

export default function BespokePage() {
  const { bespokeOptions, bespokeFabrics, addOrder } = useMaison();

  const activeOptions = bespokeOptions.filter((o) => o.active);
  const [selectedOptionId, setSelectedOptionId] = useState(activeOptions[0]?.id ?? '');
  const [fabricChoice, setFabricChoice] = useState(bespokeFabrics[0] ?? 'ساتن ابریشم مایع');
  const [colorChoice, setColorChoice] = useState(COLOR_OPTIONS[0]);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCity, setCustomerCity] = useState('تهران');
  const [dueDateFa, setDueDateFa] = useState('۱۴۰۴/۰۹/۲۵');
  const [atelierNote, setAtelierNote] = useState('');

  const [bustCm, setBustCm] = useState('90');
  const [waistCm, setWaistCm] = useState('68');
  const [hipCm, setHipCm] = useState('96');
  const [shoulderCm, setShoulderCm] = useState('39');
  const [sleeveCm, setSleeveCm] = useState('59');
  const [lengthCm, setLengthCm] = useState('145');
  const [heightCm, setHeightCm] = useState('167');

  const [createdOrderCode, setCreatedOrderCode] = useState<string | null>(null);

  const selectedOption =
    activeOptions.find((o) => o.id === selectedOptionId) ?? activeOptions[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !selectedOption) return;

    const order = addOrder({
      customerName,
      customerPhone,
      customerCity,
      orderType: 'BESPOKE',
      garmentTitle: selectedOption.titleFa,
      collectionName: selectedOption.collectionName,
      fabricChoice,
      colorChoice,
      sizeLabel: 'دوخت شخصی',
      totalToman: selectedOption.basePriceToman,
      paidToman: Math.round(selectedOption.basePriceToman * 0.5),
      dueDateFa,
      atelierNote: atelierNote || 'ثبت از صفحه سایزتو بگیر وب‌سایت مزون.',
      measurement: {
        bustCm: Number(bustCm) || 90,
        waistCm: Number(waistCm) || 68,
        hipCm: Number(hipCm) || 96,
        shoulderCm: Number(shoulderCm) || 39,
        sleeveCm: Number(sleeveCm) || 59,
        lengthCm: Number(lengthCm) || 145,
        heightCm: Number(heightCm) || 167,
        fitNote: atelierNote || 'اندازه‌های ثبت‌شده توسط مشتری',
      },
    });

    setCreatedOrderCode(order.orderCode);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-[#EFE3DD] pb-7">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-[#B07B58]">
          <Ruler className="h-4 w-4 text-[#C89572]" />
          <span>سفارش دوخت شخصی و اندازه‌گیری دقیق</span>
        </div>
        <h1 className="mt-2 text-2xl font-bold text-[#231D1F] sm:text-3xl">
          سایزتو بگیر؛ دوخت انحصاری بر تن شما
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-[#7C6F72]">
          مدل، پارچه و اندازه‌های دقیق بدن خود را به سانتی‌متر وارد کنید تا پرونده الگوی انحصاری شما
          مستقیماً در کارگاه دوخت مزون نفیسه نیک ثبت شود.
        </p>
      </div>

      {createdOrderCode ? (
        <div className="card-pearl mx-auto mt-10 max-w-xl rounded-3xl p-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#059669]">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h2 className="text-xl font-bold text-[#251F21]">پرونده دوخت شخصی شما ثبت شد</h2>
          <p className="mt-2 text-sm text-[#7C6F72]">
            کد پیگیری سفارش:{' '}
            <span className="font-bold text-[#B07B58] tabular-nums">{createdOrderCode}</span>
          </p>
          <p className="mt-2 text-xs leading-6 text-[#7C6F72]">
            سفارش و پرونده سایز شما بلافاصله در بخش «فروش و سفارش‌ها» و «خط تولید کارگاه» پنل مدیریت
            ثبت شده است.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setCreatedOrderCode(null)}
              className="rounded-xl border border-[#DFB699] bg-[#FFFDFC] px-5 py-2.5 text-sm font-medium text-[#251F21]"
            >
              ثبت سفارش جدید
            </button>
            <Link
              href="/production"
              prefetch
              className="rounded-xl bg-[#231D1F] px-5 py-2.5 text-sm font-medium text-[#FFFDFC]"
            >
              مشاهده در خط تولید پنل مدیریت
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Form Column */}
          <form onSubmit={handleSubmit} className="space-y-6 lg:col-span-8">
            {/* Step 1: Garment Model */}
            <div className="card-pearl rounded-2xl p-6">
              <h2 className="text-base font-bold text-[#251F21]">۱. انتخاب مدل دوخت شخصی</h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {activeOptions.map((option) => {
                  const active = selectedOption?.id === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedOptionId(option.id)}
                      className={`rounded-2xl border p-4 text-start transition ${
                        active
                          ? 'border-[#C89572] bg-[#FBF4F0] ring-1 ring-[#C89572]'
                          : 'border-[#EFE3DD] bg-[#FFFDFC] hover:border-[#DFB699]'
                      }`}
                    >
                      <div className="text-xs font-medium text-[#9E7358]">
                        {option.collectionName}
                      </div>
                      <div className="mt-1 text-sm font-bold text-[#251F21]">{option.titleFa}</div>
                      <div className="mt-2 flex items-center justify-between text-xs">
                        <span className="font-bold text-[#B07B58] tabular-nums">
                          {formatToman(option.basePriceToman)}
                        </span>
                        <span className="text-[#7C6F72] tabular-nums">
                          زمان دوخت: {toPersianDigits(option.leadTimeDays)} روز
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#7C6F72]">
                    انتخاب پارچه اختصاصی
                  </label>
                  <select
                    value={fabricChoice}
                    onChange={(e) => setFabricChoice(e.target.value)}
                    className="h-11 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3.5 text-sm text-[#251F21] outline-none focus:border-[#C89572]"
                  >
                    {bespokeFabrics.map((fab) => (
                      <option key={fab} value={fab}>
                        {fab}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#7C6F72]">
                    رنگ پیشنهادی
                  </label>
                  <select
                    value={colorChoice}
                    onChange={(e) => setColorChoice(e.target.value)}
                    className="h-11 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3.5 text-sm text-[#251F21] outline-none focus:border-[#C89572]"
                  >
                    {COLOR_OPTIONS.map((clr) => (
                      <option key={clr} value={clr}>
                        {clr}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Step 2: Measurements */}
            <div className="card-pearl rounded-2xl p-6">
              <h2 className="text-base font-bold text-[#251F21]">
                ۲. وارد کردن اندازه‌های دقیق بدن (بر حسب سانتی‌متر)
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { label: 'دور سینه (سانتی‌متر)', val: bustCm, set: setBustCm },
                  { label: 'دور کمر (سانتی‌متر)', val: waistCm, set: setWaistCm },
                  { label: 'دور باسن (سانتی‌متر)', val: hipCm, set: setHipCm },
                  { label: 'عرض سرشانه (سانتی‌متر)', val: shoulderCm, set: setShoulderCm },
                  { label: 'قد آستین (سانتی‌متر)', val: sleeveCm, set: setSleeveCm },
                  { label: 'قد لباس (سانتی‌متر)', val: lengthCm, set: setLengthCm },
                  { label: 'قد کل (سانتی‌متر)', val: heightCm, set: setHeightCm },
                ].map((field) => (
                  <div key={field.label}>
                    <label className="mb-1.5 block text-[11px] font-medium text-[#7C6F72]">
                      {field.label}
                    </label>
                    <input
                      type="number"
                      required
                      value={field.val}
                      onChange={(e) => field.set(e.target.value)}
                      className="h-11 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-sm font-bold text-[#251F21] outline-none focus:border-[#C89572] tabular-nums"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Step 3: Client Details */}
            <div className="card-pearl rounded-2xl p-6">
              <h2 className="text-base font-bold text-[#251F21]">۳. مشخصات سفارش‌دهنده</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#7C6F72]">
                    نام و نام خانوادگی
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="مثلاً: سارا فرهادی"
                    className="h-11 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3.5 text-sm outline-none focus:border-[#C89572]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#7C6F72]">
                    شماره تماس
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                    className="h-11 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3.5 text-sm outline-none focus:border-[#C89572] tabular-nums"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#7C6F72]">شهر</label>
                  <input
                    type="text"
                    value={customerCity}
                    onChange={(e) => setCustomerCity(e.target.value)}
                    className="h-11 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3.5 text-sm outline-none focus:border-[#C89572]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#7C6F72]">
                    تاریخ پیشنهادی تحویل
                  </label>
                  <input
                    type="text"
                    value={dueDateFa}
                    onChange={(e) => setDueDateFa(e.target.value)}
                    className="h-11 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3.5 text-sm outline-none focus:border-[#C89572] tabular-nums"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="mb-1.5 block text-xs font-medium text-[#7C6F72]">
                  توضیحات دوخت یا سلیقه شخصی (اختیاری)
                </label>
                <textarea
                  rows={3}
                  value={atelierNote}
                  onChange={(e) => setAtelierNote(e.target.value)}
                  placeholder="مثلاً: تمایل به اپل ظریف در شانه، قد آستین کمی آزادتر یا جزئیات گلدوزی..."
                  className="w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] p-3.5 text-sm outline-none focus:border-[#C89572]"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#EFE3DD] pt-5">
                <div>
                  <div className="text-xs text-[#7C6F72]">برآورد کل دوخت شخصی</div>
                  <div className="mt-0.5 text-lg font-bold text-[#251F21] tabular-nums">
                    {selectedOption ? formatToman(selectedOption.basePriceToman) : '—'}
                  </div>
                  <div className="text-[11px] text-[#9E7358] tabular-nums">
                    بیعانه شروع دوخت (۵۰٪):{' '}
                    {selectedOption
                      ? formatToman(Math.round(selectedOption.basePriceToman * 0.5))
                      : '—'}
                  </div>
                </div>

                <button
                  type="submit"
                  className="rounded-2xl bg-gradient-to-l from-[#C89572] to-[#B07B58] px-7 py-3.5 text-sm font-bold text-[#FFFDFC] shadow-md shadow-[#B07B58]/20 transition hover:brightness-105"
                >
                  ثبت نهایی سفارش دوخت شخصی
                </button>
              </div>
            </div>
          </form>

          {/* Visual Sizing Guide Column */}
          <div className="lg:col-span-4">
            <div className="card-pearl sticky top-24 rounded-2xl p-6">
              <div className="flex items-center gap-2 text-xs font-medium text-[#B07B58]">
                <Sparkles className="h-4 w-4 text-[#C89572]" />
                <span>راهنمای تصویری اندازه‌گیری</span>
              </div>
              <h3 className="mt-1.5 text-base font-bold text-[#251F21]">نقاط کلیدی اندازه‌گیری</h3>

              <div className="my-5 flex justify-center rounded-2xl bg-[#FBF6F4] p-5">
                <svg viewBox="0 0 220 300" className="h-64 w-auto" fill="none">
                  <path
                    d="M110 26C121 26 128 34 128 45C128 56 121 63 110 63C99 63 92 56 92 45C92 34 99 26 110 26Z"
                    stroke="#231D1F"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M72 86C84 74 98 70 110 70C122 70 136 74 148 86L158 148L142 150L136 106L132 146C143 166 150 198 152 268H68C70 198 77 166 88 146L84 106L78 150L62 148L72 86Z"
                    fill="#F4E6E1"
                    stroke="#231D1F"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                  {/* Shoulder line */}
                  <line x1="68" y1="84" x2="152" y2="84" stroke="#C89572" strokeWidth="2" strokeDasharray="3 3" />
                  {/* Bust line */}
                  <line x1="78" y1="112" x2="142" y2="112" stroke="#B07B58" strokeWidth="2" />
                  {/* Waist line */}
                  <line x1="86" y1="145" x2="134" y2="145" stroke="#B07B58" strokeWidth="2" />
                  {/* Hip line */}
                  <line x1="74" y1="184" x2="146" y2="184" stroke="#B07B58" strokeWidth="2" />
                  <circle cx="152" cy="84" r="3" fill="#B07B58" />
                  <circle cx="142" cy="112" r="3" fill="#B07B58" />
                  <circle cx="134" cy="145" r="3" fill="#B07B58" />
                  <circle cx="146" cy="184" r="3" fill="#B07B58" />
                </svg>
              </div>

              <div className="space-y-2.5 text-xs leading-6 text-[#6E6064]">
                <div className="flex items-center justify-between rounded-xl bg-[#FBF6F4] px-3.5 py-2">
                  <span>عرض سرشانه</span>
                  <span className="font-bold text-[#251F21] tabular-nums">
                    {toPersianDigits(shoulderCm || '0')} سانتی‌متر
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-[#FBF6F4] px-3.5 py-2">
                  <span>دور سینه</span>
                  <span className="font-bold text-[#251F21] tabular-nums">
                    {toPersianDigits(bustCm || '0')} سانتی‌متر
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-[#FBF6F4] px-3.5 py-2">
                  <span>دور کمر</span>
                  <span className="font-bold text-[#251F21] tabular-nums">
                    {toPersianDigits(waistCm || '0')} سانتی‌متر
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-[#FBF6F4] px-3.5 py-2">
                  <span>دور باسن</span>
                  <span className="font-bold text-[#251F21] tabular-nums">
                    {toPersianDigits(hipCm || '0')} سانتی‌متر
                  </span>
                </div>
              </div>

              <p className="mt-4 text-[11px] leading-6 text-[#7C6F72]">
                نکته: برای اطمینان بیشتر می‌توانید پس از ثبت سفارش، یک نوبت مشاوره ویدیویی یا پرو
                حضوری نیز رزرو کنید تا الگو با دقت کامل بررسی شود.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
