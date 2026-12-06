'use client';

import React, { useState } from 'react';
import { Plus, Save, Trash2, Users } from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';

export default function SettingsPage() {
  const { settings, updateSettings } = useMaison();
  const [form, setForm] = useState(settings);
  const [newStaff, setNewStaff] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(form);
  };

  const handleAddStaff = () => {
    const clean = newStaff.trim();
    if (!clean || form.tailorStaff.includes(clean)) return;
    const updated = [...form.tailorStaff, clean];
    setForm({ ...form, tailorStaff: updated });
    updateSettings({ tailorStaff: updated });
    setNewStaff('');
  };

  const handleRemoveStaff = (name: string) => {
    const updated = form.tailorStaff.filter((s) => s !== name);
    setForm({ ...form, tailorStaff: updated });
    updateSettings({ tailorStaff: updated });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#231D1F]">تنظیمات مزون و تیم کارگاه</h1>
        <p className="mt-1 text-xs text-[#7C6F72]">
          مدیریت اطلاعات هویتی مزون، راه‌های ارتباطی، ساعات پذیرش و لیست اعضای کارگاه دوخت
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form onSubmit={handleSubmit} className="card-pearl space-y-4 rounded-2xl p-6 lg:col-span-7">
          <h2 className="text-base font-bold text-[#231D1F]">اطلاعات هویتی و تماس مزون</h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-[#7C6F72]">نام مزون</label>
              <input
                type="text"
                value={form.maisonName}
                onChange={(e) => setForm({ ...form, maisonName: e.target.value })}
                className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-sm outline-none focus:border-[#C89572]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#7C6F72]">شعار برند</label>
              <input
                type="text"
                value={form.taglineFa}
                onChange={(e) => setForm({ ...form, taglineFa: e.target.value })}
                className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-sm outline-none focus:border-[#C89572]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs text-[#7C6F72]">نشانی و نحوه پذیرش</label>
            <input
              type="text"
              value={form.addressFa}
              onChange={(e) => setForm({ ...form, addressFa: e.target.value })}
              className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-sm outline-none focus:border-[#C89572]"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-[#7C6F72]">شماره تلفن مزون</label>
              <input
                type="text"
                value={form.phoneFa}
                onChange={(e) => setForm({ ...form, phoneFa: e.target.value })}
                className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-sm outline-none focus:border-[#C89572] tabular-nums"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#7C6F72]">ساعات کاری</label>
              <input
                type="text"
                value={form.workingHoursFa}
                onChange={(e) => setForm({ ...form, workingHoursFa: e.target.value })}
                className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-sm outline-none focus:border-[#C89572]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs text-[#7C6F72]">نام مدیر مزون</label>
              <input
                type="text"
                value={form.managerName}
                onChange={(e) => setForm({ ...form, managerName: e.target.value })}
                className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-xs outline-none focus:border-[#C89572]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#7C6F72]">سمت مدیر</label>
              <input
                type="text"
                value={form.managerRole}
                onChange={(e) => setForm({ ...form, managerRole: e.target.value })}
                className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-xs outline-none focus:border-[#C89572]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-[#7C6F72]">عنوان دوره فعال کارگاه</label>
              <input
                type="text"
                value={form.activeStudioLabel}
                onChange={(e) => setForm({ ...form, activeStudioLabel: e.target.value })}
                className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-xs outline-none focus:border-[#C89572]"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-[#C89572] to-[#B07B58] px-6 py-2.5 text-xs font-bold text-[#FFFDFC] shadow-md"
            >
              <Save className="h-4 w-4" />
              <span>ذخیره تنظیمات مزون</span>
            </button>
          </div>
        </form>

        <div className="card-pearl space-y-4 rounded-2xl p-6 lg:col-span-5">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-[#B07B58]" />
            <h2 className="text-base font-bold text-[#231D1F]">اعضای تیم کارگاه دوخت</h2>
          </div>
          <p className="text-xs text-[#7C6F72]">
            این لیست در صفحه «خط تولید و کارگاه» برای ارجاع سفارش‌ها به خیاطان و سنگ‌دوزان نمایش داده
            می‌شود.
          </p>

          <div className="flex gap-2">
            <input
              type="text"
              value={newStaff}
              onChange={(e) => setNewStaff(e.target.value)}
              placeholder="نام و تخصص همکار جدید..."
              className="h-10 flex-1 rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-xs outline-none focus:border-[#C89572]"
            />
            <button
              type="button"
              onClick={handleAddStaff}
              className="inline-flex items-center gap-1 rounded-xl bg-[#231D1F] px-3.5 text-xs font-bold text-[#FFFDFC]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>افزودن</span>
            </button>
          </div>

          <div className="space-y-2">
            {form.tailorStaff.map((member) => (
              <div
                key={member}
                className="flex items-center justify-between rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3.5 py-2.5 text-xs"
              >
                <span className="font-medium text-[#251F21]">{member}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveStaff(member)}
                  className="text-[#9E8E92] hover:text-[#BE123C]"
                  aria-label="حذف عضو"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
