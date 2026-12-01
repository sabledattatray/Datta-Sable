import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { rateLimit } from '@/lib/security';
import {
  createDiscoveryRazorpayOrder,
  getCampaignSnapshot,
  isDiscoveryPaymentConfigured,
  sendLeadSubmissionEmails,
} from '@/lib/development-initiative/service';

const LeadSubmissionSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  businessName: z.string().trim().max(160).optional().or(z.literal('')),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(30).optional().or(z.literal('')),
  country: z.string().trim().max(80).optional().or(z.literal('')),
  city: z.string().trim().max(80).optional().or(z.literal('')),
  existingWebsite: z.string().trim().max(300).optional().or(z.literal('')),
  projectCategory: z.string().trim().min(2).max(120),
  projectName: z.string().trim().min(2).max(160),
  requirements: z.string().trim().min(20).max(5000),
  existingChallenges: z.string().trim().max(2000).optional().or(z.literal('')),
  requiredFunctionality: z.string().trim().max(2000).optional().or(z.literal('')),
  budgetRange: z.string().trim().min(2).max(80),
  expectedTimeline: z.string().trim().min(2).max(80),
  existingTech: z.string().trim().max(300).optional().or(z.literal('')),
  selectedOffer: z.enum([
    'FREE_PROJECT',
    'DISCOVERY_199',
    'CUSTOM_WEBSITE',
    'BUSINESS_AUTOMATION',
    'ADVANCED_APP',
    'OTHER',
  ]),
  hasDomain: z.boolean().default(false),
  hasHosting: z.boolean().default(false),
  hasBranding: z.boolean().default(false),
  hasContent: z.boolean().default(false),
  needsMaintenance: z.boolean().default(false),
  needsAdminDashboard: z.boolean().default(false),
  needsPaymentIntegration: z.boolean().default(false),
  privacyConsent: z.literal(true, {
    message: 'Privacy consent is required to submit your application.',
  }),
  marketingConsent: z.boolean().default(false),
  leadSource: z.string().trim().max(120).optional(),
  utmSource: z.string().trim().max(120).optional(),
  utmMedium: z.string().trim().max(120).optional(),
  utmCampaign: z.string().trim().max(120).optional(),
  honeypot: z.string().max(100).optional(),
});

export async function GET() {
  try {
    const snapshot = await getCampaignSnapshot();
    return NextResponse.json(snapshot, {
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch (error) {
    console.error('Failed to load development initiative snapshot:', error);
    return NextResponse.json({ error: 'Unable to load campaign status.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '127.0.0.1';
  const allowed = rateLimit(`dev-init:${ip}`, 10);
  if (!allowed) {
    return NextResponse.json(
      { error: 'Too many submissions from this network. Please try again in a minute.' },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const parsed = LeadSubmissionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message || 'Please check the required fields.',
        issues: parsed.error.issues,
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  if (input.honeypot && input.honeypot.trim().length > 0) {
    return NextResponse.json({ ok: true, id: 'accepted' });
  }

  try {
    const snapshot = await getCampaignSnapshot();
    if (!snapshot.isActive && !snapshot.waitlistEnabled) {
      return NextResponse.json(
        { error: 'This campaign is currently closed.' },
        { status: 409 }
      );
    }

    const isFreeWaitlist = input.selectedOffer === 'FREE_PROJECT' && snapshot.freeRemaining === 0;
    const isDiscoveryWaitlist = input.selectedOffer === 'DISCOVERY_199' && snapshot.discoveryRemaining === 0;
    const initialStatus = isFreeWaitlist || isDiscoveryWaitlist ? 'WAITLISTED' : 'NEW';

    const lead = await prisma.developmentLead.create({
      data: {
        campaignId: snapshot.id,
        fullName: input.fullName,
        businessName: input.businessName || 'Independent / Individual',
        email: input.email.toLowerCase(),
        phone: input.phone || 'Not provided',
        country: input.country || 'India',
        city: input.city || 'Not specified',
        existingWebsite: input.existingWebsite || null,
        projectCategory: input.projectCategory,
        projectName: input.projectName,
        requirements: input.requirements,
        existingChallenges: input.existingChallenges || null,
        requiredFunctionality: input.requiredFunctionality || null,
        budgetRange: input.budgetRange,
        expectedTimeline: input.expectedTimeline,
        existingTech: input.existingTech || null,
        selectedOffer: input.selectedOffer,
        hasDomain: input.hasDomain,
        hasHosting: input.hasHosting,
        hasBranding: input.hasBranding,
        hasContent: input.hasContent,
        needsMaintenance: input.needsMaintenance,
        needsAdminDashboard: input.needsAdminDashboard,
        needsPaymentIntegration: input.needsPaymentIntegration,
        status: initialStatus,
        leadSource: input.leadSource || 'blog-campaign',
        utmSource: input.utmSource || null,
        utmMedium: input.utmMedium || null,
        utmCampaign: input.utmCampaign || null,
        privacyConsentAt: new Date(),
        marketingConsentAt: input.marketingConsent ? new Date() : null,
      },
    });

    await prisma.leadActivity.create({
      data: {
        leadId: lead.id,
        activityType: initialStatus === 'WAITLISTED' ? 'WAITLIST_JOINED' : 'LEAD_SUBMITTED',
        description: `Application submitted for ${input.selectedOffer} (${input.projectCategory}).`,
        performedBy: 'APPLICANT',
      },
    });

    await sendLeadSubmissionEmails(lead);

    let razorpayOrder = null;
    if (
      input.selectedOffer === 'DISCOVERY_199' &&
      snapshot.discoveryRemaining > 0 &&
      isDiscoveryPaymentConfigured()
    ) {
      try {
        razorpayOrder = await createDiscoveryRazorpayOrder(lead.id, snapshot.discoveryPrice, {
          name: lead.fullName,
          email: lead.email,
          phone: lead.phone,
        });
      } catch (err) {
        console.warn('Discovery Razorpay order creation skipped:', err instanceof Error ? err.message : err);
      }
    }

    return NextResponse.json({
      ok: true,
      leadId: lead.id,
      status: lead.status,
      waitlisted: initialStatus === 'WAITLISTED',
      razorpayOrder,
    });
  } catch (error) {
    console.error('Failed to submit development lead:', error);
    return NextResponse.json(
      { error: 'Could not save your application. Please try again.' },
      { status: 500 }
    );
  }
}
