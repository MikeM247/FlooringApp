import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { savePlanSchema } from '@repo/shared';
import { requireSession } from '@/lib/auth';

export async function POST(request: Request) {
  const session = await requireSession();
  if (session instanceof NextResponse) return session;
  const body = await request.json();
  const parsed = savePlanSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const room = await prisma.room.findFirst({
    where: {
      id: parsed.data.roomId,
      project: { userId: (session.user as any).id },
    },
    include: { plans: { orderBy: { version: 'desc' }, take: 1 } },
  });
  if (!room) return NextResponse.json({ error: 'Room not found' }, { status: 404 });

  const version = (room.plans[0]?.version ?? 0) + 1;
  const plan = await prisma.plan.create({
    data: {
      roomId: parsed.data.roomId,
      captureId: parsed.data.captureId,
      version,
      polygon: parsed.data.polygon,
      calibration: parsed.data.calibration,
      wastePercent: parsed.data.wastePercent,
    },
  });

  return NextResponse.json({ plan }, { status: 201 });
}
