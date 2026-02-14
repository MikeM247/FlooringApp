import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireSession } from '@/lib/auth';

export async function GET() {
  const session = await requireSession();
  if (session instanceof NextResponse) return session;
  const materials = await prisma.material.findMany({ where: { isActive: true }, orderBy: { name: 'asc' } });
  return NextResponse.json({ materials });
}
