import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { rateLimit } from '@/lib/security';
import { referrerOrigin } from '@/lib/analytics-url';
import { LinkHubEventSchema } from '@/lib/link-hub/validation';

const headers = { 'Cache-Control': 'private, no-store' };

function isSameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get('origin');
  if (!origin) return true;
  if (origin === req.nextUrl.origin) return true;
  const forwardedHost = req.headers.get('x-forwarded-host')?.split(',')[0]?.trim();
  const host = forwardedHost || req.headers.get('host')?.split(',')[0]?.trim();
  if (!host) return false;
  const proto = req.headers.get('x-forwarded-proto')?.split(',')[0]?.trim() || req.nextUrl.protocol.replace(':', '') || 'https';
  return origin === `${proto}://${host}` || origin === `https://${host}`;
}

export async function POST(req: NextRequest) {
  if (!isSameOrigin(req)) {
    return NextResponse.json({ ok: false }, { status: 403, headers });
  }

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim().slice(0, 128) || 'unknown';
  if (!rateLimit(`linkhub:${ip}`, 120)) {
    return NextResponse.json({ ok: false }, { status: 429, headers });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400, headers });
  }

  const parsed = LinkHubEventSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false }, { status: 400, headers });
  }

  try {
    const refOrigin = referrerOrigin(req.headers.get('referer') || '') || null;
    await prisma.linkHubEvent.create({
      data: {
        eventType: parsed.data.eventType,
        itemId: parsed.data.itemId || null,
        categorySlug: parsed.data.categorySlug || null,
        referrerOrigin: refOrigin,
      },
    });
    return NextResponse.json({ ok: true, recorded: true }, { headers });
  } catch {
    // Non-blocking: core /links UX must remain functional even if analytics storage is unavailable
    return NextResponse.json({ ok: true, recorded: false }, { headers });
  }
}
