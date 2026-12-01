import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { z } from 'zod';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { LEAD_PIPELINE_STATUSES } from '@/lib/development-initiative/service';

async function requireAdmin() {
  const session = await getServerSession(authOptions);
  const role = (session?.user as { role?: string } | undefined)?.role?.toUpperCase();
  if (!session || role !== 'ADMIN') return null;
  return session;
}

const LeadPatchSchema = z.object({
  fullName: z.string().trim().min(2).max(120).optional(),
  businessName: z.string().trim().max(160).optional(),
  email: z.string().trim().email().max(254).optional(),
  phone: z.string().trim().max(30).optional(),
  country: z.string().trim().max(80).optional(),
  city: z.string().trim().max(80).optional(),
  existingWebsite: z.string().trim().max(300).nullable().optional(),
  projectName: z.string().trim().min(2).max(160).optional(),
  selectedOffer: z.enum(['FREE_PROJECT', 'DISCOVERY_199', 'CUSTOM_WEBSITE', 'BUSINESS_AUTOMATION', 'ADVANCED_APP', 'OTHER']).optional(),
  budgetRange: z.string().trim().min(2).max(80).optional(),
  expectedTimeline: z.string().trim().min(2).max(80).optional(),
  requirements: z.string().trim().min(5).max(5000).optional(),
  status: z.enum(LEAD_PIPELINE_STATUSES).optional(),
  projectCategory: z.string().trim().min(2).max(120).optional(),
  internalNotes: z.string().max(5000).optional(),
  action: z.enum(['ALLOCATE_FREE', 'ALLOCATE_DISCOVERY', 'RELEASE_ALLOCATION', 'CREATE_PROPOSAL']).optional(),
  offerType: z.enum(['FREE_PROJECT', 'DISCOVERY_199']).optional(),
  proposal: z
    .object({
      projectScope: z.string().trim().min(5).max(3000),
      estimatedAmount: z.number().int().min(0),
      currency: z.string().trim().min(3).max(6).default('INR'),
      estimatedTimeline: z.string().trim().min(2).max(100),
      proposalStatus: z.enum(['DRAFT', 'SENT', 'ACCEPTED', 'DECLINED']).default('SENT'),
    })
    .optional(),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await context.params;
  const adminEmail = session.user?.email || 'ADMIN';

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const parsed = LeadPatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Invalid payload' }, { status: 400 });
  }

  const input = parsed.data;

  try {
    const result = await prisma.$transaction(async (tx) => {
      const lead = await tx.developmentLead.findUnique({
        where: { id },
        include: { campaign: true },
      });
      if (!lead) throw new Error('NOT_FOUND');

      if (input.action === 'ALLOCATE_FREE' || input.action === 'ALLOCATE_DISCOVERY') {
        const offerType = input.action === 'ALLOCATE_FREE' ? 'FREE_PROJECT' : 'DISCOVERY_199';
        const cap = offerType === 'FREE_PROJECT' ? lead.campaign.freeProjectCapacity : lead.campaign.discoveryCapacity;

        const existingForLead = await tx.campaignAllocation.findUnique({
          where: {
            campaignId_leadId_offerType: {
              campaignId: lead.campaignId,
              leadId: lead.id,
              offerType,
            },
          },
        });

        if (existingForLead?.allocationStatus === 'ALLOCATED') {
          throw new Error('ALREADY_ALLOCATED');
        }

        const activeCount = await tx.campaignAllocation.count({
          where: {
            campaignId: lead.campaignId,
            offerType,
            allocationStatus: 'ALLOCATED',
          },
        });

        if (activeCount >= cap) {
          throw new Error('CAPACITY_EXHAUSTED');
        }

        await tx.campaignAllocation.upsert({
          where: {
            campaignId_leadId_offerType: {
              campaignId: lead.campaignId,
              leadId: lead.id,
              offerType,
            },
          },
          update: { allocationStatus: 'ALLOCATED', allocatedAt: new Date() },
          create: {
            campaignId: lead.campaignId,
            leadId: lead.id,
            offerType,
            allocationStatus: 'ALLOCATED',
          },
        });

        await tx.developmentLead.update({
          where: { id: lead.id },
          data: { status: offerType === 'FREE_PROJECT' ? 'APPROVED' : 'CONSULTATION_SCHEDULED' },
        });

        await tx.leadActivity.create({
          data: {
            leadId: lead.id,
            activityType: 'ALLOCATION_GRANTED',
            description: `Allocated ${offerType} slot.`,
            performedBy: adminEmail,
          },
        });
      } else if (input.action === 'RELEASE_ALLOCATION' && input.offerType) {
        await tx.campaignAllocation.updateMany({
          where: {
            campaignId: lead.campaignId,
            leadId: lead.id,
            offerType: input.offerType,
          },
          data: { allocationStatus: 'RELEASED' },
        });
        await tx.leadActivity.create({
          data: {
            leadId: lead.id,
            activityType: 'ALLOCATION_RELEASED',
            description: `Released ${input.offerType} slot.`,
            performedBy: adminEmail,
          },
        });
      } else if (input.action === 'CREATE_PROPOSAL' && input.proposal) {
        await tx.developmentProposal.create({
          data: {
            leadId: lead.id,
            projectScope: input.proposal.projectScope,
            estimatedAmount: input.proposal.estimatedAmount,
            currency: input.proposal.currency,
            estimatedTimeline: input.proposal.estimatedTimeline,
            proposalStatus: input.proposal.proposalStatus,
          },
        });
        await tx.developmentLead.update({
          where: { id: lead.id },
          data: { status: 'PROPOSAL_SENT' },
        });
        await tx.leadActivity.create({
          data: {
            leadId: lead.id,
            activityType: 'PROPOSAL_CREATED',
            description: `Proposal created (${input.proposal.currency} ${input.proposal.estimatedAmount}).`,
            performedBy: adminEmail,
          },
        });
      }

      const hasFieldUpdates =
        input.status !== undefined ||
        input.internalNotes !== undefined ||
        input.projectCategory !== undefined ||
        input.fullName !== undefined ||
        input.businessName !== undefined ||
        input.email !== undefined ||
        input.phone !== undefined ||
        input.country !== undefined ||
        input.city !== undefined ||
        input.existingWebsite !== undefined ||
        input.projectName !== undefined ||
        input.selectedOffer !== undefined ||
        input.budgetRange !== undefined ||
        input.expectedTimeline !== undefined ||
        input.requirements !== undefined;

      if (hasFieldUpdates) {
        await tx.developmentLead.update({
          where: { id: lead.id },
          data: {
            ...(input.fullName !== undefined ? { fullName: input.fullName } : {}),
            ...(input.businessName !== undefined ? { businessName: input.businessName || 'Independent / Individual' } : {}),
            ...(input.email !== undefined ? { email: input.email.toLowerCase() } : {}),
            ...(input.phone !== undefined ? { phone: input.phone || 'Not provided' } : {}),
            ...(input.country !== undefined ? { country: input.country || 'India' } : {}),
            ...(input.city !== undefined ? { city: input.city || 'Not specified' } : {}),
            ...(input.existingWebsite !== undefined ? { existingWebsite: input.existingWebsite || null } : {}),
            ...(input.projectName !== undefined ? { projectName: input.projectName } : {}),
            ...(input.selectedOffer !== undefined ? { selectedOffer: input.selectedOffer } : {}),
            ...(input.budgetRange !== undefined ? { budgetRange: input.budgetRange } : {}),
            ...(input.expectedTimeline !== undefined ? { expectedTimeline: input.expectedTimeline } : {}),
            ...(input.requirements !== undefined ? { requirements: input.requirements } : {}),
            ...(input.status ? { status: input.status } : {}),
            ...(input.projectCategory ? { projectCategory: input.projectCategory } : {}),
            ...(input.internalNotes !== undefined ? { internalNotes: input.internalNotes } : {}),
          },
        });
        await tx.leadActivity.create({
          data: {
            leadId: lead.id,
            activityType: 'LEAD_UPDATED',
            description: `Updated lead${input.status ? ` status → ${input.status}` : ' details'}.`,
            performedBy: adminEmail,
          },
        });
      }

      return tx.developmentLead.findUnique({
        where: { id: lead.id },
        include: {
          allocations: true,
          proposals: { orderBy: { createdAt: 'desc' } },
          payments: { orderBy: { createdAt: 'desc' } },
          activities: { orderBy: { createdAt: 'desc' }, take: 15 },
        },
      });
    });

    return NextResponse.json({ ok: true, lead: result });
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Update failed';
    if (msg === 'NOT_FOUND') return NextResponse.json({ error: 'Lead not found' }, { status: 404 });
    if (msg === 'ALREADY_ALLOCATED') return NextResponse.json({ error: 'Slot already allocated to this lead.' }, { status: 409 });
    if (msg === 'CAPACITY_EXHAUSTED') return NextResponse.json({ error: 'No remaining slots for this offer.' }, { status: 409 });
    console.error('Admin lead update error:', error);
    return NextResponse.json({ error: 'Failed to update lead.' }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await context.params;
  try {
    await prisma.developmentLead.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Admin lead delete error:', error);
    return NextResponse.json({ error: 'Failed to delete lead.' }, { status: 500 });
  }
}
