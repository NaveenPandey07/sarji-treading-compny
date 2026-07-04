import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const products = await prisma.product.findMany({ orderBy: { createdAt: 'desc' } });
  return NextResponse.json(products);
}

export async function POST(request: Request) {
  const body = await request.json();
  const product = await prisma.product.create({
    data: {
      productName: body.productName,
      image: body.image,
      description: body.description,
      todayPrice: Number(body.todayPrice),
      unit: body.unit,
      status: body.status ?? 'Active',
    },
  });

  return NextResponse.json(product, { status: 201 });
}
