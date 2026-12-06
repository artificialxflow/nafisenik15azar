'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  SEED_APPOINTMENTS,
  SEED_BESPOKE_FABRICS,
  SEED_BESPOKE_OPTIONS,
  SEED_COLLECTIONS,
  SEED_CUSTOMERS,
  SEED_LOOKS,
  SEED_MATERIALS,
  SEED_MEASUREMENTS,
  SEED_ORDERS,
  SEED_PRODUCTS,
  SEED_PURCHASES,
  SEED_SETTINGS,
  SEED_STOREFRONT_CONFIG,
  SEED_TRANSACTIONS,
} from '@/src/data/seed';
import {
  PRODUCTION_STAGE_LABELS,
  toPersianDigits,
  type AccountingTransaction,
  type AppointmentStatus,
  type AppointmentType,
  type BespokeOption,
  type BespokeOrder,
  type BodyMeasurement,
  type CartItem,
  type Collection,
  type Customer,
  type CustomerTier,
  type FittingAppointment,
  type MaterialStock,
  type MediaLook,
  type OrderType,
  type Product,
  type ProductCategory,
  type ProductionStage,
  type PurchaseInvoice,
  type StoreSettings,
  type StorefrontConfig,
  type TransactionCategory,
  type TransactionType,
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
  totalToman: number;
  paidToman?: number;
  assigneeName?: string;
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
  stylistName?: string;
  notes?: string;
}

interface AddProductInput {
  titleFa: string;
  subtitleFa: string;
  category: ProductCategory;
  collectionId: string;
  priceToman: number;
  fabric: string;
  colors: string[];
  sizes: string[];
  stockCount?: number;
  image: string;
  description: string;
  isBespoke: boolean;
  featuredOnHome?: boolean;
}

