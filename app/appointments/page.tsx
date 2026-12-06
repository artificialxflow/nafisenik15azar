'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Calendar, CheckCircle2, Clock, MapPin, Video } from 'lucide-react';
import { StorefrontShell } from '@/components/StorefrontShell';
import { useMaison } from '@/src/context/MaisonContext';
import {
  APPOINTMENT_STATUS_LABELS,
  APPOINTMENT_TYPE_LABELS,
  type AppointmentType,
} from '@/src/types/maison';

const AVAILABLE_DATES = [
  '۱۴۰۴/۰۹/۰۵',
  '۱۴۰۴/۰۹/۰۶',
  '۱۴۰۴/۰۹/۰۸',
  '۱۴۰۴/۰۹/۰۹',
  '۱۴۰۴/۰۹/۱۱',
  '۱۴۰۴/۰۹/۱۲',
];

const TIME_SLOTS = ['۱۱:۰۰', '۱۳:۰۰', '۱۵:۰۰', '۱۶:۳۰', '۱۸:۰۰', '۱۹:۳۰'];

const PURPOSES = [
  'پرو حضوری لباس شب و عروس سفارشی',
  'اندازه‌گیری تخصصی و سفارش کت و شلوار',
  'مشاوره استایل شخصی با نفیسه نیک',
  'انتخاب پارچه و بررسی کالکشن وطن',
];

