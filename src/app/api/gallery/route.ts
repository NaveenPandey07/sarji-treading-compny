import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const gallery = await prisma.galleryItem.findMany({ orderBy: { createdAt: 'desc' } });
  return NextResponse.json(gallery);
}

export async function POST(request: Request) {
  const body = await request.json();
  const item = await prisma.galleryItem.create({
    data: {
      image: body.image,
      title: body.title,
    },
  });

  return NextResponse.json(item, { status: 201 });
}
