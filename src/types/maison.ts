export type ProductCategory =
  | 'READY_TO_WEAR'
  | 'BLAZER'
  | 'SUIT_SET'
  | 'EVENING_GOWN'
  | 'BRIDAL';

export type CustomerTier = 'STANDARD' | 'SPECIAL' | 'ROYAL';

export type OrderType = 'BESPOKE' | 'READY_TO_WEAR';

export type ProductionStage =
  | 'SUBMITTED'
  | 'PATTERN_CUTTING'
  | 'INITIAL_SEWING'
  | 'FIRST_FITTING'
  | 'BEADING'
  | 'QUALITY_CHECK'
  | 'READY_TO_DELIVER'
  | 'DELIVERED';

export type AppointmentType = 'IN_PERSON' | 'ONLINE_VIDEO';

export type AppointmentStatus = 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';

export type TransactionType = 'INCOME' | 'EXPENSE';

export type TransactionCategory =
  | 'SALES_DEPOSIT'
  | 'FABRIC_PURCHASE'
  | 'TAILOR_WAGE'
  | 'MAISON_OVERHEAD'
  | 'MARKETING_MEDIA'
  | 'OTHER';

export interface Collection {
  id: string;
  slug: string;
  titleFa: string;
  season: string;
  description: string;
  coverImage: string;
  featured: boolean;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  titleFa: string;
  subtitleFa: string;
  category: ProductCategory;
  collectionId: string;
  priceToman: number;
  sizes: string[];
  colors: string[];
  fabric: string;
  stockCount: number;
  inStock: boolean;
  isBespoke: boolean;
  featuredOnHome: boolean;
  leadTimeDays: number;
  image: string;
  description: string;
  stylingNote?: string;
}

export interface BodyMeasurement {
  id: string;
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
  recordedAt: string;
}

export interface Customer {
  id: string;
  fullName: string;
  phone: string;
  city: string;
  tier: CustomerTier;
  stylistNote?: string;
  createdAt: string;
}

export interface ProductionLog {
  id: string;
  stage: ProductionStage;
  author: string;
  note: string;
  dateFa: string;
}

export interface BespokeOrder {
  id: string;
  orderCode: string;
  customerId: string;
  measurementId?: string;
  orderType: OrderType;
  garmentTitle: string;
  collectionName: string;
  fabricChoice: string;
  colorChoice: string;
  sizeLabel: string;
  totalToman: number;
  paidToman: number;
  stage: ProductionStage;
  assigneeName: string;
  dueDateFa: string;
  atelierNote?: string;
  productionLogs: ProductionLog[];
  createdAt: string;
}

export interface FittingAppointment {
  id: string;
  bookingCode: string;
  customerId: string;
  type: AppointmentType;
  dateFa: string;
  timeSlot: string;
  purpose: string;
  stylistName: string;
  status: AppointmentStatus;
  notes?: string;
  createdAt: string;
}

export interface AccountingTransaction {
  id: string;
  voucherCode: string;
  type: TransactionType;
  category: TransactionCategory;
  title: string;
  amountToman: number;
  dateFa: string;
  paymentMethod: string;
  relatedRefCode?: string;
  note?: string;
}

export interface MaterialStock {
  id: string;
  code: string;
  name: string;
  category: string;
  color: string;
  unit: string;
  quantity: number;
  minThreshold: number;
  unitCostToman: number;
  supplierName: string;
  updatedAtFa: string;
}

export interface PurchaseInvoice {
  id: string;
  invoiceCode: string;
  materialId?: string;
  itemTitle: string;
  supplierName: string;
  quantity: number;
  unit: string;
  unitPriceToman: number;
  totalToman: number;
  dateFa: string;
  note?: string;
}

export interface MediaLook {
  id: string;
  slug: string;
  titleFa: string;
  subtitleFa: string;
  categoryLabel: string;
  durationLabel: string;
  stylistTip: string;
  coverImage: string;
  productIds: string[];
  publishedFa: string;
}

export interface BespokeOption {
  id: string;
  titleFa: string;
  collectionName: string;
  basePriceToman: number;
  leadTimeDays: number;
  active: boolean;
}

export interface HeroFeatureCard {
  id: string;
  label: string;
  value: string;
  meta: string;
}

