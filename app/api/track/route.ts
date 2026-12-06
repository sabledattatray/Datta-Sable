import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { rateLimit } from '@/lib/security';
import { analyticsPath, referrerOrigin } from '@/lib/analytics-url';
import { z } from 'zod';
import crypto from 'node:crypto';

const payload = z.object({
  url: z.string().max(1000),
  referrer: z.string().max(2000).nullish(),
});
const headers = { 'Cache-Control': 'private, no-store' };
export async function POST(req: NextRequest) {
  const origin = req.headers.get('origin');
  if (origin && origin !== req.nextUrl.origin) return NextResponse.json({ success: false }, { status: 403, headers });
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim().slice(0,128) || 'unknown';
  if (!rateLimit(`analytics:${ip}`, 100)) return NextResponse.json({ success: false }, { status: 429, headers });
  try {
    const input = payload.safeParse(await req.json());
    if (!input.success) return NextResponse.json({ success: false }, { status: 400, headers });
    const url = analyticsPath(input.data.url);
    // Private routes and arbitrary destinations are not visit records.
    if (!url) return NextResponse.json({ success: true, recorded: false }, { headers });
    await prisma.pageView.create({ data: {
      url,
      referrer: referrerOrigin(input.data.referrer || '') || null,
      userAgent: req.headers.get('user-agent')?.slice(0,500) || null,
      ipHash: crypto.createHash('sha256').update(ip).digest('hex').slice(0,16),
    } });
    return NextResponse.json({ success: true }, { headers });
  } catch (error) {
    // Do not send database messages or request contents to clients or logs.
    return NextResponse.json({ success: false }, { status: error instanceof SyntaxError ? 400 : 503, headers });
  }
}
