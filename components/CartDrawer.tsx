'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus, ShoppingBag, Trash2, X, CheckCircle2 } from 'lucide-react';
import { useMaison } from '@/src/context/MaisonContext';
import { CoutureMedia } from '@/components/CoutureMedia';
import { PriceDisplay } from '@/components/PriceDisplay';
import { toPersianDigits } from '@/src/types/maison';

export function CartDrawer() {
  const {
    cart,
    products,
    isCartOpen,
    setCartOpen,
    updateCartQty,
    removeFromCart,
    checkoutCart,
    currency,
    toggleCurrency,
  } = useMaison();

  const [step, setStep] = useState<'items' | 'checkout' | 'done'>('items');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCity, setCustomerCity] = useState('تهران');
  const [createdOrderCode, setCreatedOrderCode] = useState<string | null>(null);
  const [formError, setFormError] = useState('');

  const itemsWithProduct = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const totalAed = itemsWithProduct.reduce(
    (sum, item) => sum + item.product.priceAed * item.quantity,
    0
  );

  const handleClose = () => {
    setCartOpen(false);
    setTimeout(() => {
      setStep('items');
      setFormError('');
    }, 200);
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      setFormError('لطفاً نام کامل و شماره تماس خود را وارد کنید.');
      return;
    }
    const order = checkoutCart(customerName, customerPhone, customerCity);
    if (order) {
      setCreatedOrderCode(order.orderCode);
      setStep('done');
      setCartOpen(true);
      setCustomerName('');
      setCustomerPhone('');
      setFormError('');
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen ? (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#141414]/45 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-s border-[#EAE4DA] bg-[#FAF8F5] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#EAE4DA] bg-white px-6 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#C5A059]" />
                <h2 className="text-base font-bold text-[#141414]">سبد خرید مزون</h2>
                <span className="text-xs text-[#71717A] tabular-nums">
                  · {toPersianDigits(itemsWithProduct.reduce((s, i) => s + i.quantity, 0))} آیتم
                </span>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-[#71717A] transition-colors hover:bg-[#FAF8F5] hover:text-[#141414]"
                aria-label="بستن سبد خرید"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex items-center justify-between border-b border-[#EAE4DA] bg-[#FAF8F5] px-6 py-2.5 text-xs">
              <span className="text-[#71717A]">واحد نمایش قیمت:</span>
              <button
                type="button"
                onClick={toggleCurrency}
                className="font-medium text-[#141414] underline decoration-[#C5A059] underline-offset-4 transition-colors hover:text-[#A8843E]"
              >
                {currency === 'TOMAN' ? 'تومان ایران (تغییر به درهم)' : 'درهم امارات (تغییر به تومان)'}
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {step === 'done' && createdOrderCode ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-[#EAE4DA] bg-white p-8 text-center">
                  <CheckCircle2 className="h-11 w-11 text-[#C5A059]" />
                  <h3 className="mt-4 text-lg font-bold text-[#141414]">سفارش شما با موفقیت ثبت شد</h3>
                  <p className="mt-2 text-sm text-[#71717A] leading-relaxed">
                    سفارش شما به کارگاه دوخت و تیم هماهنگی دبی ارسال شد. کد پیگیری شما:
                  </p>
                  <p className="mt-3 text-base font-bold text-[#141414] tabular-nums" dir="ltr">
                    {createdOrderCode}
                  </p>
                  <div className="mt-6 flex w-full flex-col gap-2.5">
                    <Link
                      href="/orders"
                      prefetch
                      onClick={handleClose}
                      className="flex h-11 items-center justify-center rounded-xl bg-[#141414] px-4 text-sm font-medium text-white transition-colors hover:bg-[#27272A]"
                    >
                      مشاهده سفارش در پنل مدیریت کارگاه
                    </Link>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="flex h-11 items-center justify-center rounded-xl border border-[#EAE4DA] bg-white px-4 text-sm font-medium text-[#141414] transition-colors hover:bg-[#FAF8F5]"
                    >
                      ادامه بازدید از کالکشن‌ها
                    </button>
                  </div>
                </div>
              ) : itemsWithProduct.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#EAE4DA] bg-white text-[#C5A059]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#141414]">سبد خرید شما خالی است</h3>
                  <p className="mt-1.5 max-w-xs text-sm text-[#71717A] leading-relaxed">
                    از کالکشن‌های آماده نفیسه نیک انتخاب کنید یا سفارش دوخت اختصاصی خود را ثبت نمایید.
                  </p>
                  <Link
                    href="/store"
                    prefetch
                    onClick={handleClose}
                    className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-[#141414] px-6 text-sm font-medium text-white transition-colors hover:bg-[#27272A]"
                  >
                    مشاهده فروشگاه مزون
                  </Link>
                </div>
              ) : step === 'items' ? (
                <div className="flex flex-col gap-4">
                  {itemsWithProduct.map((item) => (
                    <div
                      key={`${item.productId}-${item.size}`}
                      className="flex gap-4 rounded-2xl border border-[#EAE4DA] bg-white p-3.5"
                    >
                      <CoutureMedia
                        src={item.product.image}
                        alt={item.product.titleFa}
                        className="h-24 w-20 shrink-0 rounded-xl"
                      />
                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm font-bold text-[#141414] truncate">
                              {item.product.titleFa}
                            </h3>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.productId, item.size)}
                              className="text-[#71717A] transition-colors hover:text-[#DC2626]"
                              aria-label="حذف از سبد"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="mt-1 text-xs text-[#71717A]">
                            سایز {item.size} · {item.color}
                          </p>
                        </div>

                        <div className="mt-3 flex items-end justify-between gap-2">
                          <div className="inline-flex items-center rounded-lg border border-[#EAE4DA] bg-[#FAF8F5]">
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.productId, item.size, -1)}
                              className="flex h-8 w-8 items-center justify-center text-[#141414] hover:bg-white rounded-s-lg"
                              aria-label="کاهش تعداد"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-7 text-center text-xs font-bold tabular-nums">
                              {toPersianDigits(item.quantity)}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.productId, item.size, 1)}
                              className="flex h-8 w-8 items-center justify-center text-[#141414] hover:bg-white rounded-e-lg"
                              aria-label="افزایش تعداد"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <PriceDisplay
                            priceAed={item.product.priceAed * item.quantity}
                            size="sm"
                            align="end"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <form id="cart-checkout-form" onSubmit={handleSubmitOrder} className="flex flex-col gap-4">
                  <div className="rounded-2xl border border-[#EAE4DA] bg-white p-5">
                    <h3 className="text-sm font-bold text-[#141414]">مشخصات تحویل و هماهنگی مزون</h3>
                    <p className="mt-1 text-xs text-[#71717A]">
                      پس از ثبت، مشاور مزون جهت تأیید نهایی سایز و ارسال (ایران یا امارات) با شما تماس می‌گیرد.
                    </p>

                    <div className="mt-4 space-y-3.5">
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-[#18181B]">
                          نام و نام خانوادگی
                        </label>
                        <input
                          type="text"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="مثلاً: مریم راد"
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
                          className="h-11 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3.5 text-sm text-[#141414] text-left outline-none focus:border-[#C5A059] focus:bg-white tabular-nums"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-[#18181B]">
                          شهر تحویل
                        </label>
                        <select
                          value={customerCity}
                          onChange={(e) => setCustomerCity(e.target.value)}
                          className="h-11 w-full rounded-xl border border-[#EAE4DA] bg-[#FAF8F5] px-3.5 text-sm text-[#141414] outline-none focus:border-[#C5A059] focus:bg-white"
                        >
                          <option value="تهران">تهران (ارسال ویژه از دبی)</option>
                          <option value="دبی">دبی (تحویل حضوری یا پیک VIP)</option>
                          <option value="ابوظبی">ابوظبی</option>
                          <option value="شیراز">شیراز</option>
                          <option value="اصفهان">اصفهان</option>
                        </select>
                      </div>
                    </div>

                    {formError ? (
                      <p className="mt-3 text-xs font-medium text-[#DC2626]">{formError}</p>
                    ) : null}
                  </div>
                </form>
              )}
            </div>

            {itemsWithProduct.length > 0 && step !== 'done' ? (
              <div className="border-t border-[#EAE4DA] bg-white px-6 py-4">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#71717A]">جمع کل سفارش</span>
                  <PriceDisplay priceAed={totalAed} size="lg" align="end" />
                </div>

                {step === 'items' ? (
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="flex h-12 w-full items-center justify-center rounded-xl bg-[#141414] px-5 text-sm font-medium text-white transition-colors hover:bg-[#27272A]"
                  >
                    ادامه و ثبت نهایی سفارش
                  </button>
                ) : (
                  <div className="flex gap-2.5">
                    <button
                      type="button"
                      onClick={() => setStep('items')}
                      className="flex h-12 items-center justify-center rounded-xl border border-[#EAE4DA] bg-white px-4 text-sm font-medium text-[#141414] hover:bg-[#FAF8F5]"
                    >
                      بازگشت
                    </button>
                    <button
                      type="submit"
                      form="cart-checkout-form"
                      className="flex h-12 flex-1 items-center justify-center rounded-xl bg-[#C5A059] px-5 text-sm font-bold text-[#141414] transition-colors hover:bg-[#B79148]"
                    >
                      تأیید و ارسال به مزون
                    </button>
                  </div>
                )}
              </div>
            ) : null}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
