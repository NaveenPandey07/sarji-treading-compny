import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const entries = await prisma.purchaseEntry.findMany({ orderBy: { date: 'desc' } });
  return NextResponse.json(entries);
}

export async function POST(request: Request) {
  const body = await request.json();
  const entry = await prisma.purchaseEntry.create({
    data: {
      farmerName: body.farmerName,
      mobile: body.mobile,
      village: body.village,
      commodity: body.commodity,
      quantity: Number(body.quantity),
      rate: Number(body.rate),
      total: Number(body.total),
      date: new Date(body.date ?? Date.now()),
    },
  });

  return NextResponse.json(entry, { status: 201 });
}
