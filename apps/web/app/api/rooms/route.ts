import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createRoomSchema } from '@repo/shared';
import { requireSession } from '@/lib/auth';

export async function POST(request: Request) {
  const session = await requireSession();
  if (session instanceof NextResponse) return session;

  const body = await request.json();
  const parsed = createRoomSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const project = await prisma.project.findFirst({
    where: { id: parsed.data.projectId, userId: (session.user as any).id },
  });
  if (!project) return NextResponse.json({ error: 'Project not found' }, { status: 404 });

  const room = await prisma.room.create({
    data: parsed.data,
  });

  return NextResponse.json({ room }, { status: 201 });
}
