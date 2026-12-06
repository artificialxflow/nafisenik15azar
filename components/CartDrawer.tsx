'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';
import { formatToman, toPersianDigits } from '@/src/types/maison';
import { CoutureMedia } from './CoutureMedia';

export function CartDrawer() {
  const {
    cart,
    products,
    isCartOpen,
    setCartOpen,
    updateCartQty,
    removeFromCart,
    checkoutCart,
  } = useMaison();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCity, setCustomerCity] = useState('تهران');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  const enrichedItems = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      return { ...item, product };
    })
    .filter((i): i is NonNullable<typeof i> => i !== null);

  const totalToman = enrichedItems.reduce(
    (sum, item) => sum + item.product.priceToman * item.quantity,
    0
  );

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) return;
    const order = checkoutCart(customerName, customerPhone, customerCity);
    if (order) {
      setSubmittedCode(order.orderCode);
      setCustomerName('');
      setCustomerPhone('');
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => {
              setCartOpen(false);
              setSubmittedCode(null);
            }}
            className="fixed inset-0 z-50 bg-[#231D1F]/45 backdrop-blur-[3px]"
          />

          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 start-0 z-50 flex w-full max-w-md flex-col bg-[#FFFDFC] shadow-2xl shadow-[#231D1F]/20"
          >
            <div className="flex items-center justify-between border-b border-[#EFE3DD] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#B07B58]" />
                <h2 className="text-base font-bold text-[#251F21]">سبد سفارش مزون</h2>
                <span className="text-xs font-medium text-[#7C6F72] tabular-nums">
                  ({toPersianDigits(enrichedItems.reduce((a, b) => a + b.quantity, 0))} آیتم)
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  setSubmittedCode(null);
                }}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#EFE3DD] text-[#7C6F72] transition hover:bg-[#F7EFEA] hover:text-[#251F21]"
                aria-label="بستن سبد خرید"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="maison-scroll flex-1 px-6 py-5">
              {submittedCode ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#059669]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="text-base font-bold text-[#251F21]">سفارش شما با موفقیت ثبت شد</h3>
                  <p className="mt-2 text-sm text-[#7C6F72]">
                    کد پیگیری سفارش شما:{' '}
                    <span className="font-bold text-[#B07B58] tabular-nums">{submittedCode}</span>
                  </p>
                  <p className="mt-2 text-xs leading-6 text-[#7C6F72]">
                    این سفارش بلافاصله در بخش «فروش و سفارش‌ها» و «خط تولید کارگاه» پنل مدیریت ثبت شده است.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedCode(null);
                      setCartOpen(false);
                    }}
                    className="mt-6 rounded-xl bg-[#231D1F] px-5 py-2.5 text-sm font-medium text-[#FDF7F4] transition hover:bg-[#352C2F]"
                  >
                    ادامه مشاهده کالکشن‌ها
                  </button>
                </div>
              ) : enrichedItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F4E6E1] text-[#B07B58]">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <p className="text-sm font-bold text-[#251F21]">سبد سفارش شما خالی است</p>
                  <p className="mt-1.5 text-xs leading-6 text-[#7C6F72]">
                    آیتم‌های منتخب خود را از کالکشن‌های آماده مزون نفیسه نیک انتخاب کنید.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {enrichedItems.map((item) => (
                    <div
                      key={`${item.productId}-${item.size}`}
                      className="flex gap-3.5 rounded-2xl border border-[#EFE3DD] bg-[#FBF6F4] p-3"
                    >
                      <div className="w-20 shrink-0 overflow-hidden rounded-xl">
                        <CoutureMedia
                          src={item.product.image}
                          alt={item.product.titleFa}
                          aspectClass="aspect-[3/4]"
                        />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="truncate text-sm font-bold text-[#251F21]">
                              {item.product.titleFa}
                            </h3>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.productId, item.size)}
                              className="text-[#9E8E92] transition hover:text-[#BE123C]"
                              aria-label="حذف آیتم"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="mt-1 text-xs text-[#7C6F72]">
                            سایز {item.size} · رنگ {item.color}
                          </p>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center gap-2 rounded-xl border border-[#EFE3DD] bg-[#FFFDFC] px-2 py-1">
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.productId, item.size, -1)}
                              className="text-[#7C6F72] hover:text-[#251F21]"
                              aria-label="کاهش تعداد"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-4 text-center text-xs font-bold tabular-nums">
                              {toPersianDigits(item.quantity)}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.productId, item.size, 1)}
                              className="text-[#7C6F72] hover:text-[#251F21]"
                              aria-label="افزایش تعداد"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <span className="text-xs font-bold text-[#251F21] tabular-nums">
                            {formatToman(item.product.priceToman * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {enrichedItems.length > 0 && !submittedCode && (
              <form
                onSubmit={handleCheckout}
                className="border-t border-[#EFE3DD] bg-[#FBF6F4] px-6 py-5"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#7C6F72]">جمع کل سفارش</span>
                  <span className="text-base font-bold text-[#251F21] tabular-nums">
                    {formatToman(totalToman)}
                  </span>
                </div>

                <div className="space-y-2.5">
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="نام و نام خانوادگی شما"
                    className="w-full rounded-xl border border-[#EFE3DD] bg-[#FFFDFC] px-3.5 py-2.5 text-sm text-[#251F21] outline-none transition focus:border-[#C89572]"
                  />
                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="شماره تماس (۰۹۱۲...)"
                      className="w-full rounded-xl border border-[#EFE3DD] bg-[#FFFDFC] px-3.5 py-2.5 text-sm text-[#251F21] outline-none transition focus:border-[#C89572] tabular-nums"
                    />
                    <select
                      value={customerCity}
                      onChange={(e) => setCustomerCity(e.target.value)}
                      className="w-full rounded-xl border border-[#EFE3DD] bg-[#FFFDFC] px-3 py-2.5 text-sm text-[#251F21] outline-none transition focus:border-[#C89572]"
                    >
                      <option value="تهران">تهران</option>
                      <option value="شیراز">شیراز</option>
                      <option value="اصفهان">اصفهان</option>
                      <option value="مشهد">مشهد</option>
                      <option value="تبریز">تبریز</option>
                      <option value="سایر شهرها">سایر شهرها</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-4 w-full rounded-xl bg-gradient-to-l from-[#C89572] to-[#B07B58] py-3 text-sm font-bold text-[#FFFDFC] shadow-md shadow-[#B07B58]/20 transition hover:brightness-105"
                >
                  ثبت نهایی سفارش در مزون
                </button>
              </form>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
