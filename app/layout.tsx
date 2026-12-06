import type { Metadata } from 'next';
import { MaisonProvider } from '@/src/context/MaisonContext';
import { ToastStack } from '@/components/ToastStack';
import './globals.css';

export const metadata: Metadata = {
  title: 'مزون نفیسه نیک | طراحی، دوخت سفارشی و مدیریت خانه مد',
  description:
    'مزون و خانه مد نفیسه نیک؛ مجموعه اختصاصی کالکشن‌های آماده، سفارش دوخت شخصی، رزرو پرو و مشاوره استایل همراه با سامانه یکپارچه مدیریت مزون.',
  openGraph: {
    title: 'مزون نفیسه نیک | طراحی، دوخت سفارشی و مدیریت خانه مد',
    description:
      'کالکشن‌های اختصاصی آماده، دوخت شخصی، مجله استایل و سامانه جامع مدیریت فروش، کارگاه دوخت و حسابداری مزون نفیسه نیک.',
    type: 'website',
    locale: 'fa_IR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'مزون نفیسه نیک | طراحی، دوخت سفارشی و مدیریت خانه مد',
    description: 'مزون و خانه مد نفیسه نیک؛ با من چون ملکه بدرخش.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="antialiased selection:bg-[#DFB699]/40 selection:text-[#231D1F]" suppressHydrationWarning>
        <MaisonProvider>
          {children}
          <ToastStack />
        </MaisonProvider>
      </body>
    </html>
  );
}
