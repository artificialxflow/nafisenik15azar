'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Ruler, Scissors } from 'lucide-react';
import { StorefrontShell } from '@/components/StorefrontShell';
import {
  MeasurementDiagram,
  type MeasurementZoneKey,
} from '@/components/MeasurementDiagram';
import { PriceDisplay } from '@/components/PriceDisplay';
import { useMaison } from '@/src/context/MaisonContext';
import { toPersianDigits } from '@/src/types/maison';

const BESPOKE_MODELS = [
  { id: 'evening', label: 'پیراهن شب سفارشی (دراپه و سنگ‌دوزی)', baseAed: 4650, collection: 'شب و عروس انحصاری' },
  { id: 'bridal', label: 'لباس عروس یا ست عقد مینیمال', baseAed: 5200, collection: 'شب و عروس انحصاری' },
  { id: 'suit', label: 'ست کت و شلوار دوخت شخصی', baseAed: 3150, collection: 'ست کت و شلوار و کت تک' },
  { id: 'vatan', label: 'پالتو یا عباکُت گلدوزی وطن', baseAed: 3600, collection: 'کالکشن وطن' },
];

const FABRICS = [
  'ساتن ابریشم فرانسوی',
  'کرپ پشمی چهارفصل ایتالیا',
  'کرپ میکادو ابریشمی',
  'پشم مرینوس و ابریشم طبیعی',
  'مخمل ابریشم و گلدوزی دست‌ساز',
];

const COLORS = [
  { name: 'طلایی شامپاینی', hex: '#D8BE8B' },
  { name: 'عاجی استخوانی', hex: '#F3ECE0' },
  { name: 'مشکی اُبسیدین', hex: '#18181B' },
  { name: 'بژ شنی دبی', hex: '#CBB89D' },
  { name: 'زمردی تیره', hex: '#1F3B33' },
  { name: 'سفید صدفی عروس', hex: '#FAF8F5' },
];

