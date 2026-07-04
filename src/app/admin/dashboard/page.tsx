import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { DashboardClient } from '@/components/admin/dashboard-client';

export default async function AdminDashboardPage() {
  const session = await auth();

  if (!session?.user || session.user.role !== 'ADMIN') {
    redirect('/admin/login');
  }

  const [products, rates, gallery, messages, entries] = await Promise.all([
    prisma.product.count(),
    prisma.dailyMarketRate.count(),
    prisma.galleryItem.count(),
    prisma.contactMessage.count(),
    prisma.purchaseEntry.count(),
  ]);

  return (
    <div className="space-y-8 py-8">
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-700">Admin Dashboard</p>
        <h1 className="text-3xl font-semibold sm:text-4xl">Manage products, rates, gallery and farmer entries.</h1>
        <p className="max-w-3xl text-zinc-600 dark:text-zinc-400">A secure operations hub for Sarji Trading Company. Update your listings, track market rates and respond to inquiries quickly.</p>
      </div>
      <DashboardClient initialCounts={{ products, rates, gallery, messages, entries }} />
    </div>
  );
}
