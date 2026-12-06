'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ExternalLink,
  Image as ImageIcon,
  LayoutTemplate,
  Plus,
  Ruler,
  Save,
  ShoppingBag,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';
import {
  CATEGORY_LABELS,
  formatToman,
  toPersianDigits,
  type ProductCategory,
} from '@/src/types/maison';
import { CoutureMedia } from '@/components/CoutureMedia';

const LOCAL_IMAGES = [
  { label: 'تصویر اصلی کالکشن وطن', path: '/images/hero-vatan-campaign.jpg' },
  { label: 'پالتو کُتور گلدوزی وطن', path: '/images/collection-vatan.jpg' },
  { label: 'ست کت و شلوار عاجی', path: '/images/product-suit-ivory.jpg' },
  { label: 'کت تک مشکی مخملی', path: '/images/product-blazer-obsidian.jpg' },
  { label: 'پیراهن شب شامپاینی', path: '/images/product-evening-champagne.jpg' },
  { label: 'فضای کارگاه دوخت مزون', path: '/images/lookbook-dubai-atelier.jpg' },
];

export default function StorefrontAdminPage() {
  const {
    storefrontConfig,
    updateStorefrontConfig,
    products,
    collections,
    addProduct,
    updateProduct,
    deleteProduct,
    looks,
    addLook,
    deleteLook,
    bespokeOptions,
    bespokeFabrics,
    addBespokeOption,
    deleteBespokeOption,
    addBespokeFabric,
    removeBespokeFabric,
  } = useMaison();

  const [tab, setTab] = useState<'home' | 'products' | 'looks' | 'bespoke'>('home');

  // Home CMS local form state
  const [heroForm, setHeroForm] = useState(storefrontConfig);

  // Add Product modal state
  const [showProductModal, setShowProductModal] = useState(false);
  const [prodTitle, setProdTitle] = useState('');
  const [prodSubtitle, setProdSubtitle] = useState('');
  const [prodCategory, setProdCategory] = useState<ProductCategory>('READY_TO_WEAR');
  const [prodCollectionId, setProdCollectionId] = useState(collections[0]?.id ?? 'col-vatan');
  const [prodPrice, setProdPrice] = useState('29500000');
  const [prodFabric, setProdFabric] = useState('کرپ پشمی اعلا');
  const [prodStock, setProdStock] = useState('5');
  const [prodImage, setProdImage] = useState(LOCAL_IMAGES[1].path);
  const [prodDesc, setProdDesc] = useState('');
  const [prodBespoke, setProdBespoke] = useState(true);

  // Add Look state
  const [lookTitle, setLookTitle] = useState('');
  const [lookSubtitle, setLookSubtitle] = useState('');
  const [lookCategory, setLookCategory] = useState('مجله استایل');
  const [lookTip, setLookTip] = useState('');
  const [lookImage, setLookImage] = useState(LOCAL_IMAGES[0].path);
  const [lookProductIds, setLookProductIds] = useState<string[]>([products[0]?.id ?? '']);

  // Bespoke Options & Fabrics state
  const [optTitle, setOptTitle] = useState('');
  const [optCol, setOptCol] = useState('دوخت سفارشی مزون');
  const [optPrice, setOptPrice] = useState('46000000');
  const [optDays, setOptDays] = useState('14');
  const [newFabric, setNewFabric] = useState('');

  const handleSaveHome = (e: React.FormEvent) => {
    e.preventDefault();
    updateStorefrontConfig(heroForm);
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodTitle.trim()) return;
    addProduct({
      titleFa: prodTitle,
      subtitleFa: prodSubtitle || 'طراحی اختصاصی مزون نفیسه نیک',
      category: prodCategory,
      collectionId: prodCollectionId,
      priceToman: Number(prodPrice) || 25000000,
      fabric: prodFabric,
      colors: ['رزگلد شامپاینی', 'عاجی گرم'],
      sizes: ['۳۶', '۳۸', '۴۰', '۴۲', 'دوخت شخصی'],
      stockCount: Number(prodStock) || 5,
      image: prodImage,
      description: prodDesc || 'طراحی و دوخت دقیق در کارگاه مزون نفیسه نیک.',
      isBespoke: prodBespoke,
      featuredOnHome: true,
    });
    setShowProductModal(false);
    setProdTitle('');
    setProdSubtitle('');
    setProdDesc('');
  };

  const handleAddLook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lookTitle.trim()) return;
    addLook({
      titleFa: lookTitle,
      subtitleFa: lookSubtitle || 'پیشنهاد استایلینگ مزون نفیسه نیک',
      categoryLabel: lookCategory,
      durationLabel: '۰۲:۰۰ ویدیو استایلینگ',
      stylistTip: lookTip || 'هماهنگی رنگ‌های گرم و برش دقیق برای درخشش بیشتر.',
      coverImage: lookImage,
      productIds: lookProductIds.filter(Boolean),
    });
    setLookTitle('');
    setLookSubtitle('');
    setLookTip('');
  };

  const handleAddBespokeOpt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!optTitle.trim()) return;
    addBespokeOption({
      titleFa: optTitle,
      collectionName: optCol,
      basePriceToman: Number(optPrice) || 40000000,
      leadTimeDays: Number(optDays) || 12,
    });
    setOptTitle('');
  };

  const toggleLookProduct = (pid: string) => {
    setLookProductIds((prev) =>
      prev.includes(pid) ? prev.filter((id) => id !== pid) : [...prev, pid]
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#231D1F]">مدیریت ویترین و صفحه اصلی سایت</h1>
          <p className="mt-1 text-xs text-[#7C6F72]">
            کنترل زنده و کامل محتوای صفحه اصلی، محصولات فروشگاه، مجله استایل و گزینه‌های «سایزتو
            بگیر»
          </p>
        </div>

        <Link
          href="/"
          prefetch
          className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#DFB699] bg-[#FFFDFC] px-4 text-xs font-bold text-[#231D1F] transition hover:bg-[#F4E6E1]"
        >
          <ExternalLink className="h-4 w-4 text-[#B07B58]" />
          <span>مشاهده زنده صفحه اصلی</span>
        </Link>
      </div>

      {/* 4 CMS Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { key: 'home', label: 'محتوای صفحه اصلی', icon: LayoutTemplate },
            {
              key: 'products',
              label: `محصولات و موجودی (${toPersianDigits(products.length)})`,
              icon: ShoppingBag,
            },
            {
              key: 'looks',
              label: `مجله استایل (${toPersianDigits(looks.length)})`,
              icon: ImageIcon,
            },
            {
              key: 'bespoke',
              label: `دوخت شخصی و پارچه‌ها (${toPersianDigits(bespokeOptions.length)})`,
              icon: Ruler,
            },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = tab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium transition ${
                active
                  ? 'bg-[#231D1F] text-[#FFFDFC]'
                  : 'border border-[#EFE3DD] bg-[#FFFDFC] text-[#7C6F72] hover:border-[#DFB699]'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: Home Page CMS */}
      {tab === 'home' && (
        <form onSubmit={handleSaveHome} className="space-y-6">
          <div className="card-pearl space-y-4 rounded-2xl p-6">
            <h2 className="text-base font-bold text-[#231D1F]">تنظیمات بخش ابتدایی و بنر اصلی</h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-[#7C6F72]">عبارت بالای تیتر اصلی</label>
                <input
                  type="text"
                  value={heroForm.heroKicker}
                  onChange={(e) => setHeroForm({ ...heroForm, heroKicker: e.target.value })}
                  className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-sm outline-none focus:border-[#C89572]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-[#7C6F72]">تیتر بزرگ صفحه اصلی</label>
                <input
                  type="text"
                  value={heroForm.heroTitle}
                  onChange={(e) => setHeroForm({ ...heroForm, heroTitle: e.target.value })}
                  className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-sm outline-none focus:border-[#C89572]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs text-[#7C6F72]">توضیح معرفی برند در صفحه اصلی</label>
              <textarea
                rows={3}
                value={heroForm.heroDescription}
                onChange={(e) => setHeroForm({ ...heroForm, heroDescription: e.target.value })}
                className="w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] p-3 text-sm outline-none focus:border-[#C89572]"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
              <div>
                <label className="mb-1 block text-xs text-[#7C6F72]">متن دکمه اصلی</label>
                <input
                  type="text"
                  value={heroForm.heroPrimaryCta}
                  onChange={(e) => setHeroForm({ ...heroForm, heroPrimaryCta: e.target.value })}
                  className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-xs outline-none focus:border-[#C89572]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-[#7C6F72]">متن دکمه دوم</label>
                <input
                  type="text"
                  value={heroForm.heroSecondaryCta}
                  onChange={(e) => setHeroForm({ ...heroForm, heroSecondaryCta: e.target.value })}
                  className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-xs outline-none focus:border-[#C89572]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-[#7C6F72]">عنوان روی تصویر بنر</label>
                <input
                  type="text"
                  value={heroForm.heroBannerTitle}
                  onChange={(e) => setHeroForm({ ...heroForm, heroBannerTitle: e.target.value })}
                  className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-xs outline-none focus:border-[#C89572]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-[#7C6F72]">زیرعنوان تصویر بنر</label>
                <input
                  type="text"
                  value={heroForm.heroBannerSubtitle}
                  onChange={(e) => setHeroForm({ ...heroForm, heroBannerSubtitle: e.target.value })}
                  className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-xs outline-none focus:border-[#C89572]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 border-t border-[#EFE3DD] pt-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-[#7C6F72]">تیتر بخش معرفی کارگاه دوخت</label>
                <input
                  type="text"
                  value={heroForm.craftTitle}
                  onChange={(e) => setHeroForm({ ...heroForm, craftTitle: e.target.value })}
                  className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-sm outline-none focus:border-[#C89572]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-[#7C6F72]">تیتر بخش آثار منتخب</label>
                <input
                  type="text"
                  value={heroForm.featuredTitle}
                  onChange={(e) => setHeroForm({ ...heroForm, featuredTitle: e.target.value })}
                  className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-sm outline-none focus:border-[#C89572]"
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-[#C89572] to-[#B07B58] px-6 py-2.5 text-xs font-bold text-[#FFFDFC] shadow-md"
              >
                <Save className="h-4 w-4" />
                <span>ذخیره و انتشار در صفحه اصلی</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* TAB 2: Products & Inventory CMS */}
      {tab === 'products' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setShowProductModal(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-[#C89572] to-[#B07B58] px-4 py-2.5 text-xs font-bold text-[#FFFDFC]"
            >
              <Plus className="h-4 w-4" />
              <span>افزودن محصول جدید به فروشگاه</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {products.map((product) => (
              <div
                key={product.id}
                className="card-pearl flex gap-4 rounded-2xl p-4"
              >
                <div className="w-24 shrink-0 overflow-hidden rounded-xl">
                  <CoutureMedia
                    src={product.image}
                    alt={product.titleFa}
                    aspectClass="aspect-[3/4]"
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-[11px] text-[#9E7358]">
                          {CATEGORY_LABELS[product.category]} · کد {product.sku}
                        </div>
                        <h3 className="text-sm font-bold text-[#251F21]">{product.titleFa}</h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteProduct(product.id)}
                        className="text-[#9E8E92] hover:text-[#BE123C]"
                        aria-label="حذف محصول"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-3 text-xs tabular-nums">
                      <span className="font-bold text-[#B07B58]">
                        {formatToman(product.priceToman)}
                      </span>
                      <span className="text-[#7C6F72]">
                        موجودی: {toPersianDigits(product.stockCount)} عدد
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#F4EAE5] pt-3">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          updateProduct(product.id, {
                            featuredOnHome: !product.featuredOnHome,
                          })
                        }
                        className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
                          product.featuredOnHome
                            ? 'bg-[#231D1F] text-[#DFB699]'
                            : 'border border-[#EFE3DD] bg-[#FBF6F4] text-[#7C6F72]'
                        }`}
                      >
                        <Star className="h-3 w-3" />
                        <span>{product.featuredOnHome ? 'در صفحه اصلی' : 'نمایش در صفحه اصلی'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          updateProduct(product.id, { inStock: !product.inStock })
                        }
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-medium ${
                          product.inStock
                            ? 'bg-[#ECFDF5] text-[#059669]'
                            : 'bg-[#FFF1F2] text-[#BE123C]'
                        }`}
                      >
                        {product.inStock ? 'موجود' : 'ناموجود'}
                      </button>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          updateProduct(product.id, {
                            stockCount: Math.max(0, product.stockCount - 1),
                          })
                        }
                        className="rounded-lg border border-[#EFE3DD] px-2 py-1 text-xs"
                      >
                        −
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateProduct(product.id, {
                            stockCount: product.stockCount + 1,
                            inStock: true,
                          })
                        }
                        className="rounded-lg border border-[#EFE3DD] px-2 py-1 text-xs"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: Lookbook CMS */}
      {tab === 'looks' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form onSubmit={handleAddLook} className="card-pearl space-y-3.5 rounded-2xl p-6 lg:col-span-5">
            <h2 className="text-base font-bold text-[#231D1F]">افزودن استایل جدید به مجله</h2>
            <input
              type="text"
              required
              value={lookTitle}
              onChange={(e) => setLookTitle(e.target.value)}
              placeholder="عنوان استایل"
              className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-sm outline-none focus:border-[#C89572]"
            />
            <input
              type="text"
              value={lookSubtitle}
              onChange={(e) => setLookSubtitle(e.target.value)}
              placeholder="زیرعنوان کوتاه"
              className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-sm outline-none focus:border-[#C89572]"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={lookCategory}
                onChange={(e) => setLookCategory(e.target.value)}
                placeholder="دسته‌بندی"
                className="h-10 rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-xs outline-none focus:border-[#C89572]"
              />
              <select
                value={lookImage}
                onChange={(e) => setLookImage(e.target.value)}
                className="h-10 rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-xs outline-none focus:border-[#C89572]"
              >
                {LOCAL_IMAGES.map((img) => (
                  <option key={img.path} value={img.path}>
                    {img.label}
                  </option>
                ))}
              </select>
            </div>
            <textarea
              rows={2}
              value={lookTip}
              onChange={(e) => setLookTip(e.target.value)}
              placeholder="نکته استایلیست مزون..."
              className="w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] p-3 text-xs outline-none focus:border-[#C89572]"
            />
            <div>
              <div className="mb-1.5 text-xs text-[#7C6F72]">اتصال به محصولات فروشگاه:</div>
              <div className="flex flex-wrap gap-1.5">
                {products.map((p) => {
                  const picked = lookProductIds.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => toggleLookProduct(p.id)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] transition ${
                        picked
                          ? 'bg-[#231D1F] text-[#FFFDFC]'
                          : 'border border-[#EFE3DD] bg-[#FBF6F4] text-[#7C6F72]'
                      }`}
                    >
                      {p.titleFa}
                    </button>
                  );
                })}
              </div>
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-[#231D1F] py-2.5 text-xs font-bold text-[#FFFDFC]"
            >
              انتشار در مجله استایل
            </button>
          </form>

          <div className="space-y-3 lg:col-span-7">
            {looks.map((look) => (
              <div
                key={look.id}
                className="card-pearl flex items-center justify-between gap-4 rounded-2xl p-4"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="w-20 shrink-0 overflow-hidden rounded-xl">
                    <CoutureMedia
                      src={look.coverImage}
                      alt={look.titleFa}
                      aspectClass="aspect-[4/4]"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] text-[#B07B58]">{look.categoryLabel}</div>
                    <h3 className="truncate text-sm font-bold text-[#251F21]">{look.titleFa}</h3>
                    <div className="mt-1 text-xs text-[#7C6F72]">
                      متصل به {toPersianDigits(look.productIds.length)} محصول
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => deleteLook(look.id)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#9E8E92] hover:bg-[#FFF1F2] hover:text-[#BE123C]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: Bespoke Options & Fabrics CMS */}
      {tab === 'bespoke' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Models */}
          <div className="card-pearl space-y-4 rounded-2xl p-6">
            <h2 className="text-base font-bold text-[#231D1F]">مدل‌های فعال در صفحه «سایزتو بگیر»</h2>
            <form onSubmit={handleAddBespokeOpt} className="space-y-3 rounded-2xl bg-[#FBF6F4] p-4">
              <input
                type="text"
                required
                value={optTitle}
                onChange={(e) => setOptTitle(e.target.value)}
                placeholder="عنوان مدل دوخت شخصی"
                className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FFFDFC] px-3 text-xs outline-none focus:border-[#C89572]"
              />
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  value={optCol}
                  onChange={(e) => setOptCol(e.target.value)}
                  placeholder="کالکشن"
                  className="h-9 rounded-xl border border-[#EFE3DD] bg-[#FFFDFC] px-2.5 text-xs outline-none"
                />
                <input
                  type="number"
                  value={optPrice}
                  onChange={(e) => setOptPrice(e.target.value)}
                  placeholder="قیمت پایه (تومان)"
                  className="h-9 rounded-xl border border-[#EFE3DD] bg-[#FFFDFC] px-2.5 text-xs outline-none tabular-nums"
                />
                <input
                  type="number"
                  value={optDays}
                  onChange={(e) => setOptDays(e.target.value)}
                  placeholder="روز دوخت"
                  className="h-9 rounded-xl border border-[#EFE3DD] bg-[#FFFDFC] px-2.5 text-xs outline-none tabular-nums"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-[#231D1F] py-2 text-xs font-bold text-[#FFFDFC]"
              >
                افزودن مدل دوخت شخصی
              </button>
            </form>

            <div className="space-y-2">
              {bespokeOptions.map((opt) => (
                <div
                  key={opt.id}
                  className="flex items-center justify-between rounded-xl border border-[#EFE3DD] px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <div className="font-bold text-[#251F21]">{opt.titleFa}</div>
                    <div className="text-[11px] text-[#7C6F72] tabular-nums">
                      {formatToman(opt.basePriceToman)} · {toPersianDigits(opt.leadTimeDays)} روز کاری
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteBespokeOption(opt.id)}
                    className="text-[#9E8E92] hover:text-[#BE123C]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Fabrics */}
          <div className="card-pearl space-y-4 rounded-2xl p-6">
            <h2 className="text-base font-bold text-[#231D1F]">پارچه‌های قابل انتخاب در دوخت شخصی</h2>
            <div className="flex gap-2">
              <input
                type="text"
                value={newFabric}
                onChange={(e) => setNewFabric(e.target.value)}
                placeholder="نام پارچه جدید (مثلاً: مخمل ابریشم فرانسوی)"
                className="h-10 flex-1 rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-xs outline-none focus:border-[#C89572]"
              />
              <button
                type="button"
                onClick={() => {
                  if (!newFabric.trim()) return;
                  addBespokeFabric(newFabric);
                  setNewFabric('');
                }}
                className="rounded-xl bg-[#231D1F] px-4 text-xs font-bold text-[#FFFDFC]"
              >
                افزودن
              </button>
            </div>

            <div className="space-y-2">
              {bespokeFabrics.map((fab) => (
                <div
                  key={fab}
                  className="flex items-center justify-between rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3.5 py-2.5 text-xs"
                >
                  <span className="font-medium text-[#251F21]">{fab}</span>
                  <button
                    type="button"
                    onClick={() => removeBespokeFabric(fab)}
                    className="text-[#9E8E92] hover:text-[#BE123C]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#231D1F]/50 p-4 backdrop-blur-[2px]">
          <div className="card-pearl w-full max-w-lg rounded-3xl p-6">
            <div className="mb-4 flex items-center justify-between border-b border-[#EFE3DD] pb-3">
              <h3 className="text-base font-bold text-[#251F21]">افزودن محصول جدید به ویترین</h3>
              <button
                type="button"
                onClick={() => setShowProductModal(false)}
                className="flex h-8 w-8 items-center justify-center rounded-xl text-[#7C6F72] hover:bg-[#F4E6E1]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAddProduct} className="space-y-3.5 text-sm">
              <input
                type="text"
                required
                value={prodTitle}
                onChange={(e) => setProdTitle(e.target.value)}
                placeholder="نام محصول (مثلاً: پیراهن کوکتل ساتن رزگلد)"
                className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 outline-none focus:border-[#C89572]"
              />
              <input
                type="text"
                value={prodSubtitle}
                onChange={(e) => setProdSubtitle(e.target.value)}
                placeholder="توضیح کوتاه زیرعنوان"
                className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 outline-none focus:border-[#C89572]"
              />

              <div className="grid grid-cols-2 gap-3">
                <select
                  value={prodCategory}
                  onChange={(e) => setProdCategory(e.target.value as ProductCategory)}
                  className="h-10 rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-xs outline-none"
                >
                  {(Object.keys(CATEGORY_LABELS) as ProductCategory[]).map((cat) => (
                    <option key={cat} value={cat}>
                      {CATEGORY_LABELS[cat]}
                    </option>
                  ))}
                </select>
                <select
                  value={prodCollectionId}
                  onChange={(e) => setProdCollectionId(e.target.value)}
                  className="h-10 rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-xs outline-none"
                >
                  {collections.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.titleFa}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <input
                  type="number"
                  required
                  value={prodPrice}
                  onChange={(e) => setProdPrice(e.target.value)}
                  placeholder="قیمت (تومان)"
                  className="h-10 rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-xs outline-none tabular-nums"
                />
                <input
                  type="number"
                  value={prodStock}
                  onChange={(e) => setProdStock(e.target.value)}
                  placeholder="موجودی"
                  className="h-10 rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-xs outline-none tabular-nums"
                />
                <input
                  type="text"
                  value={prodFabric}
                  onChange={(e) => setProdFabric(e.target.value)}
                  placeholder="جنس پارچه"
                  className="h-10 rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-xs outline-none"
                />
              </div>

              <select
                value={prodImage}
                onChange={(e) => setProdImage(e.target.value)}
                className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 text-xs outline-none"
              >
                {LOCAL_IMAGES.map((img) => (
                  <option key={img.path} value={img.path}>
                    تصویر: {img.label}
                  </option>
                ))}
              </select>

              <textarea
                rows={2}
                value={prodDesc}
                onChange={(e) => setProdDesc(e.target.value)}
                placeholder="توضیحات کامل محصول..."
                className="w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] p-3 text-xs outline-none"
              />

              <label className="flex items-center gap-2 text-xs text-[#5A4F52]">
                <input
                  type="checkbox"
                  checked={prodBespoke}
                  onChange={(e) => setProdBespoke(e.target.checked)}
                />
                <span>امکان سفارش دوخت شخصی برای این محصول فعال باشد</span>
              </label>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#231D1F] py-3 text-xs font-bold text-[#FFFDFC]"
              >
                ذخیره و انتشار در فروشگاه
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
