import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';
export async function GET() {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([
      prisma.$queryRaw`SELECT 1`,
      new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('Readiness timeout')), 4000); }),
    ]);
    return NextResponse.json({ status: 'UP', checks: { database: 'UP' } }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return NextResponse.json({ status: 'DEGRADED', checks: { database: 'DOWN' } }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  } finally { clearTimeout(timer); }
}