interface AddCustomerInput {
  fullName: string;
  phone: string;
  city: string;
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

interface AddTransactionInput {
  type: TransactionType;
  category: TransactionCategory;
  title: string;
  amountToman: number;
  dateFa: string;
  paymentMethod: string;
  relatedRefCode?: string;
  note?: string;
}

interface AddPurchaseInput {
  materialId?: string;
  itemTitle: string;
  supplierName: string;
  quantity: number;
  unit: string;
  unitPriceToman: number;
  dateFa: string;
  categoryForNewMaterial?: string;
  colorForNewMaterial?: string;
  note?: string;
}

interface AddLookInput {
  titleFa: string;
  subtitleFa: string;
  categoryLabel: string;
  durationLabel: string;
  stylistTip: string;
  coverImage: string;
  productIds: string[];
}

interface AddBespokeOptionInput {
  titleFa: string;
  collectionName: string;
  basePriceToman: number;
  leadTimeDays: number;
}

interface MaisonContextValue {
  collections: Collection[];
  products: Product[];
  customers: Customer[];
  measurements: BodyMeasurement[];
  orders: BespokeOrder[];
  appointments: FittingAppointment[];
  looks: MediaLook[];
  transactions: AccountingTransaction[];
  materials: MaterialStock[];
  purchases: PurchaseInvoice[];
  bespokeOptions: BespokeOption[];
  bespokeFabrics: string[];
  storefrontConfig: StorefrontConfig;
  settings: StoreSettings;
  cart: CartItem[];
  isCartOpen: boolean;
  toasts: ToastMessage[];
  adminSearch: string;
  setAdminSearch: (query: string) => void;
  setCartOpen: (open: boolean) => void;
  addToCart: (productId: string, size: string, color: string) => void;
  updateCartQty: (productId: string, size: string, delta: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  checkoutCart: (customerName: string, customerPhone: string, customerCity: string) => BespokeOrder | null;
  addOrder: (input: CreateOrderInput) => BespokeOrder;
  updateOrderStage: (orderId: string, stage: ProductionStage, logNote?: string) => void;
  updateOrderAssignee: (orderId: string, assigneeName: string) => void;
  addProductionLog: (orderId: string, author: string, note: string) => void;
  recordOrderPayment: (orderId: string, amountToman: number, paymentMethod: string, note?: string) => void;
  bookAppointment: (input: BookAppointmentInput) => FittingAppointment;
  updateAppointmentStatus: (appointmentId: string, status: AppointmentStatus) => void;
  saveMeasurements: (input: SaveMeasurementInput) => BodyMeasurement;
  addCustomer: (input: AddCustomerInput) => Customer;
  addProduct: (input: AddProductInput) => Product;
  updateProduct: (productId: string, patch: Partial<Product>) => void;
  deleteProduct: (productId: string) => void;
  addLook: (input: AddLookInput) => MediaLook;
  deleteLook: (lookId: string) => void;
  addBespokeOption: (input: AddBespokeOptionInput) => void;
  deleteBespokeOption: (optionId: string) => void;
  addBespokeFabric: (fabricName: string) => void;
  removeBespokeFabric: (fabricName: string) => void;
  addTransaction: (input: AddTransactionInput) => AccountingTransaction;
  deleteTransaction: (transactionId: string) => void;
  addPurchase: (input: AddPurchaseInput) => PurchaseInvoice;
  adjustMaterialStock: (materialId: string, delta: number) => void;
  updateStorefrontConfig: (patch: Partial<StorefrontConfig>) => void;
  updateSettings: (patch: Partial<StoreSettings>) => void;
  getCustomerById: (id: string) => Customer | undefined;
  getLatestMeasurement: (customerId: string) => BodyMeasurement | undefined;
  notify: (text: string) => void;
  dismissToast: (id: string) => void;
}

const STORAGE_KEY = 'nafisenik_maison_erp_fa_v2';

interface PersistedState {
  products: Product[];
  customers: Customer[];
  measurements: BodyMeasurement[];
  orders: BespokeOrder[];
  appointments: FittingAppointment[];
  looks: MediaLook[];
  transactions: AccountingTransaction[];
  materials: MaterialStock[];
  purchases: PurchaseInvoice[];
  bespokeOptions: BespokeOption[];
  bespokeFabrics: string[];
  storefrontConfig: StorefrontConfig;
  settings: StoreSettings;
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
  const [looks, setLooks] = useState<MediaLook[]>(SEED_LOOKS);
  const [transactions, setTransactions] = useState<AccountingTransaction[]>(SEED_TRANSACTIONS);
  const [materials, setMaterials] = useState<MaterialStock[]>(SEED_MATERIALS);
  const [purchases, setPurchases] = useState<PurchaseInvoice[]>(SEED_PURCHASES);
  const [bespokeOptions, setBespokeOptions] = useState<BespokeOption[]>(SEED_BESPOKE_OPTIONS);
  const [bespokeFabrics, setBespokeFabrics] = useState<string[]>(SEED_BESPOKE_FABRICS);
  const [storefrontConfig, setStorefrontConfig] = useState<StorefrontConfig>(SEED_STOREFRONT_CONFIG);
  const [settings, setSettings] = useState<StoreSettings>(SEED_SETTINGS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [adminSearch, setAdminSearch] = useState('');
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
          if (Array.isArray(parsed.looks) && parsed.looks.length > 0) setLooks(parsed.looks);
          if (Array.isArray(parsed.transactions)) setTransactions(parsed.transactions);
          if (Array.isArray(parsed.materials)) setMaterials(parsed.materials);
          if (Array.isArray(parsed.purchases)) setPurchases(parsed.purchases);
          if (Array.isArray(parsed.bespokeOptions) && parsed.bespokeOptions.length > 0) setBespokeOptions(parsed.bespokeOptions);
          if (Array.isArray(parsed.bespokeFabrics) && parsed.bespokeFabrics.length > 0) setBespokeFabrics(parsed.bespokeFabrics);
          if (parsed.storefrontConfig) setStorefrontConfig({ ...SEED_STOREFRONT_CONFIG, ...parsed.storefrontConfig });
          if (parsed.settings) setSettings({ ...SEED_SETTINGS, ...parsed.settings });
          if (Array.isArray(parsed.cart)) setCart(parsed.cart);
        }
      } catch {
        // Ignore storage read errors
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
        looks,
        transactions,
        materials,
        purchases,
        bespokeOptions,
        bespokeFabrics,
        storefrontConfig,
        settings,
        cart,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [
    hydrated,
    products,
    customers,
    measurements,
    orders,
    appointments,
    looks,
    transactions,
    materials,
    purchases,
    bespokeOptions,
    bespokeFabrics,
    storefrontConfig,
    settings,
    cart,
  ]);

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
      city: city.trim() || 'تهران',
      tier: 'SPECIAL',
      stylistNote: 'ثبت‌شده از طریق سامانه مزون نفیسه نیک.',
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

