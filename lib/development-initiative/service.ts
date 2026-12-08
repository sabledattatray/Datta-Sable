import 'server-only';
import crypto from 'crypto';
import { prisma } from '@/lib/prisma';
import { sendEmail, emailConfiguration } from '@/lib/email-delivery';
import { escapeHtml } from '@/lib/campaigns/shared';
import { paymentConfig, provider, providerCall } from '@/lib/commerce/config';
import {
  INITIATIVE_CAMPAIGN_SLUG,
  INITIATIVE_POST_SLUG,
  LEAD_PIPELINE_STATUSES,
} from './constants';

export { INITIATIVE_CAMPAIGN_SLUG, INITIATIVE_POST_SLUG, LEAD_PIPELINE_STATUSES };

export const DEFAULT_PRICING_TIERS = [
  {
    name: 'Starter Initiative (Selected Business)',
    price: 'FREE (1 Slot)',
    scope: 'Up to 5 standard pages, responsive UI, contact form, basic SEO, deployment assistance & 1 revision.',
    timeline: '7–14 days',
  },
  {
    name: 'Professional Website & Business Consultation',
    price: '₹199 (First 3 Eligible)',
    scope: 'Proposed 30-minute consultation, preliminary scope, technology recommendation & estimated development cost (adjustable against final project cost upon approved terms).',
    timeline: '1–2 days',
  },
  {
    name: 'Business & Corporate Website',
    price: '₹8,000 – ₹25,000',
    scope: 'Custom Next.js/React website, CMS, SEO structure, lead capture, analytics & performance optimization.',
    timeline: '2–4 weeks',
  },
  {
    name: 'E-Commerce / SaaS MVP',
    price: '₹25,000 – ₹75,000+',
    scope: 'Authentication, role-based dashboards, database, payment gateway, order/inventory workflows & APIs.',
    timeline: '4–8 weeks',
  },
  {
    name: 'BI, Automation & Custom AI Platform',
    price: 'Custom Quotation',
    scope: 'Power BI / Microsoft Fabric models, Excel/Python automation, n8n pipelines, or custom LLM workflows.',
    timeline: 'Scoped per project',
  },
];

export const DEFAULT_CAMPAIGN_FAQS = [
  {
    q: 'Is the first website really free?',
    a: 'Yes. One eligible business or entrepreneur will have the starter website development fee (up to 5 standard pages, responsive UI, contact form, basic SEO, and deployment assistance) completely waived. Domain, hosting, paid APIs, and third-party licenses remain separate unless agreed.',
  },
  {
    q: 'What does the ₹199 offer include?',
    a: 'The ₹199 Professional Website & Business Consultation is open to the first three eligible applicants and includes a 30-minute consultation, preliminary scope, technology recommendation, and estimated development cost. If we proceed with a full build, the ₹199 consultation fee is adjustable against your final project cost.',
  },
  {
    q: 'Is hosting included?',
    a: 'Domain registration, hosting, paid APIs, and third-party subscriptions are not included by default unless explicitly confirmed in your approved scope. Deployment guidance on your own account is included.',
  },
  {
    q: 'Can you build an advanced web application?',
    a: 'Yes. Custom SaaS MVPs, multi-role portals, e-commerce systems, HRMS, logistics dashboards, and AI-powered applications are scoped through a transparent project quotation.',
  },
  {
    q: 'Can you redesign my existing website?',
    a: 'Yes. You can share your existing website URL in the application form so we can audit performance, UX, SEO structure, and modernization options.',
  },
  {
    q: 'Will the website work on mobile devices?',
    a: 'Yes. Every website is engineered mobile-first and tested across 320px, 375px, 430px, tablet, laptop, and desktop viewports.',
  },
  {
    q: 'Can I manage website content myself?',
    a: 'Yes. Database-backed CMS and admin workflows can be included so your team can publish articles, update pages, and manage inquiries independently.',
  },
  {
    q: 'Can you automate my Excel reports?',
    a: 'Yes. Automated MIS reporting, ExcelJS/Python data pipelines, Power BI dashboards, and Microsoft Fabric lakehouse models are core consulting specialties.',
  },
  {
    q: 'Will I receive the source code?',
    a: 'Ownership, licensing, and source code repository arrangements are documented clearly before development begins.',
  },
  {
    q: 'Can you work with international clients?',
    a: 'Yes. Both Indian and international businesses can apply, with transparent scoping in INR or USD.',
  },
  {
    q: 'How long will development take?',
    a: 'Starter business websites typically take 7–14 days after content and scope approval; custom SaaS, e-commerce, and enterprise automation systems take 4–8+ weeks depending on complexity.',
  },
  {
    q: 'Is ongoing maintenance available?',
    a: 'Yes. Optional monthly maintenance, security patching, and feature iteration retainers are available after launch.',
  },
  {
    q: 'Do you guarantee Google rankings?',
    a: 'No. We implement clean technical SEO, semantic HTML, fast Core Web Vitals, and structured data, but search rankings depend on competition, domain history, and ongoing content.',
  },
];