export interface StorefrontConfig {
  heroKicker: string;
  heroTitle: string;
  heroDescription: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroBannerTitle: string;
  heroBannerSubtitle: string;
  featuredSubtitle: string;
  featuredTitle: string;
  craftKicker: string;
  craftTitle: string;
  craftDescription: string;
  featureCards: HeroFeatureCard[];
}

export interface StoreSettings {
  id: string;
  maisonName: string;
  taglineFa: string;
  addressFa: string;
  phoneFa: string;
  workingHoursFa: string;
  managerName: string;
  managerRole: string;
  tailorStaff: string[];
  activeStudioLabel: string;
}

export interface CartItem {
  productId: string;
  size: string;
  color: string;
  quantity: number;
}

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  READY_TO_WEAR: 'کالکشن وطن',
  BLAZER: 'کت تک',
  SUIT_SET: 'ست کت و شلوار',
  EVENING_GOWN: 'لباس شب',
  BRIDAL: 'لباس عروس سفارشی',
};

export const PRODUCTION_STAGE_LABELS: Record<ProductionStage, string> = {
  SUBMITTED: 'ثبت و طراحی',
  PATTERN_CUTTING: 'الگوکشی و برش',
  INITIAL_SEWING: 'دوخت اولیه',
  FIRST_FITTING: 'پرو اول',
  BEADING: 'سنگ‌دوزی و جزئیات',
  QUALITY_CHECK: 'اتو و کنترل کیفیت',
  READY_TO_DELIVER: 'آماده تحویل',
  DELIVERED: 'تحویل‌شده',
};

export const PRODUCTION_STAGE_SEQUENCE: ProductionStage[] = [
  'SUBMITTED',
  'PATTERN_CUTTING',
  'INITIAL_SEWING',
  'FIRST_FITTING',
  'BEADING',
  'QUALITY_CHECK',
  'READY_TO_DELIVER',
  'DELIVERED',
];

export const PRODUCTION_STAGE_PROGRESS: Record<ProductionStage, number> = {
  SUBMITTED: 10,
  PATTERN_CUTTING: 24,
  INITIAL_SEWING: 40,
  FIRST_FITTING: 56,
  BEADING: 74,
  QUALITY_CHECK: 86,
  READY_TO_DELIVER: 95,
  DELIVERED: 100,
};

export const CUSTOMER_TIER_LABELS: Record<CustomerTier, string> = {
  STANDARD: 'عضو مزون',
  SPECIAL: 'مشتری ویژه',
  ROYAL: 'مشتری طلایی',
};

export const APPOINTMENT_TYPE_LABELS: Record<AppointmentType, string> = {
  IN_PERSON: 'پرو حضوری در مزون',
  ONLINE_VIDEO: 'مشاوره ویدیویی آنلاین',
};

export const APPOINTMENT_STATUS_LABELS: Record<AppointmentStatus, string> = {
  PENDING: 'در انتظار تأیید',
  CONFIRMED: 'تأییدشده',
  COMPLETED: 'انجام‌شده',
  CANCELLED: 'لغوشده',
};

export const TRANSACTION_CATEGORY_LABELS: Record<TransactionCategory, string> = {
  SALES_DEPOSIT: 'فروش و بیعانه سفارش',
  FABRIC_PURCHASE: 'خرید پارچه و متریال',
  TAILOR_WAGE: 'دستمزد کارگاه و خیاطان',
  MAISON_OVERHEAD: 'هزینه‌های جاری مزون',
  MARKETING_MEDIA: 'عکاسی و تولید محتوا',
  OTHER: 'سایر موارد مالی',
};

export function toPersianDigits(value: string | number): string {
  const map: Record<string, string> = {
    '0': '۰',
    '1': '۱',
    '2': '۲',
    '3': '۳',
    '4': '۴',
    '5': '۵',
    '6': '۶',
    '7': '۷',
    '8': '۸',
    '9': '۹',
  };
  return String(value).replace(/[0-9]/g, (digit) => map[digit] ?? digit);
}

export function formatToman(amountToman: number): string {
  const formatted = Math.round(amountToman).toLocaleString('en-US');
  return `${toPersianDigits(formatted)} تومان`;
}

export function formatShortMillion(amountToman: number): string {
  const millions = amountToman / 1_000_000;
  if (Math.abs(millions) >= 1) {
    const rounded = Number.isInteger(millions) ? millions.toFixed(0) : millions.toFixed(1);
    return `${toPersianDigits(rounded)} میلیون تومان`;
  }
  return formatToman(amountToman);
}
