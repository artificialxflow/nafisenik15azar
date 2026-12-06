'use client';

import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Minus,
  Package,
  Plus,
  Receipt,
  X,
} from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';
import { formatToman, toPersianDigits } from '@/src/types/maison';

export default function PurchasesPage() {
  const { purchases, materials, adminSearch, addPurchase, adjustMaterialStock } = useMaison();

  const [activeTab, setActiveTab] = useState<'purchases' | 'inventory'>('purchases');
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);

  const [selectedMaterialId, setSelectedMaterialId] = useState<string>('');
  const [itemTitle, setItemTitle] = useState('');
  const [supplierName, setSupplierName] = useState('بازرگانی پارچه ابریشم نگین');
  const [quantity, setQuantity] = useState('15');
  const [unit, setUnit] = useState('متر');
  const [unitPriceToman, setUnitPriceToman] = useState('1100000');
  const [categoryForNewMaterial, setCategoryForNewMaterial] = useState('پارچه لباس شب');
  const [colorForNewMaterial, setColorForNewMaterial] = useState('رزگلد شامپاینی');
  const [dateFa, setDateFa] = useState('۱۴۰۴/۰۹/۰۲');
  const [note, setNote] = useState('');

  const totalPurchasesToman = useMemo(
    () => purchases.reduce((s, p) => s + p.totalToman, 0),
    [purchases]
  );

  const lowStockCount = useMemo(
    () => materials.filter((m) => m.quantity <= m.minThreshold).length,
    [materials]
  );

  const filteredPurchases = useMemo(() => {
    const q = adminSearch.trim();
    if (!q) return purchases;
    return purchases.filter(
      (p) =>
        p.invoiceCode.includes(q) ||
        p.itemTitle.includes(q) ||
        p.supplierName.includes(q)
    );
  }, [purchases, adminSearch]);

  const filteredMaterials = useMemo(() => {
    const q = adminSearch.trim();
    if (!q) return materials;
    return materials.filter(
      (m) =>
        m.code.includes(q) ||
        m.name.includes(q) ||
        m.color.includes(q) ||
        m.supplierName.includes(q)
    );
  }, [materials, adminSearch]);

  const handleSelectExistingMaterial = (matId: string) => {
    setSelectedMaterialId(matId);
    const found = materials.find((m) => m.id === matId);
    if (found) {
      setItemTitle(`${found.name} (${found.color})`);
      setSupplierName(found.supplierName);
      setUnit(found.unit);
      setUnitPriceToman(String(found.unitCostToman));
    }
  };

  const handleCreatePurchase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemTitle.trim() || Number(quantity) <= 0) return;

    addPurchase({
      materialId: selectedMaterialId || undefined,
      itemTitle,
      supplierName,
      quantity: Number(quantity),
      unit,
      unitPriceToman: Number(unitPriceToman) || 0,
      dateFa,
      categoryForNewMaterial,
      colorForNewMaterial,
      note,
    });
    setShowPurchaseModal(false);
    setSelectedMaterialId('');
    setItemTitle('');
    setNote('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#231D1F]">خریدها و انبار پارچه و متریال</h1>
          <p className="mt-1 text-xs text-[#7C6F72]">
            ثبت فاکتورهای خرید پارچه و خرج‌کار با شارژ خودکار انبار و ثبت هزینه در دفتر حسابداری
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowPurchaseModal(true)}
          className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-l from-[#C89572] to-[#B07B58] px-4 text-xs font-bold text-[#FFFDFC] shadow-md shadow-[#B07B58]/20 transition hover:brightness-105"
        >
          <Plus className="h-4 w-4" />
          <span>ثبت فاکتور خرید جدید</span>
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="card-pearl rounded-2xl p-5">
          <div className="text-xs text-[#7C6F72]">مجموع خریدهای ثبت‌شده</div>
          <div className="mt-1.5 text-lg font-bold text-[#231D1F] tabular-nums">
            {formatToman(totalPurchasesToman)}
          </div>
        </div>
        <div className="card-pearl rounded-2xl p-5">
          <div className="text-xs text-[#7C6F72]">تنوع اقلام موجود در انبار</div>
          <div className="mt-1.5 text-lg font-bold text-[#231D1F] tabular-nums">
            {toPersianDigits(materials.length)} قلم پارچه و خرج‌کار
          </div>
        </div>
        <div className="card-pearl rounded-2xl p-5">
          <div className="text-xs text-[#7C6F72]">اقلام با هشدار کمبود موجودی</div>
          <div
            className={`mt-1.5 text-lg font-bold tabular-nums ${
              lowStockCount > 0 ? 'text-[#BE123C]' : 'text-[#059669]'
            }`}
          >
            {toPersianDigits(lowStockCount)} قلم
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveTab('purchases')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium transition ${
            activeTab === 'purchases'
              ? 'bg-[#231D1F] text-[#FFFDFC]'
              : 'border border-[#EFE3DD] bg-[#FFFDFC] text-[#7C6F72] hover:border-[#DFB699]'
          }`}
        >
          <Receipt className="h-4 w-4" />
          <span>فاکتورهای خرید ({toPersianDigits(purchases.length)})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('inventory')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium transition ${
            activeTab === 'inventory'
              ? 'bg-[#231D1F] text-[#FFFDFC]'
              : 'border border-[#EFE3DD] bg-[#FFFDFC] text-[#7C6F72] hover:border-[#DFB699]'
          }`}
        >
          <Package className="h-4 w-4" />
          <span>انبار پارچه و متریال ({toPersianDigits(materials.length)})</span>
        </button>
      </div>

      {/* Tab 1: Purchase Invoices */}
      {activeTab === 'purchases' ? (
        <div className="card-pearl overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-start text-xs">
              <thead className="border-b border-[#EFE3DD] bg-[#FBF6F4] text-[#7C6F72]">
                <tr>
                  <th className="px-4 py-3.5 text-start font-medium">کد فاکتور</th>
                  <th className="px-4 py-3.5 text-start font-medium">عنوان پارچه / متریال</th>
                  <th className="px-4 py-3.5 text-start font-medium">تأمین‌کننده</th>
                  <th className="px-4 py-3.5 text-start font-medium">مقدار</th>
                  <th className="px-4 py-3.5 text-start font-medium">قیمت واحد</th>
                  <th className="px-4 py-3.5 text-start font-medium">جمع کل</th>
                  <th className="px-4 py-3.5 text-start font-medium">تاریخ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F4EAE5]">
                {filteredPurchases.map((pur) => (
                  <tr key={pur.id} className="transition hover:bg-[#FCF8F6]">
                    <td className="px-4 py-3.5 font-bold text-[#251F21] tabular-nums whitespace-nowrap">
                      {pur.invoiceCode}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="font-bold text-[#251F21]">{pur.itemTitle}</div>
                      {pur.note && (
                        <div className="mt-0.5 text-[11px] text-[#7C6F72]">{pur.note}</div>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-[#5A4F52]">{pur.supplierName}</td>
                    <td className="px-4 py-3.5 font-medium text-[#251F21] tabular-nums whitespace-nowrap">
                      {toPersianDigits(pur.quantity)} {pur.unit}
                    </td>
                    <td className="px-4 py-3.5 text-[#5A4F52] tabular-nums whitespace-nowrap">
                      {formatToman(pur.unitPriceToman)}
                    </td>
                    <td className="px-4 py-3.5 font-bold text-[#B07B58] tabular-nums whitespace-nowrap">
                      {formatToman(pur.totalToman)}
                    </td>
                    <td className="px-4 py-3.5 text-[#5A4F52] tabular-nums whitespace-nowrap">
                      {pur.dateFa}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Tab 2: Fabric & Material Inventory */
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredMaterials.map((mat) => {
            const isLow = mat.quantity <= mat.minThreshold;
            return (
              <div
                key={mat.id}
                className={`card-pearl rounded-2xl p-5 ${
                  isLow ? 'border-[#FDA4AF] bg-[#FFF9FA]' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-medium text-[#9E7358]">
                      {mat.code} · {mat.category}
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-[#231D1F]">{mat.name}</h3>
                    <div className="mt-0.5 text-xs text-[#7C6F72]">
                      رنگ: {mat.color} · {mat.supplierName}
                    </div>
                  </div>
                  {isLow && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#BE123C]">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      <span>کمبود</span>
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between rounded-xl bg-[#FBF6F4] px-3.5 py-2.5 text-xs tabular-nums">
                  <div>
                    <span className="text-[#7C6F72]">موجودی فعلی: </span>
                    <strong className={isLow ? 'text-[#BE123C]' : 'text-[#251F21]'}>
                      {toPersianDigits(mat.quantity)} {mat.unit}
                    </strong>
                  </div>
                  <span className="text-[11px] text-[#7C6F72]">
                    حداقل مجاز: {toPersianDigits(mat.minThreshold)}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between text-[11px] text-[#7C6F72] tabular-nums">
                  <span>فی واحد: {formatToman(mat.unitCostToman)}</span>
                  <span>بروزرسانی: {mat.updatedAtFa}</span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#F4EAE5] pt-3">
                  <span className="text-[11px] text-[#7C6F72]">ثبت مصرف / شارژ سریع:</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => adjustMaterialStock(mat.id, -1)}
                      className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#EFE3DD] bg-[#FFFDFC] px-2.5 text-xs font-medium text-[#BE123C] hover:bg-[#FFF1F2]"
                    >
                      <Minus className="h-3 w-3" />
                      <span>۱</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => adjustMaterialStock(mat.id, 1)}
                      className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#EFE3DD] bg-[#FFFDFC] px-2.5 text-xs font-medium text-[#059669] hover:bg-[#ECFDF5]"
                    >
                      <Plus className="h-3 w-3" />
                      <span>۱</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* New Purchase Invoice Modal */}
      {showPurchaseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#231D1F]/50 p-4 backdrop-blur-[2px]">
          <div className="card-pearl w-full max-w-lg rounded-3xl p-6">
            <div className="mb-4 flex items-center justify-between border-b border-[#EFE3DD] pb-3">
              <h3 className="text-base font-bold text-[#251F21]">ثبت فاکتور خرید پارچه و متریال</h3>
              <button
                type="button"
                onClick={() => setShowPurchaseModal(false)}
                className="flex h-8 w-8 items-center justify-center rounded-xl text-[#7C6F72] hover:bg-[#F4E6E1]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreatePurchase} className="space-y-3.5 text-sm">
              <div>
                <label className="mb-1 block text-xs text-[#7C6F72]">
                  شارژ یکی از اقلام موجود انبار (یا ثبت قلم جدید)
                </label>
                <select
                  value={selectedMaterialId}
                  onChange={(e) => handleSelectExistingMaterial(e.target.value)}
                  className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 outline-none focus:border-[#C89572]"
                >
                  <option value="">+ ثبت پارچه یا خرج‌کار جدید در انبار</option>
                  {materials.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({m.color}) — موجودی: {toPersianDigits(m.quantity)} {m.unit}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs text-[#7C6F72]">عنوان کالا / پارچه</label>
                  <input
                    type="text"
                    required
                    value={itemTitle}
                    onChange={(e) => setItemTitle(e.target.value)}
                    placeholder="مثلاً: حریر ابریشم شامپاینی"
                    className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 outline-none focus:border-[#C89572]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[#7C6F72]">نام تأمین‌کننده</label>
                  <input
                    type="text"
                    required
                    value={supplierName}
                    onChange={(e) => setSupplierName(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 outline-none focus:border-[#C89572]"
                  />
                </div>
              </div>

              {!selectedMaterialId && (
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={categoryForNewMaterial}
                    onChange={(e) => setCategoryForNewMaterial(e.target.value)}
                    placeholder="دسته‌بندی (مثلاً پارچه لباس شب)"
                    className="h-10 rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 outline-none focus:border-[#C89572]"
                  />
                  <input
                    type="text"
                    value={colorForNewMaterial}
                    onChange={(e) => setColorForNewMaterial(e.target.value)}
                    placeholder="رنگ"
                    className="h-10 rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 outline-none focus:border-[#C89572]"
                  />
                </div>
              )}

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="mb-1 block text-xs text-[#7C6F72]">مقدار</label>
                  <input
                    type="number"
                    step="0.5"
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 outline-none focus:border-[#C89572] tabular-nums"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[#7C6F72]">واحد</label>
                  <select
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 outline-none focus:border-[#C89572]"
                  >
                    <option value="متر">متر</option>
                    <option value="بسته">بسته</option>
                    <option value="طاقه">طاقه</option>
                    <option value="عدد">عدد</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[#7C6F72]">قیمت واحد (تومان)</label>
                  <input
                    type="number"
                    required
                    value={unitPriceToman}
                    onChange={(e) => setUnitPriceToman(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 outline-none focus:border-[#C89572] tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={dateFa}
                  onChange={(e) => setDateFa(e.target.value)}
                  placeholder="تاریخ فاکتور"
                  className="h-10 rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 outline-none focus:border-[#C89572] tabular-nums"
                />
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="توضیح فاکتور"
                  className="h-10 rounded-xl border border-[#EFE3DD] bg-[#FBF6F4] px-3 outline-none focus:border-[#C89572]"
                />
              </div>

              <div className="rounded-xl bg-[#FBF6F4] p-3 text-xs text-[#5A4F52] tabular-nums">
                جمع کل فاکتور (ثبت خودکار در حسابداری):{' '}
                <strong className="text-[#B07B58]">
                  {formatToman((Number(quantity) || 0) * (Number(unitPriceToman) || 0))}
                </strong>
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#231D1F] py-3 text-xs font-bold text-[#FFFDFC]"
              >
                ثبت فاکتور خرید و شارژ انبار
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
