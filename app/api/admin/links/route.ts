import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { customer, sameOrigin } from '@/lib/commerce/access';
import { CommerceError } from '@/lib/commerce/shared';
import { logger } from '@/lib/logger';
import { checkLinkHealth, getAdminLinkHubData } from '@/lib/link-hub/service';
import {
  LinkHubCategorySchema,
  LinkHubItemSchema,
  LinkHubProfileSchema,
} from '@/lib/link-hub/validation';

export const dynamic = 'force-dynamic';

const privateHeaders = {
  'Cache-Control': 'private, no-store',
  'X-Robots-Tag': 'noindex, nofollow',
};

const ReorderSchema = z.object({
  action: z.literal('reorderItems'),
  items: z.array(z.object({ id: z.string().min(1), sortOrder: z.number().int().min(0) })).min(1),
});

export async function GET() {
  try {
    await customer(true);
    const data = await getAdminLinkHubData();
    return NextResponse.json(data, { headers: privateHeaders });
  } catch (err: unknown) {
    if (err instanceof CommerceError) {
      return NextResponse.json({ error: err.message }, { status: err.status, headers: privateHeaders });
    }
    logger.error('admin.links.get_failed', { err });
    return NextResponse.json({ error: 'Failed to load Link Hub data.' }, { status: 500, headers: privateHeaders });
  }
}

export async function POST(req: NextRequest) {
  try {
    await customer(true);
    sameOrigin(req);

    const body = await req.json();
    const action = body?.action;

    if (action === 'updateProfile') {
      const parsed = LinkHubProfileSchema.safeParse(body.profile);
      if (!parsed.success) {
        return NextResponse.json({ error: 'Invalid profile fields.' }, { status: 400, headers: privateHeaders });
      }
      const profile = await prisma.linkHubProfile.upsert({
        where: { id: 'default' },
        create: { id: 'default', ...parsed.data },
        update: { ...parsed.data },
      });
      revalidatePath('/links');
      return NextResponse.json({ ok: true, profile }, { headers: privateHeaders });
    }

    if (action === 'createCategory') {
      const parsed = LinkHubCategorySchema.safeParse(body.category);
      if (!parsed.success) {
        return NextResponse.json({ error: 'Invalid category payload.' }, { status: 400, headers: privateHeaders });
      }
      const category = await prisma.linkHubCategory.create({ data: parsed.data });
      revalidatePath('/links');
      return NextResponse.json({ ok: true, category }, { headers: privateHeaders });
    }

    if (action === 'updateCategory') {
      const id = z.string().min(1).parse(body.id);
      const parsed = LinkHubCategorySchema.safeParse(body.category);
      if (!parsed.success) {
        return NextResponse.json({ error: 'Invalid category payload.' }, { status: 400, headers: privateHeaders });
      }
      const category = await prisma.linkHubCategory.update({ where: { id }, data: parsed.data });
      revalidatePath('/links');
      return NextResponse.json({ ok: true, category }, { headers: privateHeaders });
    }

    if (action === 'deleteCategory') {
      const id = z.string().min(1).parse(body.id);
      await prisma.linkHubCategory.delete({ where: { id } });
      revalidatePath('/links');
      return NextResponse.json({ ok: true }, { headers: privateHeaders });
    }

    if (action === 'createItem') {
      const parsed = LinkHubItemSchema.safeParse(body.item);
      if (!parsed.success) {
        return NextResponse.json({ error: 'Invalid link item payload.' }, { status: 400, headers: privateHeaders });
      }
      const item = await prisma.linkHubItem.create({
        data: {
          ...parsed.data,
          publishAt: parsed.data.publishAt ? new Date(parsed.data.publishAt) : null,
          expiresAt: parsed.data.expiresAt ? new Date(parsed.data.expiresAt) : null,
        },
      });
      revalidatePath('/links');
      return NextResponse.json({ ok: true, item }, { headers: privateHeaders });
    }

    if (action === 'updateItem') {
      const id = z.string().min(1).parse(body.id);
      const parsed = LinkHubItemSchema.safeParse(body.item);
      if (!parsed.success) {
        return NextResponse.json({ error: 'Invalid link item payload.' }, { status: 400, headers: privateHeaders });
      }
      const item = await prisma.linkHubItem.update({
        where: { id },
        data: {
          ...parsed.data,
          publishAt: parsed.data.publishAt ? new Date(parsed.data.publishAt) : null,
          expiresAt: parsed.data.expiresAt ? new Date(parsed.data.expiresAt) : null,
        },
      });
      revalidatePath('/links');
      return NextResponse.json({ ok: true, item }, { headers: privateHeaders });
    }

    if (action === 'deleteItem') {
      const id = z.string().min(1).parse(body.id);
      await prisma.linkHubItem.delete({ where: { id } });
      revalidatePath('/links');
      return NextResponse.json({ ok: true }, { headers: privateHeaders });
    }

    if (action === 'reorderItems') {
      const parsed = ReorderSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json({ error: 'Invalid reorder payload.' }, { status: 400, headers: privateHeaders });
      }
      await prisma.$transaction(
        parsed.data.items.map((row) =>
          prisma.linkHubItem.update({ where: { id: row.id }, data: { sortOrder: row.sortOrder } })
        )
      );
      revalidatePath('/links');
      return NextResponse.json({ ok: true }, { headers: privateHeaders });
    }

    if (action === 'checkHealth') {
      const id = z.string().min(1).parse(body.id);
      const item = await prisma.linkHubItem.findUnique({ where: { id } });
      if (!item) {
        return NextResponse.json({ error: 'Link item not found.' }, { status: 404, headers: privateHeaders });
      }
      const result = await checkLinkHealth(item.url);
      const updated = await prisma.linkHubItem.update({
        where: { id },
        data: { healthStatus: result.status, lastCheckedAt: new Date() },
      });
      return NextResponse.json({ ok: true, result, item: updated }, { headers: privateHeaders });
    }

    return NextResponse.json({ error: 'Unsupported action.' }, { status: 400, headers: privateHeaders });
  } catch (err: unknown) {
    if (err instanceof CommerceError) {
      return NextResponse.json({ error: err.message }, { status: err.status, headers: privateHeaders });
    }
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid request parameters.' }, { status: 400, headers: privateHeaders });
    }
    logger.error('admin.links.post_failed', { err });
    return NextResponse.json({ error: 'Failed to process Link Hub request.' }, { status: 500, headers: privateHeaders });
  }
}
