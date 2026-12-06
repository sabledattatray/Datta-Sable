import { NextResponse } from 'next/server';
import { getPublicLinkHubData } from '@/lib/link-hub/service';
import { generateVCard } from '@/lib/link-hub/validation';

export async function GET() {
  const { profile } = await getPublicLinkHubData();
  const vcf = generateVCard(profile);

  return new NextResponse(vcf, {
    status: 200,
    headers: {
      'Content-Type': 'text/vcard; charset=utf-8',
      'Content-Disposition': 'attachment; filename="Datta_Sable.vcf"',
      'Cache-Control': 'public, max-age=300, stale-while-revalidate=3600',
    },
  });
}
