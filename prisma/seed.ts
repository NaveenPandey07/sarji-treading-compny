import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const existingAdmin = await prisma.user.findUnique({ where: { email: 'admin@sarjitrading.com' } });

  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash('Admin@123', 10);
    await prisma.user.create({
      data: {
        name: 'Admin User',
        email: 'admin@sarjitrading.com',
        password: passwordHash,
        role: 'ADMIN',
      },
    });
  }

  const productCount = await prisma.product.count();
  if (productCount === 0) {
    await prisma.product.createMany({
      data: [
        {
          productName: 'Potato (Aalu)',
          image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80',
          description: 'Fresh potatoes sourced directly from local farmers.',
          todayPrice: 24.5,
          unit: 'Quintal',
          status: 'Active',
        },
        {
          productName: 'Maize (Makka)',
          image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80',
          description: 'Premium maize ideal for grain traders and feed mills.',
          todayPrice: 19.4,
          unit: 'Quintal',
          status: 'Active',
        },
        {
          productName: 'Groundnut (Moongfali)',
          image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80',
          description: 'High-quality groundnuts with strong market demand.',
          todayPrice: 58.2,
          unit: 'Quintal',
          status: 'Active',
        },
        {
          productName: 'Paddy (Dhan)',
          image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80',
          description: 'Clean paddy procured at fair market price.',
          todayPrice: 21.8,
          unit: 'Quintal',
          status: 'Active',
        },
      ],
    });
  }

  const ratesCount = await prisma.dailyMarketRate.count();
  if (ratesCount === 0) {
    await prisma.dailyMarketRate.createMany({
      data: [
        { commodity: 'Potato (Aalu)', rate: 24.5 },
        { commodity: 'Maize (Makka)', rate: 19.4 },
        { commodity: 'Groundnut (Moongfali)', rate: 58.2 },
        { commodity: 'Paddy (Dhan)', rate: 21.8 },
      ],
    });
  }

  const galleryCount = await prisma.galleryItem.count();
  if (galleryCount === 0) {
    await prisma.galleryItem.createMany({
      data: [
        { image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80', title: 'Farmer transaction at mandi' },
        { image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80', title: 'Commodity inspection' },
        { image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80', title: 'Market activity' },
      ],
    });
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
