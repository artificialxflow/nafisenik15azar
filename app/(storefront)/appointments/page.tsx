'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CalendarClock, CheckCircle2, Clock, MapPin, Phone, Video } from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';
import { APPOINTMENT_TYPE_LABELS, type AppointmentType } from '@/src/types/maison';

const TIME_SLOTS = ['۱۰:۳۰', '۱۲:۰۰', '۱۴:۳۰', '۱۶:۰۰', '۱۷:۳۰', '۱۹:۰۰'];

const PURPOSE_OPTIONS = [
  'پرو لباس شب و عروس سفارشی',
  'اندازه‌گیری دقیق و انتخاب پارچه',
  'مشاوره استایل و انتخاب از کالکشن‌های آماده',
  'پرو نهایی و تحویل سفارش',
];

export default function AppointmentsPage() {
  const { bookAppointment, settings } = useMaison();

  const [type, setType] = useState<AppointmentType>('IN_PERSON');
  const [dateFa, setDateFa] = useState('۱۴۰۴/۰۹/۱۰');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[3]);
  const [purpose, setPurpose] = useState(PURPOSE_OPTIONS[0]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCity, setCustomerCity] = useState('تهران');
  const [notes, setNotes] = useState('');
  const [bookingCode, setBookingCode] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) return;

    const apt = bookAppointment({
      customerName,
      customerPhone,
      customerCity,
      type,
      dateFa,
      timeSlot,
      purpose,
      notes,
    });
    setBookingCode(apt.bookingCode);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-[#EFE3DD] pb-7">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-[#B07B58]">
          <CalendarClock className="h-4 w-4 text-[#C89572]" />
          <span>نوبت‌دهی اختصاصی مزون</span>
        </div>
        <h1 className="mt-2 text-2xl font-bold text-[#231D1F] sm:text-3xl">
          رزرو وقت پرو حضوری و مشاوره استایل
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-[#7C6F72]">
          برای اندازه‌گیری تخصصی، انتخاب پارچه یا پرو لباس‌های سفارشی، زمان دلخواه خود را به صورت
          حضوری در سالن اختصاصی یا مشاوره ویدیویی آنلاین رزرو کنید.
        </p>
      </div>

      {bookingCode ? (
        <div className="card-pearl mx-auto mt-10 max-w-xl rounded-3xl p-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#059669]">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h2 className="text-xl font-bold text-[#251F21]">نوبت شما با موفقیت رزرو شد</h2>
          <p className="mt-2 text-sm text-[#7C6F72]">
            کد پیگیری نوبت:{' '}
            <span className="font-bold text-[#B07B58] tabular-nums">{bookingCode}</span>
          </p>
          <p className="mt-2 text-xs leading-6 text-[#7C6F72]">
            این نوبت بلافاصله در تقویم «نوبت‌های پرو و مشاوره» پنل مدیریت مزون ثبت شده است.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setBookingCode(null);
                setCustomerName('');
                setCustomerPhone('');
                setNotes('');
              }}
              className="rounded-xl border border-[#DFB699] bg-[#FFFDFC] px-5 py-2.5 text-sm font-medium text-[#251F21]"
            >
              رزرو نوبت دیگر
            </button>
            <Link
              href="/fittings"
              prefetch
              className="rounded-xl bg-[#231D1F] px-5 py-2.5 text-sm font-medium text-[#FFFDFC]"
            >
              مشاهده در پنل نوبت‌های مزون
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form onSubmit={handleSubmit} className="space-y-6 lg:col-span-8">
            <div className="card-pearl rounded-2xl p-6">
              <h2 className="text-base font-bold text-[#251F21]">۱. نوع جلسه را انتخاب کنید</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {(['IN_PERSON', 'ONLINE_VIDEO'] as AppointmentType[]).map((itemType) => {
                  const active = type === itemType;
                  return (
                    <button
                      key={itemType}
                      type="button"
                      onClick={() => setType(itemType)}
                      className={`flex items-start gap-3.5 rounded-2xl border p-4 text-start transition ${
                        active
                          ? 'border-[#C89572] bg-[#FBF4F0] ring-1 ring-[#C89572]'
                          : 'border-[#EFE3DD] bg-[#FFFDFC] hover:border-[#DFB699]'
                      }`}
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4E6E1] text-[#B07B58]">
                        {itemType === 'IN_PERSON' ? (
                          <MapPin className="h-5 w-5" />
                        ) : (
                          <Video className="h-5 w-5" />
                        )}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-[#251F21]">
                          {APPOINTMENT_TYPE_LABELS[itemType]}
                        </div>
                        <p className="mt-1 text-xs leading-5 text-[#7C6F72]">
                          {itemType === 'IN_PERSON'
                            ? 'حضور در سالن خصوصی مزون برای پرو، اندازه‌گیری و مشاهده پارچه‌ها'
                            : 'جلسه تصویری مستقیم برای مشاوره استایل و راهنمای اندازه‌گیری'}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#7C6F72]">
                    تاریخ پیشنهادی
                  </label>
                  <input
                    type="text"
                    required
                    value={dateFa}
                    onChange={(e) => setDateFa(e.target.value)}
                    className="h-11 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3.5 text-sm outline-none focus:border-[#C89572] tabular-nums"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#7C6F72]">
                    موضوع جلسه
                  </label>
                  <select
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    className="h-11 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3.5 text-sm outline-none focus:border-[#C89572]"
                  >
                    {PURPOSE_OPTIONS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-xs font-medium text-[#7C6F72]">
                  ساعت پیشنهادی حضور یا تماس
                </label>
                <div className="flex flex-wrap gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`rounded-xl px-4 py-2 text-xs font-bold transition tabular-nums ${
                        timeSlot === slot
                          ? 'bg-[#231D1F] text-[#FFFDFC]'
                          : 'border border-[#EFE3DD] bg-[#FBF6F4] text-[#7C6F72] hover:border-[#DFB699]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="card-pearl rounded-2xl p-6">
              <h2 className="text-base font-bold text-[#251F21]">۲. اطلاعات تماس شما</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#7C6F72]">
                    نام و نام خانوادگی
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="نام کامل شما"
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
              </div>

              <div className="mt-4">
                <label className="mb-1.5 block text-xs font-medium text-[#7C6F72]">
                  یادداشت برای استایلیست (اختیاری)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="نوع مراسم، رنگ مورد علاقه یا کد سفارش فعلی خود را بنویسید..."
                  className="w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] p-3.5 text-sm outline-none focus:border-[#C89572]"
                />
              </div>

              <button
                type="submit"
                className="mt-6 w-full rounded-2xl bg-gradient-to-l from-[#C89572] to-[#B07B58] py-3.5 text-sm font-bold text-[#FFFDFC] shadow-md shadow-[#B07B58]/20 transition hover:brightness-105"
              >
                ثبت نهایی نوبت در تقویم مزون
              </button>
            </div>
          </form>

          <div className="lg:col-span-4">
            <div className="card-pearl sticky top-24 space-y-5 rounded-2xl p-6">
              <h3 className="text-base font-bold text-[#251F21]">اطلاعات پذیرش مزون</h3>
              <div className="space-y-4 text-xs leading-6 text-[#6E6064]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B07B58]" />
                  <div>
                    <div className="font-bold text-[#251F21]">نشانی سالن اختصاصی</div>
                    <p className="mt-0.5">{settings.addressFa}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B07B58]" />
                  <div>
                    <div className="font-bold text-[#251F21]">ساعات پذیرش</div>
                    <p className="mt-0.5">{settings.workingHoursFa}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B07B58]" />
                  <div>
                    <div className="font-bold text-[#251F21]">تلفن هماهنگی مزون</div>
                    <p className="mt-0.5 tabular-nums">{settings.phoneFa}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-[#FBF4F0] p-4 text-xs leading-6 text-[#7C6F72]">
                پیشنهاد مزون: برای جلسات پرو لباس شب و عروس، لطفاً کفش مورد نظر مراسم را همراه
                داشته باشید تا قد نهایی لباس با دقت میلی‌متری تنظیم شود.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
