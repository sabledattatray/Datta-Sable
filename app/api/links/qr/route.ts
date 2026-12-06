import { NextRequest, NextResponse } from 'next/server';
import QRCode from 'qrcode';

const CANONICAL_LINKS_URL = 'https://dattasable.com/links';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const format = searchParams.get('format') === 'svg' ? 'svg' : 'png';
  const download = searchParams.get('download') === '1';

  if (format === 'svg') {
    const svg = await QRCode.toString(CANONICAL_LINKS_URL, {
      type: 'svg',
      width: 512,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: { dark: '#0f172a', light: '#ffffff' },
    });
    return new NextResponse(svg, {
      status: 200,
      headers: {
        'Content-Type': 'image/svg+xml; charset=utf-8',
        'Cache-Control': 'public, max-age=86400',
        ...(download ? { 'Content-Disposition': 'attachment; filename="dattasable-links-qr.svg"' } : {}),
      },
    });
  }

  const png = await QRCode.toBuffer(CANONICAL_LINKS_URL, {
    type: 'png',
    width: 640,
    margin: 2,
    errorCorrectionLevel: 'M',
    color: { dark: '#0f172a', light: '#ffffff' },
  });

  return new NextResponse(new Uint8Array(png), {
    status: 200,
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=86400',
      ...(download ? { 'Content-Disposition': 'attachment; filename="dattasable-links-qr.png"' } : {}),
    },
  });
}
