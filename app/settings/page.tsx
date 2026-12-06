'use client';

import React, { useState } from 'react';
import { Coins, PlusCircle, Save, Store } from 'lucide-react';
import { AdminShell } from '@/components/AdminShell';
import { useMaison } from '@/src/context/MaisonContext';
import {
  formatToman,
  toPersianDigits,
  type CurrencyCode,
  type ProductCategory,
} from '@/src/types/maison';

export default function SettingsPage() {
  const { settings, collections, updateSettings, addProduct } = useMaison();

  const [rate, setRate] = useState(settings.aedToTomanRate);
  const [defaultCurrency, setDefaultCurrency] = useState<CurrencyCode>(settings.defaultCurrency);
  const [dubaiAddressFa, setDubaiAddressFa] = useState(settings.dubaiAddressFa);
  const [dubaiPhone, setDubaiPhone] = useState(settings.dubaiPhone);
  const [workingHoursFa, setWorkingHoursFa] = useState(settings.workingHoursFa);

  // Quick Add Product state
  const [titleFa, setTitleFa] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [subtitleFa, setSubtitleFa] = useState('');
  const [category, setCategory] = useState<ProductCategory>('BLAZER');
  const [collectionId, setCollectionId] = useState(collections[0]?.id ?? 'col-vatan');
  const [priceAed, setPriceAed] = useState(2200);
  const [fabric, setFabric] = useState('کرپ پشمی و آستر ابریشم');
  const [image, setImage] = useState('/images/product-blazer-obsidian.jpg');

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      aedToTomanRate: Math.max(1000, Number(rate) || 18500),
      defaultCurrency,
      dubaiAddressFa,
      dubaiPhone,
      workingHoursFa,
    });
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleFa.trim()) return;
    addProduct({
      titleFa,
      titleEn: titleEn || 'Nafise Nik Couture Piece',
      subtitleFa: subtitleFa || 'دوخت اختصاصی مزون نفیسه نیک دبی',
      category,
      collectionId,
      priceAed: Number(priceAed) || 2200,
      fabric,
      colors: ['عاجی گرم', 'مشکی اُبسیدین'],
      sizes: ['36', '38', '40', '42', 'دوخت شخصی'],
      image,
      description:
        subtitleFa ||
        'آیتم جدید افزوده‌شده از پنل مدیریت مزون نفیسه نیک با قابلیت سفارش در سایز استاندارد و دوخت شخصی.',
      isBespoke: true,
    });
    setTitleFa('');
    setTitleEn('');
    setSubtitleFa('');
  };

  return (
    <AdminShell searchPlaceholder="جستجو در تنظیمات مزون...">
      <div>
        <h1 className="text-2xl font-bold text-[#141414]">تنظیمات نرخ ارز، شعب و کاتالوگ</h1>
        <p className="mt-1 text-xs text-[#71717A]">
          تغییر نرخ تبدیل درهم امارات به تومان به‌صورت آنی در تمام ویترین فروشگاه و داشبورد اعمال می‌شود.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Currency & Dubai Branch Settings */}
        <form
          onSubmit={handleSaveSettings}
          className="space-y-5 rounded-2xl border border-[#EAE4DA] bg-white p-6 lg:col-span-6"
        >
          <div className="flex items-center gap-2 border-b border-[#EAE4DA] pb-4">
            <Coins className="h-4 w-4 text-[#C5A059]" />
            <h2 className="text-base font-bold text-[#141414]">نظام قیمت‌گذاری دوارزی و اطلاعات شعبه</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#141414]">
                نرخ تبدیل هر ۱ درهم (AED) به تومان
              </label>
              <input
                type="number"
                step="100"
                min={5000}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="h-11 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3.5 text-base font-bold tabular-nums text-[#141414] outline-none focus:border-[#C5A059] focus:bg-white"
              />
              <p className="mt-1.5 text-[11px] text-[#A8843E] tabular-nums">
                مثال: ۱,۰۰۰ درهم = {formatToman(1000 * (Number(rate) || 0))}
              </p>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#141414]">
                ارز پیش‌فرض نمایش در سایت
              </label>
              <select
                value={defaultCurrency}
                onChange={(e) => setDefaultCurrency(e.target.value as CurrencyCode)}
                className="h-11 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3.5 text-sm text-[#141414] outline-none focus:border-[#C5A059] focus:bg-white"
              >
                <option value="TOMAN">تومان ایران (با معادل درهم)</option>
                <option value="AED">درهم امارات AED (با معادل تومان)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#18181B]">نشانی مزون دبی</label>
            <input
              type="text"
              value={dubaiAddressFa}
              onChange={(e) => setDubaiAddressFa(e.target.value)}
              className="h-11 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3.5 text-sm text-[#141414] outline-none focus:border-[#C5A059] focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#18181B]">تلفن مزون دبی</label>
              <input
                type="text"
                dir="ltr"
                value={dubaiPhone}
                onChange={(e) => setDubaiPhone(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3.5 text-left text-sm tabular-nums text-[#141414] outline-none focus:border-[#C5A059] focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#18181B]">ساعات پذیرش</label>
              <input
                type="text"
                value={workingHoursFa}
                onChange={(e) => setWorkingHoursFa(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3.5 text-xs text-[#141414] outline-none focus:border-[#C5A059] focus:bg-white"
              />
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#141414] px-6 text-xs font-bold text-[#FAF8F5] transition-colors hover:bg-[#C5A059] hover:text-[#141414]"
          >
            <Save className="h-4 w-4" />
            <span>ذخیره تنظیمات و اعمال نرخ ارز</span>
          </button>
        </form>

        {/* Quick Publish New Product to Storefront */}
        <form
          onSubmit={handleCreateProduct}
          className="space-y-4 rounded-2xl border border-[#EAE4DA] bg-white p-6 lg:col-span-6"
        >
          <div className="flex items-center gap-2 border-b border-[#EAE4DA] pb-4">
            <Store className="h-4 w-4 text-[#C5A059]" />
            <h2 className="text-base font-bold text-[#141414]">افزودن آیتم جدید به ویترین فروشگاه</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium">نام فارسی محصول</label>
              <input
                required
                type="text"
                value={titleFa}
                onChange={(e) => setTitleFa(e.target.value)}
                placeholder="مثلاً: کت ابریشمی طلایی دبی"
                className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-sm outline-none focus:border-[#C5A059] focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">نام انگلیسی (اختیاری)</label>
              <input
                type="text"
                dir="ltr"
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                placeholder="Dubai Silk Gold Blazer"
                className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-left text-sm outline-none focus:border-[#C5A059] focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium">توضیح کوتاه زیرعنوان</label>
            <input
              type="text"
              value={subtitleFa}
              onChange={(e) => setSubtitleFa(e.target.value)}
              placeholder="دوخت ساختاریافته با آستر ابریشم و دکمه شامپاینی"
              className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-sm outline-none focus:border-[#C5A059] focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium">دسته‌بندی</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProductCategory)}
                className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-xs outline-none focus:border-[#C5A059] focus:bg-white"
              >
                <option value="READY_TO_WEAR">کالکشن وطن</option>
                <option value="SUIT_SET">ست کت و شلوار</option>
                <option value="BLAZER">کت تک</option>
                <option value="EVENING_GOWN">لباس شب</option>
                <option value="BRIDAL">عروس سفارشی</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">کالکشن</label>
              <select
                value={collectionId}
                onChange={(e) => setCollectionId(e.target.value)}
                className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-xs outline-none focus:border-[#C5A059] focus:bg-white"
              >
                {collections.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.titleFa}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">قیمت پایه (درهم AED)</label>
              <input
                type="number"
                min={300}
                value={priceAed}
                onChange={(e) => setPriceAed(Number(e.target.value))}
                className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-sm font-bold tabular-nums outline-none focus:border-[#C5A059] focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium">جنس پارچه</label>
              <input
                type="text"
                value={fabric}
                onChange={(e) => setFabric(e.target.value)}
                className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-xs outline-none focus:border-[#C5A059] focus:bg-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">تصویر محلی کاتالوگ</label>
              <select
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="h-10 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3 text-xs outline-none focus:border-[#C5A059] focus:bg-white"
              >
                <option value="/images/collection-vatan.jpg">پالتو کالکشن وطن</option>
                <option value="/images/product-suit-ivory.jpg">ست کت و شلوار عاجی</option>
                <option value="/images/product-blazer-obsidian.jpg">کت تک مشکی اُبسیدین</option>
                <option value="/images/product-evening-champagne.jpg">پیراهن شب شامپاینی</option>
                <option value="/images/hero-vatan-campaign.jpg">عباکُت کمپین وطن</option>
              </select>
            </div>
          </div>

          <p className="text-[11px] text-[#71717A] tabular-nums">
            قیمت نمایشی در فروشگاه: {formatToman(priceAed * settings.aedToTomanRate)} (معادل{' '}
            {toPersianDigits(priceAed.toLocaleString('en-US'))} درهم)
          </p>

          <button
            type="submit"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#C5A059] px-6 text-xs font-bold text-[#141414] transition-colors hover:bg-[#B79148]"
          >
            <PlusCircle className="h-4 w-4" />
            <span>انتشار فوری در ویترین فروشگاه</span>
          </button>
        </form>
      </div>
    </AdminShell>
  );
}