export default function BespokePage() {
  const { addOrder } = useMaison();
  const [activeZone, setActiveZone] = useState<MeasurementZoneKey>('waistCm');

  const [selectedModelId, setSelectedModelId] = useState(BESPOKE_MODELS[0].id);
  const [fabricChoice, setFabricChoice] = useState(FABRICS[0]);
  const [colorChoice, setColorChoice] = useState(COLORS[0].name);

  const [measurements, setMeasurements] = useState<Record<MeasurementZoneKey, number>>({
    shoulderCm: 39,
    bustCm: 88,
    waistCm: 67,
    hipCm: 95,
    sleeveCm: 60,
    lengthCm: 148,
  });
  const [heightCm, setHeightCm] = useState(170);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCity, setCustomerCity] = useState('تهران');
  const [fitNote, setFitNote] = useState('');
  const [error, setError] = useState('');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  const activeModel =
    BESPOKE_MODELS.find((m) => m.id === selectedModelId) ?? BESPOKE_MODELS[0];

  const handleNumberChange = (key: MeasurementZoneKey, raw: string) => {
    const val = Number(raw);
    if (!Number.isNaN(val)) {
      setMeasurements((prev) => ({ ...prev, [key]: val }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      setError('لطفاً نام کامل و شماره تماس خود را برای ثبت پرونده دوخت وارد کنید.');
      return;
    }
    setError('');

    const order = addOrder({
      customerName,
      customerPhone,
      customerCity,
      orderType: 'BESPOKE',
      garmentTitle: activeModel.label,
      collectionName: activeModel.collection,
      fabricChoice,
      colorChoice,
      sizeLabel: 'دوخت شخصی (سایزتو بگیر)',
      totalAed: activeModel.baseAed,
      dueDateFa: '۱۴۰۴/۰۹/۲۲',
      atelierNote: fitNote || 'ثبت مستقیم از فرم تعاملی سایزتو بگیر وب‌سایت.',
      measurement: {
        ...measurements,
        heightCm,
        fitNote: fitNote || 'الگوکشی استاندارد کُتور بر اساس اندازه‌های ارسالی مشتری',
      },
    });

    setSubmittedCode(order.orderCode);
  };

  return (
    <StorefrontShell>
      <section className="mx-auto max-w-[1280px] px-5 pt-10 pb-8 sm:px-8">
        <div className="border-b border-[#EAE4DA] pb-6">
          <div className="flex items-center gap-2 text-xs font-medium text-[#A8843E]">
            <Ruler className="h-4 w-4" />
            <span>سفارش دوخت شخصی و انحصاری مزون دبی</span>
          </div>
          <h1 className="mt-2 text-2xl font-bold text-[#141414] sm:text-3xl">
            سایزتو بگیر — ثبت سفارش دوخت اختصاصی
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-[#52525B]">
            اندازه‌های دقیق بدن خود را با راهنمای تصویری زیر ثبت کنید. پرونده سایز شما هم‌زمان در
            باشگاه مشتریان VIP ذخیره شده و سفارش بلافاصله وارد صف کارگاه دوخت مزون می‌شود.
          </p>
        </div>

        {submittedCode ? (
          <div className="mt-8 rounded-2xl border border-[#C5A059] bg-white p-8 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="mt-1 h-9 w-9 shrink-0 text-[#C5A059]" />
                <div>
                  <h2 className="text-xl font-bold text-[#141414]">
                    سفارش دوخت و پرونده سایز شما با موفقیت ثبت شد
                  </h2>
                  <p className="mt-1.5 text-sm text-[#52525B]">
                    کد پیگیری کارگاه دوخت:{' '}
                    <span dir="ltr" className="font-bold text-[#141414] tabular-nums">
                      {submittedCode}
                    </span>{' '}
                    · مدل انتخابی: {activeModel.label} ({fabricChoice} · {colorChoice})
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/orders"
                  prefetch
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-[#141414] px-5 text-xs font-medium text-white hover:bg-[#27272A]"
                >
                  مشاهده در پنل کارگاه دوخت
                </Link>
                <button
                  type="button"
                  onClick={() => setSubmittedCode(null)}
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-5 text-xs font-medium text-[#141414] hover:bg-white"
                >
                  ثبت سفارش جدید
                </button>
              </div>
            </div>
          </div>
        ) : null}

        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Interactive Visual Body Diagram */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <MeasurementDiagram
              activeZone={activeZone}
              onSelectZone={setActiveZone}
              values={measurements}
            />
          </div>

          {/* Interactive Bespoke Form */}
          <form onSubmit={handleSubmit} className="space-y-6 lg:col-span-7">
            {/* Step 1: Model, Fabric & Color */}
            <div className="rounded-2xl border border-[#EAE4DA] bg-white p-6">
              <div className="flex items-center justify-between border-b border-[#EAE4DA] pb-4">
                <h2 className="text-base font-bold text-[#141414]">۰۱. انتخاب مدل، پارچه و رنگ</h2>
                <PriceDisplay priceAed={activeModel.baseAed} size="sm" align="end" />
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {BESPOKE_MODELS.map((model) => (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => setSelectedModelId(model.id)}
                    className={`flex flex-col items-start rounded-xl border p-4 text-start transition-colors ${
                      selectedModelId === model.id
                        ? 'border-[#C5A059] bg-[#FAF8F5]'
                        : 'border-[#EAE4DA] bg-white hover:border-[#C5A059]/60'
                    }`}
                  >
                    <span className="text-sm font-bold text-[#141414]">{model.label}</span>
                    <span className="mt-1 text-xs text-[#71717A]">{model.collection}</span>
                  </button>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#141414]">
                    انتخاب پارچه اختصاصی
                  </label>
                  <select
                    value={fabricChoice}
                    onChange={(e) => setFabricChoice(e.target.value)}
                    className="h-11 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3.5 text-sm text-[#141414] outline-none focus:border-[#C5A059] focus:bg-white"
                  >
                    {FABRICS.map((fabric) => (
                      <option key={fabric} value={fabric}>
                        {fabric}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="mb-1.5 block text-xs font-bold text-[#141414]">
                    رنگ انتخابی: <span className="text-[#A8843E]">{colorChoice}</span>
                  </span>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {COLORS.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setColorChoice(c.name)}
                        title={c.name}
                        aria-label={c.name}
                        className={`h-8 w-8 rounded-full border-2 transition-transform ${
                          colorChoice === c.name
                            ? 'scale-110 border-[#C5A059] ring-2 ring-[#C5A059]/30'
                            : 'border-[#EAE4DA]'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Precise Body Measurements (cm) */}
            <div className="rounded-2xl border border-[#EAE4DA] bg-white p-6">
              <div className="border-b border-[#EAE4DA] pb-4">
                <h2 className="text-base font-bold text-[#141414]">
                  ۰۲. وارد کردن اندازه‌های دقیق بدن (سانتی‌متر)
                </h2>
                <p className="mt-1 text-xs text-[#71717A]">
                  با کلیک روی هر فیلد، محل دقیق اندازه‌گیری روی الگوی سمت راست برجسته می‌شود.
                </p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {(
                  [
                    { key: 'bustCm', label: 'دور سینه (سم)' },
                    { key: 'waistCm', label: 'دور کمر (سم)' },
                    { key: 'hipCm', label: 'دور باسن (سم)' },
                    { key: 'shoulderCm', label: 'عرض سرشانه (سم)' },
                    { key: 'sleeveCm', label: 'قد آستین (سم)' },
                    { key: 'lengthCm', label: 'قد لباس (سم)' },
                  ] as Array<{ key: MeasurementZoneKey; label: string }>
                ).map((field) => (
                  <div key={field.key}>
                    <label className="mb-1.5 block text-xs font-medium text-[#18181B]">
                      {field.label}
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      min={30}
                      max={180}
                      value={measurements[field.key]}
                      onFocus={() => setActiveZone(field.key)}
                      onChange={(e) => handleNumberChange(field.key, e.target.value)}
                      className={`h-11 w-full rounded-xl border px-3.5 text-sm font-bold tabular-nums outline-none transition-colors ${
                        activeZone === field.key
                          ? 'border-[#C5A059] bg-white text-[#141414]'
                          : 'border-[#EAE4DA] bg-[#FAF8F5] text-[#141414]'
                      }`}
                    />
                  </div>
                ))}

                <div className="col-span-2 sm:col-span-3">
                  <label className="mb-1.5 block text-xs font-medium text-[#18181B]">
                    قد کل مشتری (سانتی‌متر) — برای تنظیم دقیق تناسب برش
                  </label>
                  <input
                    type="number"
                    min={140}
                    max={200}
                    value={heightCm}
                    onChange={(e) => setHeightCm(Number(e.target.value) || 170)}
                    className="h-11 w-full max-w-[220px] rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3.5 text-sm font-bold tabular-nums text-[#141414] outline-none focus:border-[#C5A059] focus:bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Step 3: Client Details & Submit */}
            <div className="rounded-2xl border border-[#EAE4DA] bg-white p-6">
              <h2 className="border-b border-[#EAE4DA] pb-4 text-base font-bold text-[#141414]">
                ۰۳. مشخصات مشتری و ثبت در کارگاه دوخت
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#18181B]">
                    نام و نام خانوادگی
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="مثلاً: نیلوفر سعیدی"
                    className="h-11 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3.5 text-sm text-[#141414] outline-none focus:border-[#C5A059] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#18181B]">
                    شماره تماس / واتس‌اپ
                  </label>
                  <input
                    type="tel"
                    dir="ltr"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+971 50 ... / 0912 ..."
                    className="h-11 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3.5 text-left text-sm tabular-nums text-[#141414] outline-none focus:border-[#C5A059] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#18181B]">شهر سکونت</label>
                  <select
                    value={customerCity}
                    onChange={(e) => setCustomerCity(e.target.value)}
                    className="h-11 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3.5 text-sm text-[#141414] outline-none focus:border-[#C5A059] focus:bg-white"
                  >
                    <option value="تهران">تهران</option>
                    <option value="دبی">دبی</option>
                    <option value="ابوظبی">ابوظبی</option>
                    <option value="شیراز">شیراز</option>
                    <option value="دوحه">دوحه</option>
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label className="mb-1.5 block text-xs font-medium text-[#18181B]">
                  توضیحات فرم اندام یا جزئیات دلخواه (اختیاری)
                </label>
                <textarea
                  rows={2}
                  value={fitNote}
                  onChange={(e) => setFitNote(e.target.value)}
                  placeholder="مثلاً: تمایل به آستین کمی آزادتر یا تنظیم قد برای کفش پاشنه ۸ سانتی..."
                  className="w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] p-3.5 text-sm text-[#141414] outline-none focus:border-[#C5A059] focus:bg-white"
                />
              </div>

              {error ? <p className="mt-3 text-xs font-medium text-[#DC2626]">{error}</p> : null}

              <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#EAE4DA] pt-5 sm:flex-row sm:items-center">
                <div>
                  <span className="text-xs text-[#71717A]">
                    برآورد هزینه دوخت و پارچه ({toPersianDigits(14)} روز کاری):
                  </span>
                  <PriceDisplay priceAed={activeModel.baseAed} size="lg" className="mt-1" />
                </div>
                <button
                  type="submit"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#141414] px-7 text-sm font-medium text-[#FAF8F5] transition-colors hover:bg-[#C5A059] hover:text-[#141414] whitespace-nowrap"
                >
                  <Scissors className="h-4 w-4" />
                  <span>ثبت نهایی سفارش دوخت شخصی</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>
    </StorefrontShell>
  );
}
