import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireSession } from '@/lib/auth';

export async function POST(_: Request, context: { params: Promise<{ id: string }> }) {
  const session = await requireSession();
  if (session instanceof NextResponse) return session;
  const { id } = await context.params;
  const visualization = await prisma.visualization.findFirst({
    where: { id, room: { project: { userId: (session.user as any).id } } },
  });
  if (!visualization) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const updated = await prisma.visualization.update({
    where: { id },
    data: { isFavorite: true },
  });

  return NextResponse.json({ visualization: updated });
}
