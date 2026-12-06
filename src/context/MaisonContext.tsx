'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  SEED_APPOINTMENTS,
  SEED_COLLECTIONS,
  SEED_CUSTOMERS,
  SEED_LOOKS,
  SEED_MEASUREMENTS,
  SEED_ORDERS,
  SEED_PRODUCTS,
  SEED_SETTINGS,
} from '@/src/data/seed';
import type {
  AppointmentStatus,
  AppointmentType,
  BespokeOrder,
  BodyMeasurement,
  CartItem,
  Collection,
  CurrencyCode,
  Customer,
  CustomerTier,
  FittingAppointment,
  MediaLook,
  OrderStatus,
  OrderType,
  Product,
  ProductCategory,
  StoreSettings,
} from '@/src/types/maison';

interface ToastMessage {
  id: string;
  text: string;
}

interface CreateOrderInput {
  customerName: string;
  customerPhone: string;
  customerCity: string;
  orderType: OrderType;
  garmentTitle: string;
  collectionName: string;
  fabricChoice: string;
  colorChoice: string;
  sizeLabel: string;
  totalAed: number;
  dueDateFa: string;
  atelierNote?: string;
  measurement?: {
    bustCm: number;
    waistCm: number;
    hipCm: number;
    shoulderCm: number;
    sleeveCm: number;
    lengthCm: number;
    heightCm: number;
    fitNote?: string;
  };
}

interface BookAppointmentInput {
  customerName: string;
  customerPhone: string;
  customerCity: string;
  type: AppointmentType;
  dateFa: string;
  timeSlot: string;
  purpose: string;
  notes?: string;
}

interface AddProductInput {
  titleFa: string;
  titleEn: string;
  subtitleFa: string;
  category: ProductCategory;
  collectionId: string;
  priceAed: number;
  fabric: string;
  colors: string[];
  sizes: string[];
  image: string;
  description: string;
  isBespoke: boolean;
}

interface AddCustomerInput {
  fullName: string;
  phone: string;
  email?: string;
  city: string;
  country: string;
  tier: CustomerTier;
  stylistNote?: string;
}

interface SaveMeasurementInput {
  customerId: string;
  label: string;
  bustCm: number;
  waistCm: number;
  hipCm: number;
  shoulderCm: number;
  sleeveCm: number;
  lengthCm: number;
  heightCm: number;
  fitNote?: string;
}

