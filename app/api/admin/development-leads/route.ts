import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { z } from 'zod';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { ensureDefaultCampaign, getCampaignSnapshot } from '@/lib/development-initiative/service';

async function requireAdmin() {
  const session = await getServerSession(authOptions);
  const role = (session?.user as { role?: string } | undefined)?.role?.toUpperCase();
  if (!session || role !== 'ADMIN') return null;
  return session;
}

export async function GET(req: NextRequest) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const status = searchParams.get('status') || '';
  const offer = searchParams.get('offer') || '';
  const q = searchParams.get('q')?.trim() || '';
  const format = searchParams.get('format') || 'json';

  const campaign = await ensureDefaultCampaign();
  const snapshot = await getCampaignSnapshot();

  const where: Record<string, unknown> = { campaignId: campaign.id };
  if (status && status !== 'ALL') where.status = status;
  if (offer && offer !== 'ALL') where.selectedOffer = offer;
  if (q) {
    where.OR = [
      { fullName: { contains: q, mode: 'insensitive' } },
      { businessName: { contains: q, mode: 'insensitive' } },
      { email: { contains: q, mode: 'insensitive' } },
      { projectName: { contains: q, mode: 'insensitive' } },
    ];
  }

  const [leads, allLeads, paidPayments, proposals] = await Promise.all([
    prisma.developmentLead.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        allocations: true,
        proposals: { orderBy: { createdAt: 'desc' } },
        payments: { orderBy: { createdAt: 'desc' } },
        activities: { orderBy: { createdAt: 'desc' }, take: 15 },
      },
    }),
    prisma.developmentLead.findMany({
      where: { campaignId: campaign.id },
      select: { status: true, selectedOffer: true },
    }),
    prisma.developmentPayment.aggregate({
      where: { paymentStatus: 'PAID', lead: { campaignId: campaign.id } },
      _sum: { amount: true },
    }),
    prisma.developmentProposal.aggregate({
      where: {
        lead: { campaignId: campaign.id },
        proposalStatus: { in: ['DRAFT', 'SENT', 'ACCEPTED'] },
      },
      _sum: { estimatedAmount: true },
      _count: { _all: true },
    }),
  ]);

  if (format === 'csv') {
    const header = [
      'ID', 'Full Name', 'Business', 'Email', 'Phone', 'Country', 'City',
      'Category', 'Project Name', 'Offer', 'Budget', 'Timeline', 'Status', 'Created At',
    ];
    const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = leads.map((l) =>
      [
        l.id, l.fullName, l.businessName, l.email, l.phone, l.country, l.city,
        l.projectCategory, l.projectName, l.selectedOffer, l.budgetRange, l.expectedTimeline,
        l.status, l.createdAt.toISOString(),
      ].map(esc).join(',')
    );
    const csv = [header.join(','), ...rows].join('\n');
    return new NextResponse(csv, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="development-leads.csv"',
      },
    });
  }

  const totalInquiries = allLeads.length;
  const wonCount = allLeads.filter((l) => ['APPROVED', 'IN_DEVELOPMENT', 'COMPLETED'].includes(l.status)).length;

  const kpis = {
    totalInquiries,
    newInquiries: allLeads.filter((l) => l.status === 'NEW').length,
    qualifiedLeads: allLeads.filter((l) => l.status === 'QUALIFIED').length,
    freeApplications: allLeads.filter((l) => l.selectedOffer === 'FREE_PROJECT').length,
    discoveryApplications: allLeads.filter((l) => l.selectedOffer === 'DISCOVERY_199').length,
    consultationsBooked: allLeads.filter((l) => l.status === 'CONSULTATION_SCHEDULED').length,
    proposalsSent: proposals._count._all,
    projectsWon: wonCount,
    estimatedPipelineValue: proposals._sum.estimatedAmount || 0,
    revenueReceived: paidPayments._sum.amount || 0,
    conversionRate: totalInquiries > 0 ? Number(((wonCount / totalInquiries) * 100).toFixed(1)) : 0,
  };

  return NextResponse.json({ campaign: snapshot, kpis, leads });
}

const CampaignPatchSchema = z.object({
  isActive: z.boolean().optional(),
  bannerEnabled: z.boolean().optional(),
  bannerText: z.string().trim().min(5).max(300).optional(),
  bannerCta: z.string().trim().min(2).max(60).optional(),
  freeProjectCapacity: z.number().int().min(0).max(50).optional(),
  discoveryCapacity: z.number().int().min(0).max(100).optional(),
  discoveryPrice: z.number().int().min(0).max(100000).optional(),
  waitlistEnabled: z.boolean().optional(),
  expiresAt: z.string().nullable().optional(),
  pricingConfig: z.any().optional(),
  faqConfig: z.any().optional(),
});

export async function PATCH(req: NextRequest) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const parsed = CampaignPatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Invalid input' }, { status: 400 });
  }

  const campaign = await ensureDefaultCampaign();
  const data: Record<string, unknown> = { ...parsed.data };
  if ('expiresAt' in parsed.data) {
    data.expiresAt = parsed.data.expiresAt ? new Date(parsed.data.expiresAt) : null;
  }

  await prisma.developmentCampaign.update({
    where: { id: campaign.id },
    data,
  });

  const updated = await getCampaignSnapshot();
  return NextResponse.json({ ok: true, campaign: updated });
}