export function isDiscoveryPaymentConfigured(): boolean {
  try {
    paymentConfig();
    return process.env.DEVELOPMENT_PAYMENT_ENABLED === 'true' ||
      process.env.COMMERCE_LIVE_CHECKOUT_ENABLED === 'true' ||
      process.env.COMMERCE_TEST_CHECKOUT_ENABLED === 'true';
  } catch {
    return false;
  }
}

export async function ensureDefaultCampaign() {
  const existing = await prisma.developmentCampaign.findUnique({
    where: { slug: INITIATIVE_CAMPAIGN_SLUG },
  });
  if (existing) return existing;

  return prisma.developmentCampaign.create({
    data: {
      name: "Build Your Digital Future — Founder's Development Initiative",
      slug: INITIATIVE_CAMPAIGN_SLUG,
      isActive: true,
      bannerEnabled: true,
      bannerText: "Launching My Founder's Development Initiative — Apply for a FREE Business Website or ₹199 Project Discovery.",
      bannerCta: 'Explore the Initiative',
      freeProjectCapacity: 1,
      discoveryCapacity: 3,
      discoveryPrice: 199,
      currency: 'INR',
      waitlistEnabled: true,
      pricingConfig: DEFAULT_PRICING_TIERS,
      faqConfig: DEFAULT_CAMPAIGN_FAQS,
    },
  });
}

export async function getCampaignSnapshot() {
  const campaign = await ensureDefaultCampaign();
  const now = new Date();
  const isExpired = Boolean(campaign.expiresAt && campaign.expiresAt.getTime() <= now.getTime());
  const isScheduled = Boolean(campaign.startsAt && campaign.startsAt.getTime() > now.getTime());
  const effectiveActive = campaign.isActive && !isExpired && !isScheduled;

  const allocations = await prisma.campaignAllocation.groupBy({
    by: ['offerType'],
    where: {
      campaignId: campaign.id,
      allocationStatus: 'ALLOCATED',
    },
    _count: { _all: true },
  });

  const freeAllocated = allocations.find((a) => a.offerType === 'FREE_PROJECT')?._count._all ?? 0;
  const discoveryAllocated = allocations.find((a) => a.offerType === 'DISCOVERY_199')?._count._all ?? 0;

  const freeRemaining = Math.max(0, campaign.freeProjectCapacity - freeAllocated);
  const discoveryRemaining = Math.max(0, campaign.discoveryCapacity - discoveryAllocated);

  return {
    id: campaign.id,
    name: campaign.name,
    slug: campaign.slug,
    isActive: effectiveActive,
    isExpired,
    isScheduled,
    bannerEnabled: campaign.bannerEnabled && effectiveActive,
    bannerText: campaign.bannerText,
    bannerCta: campaign.bannerCta,
    freeProjectCapacity: campaign.freeProjectCapacity,
    freeAllocated,
    freeRemaining,
    discoveryCapacity: campaign.discoveryCapacity,
    discoveryAllocated,
    discoveryRemaining,
    discoveryPrice: campaign.discoveryPrice,
    currency: campaign.currency,
    waitlistEnabled: campaign.waitlistEnabled,
    expiresAt: campaign.expiresAt?.toISOString() || null,
    startsAt: campaign.startsAt?.toISOString() || null,
    pricingTiers: Array.isArray(campaign.pricingConfig) ? (campaign.pricingConfig as typeof DEFAULT_PRICING_TIERS) : DEFAULT_PRICING_TIERS,
    faqs: Array.isArray(campaign.faqConfig) ? (campaign.faqConfig as typeof DEFAULT_CAMPAIGN_FAQS) : DEFAULT_CAMPAIGN_FAQS,
    paymentConfigured: isDiscoveryPaymentConfigured(),
  };
}

export function verifyRazorpayPaymentSignature(orderId: string, paymentId: string, signature: string): boolean {
  const { secret } = paymentConfig();
  const expected = crypto.createHmac('sha256', secret).update(`${orderId}|${paymentId}`).digest('hex');
  if (expected.length !== signature.length) return false;
  return crypto.timingSafeEqual(Buffer.from(expected, 'utf8'), Buffer.from(signature, 'utf8'));
}

export async function createDiscoveryRazorpayOrder(leadId: string, amountInr: number, customer: { name: string; email: string; phone: string }) {
  const { key } = paymentConfig();
  const amountMinor = amountInr * 100;
  const order = await providerCall(
    provider().orders.create({
      amount: amountMinor,
      currency: 'INR',
      receipt: `dev_disc_${leadId.slice(-12)}`,
      notes: { leadId, offer: 'DISCOVERY_199' },
    })
  );

  const payment = await prisma.developmentPayment.create({
    data: {
      leadId,
      amount: amountInr,
      currency: 'INR',
      provider: 'RAZORPAY',
      providerOrderId: order.id,
      paymentStatus: 'PENDING',
    },
  });

  return {
    paymentId: payment.id,
    razorpayOrderId: order.id,
    amountMinor,
    currency: 'INR',
    key,
    prefill: {
      name: customer.name,
      email: customer.email,
      contact: customer.phone,
    },
  };
}