interface MaisonContextValue {
  collections: Collection[];
  products: Product[];
  customers: Customer[];
  measurements: BodyMeasurement[];
  orders: BespokeOrder[];
  appointments: FittingAppointment[];
  looks: MediaLook[];
  settings: StoreSettings;
  currency: CurrencyCode;
  cart: CartItem[];
  isCartOpen: boolean;
  toasts: ToastMessage[];
  setCurrency: (currency: CurrencyCode) => void;
  toggleCurrency: () => void;
  setCartOpen: (open: boolean) => void;
  addToCart: (productId: string, size: string, color: string) => void;
  updateCartQty: (productId: string, size: string, delta: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  checkoutCart: (customerName: string, customerPhone: string, customerCity: string) => BespokeOrder | null;
  addOrder: (input: CreateOrderInput) => BespokeOrder;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  bookAppointment: (input: BookAppointmentInput) => FittingAppointment;
  updateAppointmentStatus: (appointmentId: string, status: AppointmentStatus) => void;
  saveMeasurements: (input: SaveMeasurementInput) => BodyMeasurement;
  addCustomer: (input: AddCustomerInput) => Customer;
  addProduct: (input: AddProductInput) => Product;
  updateSettings: (patch: Partial<StoreSettings>) => void;
  getCustomerById: (id: string) => Customer | undefined;
  getLatestMeasurement: (customerId: string) => BodyMeasurement | undefined;
  notify: (text: string) => void;
  dismissToast: (id: string) => void;
}

const STORAGE_KEY = 'nafisenik_maison_state_v1';

interface PersistedState {
  products: Product[];
  customers: Customer[];
  measurements: BodyMeasurement[];
  orders: BespokeOrder[];
  appointments: FittingAppointment[];
  settings: StoreSettings;
  currency: CurrencyCode;
  cart: CartItem[];
}

const MaisonContext = createContext<MaisonContextValue | null>(null);

export function MaisonProvider({ children }: { children: React.ReactNode }) {
  const [collections] = useState<Collection[]>(SEED_COLLECTIONS);
  const [products, setProducts] = useState<Product[]>(SEED_PRODUCTS);
  const [customers, setCustomers] = useState<Customer[]>(SEED_CUSTOMERS);
  const [measurements, setMeasurements] = useState<BodyMeasurement[]>(SEED_MEASUREMENTS);
  const [orders, setOrders] = useState<BespokeOrder[]>(SEED_ORDERS);
  const [appointments, setAppointments] = useState<FittingAppointment[]>(SEED_APPOINTMENTS);
  const [looks] = useState<MediaLook[]>(SEED_LOOKS);
  const [settings, setSettings] = useState<StoreSettings>(SEED_SETTINGS);
  const [currency, setCurrencyState] = useState<CurrencyCode>(SEED_SETTINGS.defaultCurrency);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    const hydrate = () => {
      if (!active) return;
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<PersistedState>;
          if (Array.isArray(parsed.products) && parsed.products.length > 0) setProducts(parsed.products);
          if (Array.isArray(parsed.customers) && parsed.customers.length > 0) setCustomers(parsed.customers);
          if (Array.isArray(parsed.measurements)) setMeasurements(parsed.measurements);
          if (Array.isArray(parsed.orders)) setOrders(parsed.orders);
          if (Array.isArray(parsed.appointments)) setAppointments(parsed.appointments);
          if (parsed.settings) setSettings({ ...SEED_SETTINGS, ...parsed.settings });
          if (parsed.currency === 'TOMAN' || parsed.currency === 'AED') setCurrencyState(parsed.currency);
          if (Array.isArray(parsed.cart)) setCart(parsed.cart);
        }
      } catch {
        // Ignore storage read errors in restricted iframe environments
      }
      setHydrated(true);
    };
    const timer = window.setTimeout(hydrate, 0);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: PersistedState = {
        products,
        customers,
        measurements,
        orders,
        appointments,
        settings,
        currency,
        cart,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [hydrated, products, customers, measurements, orders, appointments, settings, currency, cart]);

  const notify = (text: string) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, text }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3600);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  };

  const setCurrency = (next: CurrencyCode) => {
    setCurrencyState(next);
  };

  const toggleCurrency = () => {
    setCurrencyState((prev) => (prev === 'TOMAN' ? 'AED' : 'TOMAN'));
  };

  const findOrCreateCustomer = (fullName: string, phone: string, city: string): Customer => {
    const normalizedPhone = phone.trim();
    const existing = customers.find(
      (c) => c.phone.replace(/\s+/g, '') === normalizedPhone.replace(/\s+/g, '') || c.fullName === fullName.trim()
    );
    if (existing) return existing;

    const created: Customer = {
      id: `cust-${Date.now()}`,
      fullName: fullName.trim(),
      phone: normalizedPhone,
      city: city.trim() || 'دبی',
      country: city.includes('تهران') || city.includes('شیراز') || city.includes('اصفهان') ? 'ایران' : 'امارات متحده عربی',
      tier: 'VIP',
      stylistNote: 'ثبت‌شده از طریق سامانه آنلاین مزون نفیسه نیک.',
      createdAt: '۱۴۰۴/۰۹/۰۲',
    };
    setCustomers((prev) => [created, ...prev]);
    return created;
  };

  const addToCart = (productId: string, size: string, color: string) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.productId === productId && i.size === size);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + 1 };
        return copy;
      }
      return [...prev, { productId, size, color, quantity: 1 }];
    });
    setCartOpen(true);
    notify('آیتم با موفقیت به سبد خرید مزون اضافه شد.');
  };

  const updateCartQty = (productId: string, size: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId: string, size: string) => {
    setCart((prev) => prev.filter((item) => !(item.productId === productId && item.size === size)));
  };

  const addOrder = (input: CreateOrderInput): BespokeOrder => {
    const customer = findOrCreateCustomer(input.customerName, input.customerPhone, input.customerCity);
    let measurementId: string | undefined;

    if (input.measurement) {
      const newMeasurement: BodyMeasurement = {
        id: `meas-${Date.now()}`,
        customerId: customer.id,
        label: `سایز سفارش ${input.garmentTitle}`,
        bustCm: input.measurement.bustCm,
        waistCm: input.measurement.waistCm,
        hipCm: input.measurement.hipCm,
        shoulderCm: input.measurement.shoulderCm,
        sleeveCm: input.measurement.sleeveCm,
        lengthCm: input.measurement.lengthCm,
        heightCm: input.measurement.heightCm,
        fitNote: input.measurement.fitNote,
        recordedAt: '۱۴۰۴/۰۹/۰۲',
      };
      setMeasurements((prev) => [newMeasurement, ...prev]);
      measurementId = newMeasurement.id;
    }

    const orderNum = 87 + orders.length;
    const created: BespokeOrder = {
      id: `ord-${Date.now()}`,
      orderCode: `NN-1404-0${orderNum}`,
      customerId: customer.id,
      measurementId,
      orderType: input.orderType,
      garmentTitle: input.garmentTitle,
      collectionName: input.collectionName,
      fabricChoice: input.fabricChoice,
      colorChoice: input.colorChoice,
      sizeLabel: input.sizeLabel,
      totalAed: input.totalAed,
      totalToman: Math.round(input.totalAed * settings.aedToTomanRate),
      status: 'SUBMITTED',
      dueDateFa: input.dueDateFa,
      atelierNote: input.atelierNote,
      createdAt: '۱۴۰۴/۰۹/۰۲',
    };

    setOrders((prev) => [created, ...prev]);
    notify(`سفارش ${created.orderCode} با موفقیت در کارگاه مزون ثبت شد.`);
    return created;
  };

  const checkoutCart = (customerName: string, customerPhone: string, customerCity: string): BespokeOrder | null => {
    if (cart.length === 0) return null;
    const totalAed = cart.reduce((acc, item) => {
      const product = products.find((p) => p.id === item.productId);
      return acc + (product ? product.priceAed * item.quantity : 0);
    }, 0);
    const firstProduct = products.find((p) => p.id === cart[0].productId);
    const garmentTitle =
      cart.length === 1 && firstProduct
        ? firstProduct.titleFa
        : `${firstProduct?.titleFa ?? 'سفارش کالکشن'} و ${cart.length - 1} آیتم دیگر`;

    const order = addOrder({
      customerName,
      customerPhone,
      customerCity,
      orderType: 'READY_TO_WEAR',
      garmentTitle,
      collectionName: 'سفارش آنلاین ویترین',
      fabricChoice: firstProduct?.fabric ?? 'پارچه اختصاصی مزون',
      colorChoice: cart[0].color,
      sizeLabel: cart.map((i) => `سایز ${i.size} (×${i.quantity})`).join(' · '),
      totalAed,
      dueDateFa: '۱۴۰۴/۰۹/۱۱',
      atelierNote: 'ثبت مستقیم از سبد خرید ویترین آنلاین نفیسه نیک.',
    });

    setCart([]);
    setCartOpen(false);
    return order;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((order) => (order.id === orderId ? { ...order, status } : order)));
    notify('مرحله دوخت سفارش با موفقیت به‌روزرسانی شد.');
  };

  const bookAppointment = (input: BookAppointmentInput): FittingAppointment => {
    const customer = findOrCreateCustomer(input.customerName, input.customerPhone, input.customerCity);
    const created: FittingAppointment = {
      id: `apt-${Date.now()}`,
      bookingCode: `VIP-${4045 + appointments.length}`,
      customerId: customer.id,
      type: input.type,
      dateFa: input.dateFa,
      timeSlot: input.timeSlot,
      branchLabel: input.type === 'DUBAI_IN_PERSON' ? settings.activeBranchLabel : 'مشاوره آنلاین ویدیویی',
      purpose: input.purpose,
      stylistName: 'نفیسه نیک',
      status: 'CONFIRMED',
      notes: input.notes,
      createdAt: '۱۴۰۴/۰۹/۰۲',
    };
    setAppointments((prev) => [created, ...prev]);
    notify(`نوبت ${created.bookingCode} با موفقیت رزرو و در تقویم مزون ثبت شد.`);
    return created;
  };

  const updateAppointmentStatus = (appointmentId: string, status: AppointmentStatus) => {
    setAppointments((prev) =>
      prev.map((apt) => (apt.id === appointmentId ? { ...apt, status } : apt))
    );
    notify('وضعیت نوبت پرو به‌روزرسانی شد.');
  };

  const saveMeasurements = (input: SaveMeasurementInput): BodyMeasurement => {
    const created: BodyMeasurement = {
      id: `meas-${Date.now()}`,
      customerId: input.customerId,
      label: input.label || 'به‌روزرسانی پرونده سایز',
      bustCm: input.bustCm,
      waistCm: input.waistCm,
      hipCm: input.hipCm,
      shoulderCm: input.shoulderCm,
      sleeveCm: input.sleeveCm,
      lengthCm: input.lengthCm,
      heightCm: input.heightCm,
      fitNote: input.fitNote,
      recordedAt: '۱۴۰۴/۰۹/۰۲',
    };
    setMeasurements((prev) => [created, ...prev]);
    notify('پرونده اندازه‌گیری مشتری در آرشیو VIP ذخیره شد.');
    return created;
  };

  const addCustomer = (input: AddCustomerInput): Customer => {
    const created: Customer = {
      id: `cust-${Date.now()}`,
      fullName: input.fullName.trim(),
      phone: input.phone.trim(),
      email: input.email?.trim(),
      city: input.city.trim(),
      country: input.country.trim(),
      tier: input.tier,
      stylistNote: input.stylistNote?.trim(),
      createdAt: '۱۴۰۴/۰۹/۰۲',
    };
    setCustomers((prev) => [created, ...prev]);
    notify(`مشتری جدید «${created.fullName}» به باشگاه مشتریان اضافه شد.`);
    return created;
  };

  const addProduct = (input: AddProductInput): Product => {
    const slug = `${input.titleEn.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-3)}`;
    const created: Product = {
      id: `prod-${Date.now()}`,
      sku: `NN-NEW-${products.length + 1}`,
      slug,
      titleFa: input.titleFa.trim(),
      titleEn: input.titleEn.trim() || 'Nafise Nik Atelier Piece',
      subtitleFa: input.subtitleFa.trim(),
      category: input.category,
      collectionId: input.collectionId,
      priceAed: input.priceAed,
      sizes: input.sizes.length > 0 ? input.sizes : ['36', '38', '40', 'دوخت شخصی'],
      colors: input.colors.length > 0 ? input.colors : ['عاجی گرم'],
      fabric: input.fabric.trim(),
      inStock: true,
      isBespoke: input.isBespoke,
      leadTimeDays: input.isBespoke ? 10 : 5,
      image: input.image || '/images/collection-vatan.jpg',
      description: input.description.trim(),
    };
    setProducts((prev) => [created, ...prev]);
    notify(`آیتم «${created.titleFa}» به ویترین فروشگاه اضافه شد.`);
    return created;
  };

  const updateSettings = (patch: Partial<StoreSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      if (patch.defaultCurrency) {
        setCurrencyState(patch.defaultCurrency);
      }
      return next;
    });
    notify('تنظیمات مزون و نرخ تبدیل ارز ذخیره و در کل سامانه اعمال شد.');
  };

  const getCustomerById = (id: string) => customers.find((c) => c.id === id);

  const getLatestMeasurement = (customerId: string) =>
    measurements.find((m) => m.customerId === customerId);

  const value = useMemo<MaisonContextValue>(
    () => ({
      collections,
      products,
      customers,
      measurements,
      orders,
      appointments,
      looks,
      settings,
      currency,
      cart,
      isCartOpen,
      toasts,
      setCurrency,
      toggleCurrency,
      setCartOpen,
      addToCart,
      updateCartQty,
      removeFromCart,
      checkoutCart,
      addOrder,
      updateOrderStatus,
      bookAppointment,
      updateAppointmentStatus,
      saveMeasurements,
      addCustomer,
      addProduct,
      updateSettings,
      getCustomerById,
      getLatestMeasurement,
      notify,
      dismissToast,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [collections, products, customers, measurements, orders, appointments, looks, settings, currency, cart, isCartOpen, toasts]
  );

  return <MaisonContext.Provider value={value}>{children}</MaisonContext.Provider>;
}

export function useMaison(): MaisonContextValue {
  const ctx = useContext(MaisonContext);
  if (!ctx) {
    throw new Error('useMaison must be used inside MaisonProvider');
  }
  return ctx;
}