  const addTransaction = (input: AddTransactionInput): AccountingTransaction => {
    const num = 910 + transactions.length;
    const created: AccountingTransaction = {
      id: `trn-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      voucherCode: `سند-${toPersianDigits(num)}`,
      type: input.type,
      category: input.category,
      title: input.title.trim(),
      amountToman: Math.round(input.amountToman),
      dateFa: input.dateFa || '۱۴۰۴/۰۹/۰۲',
      paymentMethod: input.paymentMethod || 'کارت به کارت',
      relatedRefCode: input.relatedRefCode,
      note: input.note?.trim(),
    };
    setTransactions((prev) => [created, ...prev]);
    return created;
  };

  const deleteTransaction = (transactionId: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== transactionId));
    notify('سند مالی انتخاب‌شده حذف شد.');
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
    const orderCode = `ن‌ن-۱۴۰۴-۰${toPersianDigits(orderNum)}`;
    const paidToman = Math.min(Math.max(0, input.paidToman ?? 0), input.totalToman);

    const created: BespokeOrder = {
      id: `ord-${Date.now()}`,
      orderCode,
      customerId: customer.id,
      measurementId,
      orderType: input.orderType,
      garmentTitle: input.garmentTitle,
      collectionName: input.collectionName,
      fabricChoice: input.fabricChoice,
      colorChoice: input.colorChoice,
      sizeLabel: input.sizeLabel,
      totalToman: Math.round(input.totalToman),
      paidToman: Math.round(paidToman),
      stage: 'SUBMITTED',
      assigneeName: input.assigneeName || settings.tailorStaff[0] || 'سحر مرادی',
      dueDateFa: input.dueDateFa,
      atelierNote: input.atelierNote,
      productionLogs: [
        {
          id: `log-${Date.now()}`,
          stage: 'SUBMITTED',
          author: settings.managerName,
          note: 'سفارش جدید ثبت و به صف کارگاه دوخت ارجاع شد.',
          dateFa: '۱۴۰۴/۰۹/۰۲',
        },
      ],
      createdAt: '۱۴۰۴/۰۹/۰۲',
    };

    setOrders((prev) => [created, ...prev]);

    if (paidToman > 0) {
      addTransaction({
        type: 'INCOME',
        category: 'SALES_DEPOSIT',
        title: `بیعانه / پرداخت سفارش ${created.garmentTitle} (${customer.fullName})`,
        amountToman: paidToman,
        dateFa: '۱۴۰۴/۰۹/۰۲',
        paymentMethod: 'انتقال شبا / کارت‌خوان',
        relatedRefCode: orderCode,
      });
    }

    notify(`سفارش ${created.orderCode} با موفقیت ثبت و به کارگاه ارسال شد.`);
    return created;
  };

  const checkoutCart = (customerName: string, customerPhone: string, customerCity: string): BespokeOrder | null => {
    if (cart.length === 0) return null;
    const totalToman = cart.reduce((acc, item) => {
      const product = products.find((p) => p.id === item.productId);
      return acc + (product ? product.priceToman * item.quantity : 0);
    }, 0);
    const firstProduct = products.find((p) => p.id === cart[0].productId);
    const garmentTitle =
      cart.length === 1 && firstProduct
        ? firstProduct.titleFa
        : `${firstProduct?.titleFa ?? 'سفارش کالکشن'} و ${toPersianDigits(cart.length - 1)} آیتم دیگر`;

    const order = addOrder({
      customerName,
      customerPhone,
      customerCity,
      orderType: 'READY_TO_WEAR',
      garmentTitle,
      collectionName: 'سفارش آنلاین ویترین',
      fabricChoice: firstProduct?.fabric ?? 'پارچه اختصاصی مزون',
      colorChoice: cart[0].color,
      sizeLabel: cart.map((i) => `سایز ${i.size} (${toPersianDigits(i.quantity)} عدد)`).join(' · '),
      totalToman,
      paidToman: Math.round(totalToman * 0.5),
      dueDateFa: '۱۴۰۴/۰۹/۱۱',
      atelierNote: 'ثبت مستقیم از سبد خرید ویترین آنلاین با بیعانه ۵۰ درصد.',
    });

    setCart([]);
    setCartOpen(false);
    return order;
  };

  const updateOrderStage = (orderId: string, stage: ProductionStage, logNote?: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        const newLog = {
          id: `log-${Date.now()}`,
          stage,
          author: settings.managerName,
          note: logNote || `انتقال سفارش به مرحله «${PRODUCTION_STAGE_LABELS[stage]}»`,
          dateFa: '۱۴۰۴/۰۹/۰۲',
        };
        return {
          ...order,
          stage,
          productionLogs: [newLog, ...order.productionLogs],
        };
      })
    );
    notify(`وضعیت تولید سفارش به «${PRODUCTION_STAGE_LABELS[stage]}» تغییر یافت.`);
  };

  const updateOrderAssignee = (orderId: string, assigneeName: string) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === orderId ? { ...order, assigneeName } : order))
    );
    notify('مسئول دوخت سفارش به‌روزرسانی شد.');
  };

  const addProductionLog = (orderId: string, author: string, note: string) => {
    if (!note.trim()) return;
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        return {
          ...order,
          productionLogs: [
            {
              id: `log-${Date.now()}`,
              stage: order.stage,
              author: author.trim() || settings.managerName,
              note: note.trim(),
              dateFa: '۱۴۰۴/۰۹/۰۲',
            },
            ...order.productionLogs,
          ],
        };
      })
    );
    notify('گزارش جدید کارگاه دوخت ثبت شد.');
  };

  const recordOrderPayment = (
    orderId: string,
    amountToman: number,
    paymentMethod: string,
    note?: string
  ) => {
    if (amountToman <= 0) return;
    const targetOrder = orders.find((o) => o.id === orderId);
    if (!targetOrder) return;
    const customer = customers.find((c) => c.id === targetOrder.customerId);

    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? { ...order, paidToman: Math.min(order.totalToman, order.paidToman + Math.round(amountToman)) }
          : order
      )
    );

    addTransaction({
      type: 'INCOME',
      category: 'SALES_DEPOSIT',
      title: `دریافت وجه سفارش ${targetOrder.garmentTitle} (${customer?.fullName ?? 'مشتری'})`,
      amountToman,
      dateFa: '۱۴۰۴/۰۹/۰۲',
      paymentMethod,
      relatedRefCode: targetOrder.orderCode,
      note,
    });

    notify('پرداخت سفارش ثبت و به‌صورت خودکار در دفتر حسابداری درج شد.');
  };

  const bookAppointment = (input: BookAppointmentInput): FittingAppointment => {
    const customer = findOrCreateCustomer(input.customerName, input.customerPhone, input.customerCity);
    const created: FittingAppointment = {
      id: `apt-${Date.now()}`,
      bookingCode: `نوبت-${toPersianDigits(4045 + appointments.length)}`,
      customerId: customer.id,
      type: input.type,
      dateFa: input.dateFa,
      timeSlot: input.timeSlot,
      purpose: input.purpose,
      stylistName: input.stylistName || settings.managerName,
      status: 'CONFIRMED',
      notes: input.notes,
      createdAt: '۱۴۰۴/۰۹/۰۲',
    };
    setAppointments((prev) => [created, ...prev]);
    notify(`نوبت ${created.bookingCode} با موفقیت در تقویم مزون ثبت شد.`);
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
    notify('پرونده اندازه‌گیری مشتری ذخیره شد.');
    return created;
  };

  const addCustomer = (input: AddCustomerInput): Customer => {
    const created: Customer = {
      id: `cust-${Date.now()}`,
      fullName: input.fullName.trim(),
      phone: input.phone.trim(),
      city: input.city.trim() || 'تهران',
      tier: input.tier,
      stylistNote: input.stylistNote?.trim(),
      createdAt: '۱۴۰۴/۰۹/۰۲',
    };
    setCustomers((prev) => [created, ...prev]);
    notify(`مشتری جدید «${created.fullName}» به باشگاه مشتریان اضافه شد.`);
    return created;
  };

  const addProduct = (input: AddProductInput): Product => {
    const created: Product = {
      id: `prod-${Date.now()}`,
      sku: `اثر-${toPersianDigits(products.length + 10)}`,
      slug: `piece-${Date.now()}`,
      titleFa: input.titleFa.trim(),
      subtitleFa: input.subtitleFa.trim(),
      category: input.category,
      collectionId: input.collectionId,
      priceToman: Math.round(input.priceToman),
      sizes: input.sizes.length > 0 ? input.sizes : ['۳۶', '۳۸', '۴۰', '۴۲', 'دوخت شخصی'],
      colors: input.colors.length > 0 ? input.colors : ['عاجی گرم', 'رزگلد شامپاینی'],
      fabric: input.fabric.trim(),
      stockCount: input.stockCount ?? 5,
      inStock: (input.stockCount ?? 5) > 0,
      isBespoke: input.isBespoke,
      featuredOnHome: input.featuredOnHome ?? true,
      leadTimeDays: input.isBespoke ? 10 : 5,
      image: input.image || '/images/collection-vatan.jpg',
      description: input.description.trim(),
    };
    setProducts((prev) => [created, ...prev]);
    notify(`آیتم «${created.titleFa}» به ویترین فروشگاه اضافه شد.`);
    return created;
  };

  const updateProduct = (productId: string, patch: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, ...patch } : item))
    );
    notify('اطلاعات محصول در ویترین به‌روزرسانی شد.');
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((item) => item.id !== productId));
    notify('محصول انتخاب‌شده از فروشگاه حذف شد.');
  };

  const addLook = (input: AddLookInput): MediaLook => {
    const created: MediaLook = {
      id: `look-${Date.now()}`,
      slug: `look-${Date.now()}`,
      titleFa: input.titleFa.trim(),
      subtitleFa: input.subtitleFa.trim(),
      categoryLabel: input.categoryLabel.trim() || 'مجله استایل',
      durationLabel: input.durationLabel.trim() || '۰۲:۰۰ ویدیو استایلینگ',
      stylistTip: input.stylistTip.trim(),
      coverImage: input.coverImage || '/images/hero-vatan-campaign.jpg',
      productIds: input.productIds,
      publishedFa: 'آذر ۱۴۰۴',
    };
    setLooks((prev) => [created, ...prev]);
    notify('استایل جدید در مجله استایل منتشر شد.');
    return created;
  };

  const deleteLook = (lookId: string) => {
    setLooks((prev) => prev.filter((l) => l.id !== lookId));
    notify('آیتم انتخاب‌شده از مجله استایل حذف شد.');
  };

  const addBespokeOption = (input: AddBespokeOptionInput) => {
    const created: BespokeOption = {
      id: `bsp-${Date.now()}`,
      titleFa: input.titleFa.trim(),
      collectionName: input.collectionName.trim() || 'دوخت سفارشی مزون',
      basePriceToman: Math.round(input.basePriceToman),
      leadTimeDays: input.leadTimeDays || 12,
      active: true,
    };
    setBespokeOptions((prev) => [...prev, created]);
    notify('مدل جدید به صفحه «سایزتو بگیر» اضافه شد.');
  };

  const deleteBespokeOption = (optionId: string) => {
    setBespokeOptions((prev) => prev.filter((o) => o.id !== optionId));
    notify('مدل از لیست دوخت شخصی حذف شد.');
  };

  const addBespokeFabric = (fabricName: string) => {
    const clean = fabricName.trim();
    if (!clean || bespokeFabrics.includes(clean)) return;
    setBespokeFabrics((prev) => [...prev, clean]);
    notify('پارچه جدید به گزینه‌های دوخت شخصی اضافه شد.');
  };

  const removeBespokeFabric = (fabricName: string) => {
    setBespokeFabrics((prev) => prev.filter((f) => f !== fabricName));
    notify('پارچه از لیست حذف شد.');
  };

  const addPurchase = (input: AddPurchaseInput): PurchaseInvoice => {
    const totalToman = Math.round(input.quantity * input.unitPriceToman);
    const invCode = `خرید-${toPersianDigits(404 + purchases.length)}`;
    const created: PurchaseInvoice = {
      id: `pur-${Date.now()}`,
      invoiceCode: invCode,
      materialId: input.materialId,
      itemTitle: input.itemTitle.trim(),
      supplierName: input.supplierName.trim(),
      quantity: input.quantity,
      unit: input.unit || 'متر',
      unitPriceToman: Math.round(input.unitPriceToman),
      totalToman,
      dateFa: input.dateFa || '۱۴۰۴/۰۹/۰۲',
      note: input.note?.trim(),
    };
    setPurchases((prev) => [created, ...prev]);

    // Sync stock inventory
    if (input.materialId) {
      setMaterials((prev) =>
        prev.map((m) =>
          m.id === input.materialId
            ? {
                ...m,
                quantity: Number((m.quantity + input.quantity).toFixed(1)),
                unitCostToman: Math.round(input.unitPriceToman),
                updatedAtFa: created.dateFa,
              }
            : m
        )
      );
    } else {
      const newMat: MaterialStock = {
        id: `mat-${Date.now()}`,
        code: `پارچه-${toPersianDigits(106 + materials.length)}`,
        name: input.itemTitle.trim(),
        category: input.categoryForNewMaterial || 'پارچه و متریال',
        color: input.colorForNewMaterial || 'شامپاینی',
        unit: input.unit || 'متر',
        quantity: input.quantity,
        minThreshold: 8,
        unitCostToman: Math.round(input.unitPriceToman),
        supplierName: input.supplierName.trim(),
        updatedAtFa: created.dateFa,
      };
      setMaterials((prev) => [newMat, ...prev]);
    }

    // Auto-record expense in accounting
    addTransaction({
      type: 'EXPENSE',
      category: 'FABRIC_PURCHASE',
      title: `فاکتور خرید ${created.itemTitle} (${created.supplierName})`,
      amountToman: totalToman,
      dateFa: created.dateFa,
      paymentMethod: 'انتقال شبا',
      relatedRefCode: invCode,
      note: input.note,
    });

    notify(`فاکتور ${invCode} ثبت شد و موجودی انبار و دفتر حسابداری به‌روزرسانی گردید.`);
    return created;
  };

  const adjustMaterialStock = (materialId: string, delta: number) => {
    setMaterials((prev) =>
      prev.map((m) =>
        m.id === materialId
          ? {
              ...m,
              quantity: Math.max(0, Number((m.quantity + delta).toFixed(1))),
              updatedAtFa: '۱۴۰۴/۰۹/۰۲',
            }
          : m
      )
    );
    notify('موجودی انبار پارچه و متریال به‌روزرسانی شد.');
  };

  const updateStorefrontConfig = (patch: Partial<StorefrontConfig>) => {
    setStorefrontConfig((prev) => ({ ...prev, ...patch }));
    notify('تغییرات صفحه اصلی ذخیره و بلافاصله در ویترین سایت اعمال شد.');
  };

  const updateSettings = (patch: Partial<StoreSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
    notify('تنظیمات مزون با موفقیت ذخیره شد.');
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
      transactions,
      materials,
      purchases,
      bespokeOptions,
      bespokeFabrics,
      storefrontConfig,
      settings,
      cart,
      isCartOpen,
      toasts,
      adminSearch,
      setAdminSearch,
      setCartOpen,
      addToCart,
      updateCartQty,
      removeFromCart,
      checkoutCart,
      addOrder,
      updateOrderStage,
      updateOrderAssignee,
      addProductionLog,
      recordOrderPayment,
      bookAppointment,
      updateAppointmentStatus,
      saveMeasurements,
      addCustomer,
      addProduct,
      updateProduct,
      deleteProduct,
      addLook,
      deleteLook,
      addBespokeOption,
      deleteBespokeOption,
      addBespokeFabric,
      removeBespokeFabric,
      addTransaction,
      deleteTransaction,
      addPurchase,
      adjustMaterialStock,
      updateStorefrontConfig,
      updateSettings,
      getCustomerById,
      getLatestMeasurement,
      notify,
      dismissToast,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      collections,
      products,
      customers,
      measurements,
      orders,
      appointments,
      looks,
      transactions,
      materials,
      purchases,
      bespokeOptions,
      bespokeFabrics,
      storefrontConfig,
      settings,
      cart,
      isCartOpen,
      toasts,
      adminSearch,
    ]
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
