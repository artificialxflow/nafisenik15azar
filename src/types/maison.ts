export type ProductCategory =
  | 'READY_TO_WEAR'
  | 'BLAZER'
  | 'SUIT_SET'
  | 'EVENING_GOWN'
  | 'BRIDAL';

export type CustomerTier = 'STANDARD' | 'VIP' | 'ROYAL';

export type OrderType = 'BESPOKE' | 'READY_TO_WEAR';

export type OrderStatus =
  | 'SUBMITTED'
  | 'CUTTING'
  | 'FIRST_FITTING'
  | 'BEADING'
  | 'READY_TO_SHIP'
  | 'DELIVERED';

export type AppointmentType = 'DUBAI_IN_PERSON' | 'ONLINE_VIDEO';

export type AppointmentStatus = 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';

export type CurrencyCode = 'TOMAN' | 'AED';

export interface Collection {
  id: string;
  slug: string;
  titleFa: string;
  titleEn: string;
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
  titleEn: string;
  subtitleFa: string;
  category: ProductCategory;
  collectionId: string;
  priceAed: number;
  sizes: string[];
  colors: string[];
  fabric: string;
  inStock: boolean;
  isBespoke: boolean;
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
  email?: string;
  city: string;
  country: string;
  tier: CustomerTier;
  stylistNote?: string;
  createdAt: string;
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
  totalAed: number;
  totalToman: number;
  status: OrderStatus;
  dueDateFa: string;
  atelierNote?: string;
  createdAt: string;
}

export interface FittingAppointment {
  id: string;
  bookingCode: string;
  customerId: string;
  type: AppointmentType;
  dateFa: string;
  timeSlot: string;
  branchLabel: string;
  purpose: string;
  stylistName: string;
  status: AppointmentStatus;
  notes?: string;
  createdAt: string;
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

export interface StoreSettings {
  id: string;
  aedToTomanRate: number;
  defaultCurrency: CurrencyCode;
  dubaiAddressFa: string;
  dubaiPhone: string;
  workingHoursFa: string;
  activeBranchLabel: string;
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

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  SUBMITTED: 'ثبت سفارش',
  CUTTING: 'برش و الگو',
  FIRST_FITTING: 'پرو اول',
  BEADING: 'سنگ‌دوزی و جزئیات',
  READY_TO_SHIP: 'آماده ارسال',
  DELIVERED: 'تحویل‌شده',
};

export const ORDER_STAGE_SEQUENCE: OrderStatus[] = [
  'SUBMITTED',
  'CUTTING',
  'FIRST_FITTING',
  'BEADING',
  'READY_TO_SHIP',
  'DELIVERED',
];

export const ORDER_STATUS_PROGRESS: Record<OrderStatus, number> = {
  SUBMITTED: 15,
  CUTTING: 35,
  FIRST_FITTING: 55,
  BEADING: 78,
  READY_TO_SHIP: 92,
  DELIVERED: 100,
};

export const CUSTOMER_TIER_LABELS: Record<CustomerTier, string> = {
  STANDARD: 'عضو مزون',
  VIP: 'مشتری VIP',
  ROYAL: 'مشتری رویال',
};

export const APPOINTMENT_TYPE_LABELS: Record<AppointmentType, string> = {
  DUBAI_IN_PERSON: 'پرو حضوری مزون دبی',
  ONLINE_VIDEO: 'مشاوره ویدیویی آنلاین',
};

export const APPOINTMENT_STATUS_LABELS: Record<AppointmentStatus, string> = {
  PENDING: 'در انتظار تأیید',
  CONFIRMED: 'تأییدشده',
  COMPLETED: 'انجام‌شده',
  CANCELLED: 'لغوشده',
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

export function formatAed(amountAed: number): string {
  const formatted = Math.round(amountAed).toLocaleString('en-US');
  return `${toPersianDigits(formatted)} درهم`;
}

export function formatAedCode(amountAed: number): string {
  return `AED ${Math.round(amountAed).toLocaleString('en-US')}`;
}
