import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const rates = await prisma.dailyMarketRate.findMany({ orderBy: { createdAt: 'desc' } });
  return NextResponse.json(rates);
}

export async function POST(request: Request) {
  const body = await request.json();
  const rate = await prisma.dailyMarketRate.create({
    data: {
      commodity: body.commodity,
      rate: Number(body.rate),
      date: new Date(body.date ?? Date.now()),
    },
  });

  return NextResponse.json(rate, { status: 201 });
}
