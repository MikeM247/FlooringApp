import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireSession } from '@/lib/auth';
import { simulateVisualizationLifecycle } from '@repo/shared';

export async function GET(_: Request, context: { params: Promise<{ id: string }> }) {
  const session = await requireSession();
  if (session instanceof NextResponse) return session;

  const { id } = await context.params;
  const visualization = await prisma.visualization.findFirst({
    where: { id, room: { project: { userId: (session.user as any).id } } },
  });
  if (!visualization) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const nextStatus = simulateVisualizationLifecycle(
    new Date(visualization.createdAt).getTime(),
    Date.now(),
  );

  const updated =
    nextStatus === visualization.status
      ? visualization
      : await prisma.visualization.update({
          where: { id: visualization.id },
          data: {
            status: nextStatus,
            outputUrl:
              nextStatus === 'complete'
                ? `https://dummyimage.com/1200x700/e7e5e4/1c1917&text=HQ+Render+${visualization.id}`
                : visualization.outputUrl,
          },
        });

  return NextResponse.json({ visualization: updated });
}
