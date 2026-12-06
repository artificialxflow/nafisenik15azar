import type { Metadata } from 'next';
import './globals.css';
import { MaisonProvider } from '@/src/context/MaisonContext';
import { CartDrawer } from '@/components/CartDrawer';
import { ToastStack } from '@/components/ToastStack';

export const metadata: Metadata = {
  title: 'مزون و برند مد نفیسه نیک | Nafise Nik Maison Dubai',
  description:
    'پلتفرم جامع مزون و برند مد نفیسه نیک (دبی) — فروشگاه کالکشن‌های آماده، سفارش دوخت شخصی، رزرو پرو VIP و پنل مدیریت کارگاه دوخت.',
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  openGraph: {
    title: 'مزون و برند مد نفیسه نیک | Nafise Nik Maison Dubai',
    description:
      'کالکشن‌های آماده، سفارش دوخت انحصاری، رزرو پرو VIP در دبی و مدیریت آتلیه دوخت نفیسه نیک.',
    type: 'website',
    locale: 'fa_IR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'مزون و برند مد نفیسه نیک | Nafise Nik Maison Dubai',
    description:
      'کالکشن‌های آماده، سفارش دوخت انحصاری، رزرو پرو VIP در دبی و مدیریت آتلیه دوخت نفیسه نیک.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body suppressHydrationWarning className="min-h-screen bg-[#FAF8F5] text-[#18181B]">
        <MaisonProvider>
          {children}
          <CartDrawer />
          <ToastStack />
        </MaisonProvider>
      </body>
    </html>
  );
}
