import { NextResponse } from 'next/server';
import { computeMeasurementSchema, computeMeasurement } from '@repo/shared';
import { prisma } from '@/lib/prisma';
import { requireSession } from '@/lib/auth';

export async function POST(request: Request) {
  const session = await requireSession();
  if (session instanceof NextResponse) return session;

  const body = await request.json();
  const parsed = computeMeasurementSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const result = computeMeasurement(parsed.data);
  return NextResponse.json({ measurement: result });
}