export default function AppointmentsPage() {
  const { bookAppointment, appointments, getCustomerById, settings } = useMaison();
  const [type, setType] = useState<AppointmentType>('DUBAI_IN_PERSON');
  const [dateFa, setDateFa] = useState(AVAILABLE_DATES[0]);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[2]);
  const [purpose, setPurpose] = useState(PURPOSES[0]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCity, setCustomerCity] = useState('دبی');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [bookedCode, setBookedCode] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      setError('لطفاً نام کامل و شماره تماس را برای صدور تأییدیه نوبت وارد کنید.');
      return;
    }
    setError('');
    const created = bookAppointment({
      customerName,
      customerPhone,
      customerCity,
      type,
      dateFa,
      timeSlot,
      purpose,
      notes,
    });
    setBookedCode(created.bookingCode);
    setCustomerName('');
    setCustomerPhone('');
    setNotes('');
  };

  return (
    <StorefrontShell>
      <section className="mx-auto max-w-[1280px] px-5 pt-10 pb-8 sm:px-8">
        <div className="border-b border-[#EAE4DA] pb-6">
          <p className="text-xs font-medium text-[#A8843E]">خدمات اختصاصی VIP · دبی و بین‌الملل</p>
          <h1 className="mt-1.5 text-2xl font-bold text-[#141414] sm:text-3xl">
            رزرو وقت پرو VIP و مشاوره استایل
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-[#52525B]">
            نوبت حضور اختصاصی در مزون جمیرا دبی یا جلسه مشاوره ویدیویی آنلاین را انتخاب کنید. نوبت
            ثبت‌شده بلافاصله در تقویم مدیریت مزون قرار می‌گیرد.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Booking Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-2xl border border-[#EAE4DA] bg-white p-6 sm:p-8 lg:col-span-7"
          >
            {bookedCode ? (
              <div className="rounded-xl border border-[#C5A059] bg-[#FAF8F5] p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#C5A059]" />
                  <div>
                    <h2 className="text-sm font-bold text-[#141414]">
                      نوبت VIP شما با کد{' '}
                      <span dir="ltr" className="tabular-nums text-[#A8843E]">
                        {bookedCode}
                      </span>{' '}
                      ثبت و تأیید شد
                    </h2>
                    <p className="mt-1 text-xs text-[#52525B]">
                      اطلاعات جلسه در تقویم مدیریت آتلیه قابل مشاهده است.{' '}
                      <Link href="/dashboard" prefetch className="font-bold text-[#141414] underline">
                        مشاهده در داشبورد
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            ) : null}

            {/* Appointment Type */}
            <div>
              <span className="block text-xs font-bold text-[#141414]">۰۱. نوع جلسه</span>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    setType('DUBAI_IN_PERSON');
                    setCustomerCity('دبی');
                  }}
                  className={`flex items-start gap-3 rounded-xl border p-4 text-start transition-colors ${
                    type === 'DUBAI_IN_PERSON'
                      ? 'border-[#C5A059] bg-[#FAF8F5]'
                      : 'border-[#EAE4DA] bg-white hover:border-[#C5A059]/60'
                  }`}
                >
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A059]" />
                  <div>
                    <p className="text-sm font-bold text-[#141414]">پرو حضوری در مزون دبی</p>
                    <p className="mt-1 text-xs text-[#71717A]">
                      پذیرایی اختصاصی و پرو مستقیم در گالری جمیرا
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setType('ONLINE_VIDEO');
                    setCustomerCity('تهران');
                  }}
                  className={`flex items-start gap-3 rounded-xl border p-4 text-start transition-colors ${
                    type === 'ONLINE_VIDEO'
                      ? 'border-[#C5A059] bg-[#FAF8F5]'
                      : 'border-[#EAE4DA] bg-white hover:border-[#C5A059]/60'
                  }`}
                >
                  <Video className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A059]" />
                  <div>
                    <p className="text-sm font-bold text-[#141414]">مشاوره ویدیویی آنلاین</p>
                    <p className="mt-1 text-xs text-[#71717A]">
                      مناسب مشتریان ایران و سایر کشورها جهت سایزگیری و انتخاب پارچه
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* Date & Time Selection */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <span className="mb-2.5 flex items-center gap-1.5 text-xs font-bold text-[#141414]">
                  <Calendar className="h-3.5 w-3.5 text-[#C5A059]" />
                  <span>۰۲. انتخاب تاریخ</span>
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {AVAILABLE_DATES.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDateFa(d)}
                      className={`h-10 rounded-xl border text-xs font-medium tabular-nums transition-colors ${
                        dateFa === d
                          ? 'border-[#141414] bg-[#141414] text-white'
                          : 'border-[#EAE4DA] bg-[#FAF8F5] text-[#141414] hover:border-[#C5A059]'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="mb-2.5 flex items-center gap-1.5 text-xs font-bold text-[#141414]">
                  <Clock className="h-3.5 w-3.5 text-[#C5A059]" />
                  <span>۰۳. ساعت حضور / تماس (به وقت دبی)</span>
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`h-10 rounded-xl border text-xs font-medium tabular-nums transition-colors ${
                        timeSlot === slot
                          ? 'border-[#C5A059] bg-[#C5A059] font-bold text-[#141414]'
                          : 'border-[#EAE4DA] bg-[#FAF8F5] text-[#141414] hover:border-[#C5A059]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Purpose & Customer Info */}
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#141414]">۰۴. موضوع جلسه</label>
              <select
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3.5 text-sm text-[#141414] outline-none focus:border-[#C5A059] focus:bg-white"
              >
                {PURPOSES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#18181B]">
                  نام و نام خانوادگی
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="مثلاً: پریا احمدی"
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
                <label className="mb-1.5 block text-xs font-medium text-[#18181B]">شهر</label>
                <input
                  type="text"
                  value={customerCity}
                  onChange={(e) => setCustomerCity(e.target.value)}
                  className="h-11 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3.5 text-sm text-[#141414] outline-none focus:border-[#C5A059] focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#18181B]">
                یادداشت برای استایلیست (اختیاری)
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="تاریخ مراسم، رنگ‌های مورد علاقه یا کد سفارش فعلی..."
                className="w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] p-3.5 text-sm text-[#141414] outline-none focus:border-[#C5A059] focus:bg-white"
              />
            </div>

            {error ? <p className="text-xs font-medium text-[#DC2626]">{error}</p> : null}

            <button
              type="submit"
              className="flex h-12 w-full items-center justify-center rounded-xl bg-[#141414] px-6 text-sm font-medium text-[#FAF8F5] transition-colors hover:bg-[#C5A059] hover:text-[#141414]"
            >
              تأیید و ثبت نوبت پرو VIP
            </button>
          </form>

          {/* Boutique Details & Recent Bookings */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#EAE4DA] bg-[#141414] p-6 text-[#FAF8F5]">
              <p className="text-xs text-[#C5A059]">نشانی و ساعات پذیرش مزون</p>
              <h2 className="mt-1.5 text-lg font-bold">گالری اختصاصی نفیسه نیک — دبی</h2>
              <p className="mt-3 text-xs leading-6 text-[#D4D4D8]">{settings.dubaiAddressFa}</p>
              <p className="mt-2 text-xs text-[#A1A1AA]">{settings.workingHoursFa}</p>
              <p dir="ltr" className="mt-3 text-right text-sm font-bold text-[#C5A059] tabular-nums">
                {settings.dubaiPhone}
              </p>
            </div>

            <div className="rounded-2xl border border-[#EAE4DA] bg-white p-6">
              <h3 className="border-b border-[#EAE4DA] pb-3 text-sm font-bold text-[#141414]">
                نوبت‌های اخیر ثبت‌شده در تقویم مزون
              </h3>
              <div className="mt-4 divide-y divide-[#EAE4DA]">
                {appointments.slice(0, 4).map((apt) => {
                  const customer = getCustomerById(apt.customerId);
                  return (
                    <div key={apt.id} className="py-3.5 first:pt-0 last:pb-0">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-[#141414]">
                          {customer?.fullName ?? 'مشتری VIP'}
                        </span>
                        <span className="tabular-nums text-[#A8843E]">
                          {apt.dateFa} · {apt.timeSlot}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#52525B]">{apt.purpose}</p>
                      <p className="mt-1 text-[11px] text-[#71717A]">
                        {APPOINTMENT_TYPE_LABELS[apt.type]} · {APPOINTMENT_STATUS_LABELS[apt.status]}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </StorefrontShell>
  );
}
