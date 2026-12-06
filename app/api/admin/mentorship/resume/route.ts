import { NextRequest, NextResponse } from 'next/server';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { issueSignedToken, presignUrl } from '@vercel/blob';
import { prisma } from '@/lib/prisma';
import { customer } from '@/lib/commerce/access';
import { CommerceError } from '@/lib/commerce/shared';
import { logger } from '@/lib/logger';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const privateHeaders = {
  'Cache-Control': 'private, no-store',
  'Referrer-Policy': 'no-referrer',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'X-Content-Type-Options': 'nosniff',
};

function mimeForFilename(filename: string): string {
  const ext = path.extname(filename).toLowerCase();
  if (ext === '.pdf') return 'application/pdf';
  if (ext === '.docx') return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
  if (ext === '.doc') return 'application/msword';
  return 'application/octet-stream';
}

export async function GET(req: NextRequest) {
  try {
    await customer(true);
    const id = new URL(req.url).searchParams.get('id')?.trim();
    if (!id) {
      return NextResponse.json({ error: 'Mentorship request ID is required.' }, { status: 400, headers: privateHeaders });
    }

    const requestRecord = await prisma.mentorshipRequest.findUnique({
      where: { id },
      select: { id: true, resumeUrl: true },
    });

    if (!requestRecord?.resumeUrl) {
      return NextResponse.json({ error: 'Resume not found.' }, { status: 404, headers: privateHeaders });
    }

    const stored = requestRecord.resumeUrl;

    if (stored.startsWith('blob:')) {
      const pathname = stored.slice('blob:'.length);
      const token = process.env.COMMERCE_BLOB_READ_WRITE_TOKEN;
      if (!token) {
        return NextResponse.json({ error: 'Private storage is unavailable.' }, { status: 503, headers: privateHeaders });
      }
      const validUntil = Date.now() + 60_000;
      const signed = await issueSignedToken({ token, pathname, operations: ['get'], validUntil });
      const { presignedUrl } = await presignUrl(signed, { access: 'private', operation: 'get', pathname, validUntil });
      return NextResponse.redirect(presignedUrl, { status: 302, headers: privateHeaders });
    }

    if (stored.startsWith('mentorship-resumes/')) {
      const safeName = path.basename(stored);
      const storageDir = path.resolve(process.cwd(), 'storage', 'mentorship-resumes');
      const fullPath = path.resolve(storageDir, safeName);
      if (!fullPath.startsWith(storageDir + path.sep)) {
        return NextResponse.json({ error: 'Invalid path.' }, { status: 400, headers: privateHeaders });
      }
      const bytes = await readFile(fullPath);
      return new NextResponse(bytes, {
        status: 200,
        headers: {
          ...privateHeaders,
          'Content-Type': mimeForFilename(safeName),
          'Content-Disposition': `attachment; filename="${safeName}"`,
        },
      });
    }

    // Legacy public path fallback (served only to authenticated admins)
    if (stored.startsWith('/uploads/resumes/')) {
      const safeName = path.basename(stored);
      const legacyDir = path.resolve(process.cwd(), 'public', 'uploads', 'resumes');
      const fullPath = path.resolve(legacyDir, safeName);
      if (!fullPath.startsWith(legacyDir + path.sep)) {
        return NextResponse.json({ error: 'Invalid path.' }, { status: 400, headers: privateHeaders });
      }
      const bytes = await readFile(fullPath);
      return new NextResponse(bytes, {
        status: 200,
        headers: {
          ...privateHeaders,
          'Content-Type': mimeForFilename(safeName),
          'Content-Disposition': `attachment; filename="${safeName}"`,
        },
      });
    }

    return NextResponse.json({ error: 'Unsupported resume reference.' }, { status: 400, headers: privateHeaders });
  } catch (err: unknown) {
    if (err instanceof CommerceError) {
      return NextResponse.json({ error: err.message }, { status: err.status, headers: privateHeaders });
    }
    logger.error('admin.mentorship.resume_failed', { err });
    return NextResponse.json({ error: 'Failed to retrieve resume.' }, { status: 500, headers: privateHeaders });
  }
}
