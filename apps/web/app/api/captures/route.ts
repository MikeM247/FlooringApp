import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { uploadCaptureSchema } from '@repo/shared';
import { requireSession } from '@/lib/auth';
import { getStorageService, dataUrlToBase64 } from '@/lib/storage';

export async function POST(request: Request) {
  const session = await requireSession();
  if (session instanceof NextResponse) return session;
  const body = await request.json();
  const parsed = uploadCaptureSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const room = await prisma.room.findFirst({
    where: {
      id: parsed.data.roomId,
      project: { userId: (session.user as any).id },
    },
  });
  if (!room) return NextResponse.json({ error: 'Room not found' }, { status: 404 });

  const payload = dataUrlToBase64(parsed.data.photoDataUrl);
  const storage = getStorageService();
  const path = `${room.id}/${Date.now()}.${payload.extension}`;
  const uploaded = await storage.put({ path, content: payload.base64 });

  const capture = await prisma.capture.create({
    data: { roomId: room.id, photoUrl: uploaded.publicUrl },
  });

  return NextResponse.json({ capture }, { status: 201 });
}
