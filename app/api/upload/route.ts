import { NextResponse } from 'next/server';
// No worker or durable storage exists. Reject before reading confidential uploads.
export async function POST() {
  return NextResponse.json({ error: 'Server file processing is unavailable. No file has been accepted or queued.', code: 'UPLOAD_UNAVAILABLE' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
}
