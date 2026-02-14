import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createVisualizationSchema, buildTexturePreviewStyle } from '@repo/shared';
import { requireSession } from '@/lib/auth';

export async function POST(request: Request) {
  const session = await requireSession();
  if (session instanceof NextResponse) return session;

  const body = await request.json();
  const parsed = createVisualizationSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const room = await prisma.room.findFirst({
    where: { id: parsed.data.roomId, project: { userId: (session.user as any).id } },
  });
  if (!room) return NextResponse.json({ error: 'Room not found' }, { status: 404 });

  const material = await prisma.material.findUnique({ where: { id: parsed.data.materialId } });
  if (!material) return NextResponse.json({ error: 'Material not found' }, { status: 404 });

  const previewUrl = `data:text/plain,${encodeURIComponent(
    buildTexturePreviewStyle(material.textureUrl, parsed.data.maskPolygon),
  )}`;

  const visualization = await prisma.visualization.create({
    data: {
      roomId: parsed.data.roomId,
      captureId: parsed.data.captureId,
      materialId: parsed.data.materialId,
      maskPolygon: parsed.data.maskPolygon,
      previewUrl,
      status: 'pending',
    },
  });

  return NextResponse.json({ visualization }, { status: 201 });
}
