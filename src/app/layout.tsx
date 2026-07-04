import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AppShell } from '@/components/app-shell';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Sarji Trading Company | Agricultural Commodity Buying & Commission Agent',
  description: 'Sarji Trading Company at Nigam Mandi offers agricultural commodity purchase, commission agency, fair pricing, and fast payments for farmers and traders.',
  keywords: ['agricultural trading', 'commission agent', 'Nigam Mandi', 'farmers', 'market rates'],
  openGraph: {
    title: 'Sarji Trading Company',
    description: 'Trusted agricultural trading and commission services at Nigam Mandi.',
    type: 'website',
    url: 'https://sarjitrading.com',
    images: ['https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sarji Trading Company',
    description: 'Trusted agricultural trading and commission services at Nigam Mandi.',
    images: ['https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
