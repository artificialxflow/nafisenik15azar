'use client';

import React, { useMemo, useState } from 'react';
import { Crown, Plus, Ruler, Save, UserPlus, X } from 'lucide-react';
import { AdminShell } from '@/components/AdminShell';
import { useMaison } from '@/src/context/MaisonContext';
import {
  CUSTOMER_TIER_LABELS,
  ORDER_STATUS_LABELS,
  toPersianDigits,
  type CustomerTier,
} from '@/src/types/maison';

export default function CustomersPage() {
  const {
    customers,
    orders,
    getLatestMeasurement,
    saveMeasurements,
    addCustomer,
  } = useMaison();

  const [search, setSearch] = useState('');
  const [tierFilter, setTierFilter] = useState<'ALL' | CustomerTier>('ALL');
  const [selectedId, setSelectedId] = useState<string>(customers[0]?.id ?? '');
  const [addModalOpen, setAddModalOpen] = useState(false);

  // New customer modal state
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newCity, setNewCity] = useState('دبی');
  const [newTier, setNewTier] = useState<CustomerTier>('VIP');
  const [newNote, setNewNote] = useState('');

  // Measurement editor state
  const activeCustomer =
    customers.find((c) => c.id === selectedId) ?? customers[0];
  const latestMeas = activeCustomer
    ? getLatestMeasurement(activeCustomer.id)
    : undefined;

  const [editDraft, setEditDraft] = useState<{
    customerId: string;
    bustCm: number;
    waistCm: number;
    hipCm: number;
    shoulderCm: number;
    sleeveCm: number;
    lengthCm: number;
    heightCm: number;
    fitNote: string;
  } | null>(null);

  const currentMeas =
    editDraft && activeCustomer && editDraft.customerId === activeCustomer.id
      ? editDraft
      : {
          customerId: activeCustomer?.id ?? '',
          bustCm: latestMeas?.bustCm ?? 88,
          waistCm: latestMeas?.waistCm ?? 67,
          hipCm: latestMeas?.hipCm ?? 95,
          shoulderCm: latestMeas?.shoulderCm ?? 39,
          sleeveCm: latestMeas?.sleeveCm ?? 60,
          lengthCm: latestMeas?.lengthCm ?? 145,
          heightCm: latestMeas?.heightCm ?? 170,
          fitNote: latestMeas?.fitNote ?? '',
        };

  const filteredCustomers = useMemo(() => {
    return customers.filter((c) => {
      const matchesTier = tierFilter === 'ALL' || c.tier === tierFilter;
      const q = search.trim().toLowerCase();
      const matchesQ =
        !q ||
        c.fullName.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q);
      return matchesTier && matchesQ;
    });
  }, [customers, tierFilter, search]);

  const customerOrders = activeCustomer
    ? orders.filter((o) => o.customerId === activeCustomer.id)
    : [];

  const updateDraftField = (field: string, value: number | string) => {
    setEditDraft({
      ...currentMeas,
      [field]: value,
    });
  };

  const handleSaveMeasurement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCustomer) return;
    saveMeasurements({
      customerId: activeCustomer.id,
      label: `به‌روزرسانی سایز ${activeCustomer.fullName}`,
      bustCm: currentMeas.bustCm,
      waistCm: currentMeas.waistCm,
      hipCm: currentMeas.hipCm,
      shoulderCm: currentMeas.shoulderCm,
      sleeveCm: currentMeas.sleeveCm,
      lengthCm: currentMeas.lengthCm,
      heightCm: currentMeas.heightCm,
      fitNote: currentMeas.fitNote,
    });
  };

  const handleAddCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newPhone.trim()) return;
    const created = addCustomer({
      fullName: newName,
      phone: newPhone,
      city: newCity,
      country: newCity.includes('تهران') || newCity.includes('شیراز') ? 'ایران' : 'امارات متحده عربی',
      tier: newTier,
      stylistNote: newNote,
    });
    setSelectedId(created.id);
    setAddModalOpen(false);
    setNewName('');
    setNewPhone('');
    setNewNote('');
  };

  return (
    <AdminShell
      searchValue={search}
      onSearchChange={setSearch}
      searchPlaceholder="جستجو در مشتریان VIP، شهر یا شماره تماس..."
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#141414]">باشگاه مشتریان VIP و آرشیو سایزها</h1>
          <p className="mt-1 text-xs text-[#71717A]">
            دسترسی آنی به پرونده اندازه‌های دقیق بدن (سانتی‌متر)، یادداشت‌های استایلیست و تاریخچه سفارش‌ها
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAddModalOpen(true)}
          className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#C5A059] px-4 text-xs font-bold text-[#141414] transition-colors hover:bg-[#B79148] whitespace-nowrap"
        >
          <UserPlus className="h-4 w-4" />
          <span>افزودن مشتری جدید</span>
        </button>
      </div>

      {/* Tier Filter Bar */}
      <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-1">
        {(
          [
            { id: 'ALL', label: 'همه اعضا' },
            { id: 'ROYAL', label: 'مشتری رویال' },
            { id: 'VIP', label: 'مشتری VIP' },
            { id: 'STANDARD', label: 'عضو مزون' },
          ] as Array<{ id: 'ALL' | CustomerTier; label: string }>
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setTierFilter(tab.id)}
            className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
              tierFilter === tab.id
                ? 'bg-[#141414] text-[#FAF8F5]'
                : 'border border-[#EAE4DA] bg-white text-[#52525B] hover:border-[#C5A059]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Customer Directory List */}
        <div className="space-y-2.5 lg:col-span-5">
          {filteredCustomers.map((customer) => {
            const active = activeCustomer?.id === customer.id;
            const count = orders.filter((o) => o.customerId === customer.id).length;
            return (
              <button
                key={customer.id}
                type="button"
                onClick={() => {
                  setSelectedId(customer.id);
                  setEditDraft(null);
                }}
                className={`flex w-full items-center justify-between rounded-2xl border p-4 text-start transition-colors ${
                  active
                    ? 'border-[#C5A059] bg-white'
                    : 'border-[#EAE4DA] bg-white/80 hover:border-[#C5A059]/50'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[#141414]">{customer.fullName}</span>
                    {customer.tier === 'ROYAL' ? (
                      <Crown className="h-3.5 w-3.5 text-[#C5A059]" />
                    ) : null}
                  </div>
                  <p className="mt-1 text-xs text-[#71717A]">
                    {CUSTOMER_TIER_LABELS[customer.tier]} · {customer.city} ·{' '}
                    <span dir="ltr" className="tabular-nums">
                      {customer.phone}
                    </span>
                  </p>
                </div>
                <span className="text-xs font-medium text-[#A8843E] tabular-nums shrink-0">
                  {toPersianDigits(count)} سفارش
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Customer Profile & Editable Measurement Archive */}
        {activeCustomer ? (
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-2xl border border-[#EAE4DA] bg-white p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#EAE4DA] pb-4">
                <div>
                  <p className="text-xs text-[#A8843E]">
                    {CUSTOMER_TIER_LABELS[activeCustomer.tier]} · عضویت از {activeCustomer.createdAt}
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-[#141414]">
                    {activeCustomer.fullName}
                  </h2>
                  <p className="mt-1 text-xs text-[#71717A]">
                    {activeCustomer.city}، {activeCustomer.country} ·{' '}
                    <span dir="ltr" className="tabular-nums text-[#141414]">
                      {activeCustomer.phone}
                    </span>
                  </p>
                </div>
              </div>

              {activeCustomer.stylistNote ? (
                <p className="mt-4 rounded-xl bg-[#FAF8F5] p-3.5 text-xs leading-6 text-[#52525B]">
                  <strong className="text-[#141414]">یادداشت استایلیست: </strong>
                  {activeCustomer.stylistNote}
                </p>
              ) : null}

              {/* Editable Body Measurements Archive */}
              <form onSubmit={handleSaveMeasurement} className="mt-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Ruler className="h-4 w-4 text-[#C5A059]" />
                    <h3 className="text-sm font-bold text-[#141414]">
                      پرونده اندازه‌گیری دقیق بدن (سانتی‌متر)
                    </h3>
                  </div>
                  {latestMeas ? (
                    <span className="text-[11px] text-[#71717A] tabular-nums">
                      آخرین ثبت: {latestMeas.recordedAt}
                    </span>
                  ) : null}
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { key: 'bustCm', label: 'دور سینه' },
                    { key: 'waistCm', label: 'دور کمر' },
                    { key: 'hipCm', label: 'دور باسن' },
                    { key: 'shoulderCm', label: 'سرشانه' },
                    { key: 'sleeveCm', label: 'قد آستین' },
                    { key: 'lengthCm', label: 'قد لباس' },
                    { key: 'heightCm', label: 'قد کل' },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="mb-1 block text-[11px] text-[#71717A]">{field.label}</label>
                      <input
                        type="number"
                        step="0.5"
                        value={currentMeas[field.key as keyof typeof currentMeas] as number}
                        onChange={(e) =>
                          updateDraftField(field.key, Number(e.target.value) || 0)
                        }
                        className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-sm font-bold tabular-nums text-[#141414] outline-none focus:border-[#C5A059] focus:bg-white"
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-3">
                  <label className="mb-1 block text-[11px] text-[#71717A]">
                    یادداشت تخصصی خیاط برای الگوکشی
                  </label>
                  <input
                    type="text"
                    value={currentMeas.fitNote}
                    onChange={(e) => updateDraftField('fitNote', e.target.value)}
                    placeholder="مثلاً: اپل ظریف، آزادی ۱ سانت در بازو..."
                    className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-xs text-[#141414] outline-none focus:border-[#C5A059] focus:bg-white"
                  />
                </div>

                <div className="mt-4 flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#141414] px-5 text-xs font-medium text-[#FAF8F5] transition-colors hover:bg-[#C5A059] hover:text-[#141414]"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>ذخیره پرونده سایز در آرشیو VIP</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Customer Order History */}
            <div className="rounded-2xl border border-[#EAE4DA] bg-white p-6">
              <h3 className="border-b border-[#EAE4DA] pb-3 text-sm font-bold text-[#141414]">
                تاریخچه سفارش‌های {activeCustomer.fullName}
              </h3>
              {customerOrders.length === 0 ? (
                <p className="mt-4 text-xs text-[#71717A]">هنوز سفارشی برای این مشتری ثبت نشده است.</p>
              ) : (
                <div className="mt-3 divide-y divide-[#EAE4DA]">
                  {customerOrders.map((ord) => (
                    <div
                      key={ord.id}
                      className="flex flex-wrap items-center justify-between gap-2 py-3 text-xs"
                    >
                      <div>
                        <p className="font-bold text-[#141414]">{ord.garmentTitle}</p>
                        <p className="mt-0.5 text-[11px] text-[#71717A]">
                          <span dir="ltr" className="tabular-nums">
                            {ord.orderCode}
                          </span>{' '}
                          · {ord.fabricChoice} · {ord.colorChoice}
                        </p>
                      </div>
                      <span className="font-medium text-[#A8843E]">
                        {ORDER_STATUS_LABELS[ord.status]} · تحویل {ord.dueDateFa}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : null}
      </div>

      {/* Add Customer Modal */}
      {addModalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setAddModalOpen(false)}
            className="fixed inset-0 bg-[#141414]/50 backdrop-blur-[2px]"
          />
          <div className="relative z-10 w-full max-w-md rounded-2xl border border-[#EAE4DA] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#EAE4DA] pb-4">
              <h3 className="text-base font-bold text-[#141414]">افزودن عضو جدید باشگاه مشتریان</h3>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#71717A] hover:bg-[#FAF8F5]"
                aria-label="بستن"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleAddCustomer} className="mt-4 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-medium">نام و نام خانوادگی</label>
                <input
                  required
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-sm outline-none focus:border-[#C5A059] focus:bg-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">شماره تماس</label>
                <input
                  required
                  type="tel"
                  dir="ltr"
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-left text-sm tabular-nums outline-none focus:border-[#C5A059] focus:bg-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium">شهر</label>
                  <input
                    type="text"
                    value={newCity}
                    onChange={(e) => setNewCity(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-sm outline-none focus:border-[#C5A059] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium">سطح عضویت</label>
                  <select
                    value={newTier}
                    onChange={(e) => setNewTier(e.target.value as CustomerTier)}
                    className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-xs outline-none focus:border-[#C5A059] focus:bg-white"
                  >
                    <option value="ROYAL">مشتری رویال</option>
                    <option value="VIP">مشتری VIP</option>
                    <option value="STANDARD">عضو مزون</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium">یادداشت استایلیست</label>
                <textarea
                  rows={2}
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  className="w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] p-3 text-xs outline-none focus:border-[#C5A059] focus:bg-white"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAddModalOpen(false)}
                  className="h-10 rounded-xl border border-[#EAE4DA] px-4 text-xs"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#141414] px-5 text-xs font-bold text-white hover:bg-[#C5A059] hover:text-[#141414]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>ذخیره عضو</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </AdminShell>
  );
}
