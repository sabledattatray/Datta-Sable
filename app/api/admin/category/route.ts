import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { logger } from '@/lib/logger';

const CategoryActionSchema = z.discriminatedUnion('action', [
  z.object({
    action: z.literal('rename'),
    oldName: z.string().trim().min(1).max(120),
    newName: z.string().trim().min(1).max(120),
  }),
  z.object({
    action: z.literal('delete'),
    name: z.string().trim().min(1).max(120),
  }),
]);

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as { role?: string })?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const rawBody = await req.json();
    const parsed = CategoryActionSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid category action payload' }, { status: 400 });
    }

    if (parsed.data.action === 'rename') {
      const result = await prisma.post.updateMany({
        where: { category: parsed.data.oldName },
        data: { category: parsed.data.newName },
      });

      return NextResponse.json({ success: true, updatedCount: result.count });
    }

    const result = await prisma.post.updateMany({
      where: { category: parsed.data.name },
      data: { category: 'Tech Trends' },
    });

    return NextResponse.json({ success: true, updatedCount: result.count });
  } catch (error) {
    logger.error('admin.category.post_failed', { error });
    return NextResponse.json(
      { error: 'Failed to process category request' },
      { status: 500 }
    );
  }
}
