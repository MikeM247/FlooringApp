import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createProjectSchema } from '@repo/shared';
import { requireSession } from '@/lib/auth';

export async function GET() {
  const session = await requireSession();
  if (session instanceof NextResponse) return session;
  const projects = await prisma.project.findMany({
    where: { userId: (session.user as any).id },
    orderBy: { createdAt: 'desc' },
  });
  return NextResponse.json({ projects });
}

export async function POST(request: Request) {
  const session = await requireSession();
  if (session instanceof NextResponse) return session;
  const body = await request.json();
  const parsed = createProjectSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const project = await prisma.project.create({
    data: {
      userId: (session.user as any).id,
      name: parsed.data.name,
    },
  });

  return NextResponse.json({ project }, { status: 201 });
}