export async function sendLeadSubmissionEmails(lead: {
  id: string;
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  projectCategory: string;
  projectName: string;
  selectedOffer: string;
  budgetRange: string;
  requirements: string;
}) {
  const config = emailConfiguration();
  if (!config.configured) return { sent: false, reason: 'Email delivery not configured' };

  const adminEmail = process.env.COMMERCE_ADMIN_EMAIL || process.env.EMAIL_FROM || 'info@dattasable.com';
  const site = process.env.NEXTAUTH_URL || 'https://dattasable.com';
  const adminUrl = `${site}/admin/development-leads`;

  try {
    await sendEmail(
      {
        to: lead.email,
        subject: 'Your Website Development Application Has Been Received',
        html: `
          <div style="font-family: var(--font-syne), sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #0a0a0a; color: #f4f4f5; border-radius: 10px; border: 1px solid #27272a;">
            <h2 style="color: #2862B0; margin-top: 0;">Application Received</h2>
            <p>Hi ${escapeHtml(lead.fullName)},</p>
            <p>Thank you for submitting your project requirements for the <strong>Founder's Website Development Initiative</strong>.</p>
            <p>Your application has been received successfully and will be reviewed based on your requirements, project scope and campaign eligibility.</p>
            <div style="background: #18181b; padding: 14px 16px; border-radius: 8px; margin: 18px 0; font-size: 14px;">
              <div><strong>Project:</strong> ${escapeHtml(lead.projectName)}</div>
              <div><strong>Category:</strong> ${escapeHtml(lead.projectCategory)}</div>
              <div><strong>Selected Offer:</strong> ${escapeHtml(lead.selectedOffer)}</div>
              <div><strong>Reference ID:</strong> ${escapeHtml(lead.id)}</div>
            </div>
            <p>We will contact you regarding the next steps.</p>
            <p>Thank you for considering us for your digital development requirements.</p>
            <p style="margin-bottom: 0;">Best regards,<br/><strong>Datta Sable</strong><br/><a href="${site}" style="color: #2862B0;">dattasable.com</a></p>
          </div>
        `,
      },
      `dev-lead-confirm-${lead.id}`,
      { namespace: 'development-initiative' }
    );

    await sendEmail(
      {
        to: adminEmail,
        subject: `[New Initiative Lead] ${lead.fullName} — ${lead.selectedOffer}`,
        html: `
          <div style="font-family: var(--font-syne), sans-serif; max-width: 640px; margin: 0 auto; padding: 24px; background: #09090b; color: #fafafa; border-radius: 10px; border: 1px solid #27272a;">
            <h2 style="color: #2862B0; margin-top: 0;">New Founder's Initiative Application</h2>
            <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 18px;">
              <tr><td style="padding: 6px 0; color: #a1a1aa;">Applicant</td><td><strong>${escapeHtml(lead.fullName)}</strong></td></tr>
              <tr><td style="padding: 6px 0; color: #a1a1aa;">Business</td><td>${escapeHtml(lead.businessName)}</td></tr>
              <tr><td style="padding: 6px 0; color: #a1a1aa;">Selected Offer</td><td><strong>${escapeHtml(lead.selectedOffer)}</strong></td></tr>
              <tr><td style="padding: 6px 0; color: #a1a1aa;">Category</td><td>${escapeHtml(lead.projectCategory)}</td></tr>
              <tr><td style="padding: 6px 0; color: #a1a1aa;">Budget</td><td>${escapeHtml(lead.budgetRange)}</td></tr>
              <tr><td style="padding: 6px 0; color: #a1a1aa;">Contact</td><td>${escapeHtml(lead.email)} | ${escapeHtml(lead.phone)} (${escapeHtml(lead.city)}, ${escapeHtml(lead.country)})</td></tr>
            </table>
            <div style="background: #18181b; padding: 14px; border-radius: 8px; margin-bottom: 18px; font-size: 14px;">
              <strong>Requirements:</strong><br/>${escapeHtml(lead.requirements)}
            </div>
            <a href="${adminUrl}" style="display: inline-block; background: #2862B0; color: #ffffff; padding: 10px 18px; border-radius: 6px; font-weight: bold; text-decoration: none;">Review Lead in Admin Panel</a>
          </div>
        `,
      },
      `dev-lead-admin-${lead.id}`,
      { namespace: 'development-initiative' }
    );

    return { sent: true };
  } catch (err) {
    console.warn('Lead email notification skipped/failed:', err instanceof Error ? err.message : err);
    return { sent: false };
  }
}
