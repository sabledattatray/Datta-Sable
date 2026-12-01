'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Check, CheckCircle2, Copy, Loader2, Share2, ShieldCheck } from 'lucide-react';
import styles from './FoundersInitiative.module.css';

export interface CampaignSnapshotDto {
  id: string;
  name: string;
  slug: string;
  isActive: boolean;
  isExpired: boolean;
  bannerEnabled: boolean;
  bannerText: string;
  bannerCta: string;
  freeProjectCapacity: number;
  freeAllocated: number;
  freeRemaining: number;
  discoveryCapacity: number;
  discoveryAllocated: number;
  discoveryRemaining: number;
  discoveryPrice: number;
  currency: string;
  waitlistEnabled: boolean;
  expiresAt: string | null;
  pricingTiers: { name: string; price: string; scope: string; timeline: string }[];
  faqs: { q: string; a: string }[];
  paymentConfigured: boolean;
}

const TOC_ITEMS = [
  { id: 'overview', label: '1. Campaign Overview' },
  { id: 'about-developer', label: '2. About Datta Sable' },
  { id: 'launch-offers', label: '3. Special Launch Offers' },
  { id: 'project-categories', label: '4. What We Can Build (12)' },
  { id: 'proof-of-work', label: '5. Verified Portfolio Evidence' },
  { id: 'tech-stack', label: '6. Technology Stack & Benefits' },
  { id: 'pricing', label: '7. Indicative Pricing' },
  { id: 'process', label: '8. 7-Step Development Process' },
  { id: 'eligibility', label: '9. Who Should Apply' },
  { id: 'faq', label: '10. Frequently Asked Questions' },
  { id: 'terms', label: '11. Campaign Terms' },
  { id: 'apply', label: '12. Submit Your Application' },
];

const PROJECT_CATEGORIES = [
  { num: '01', name: 'Business and Corporate Websites', fit: 'Small businesses, agencies, consultants', caps: ['Corporate profiles', 'Lead generation', 'CMS & SEO'] },
  { num: '02', name: 'Startup and SaaS Applications', fit: 'Founders & digital product teams', caps: ['SaaS MVPs', 'Multi-tenant auth', 'Subscriptions & APIs'] },
  { num: '03', name: 'E-Commerce Websites', fit: 'Retailers, wholesalers, D2C sellers', caps: ['Catalogues & carts', 'Payment gateways', 'Order & inventory'] },
  { num: '04', name: 'Logistics and Operations Management', fit: 'Logistics vendors & courier teams', caps: ['Booking portals', 'Hub MIS matrices', 'Agent telemetry'] },
  { num: '05', name: 'HRMS and Recruitment Platforms', fit: 'HR teams & growing organizations', caps: ['Candidate tracking', 'Attendance & payroll', 'Role portals'] },
  { num: '06', name: 'Business Intelligence and Analytics Platforms', fit: 'Leadership, finance & MIS teams', caps: ['Power BI & Fabric', 'Executive KPIs', 'Automated refreshes'] },
  { num: '07', name: 'Excel and Business Process Automation', fit: 'Teams replacing manual spreadsheets', caps: ['Workbook automation', 'SQL reconciliation', 'Scheduled exports'] },
  { num: '08', name: 'AI-Powered Applications', fit: 'Modern workflows & knowledge teams', caps: ['Document extraction', 'AI assistants', 'Deterministic routing'] },
  { num: '09', name: 'Professional Portfolio Websites', fit: 'Consultants, executives & creators', caps: ['Case studies', 'Resume showcases', 'Booking links'] },
  { num: '10', name: 'Education and Learning Platforms', fit: 'Trainers, institutes & course creators', caps: ['Course portals', 'Digital eBooks', 'Progress tracking'] },
  { num: '11', name: 'CRM and Lead Management Systems', fit: 'Sales & client services teams', caps: ['Lead pipelines', 'Follow-up logs', 'Conversion metrics'] },
  { num: '12', name: 'Custom Enterprise Web Applications', fit: 'Organizations with unique workflows', caps: ['Custom RBAC', 'ERP/API bridges', 'Audit logging'] },
];

const PROOF_PROJECTS = [
  {
    title: 'DattaSable.com — Full-Stack Content, BI & Commerce Platform',
    desc: 'Production Next.js 15, React, PostgreSQL, Prisma, Razorpay, and custom CMS/SEO engine running this platform.',
    img: '/images/dattasable.com.webp',
    href: '/portfolio',
    label: 'Explore Platform',
  },
  {
    title: 'Fabric Master — Microsoft Fabric Engineering & FinOps Workbench',
    desc: 'React, TypeScript, and Vite capacity planner covering 11 F-SKU tiers (F2–F2048), cost modeling, and 25 technical guides.',
    img: '/images/portfolio/fabric-home.webp',
    href: '/portfolio/fabric-master',
    label: 'View Case Study',
  },
  {
    title: 'Quick World Logistics — PAN-India Booking & Live MIS Portal',
    desc: 'Live Next.js 15 + MySQL + ExcelJS logistics platform with 18-column Hub MIS, 30s auto-refresh agent reports, and BigQuery fallback.',
    img: '/images/portfolio/quickworld-home.webp',
    href: '/portfolio/quick-world-logistics',
    label: 'View Case Study',
  },
  {
    title: 'Excel Dashboard Generator & Power BI Executive Suite',
    desc: 'Browser-based CSV/XLSX analytics studio with 32 templates alongside a 9-page reconciled Power BI retail architecture.',
    img: '/images/portfolio/excel-dashboard.webp',
    href: '/portfolio/excel-dashboard-generator',
    label: 'View Case Study',
  },
];

const PROCESS_STEPS = [
  { step: 'STEP 01', title: 'Submit Your Requirements', desc: 'Share your business goals, category, timeline, and offer preference through the structured application form below.' },
  { step: 'STEP 02', title: 'Project Discovery', desc: 'We review your current workflow, bottlenecks, and technical feasibility (or conduct a dedicated ₹199 discovery audit).' },
  { step: 'STEP 03', title: 'Scope and Proposal', desc: 'Receive a written breakdown of pages, features, architecture, delivery milestones, and transparent pricing.' },
  { step: 'STEP 04', title: 'Design and Development', desc: 'Iterative engineering using Next.js, React, TypeScript, and PostgreSQL with clean responsive UI.' },
  { step: 'STEP 05', title: 'Review and Testing', desc: 'Cross-device verification across 320px mobile to desktop, form validation, and Core Web Vitals checks.' },
  { step: 'STEP 06', title: 'Deployment', desc: 'Production launch assistance on your domain and hosting environment with HTTPS and SEO metadata.' },
  { step: 'STEP 07', title: 'Handover and Support', desc: 'Complete walkthrough, documentation, and optional ongoing maintenance or feature expansion.' },
];

const BUDGET_OPTIONS = [
  'Free initiative',
  'Below ₹5,000',
  '₹5,000–₹10,000',
  '₹10,000–₹25,000',
  '₹25,000–₹50,000',
  '₹50,000–₹1,00,000',
  'Above ₹1,00,000',
  'Need guidance',
];

function trackEvent(eventName: string, params?: Record<string, string | number | boolean>) {
  if (typeof window === 'undefined') return;
  try {
    const w = window as unknown as {
      gtag?: (...args: unknown[]) => void;
      umami?: { track?: (name: string, data?: Record<string, unknown>) => void };
    };
    if (typeof w.gtag === 'function') w.gtag('event', eventName, params || {});
    if (w.umami && typeof w.umami.track === 'function') w.umami.track(eventName, params || {});
  } catch {
    // Non-blocking telemetry
  }
}

export default function FoundersInitiativeView({
  post,
  campaign: initialCampaign,
  relatedPosts,
  isDraftPreview = false,
}: {
  post: { title: string; slug: string; date?: string; readTime?: number; excerpt?: string };
  campaign: CampaignSnapshotDto;
  relatedPosts: { slug: string; title: string; category: string; excerpt?: string }[];
  isDraftPreview?: boolean;
}) {
  const [campaign, setCampaign] = useState<CampaignSnapshotDto>(initialCampaign);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(PROJECT_CATEGORIES[0].name);
  const [selectedOffer, setSelectedOffer] = useState<'FREE_PROJECT' | 'DISCOVERY_199' | 'CUSTOM_WEBSITE' | 'BUSINESS_AUTOMATION' | 'ADVANCED_APP' | 'OTHER'>('FREE_PROJECT');
  const [formStarted, setFormStarted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submissionResult, setSubmissionResult] = useState<{
    leadId: string;
    status: string;
    waitlisted: boolean;
    paymentCompleted?: boolean;
  } | null>(null);

  const [form, setForm] = useState({
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    country: 'India',
    city: '',
    existingWebsite: '',
    projectName: '',
    requirements: '',
    existingChallenges: '',
    requiredFunctionality: '',
    budgetRange: 'Free initiative',
    expectedTimeline: '2–4 weeks',
    existingTech: '',
    hasDomain: false,
    hasHosting: false,
    hasBranding: false,
    hasContent: false,
    needsMaintenance: false,
    needsAdminDashboard: false,
    needsPaymentIntegration: false,
    privacyConsent: false,
    marketingConsent: false,
    honeypot: '',
  });

  const pricingRef = useRef<HTMLElement | null>(null);
  const pricingTracked = useRef(false);

  useEffect(() => {
    trackEvent('campaign_view', { campaign: campaign.slug });

    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      setProgress(total > 0 ? Math.min(100, Math.round((window.scrollY / total) * 100)) : 0);

      if (!pricingTracked.current && pricingRef.current) {
        const rect = pricingRef.current.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.8) {
          pricingTracked.current = true;
          trackEvent('pricing_view', { campaign: campaign.slug });
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [campaign.slug]);

  function refreshSnapshot() {
    fetch('/api/development-initiative')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.id) setCampaign(data);
      })
      .catch(() => {});
  }

  function jumpToForm(offer: typeof selectedOffer, category?: string) {
    setSelectedOffer(offer);
    if (category) setSelectedCategory(category);
    if (offer === 'FREE_PROJECT') {
      setForm((f) => ({ ...f, budgetRange: 'Free initiative' }));
      trackEvent('free_project_cta_click', { freeRemaining: campaign.freeRemaining });
    } else if (offer === 'DISCOVERY_199') {
      setForm((f) => ({ ...f, budgetRange: 'Below ₹5,000' }));
      trackEvent('discovery_cta_click', { discoveryRemaining: campaign.discoveryRemaining });
    }
    document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
  }

  function markStarted() {
    if (!formStarted) {
      setFormStarted(true);
      trackEvent('application_started', { campaign: campaign.slug });
    }
  }

  async function launchRazorpay(order: {
    razorpayOrderId: string;
    amountMinor: number;
    currency: string;
    key: string;
    prefill: { name: string; email: string; contact: string };
  }, leadId: string) {
    trackEvent('discovery_payment_started', { amount: campaign.discoveryPrice });

    const scriptLoaded = await new Promise<boolean>((resolve) => {
      if ((window as unknown as { Razorpay?: unknown }).Razorpay) return resolve(true);
      const s = document.createElement('script');
      s.src = 'https://checkout.razorpay.com/v1/checkout.js';
      s.onload = () => resolve(true);
      s.onerror = () => resolve(false);
      document.body.appendChild(s);
    });

    if (!scriptLoaded) {
      setSubmissionResult({ leadId, status: 'NEW', waitlisted: false, paymentCompleted: false });
      return;
    }

    const RazorpayCtor = (window as unknown as { Razorpay: new (opts: Record<string, unknown>) => { open: () => void } }).Razorpay;
    const rzp = new RazorpayCtor({
      key: order.key,
      amount: order.amountMinor,
      currency: order.currency,
      name: 'Datta Sable',
      description: 'Founder Initiative — Project Discovery (₹199)',
      order_id: order.razorpayOrderId,
      prefill: order.prefill,
      handler: async (resp: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => {
        const vr = await fetch('/api/development-initiative/payment/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            leadId,
            razorpayOrderId: resp.razorpay_order_id,
            razorpayPaymentId: resp.razorpay_payment_id,
            razorpaySignature: resp.razorpay_signature,
          }),
        });
        if (vr.ok) {
          trackEvent('discovery_payment_completed', { amount: campaign.discoveryPrice });
          setSubmissionResult({ leadId, status: 'NEW', waitlisted: false, paymentCompleted: true });
          refreshSnapshot();
        }
      },
      modal: {
        ondismiss: () => {
          setSubmissionResult({ leadId, status: 'NEW', waitlisted: false, paymentCompleted: false });
        },
      },
    });
    rzp.open();
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg('');
    if (!form.privacyConsent) {
      setErrorMsg('Please accept the Privacy Policy consent to submit your application.');
      return;
    }
    if (form.requirements.trim().length < 20) {
      setErrorMsg('Please describe your business requirements in at least 20 characters.');
      return;
    }

    setSubmitting(true);
    const search = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;

    try {
      const res = await fetch('/api/development-initiative', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          projectCategory: selectedCategory,
          selectedOffer,
          leadSource: search?.get('ref') || 'blog-campaign',
          utmSource: search?.get('utm_source') || undefined,
          utmMedium: search?.get('utm_medium') || undefined,
          utmCampaign: search?.get('utm_campaign') || undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        trackEvent('application_failed', { reason: data?.error || 'validation' });
        setErrorMsg(data?.error || 'Could not submit application. Please check your details.');
        return;
      }

      trackEvent(data.waitlisted ? 'waitlist_joined' : 'application_submitted', {
        offer: selectedOffer,
        category: selectedCategory,
      });

      if (data.razorpayOrder) {
        await launchRazorpay(data.razorpayOrder, data.leadId);
      } else {
        setSubmissionResult({
          leadId: data.leadId,
          status: data.status,
          waitlisted: Boolean(data.waitlisted),
        });
      }
      refreshSnapshot();
    } catch {
      trackEvent('application_failed', { reason: 'network' });
      setErrorMsg('Network error while submitting. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  const shareUrl = 'https://dattasable.com/blog/free-website-development-launch-offer';
  const shareTitle = encodeURIComponent(post.title);

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        image: 'https://dattasable.com/images/blog/free-website-development-launch-offer.webp',
        url: shareUrl,
        datePublished: post.date || '2026-12-01',
        author: { '@type': 'Person', name: 'Datta Sable', url: 'https://dattasable.com/about' },
        publisher: { '@type': 'Person', name: 'Datta Sable', url: 'https://dattasable.com' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://dattasable.com' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://dattasable.com/blog' },
          { '@type': 'ListItem', position: 3, name: 'Founder Development Initiative 2026', item: shareUrl },
        ],
      },
      {
        '@type': 'Service',
        name: 'Full-Stack Website Development & Business Automation',
        provider: { '@type': 'Person', name: 'Datta Sable', url: 'https://dattasable.com' },
        areaServed: ['IN', 'Global'],
        url: shareUrl,
      },
      {
        '@type': 'FAQPage',
        mainEntity: campaign.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <div className={styles.root}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />

      <div className={styles.progressTrack} aria-hidden="true">
        <div className={styles.progressFill} style={{ width: `${progress}%` }} />
      </div>

      {isDraftPreview && (
        <div className={styles.draftBanner}>
          ADMIN DRAFT PREVIEW — This campaign post is currently unpublished (`published: false`) and visible only to signed-in administrators.
        </div>
      )}

      <div className={styles.container}>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/blog">Blog</Link>
          <span>/</span>
          <span>Web Development</span>
        </nav>

        {/* Hero Section */}
        <header className={styles.hero}>
          <div className={styles.eyebrowRow}>
            <span className={styles.eyebrow}>Founder&apos;s Initiative 2026</span>
            <span className={styles.statusBadge}>
              {campaign.isActive ? 'Campaign Open · India & International' : 'Waitlist Open'}
            </span>
          </div>
          <h1>Your Business Deserves More Than Just a Website</h1>
          <p className={styles.heroLead}>
            I&apos;m offering to build your first business website for <strong>FREE</strong> (first selected project) and
            opening <strong>₹199 project discovery audits</strong> for the first three eligible inquiries — powered by
            Next.js, React, Node.js, PostgreSQL, AI, and business automation.
          </p>

          <div className={styles.metaRow}>
            <div className={styles.authorChip}>
              <Image src="/images/author.webp" alt="Datta Sable" width={32} height={32} style={{ borderRadius: '50%', objectFit: 'cover' }} />
              <span>Datta Sable · Full-Stack &amp; BI Architect</span>
            </div>
            <span>Published: {post.date || 'December 1, 2026'}</span>
            <span>{post.readTime || 14} min read</span>
          </div>

          <div className={styles.availabilityRow}>
            <div className={styles.slotBox}>
              <small>Offer 01 · Free Starter Website</small>
              <strong>
                {campaign.freeRemaining > 0
                  ? `${campaign.freeRemaining} of ${campaign.freeProjectCapacity} Slot Available`
                  : 'Allocated · Waitlist Open'}
              </strong>
            </div>
            <div className={styles.slotBox}>
              <small>Offer 02 · ₹{campaign.discoveryPrice} Discovery Audit</small>
              <strong>
                {campaign.discoveryRemaining > 0
                  ? `${campaign.discoveryRemaining} of ${campaign.discoveryCapacity} Slots Remaining`
                  : 'All Slots Allocated · Custom Quote Available'}
              </strong>
            </div>
          </div>

          <div className={styles.heroActions}>
            <button
              type="button"
              className={styles.btnPrimary}
              onClick={() => jumpToForm(campaign.freeRemaining > 0 ? 'FREE_PROJECT' : 'DISCOVERY_199')}
            >
              {campaign.freeRemaining > 0 ? 'Apply for Free Website' : 'Join Free Project Waitlist'}
              <ArrowUpRight size={16} />
            </button>
            <button
              type="button"
              className={styles.btnSecondary}
              onClick={() => jumpToForm('DISCOVERY_199')}
            >
              Book ₹{campaign.discoveryPrice} Discovery
            </button>
            <Link
              href="/portfolio"
              className={styles.btnSecondary}
              onClick={() => trackEvent('portfolio_click', { location: 'hero' })}
            >
              View Verified Portfolio
            </Link>
          </div>

          <div className={styles.techStrip}>
            {['Next.js 15', 'React 19', 'Node.js', 'TypeScript', 'PostgreSQL', 'Python', 'Power BI', 'Microsoft Fabric'].map((t) => (
              <span key={t} className={styles.techPill}>{t}</span>
            ))}
          </div>
        </header>

        {/* Mobile TOC */}
        <details className={styles.tocMobile}>
          <summary>Table of Contents (12 Sections)</summary>
          <ul className={styles.tocList} style={{ marginTop: 12 }}>
            {TOC_ITEMS.map((item) => (
              <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>
            ))}
          </ul>
        </details>

        <div className={styles.layout}>
          {/* Sticky Desktop TOC */}
          <aside className={styles.tocDesktop} aria-label="Table of Contents">
            <h2 className={styles.tocTitle}>On This Page</h2>
            <ul className={styles.tocList}>
              {TOC_ITEMS.map((item) => (
                <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>
              ))}
            </ul>
          </aside>

          <main className={styles.mainColumn}>
            {/* 1. Overview */}
            <section id="overview" className={styles.section}>
              <h2>1. Why I&apos;m Launching This Development Initiative</h2>
              <p>
                Starting or modernizing a business is hard. Many founders have a strong product or service, yet still depend
                entirely on WhatsApp threads, disconnected spreadsheets, or static brochure websites that fail to capture
                leads or streamline operations.
              </p>
              <p>
                I&apos;m launching <strong>Build Your Digital Future — Founder&apos;s Development Initiative</strong> to help
                genuine business owners, startups, and independent professionals access modern full-stack web engineering,
                business automation, and intelligent dashboards without unnecessary initial financial barriers.
              </p>
            </section>

            {/* 2. About the Developer */}
            <section id="about-developer" className={styles.section}>
              <h2>2. About the Developer — Datta Sable</h2>
              <p>
                I&apos;m <strong>Datta Sable</strong>, an independent Business Intelligence, data engineering, and automation
                consultant with over 10 years of professional experience across MIS reporting, analytics, workflow
                automation, and full-stack web software (<Link href="/about" style={{ color: 'var(--accent)' }}>read full background</Link>).
              </p>
              <p>A modern business website should never be passive digital decoration. It should actively help you:</p>
              <ul>
                <li>Generate qualified inbound inquiries and capture structured client requirements.</li>
                <li>Eliminate repetitive manual spreadsheet and WhatsApp copy-pasting.</li>
                <li>Establish technical credibility with fast performance and clean UX.</li>
                <li>Provide real operational visibility through dashboards and databases.</li>
              </ul>
            </section>

            {/* 3. Special Launch Offers */}
            <section id="launch-offers" className={styles.section}>
              <h2>3. Special Founder&apos;s Launch Offers</h2>
              <p>Availability below reflects actual administrator-approved allocations in real time—never artificial countdowns.</p>
              <div className={styles.offerGrid}>
                <article className={`${styles.offerCard} ${styles.offerCardHighlight}`}>
                  <span className={styles.offerBadge}>Offer 01 · {campaign.freeRemaining > 0 ? `${campaign.freeRemaining} Slot Left` : 'Waitlist Open'}</span>
                  <h3>First Selected Website</h3>
                  <div className={styles.offerPrice}>FREE</div>
                  <ul className={styles.offerList}>
                    <li><Check size={15} color="var(--accent)" /> Up to 5 standard responsive pages</li>
                    <li><Check size={15} color="var(--accent)" /> Home, About, Services, Contact + 1 page</li>
                    <li><Check size={15} color="var(--accent)" /> Inquiry form, basic SEO &amp; mobile polish</li>
                    <li><Check size={15} color="var(--accent)" /> Deployment assistance &amp; 1 revision round</li>
                  </ul>
                  <button
                    type="button"
                    className={styles.btnPrimary}
                    onClick={() => jumpToForm('FREE_PROJECT')}
                  >
                    {campaign.freeRemaining > 0 ? 'Apply for Free Project' : 'Join Free Project Waitlist'}
                  </button>
                </article>

                <article className={styles.offerCard}>
                  <span className={styles.offerBadge}>Offer 02 · {campaign.discoveryRemaining > 0 ? `${campaign.discoveryRemaining}/${campaign.discoveryCapacity} Slots Left` : 'Slots Filled'}</span>
                  <h3>Project Discovery Audit</h3>
                  <div className={styles.offerPrice}>₹{campaign.discoveryPrice}</div>
                  <ul className={styles.offerList}>
                    <li><Check size={15} color="var(--accent)" /> Business &amp; existing site review</li>
                    <li><Check size={15} color="var(--accent)" /> Feature &amp; tech stack recommendation</li>
                    <li><Check size={15} color="var(--accent)" /> Preliminary scope, timeline &amp; cost estimate</li>
                    <li><Check size={15} color="var(--accent)" /> Automation &amp; BI opportunity roadmap</li>
                  </ul>
                  <button
                    type="button"
                    className={styles.btnSecondary}
                    onClick={() => jumpToForm(campaign.discoveryRemaining > 0 ? 'DISCOVERY_199' : 'CUSTOM_WEBSITE')}
                  >
                    {campaign.discoveryRemaining > 0 ? `Book ₹${campaign.discoveryPrice} Discovery` : 'Request Custom Quote'}
                  </button>
                </article>

                <article className={styles.offerCard}>
                  <span className={styles.offerBadge}>Offer 03 · Always Open</span>
                  <h3>Custom Development</h3>
                  <div className={styles.offerPrice}>Custom Quote</div>
                  <ul className={styles.offerList}>
                    <li><Check size={15} color="var(--accent)" /> SaaS MVPs, e-commerce &amp; portals</li>
                    <li><Check size={15} color="var(--accent)" /> Power BI, Fabric &amp; Excel automation</li>
                    <li><Check size={15} color="var(--accent)" /> AI workflows, APIs &amp; payment gateways</li>
                    <li><Check size={15} color="var(--accent)" /> Zero unnecessary lock-in subscriptions</li>
                  </ul>
                  <button
                    type="button"
                    className={styles.btnSecondary}
                    onClick={() => jumpToForm('CUSTOM_WEBSITE')}
                  >
                    Request Quotation
                  </button>
                </article>
              </div>
            </section>

            {/* 4. 12 Project Categories */}
            <section id="project-categories" className={styles.section}>
              <h2>4. What Kind of Projects Can We Build?</h2>
              <p>Click any category below to pre-select it in your application form.</p>
              <div className={styles.categoryGrid}>
                {PROJECT_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat.name;
                  return (
                    <button
                      type="button"
                      key={cat.num}
                      className={`${styles.categoryCard} ${active ? styles.categoryCardActive : ''}`}
                      onClick={() => {
                        setSelectedCategory(cat.name);
                        trackEvent('project_category_click', { category: cat.name });
                        document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                    >
                      <span className={styles.categoryNum}>{cat.num} / CATEGORY</span>
                      <h3>{cat.name}</h3>
                      <p>{cat.fit}</p>
                      <div className={styles.categoryChips}>
                        {cat.caps.map((c) => <span key={c}>{c}</span>)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 5. Proof of Work */}
            <section id="proof-of-work" className={styles.section}>
              <h2>5. Proof of Work — Verified Real Projects</h2>
              <p>
                Every system below is a genuine live platform or documented repository engineered by Datta Sable—no fabricated
                client dashboards or stock mockups.
              </p>
              <div className={styles.proofGrid}>
                {PROOF_PROJECTS.map((proj) => (
                  <article key={proj.title} className={styles.proofCard}>
                    <div className={styles.proofImgWrap}>
                      <Image src={proj.img} alt={proj.title} fill sizes="(max-width: 680px) 100vw, 450px" style={{ objectFit: 'cover', objectPosition: 'top' }} />
                    </div>
                    <div className={styles.proofBody}>
                      <h3>{proj.title}</h3>
                      <p>{proj.desc}</p>
                      <Link
                        href={proj.href}
                        className={styles.proofLink}
                        onClick={() => trackEvent('portfolio_click', { project: proj.title })}
                      >
                        {proj.label} <ArrowUpRight size={14} />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* 6. Technology Stack */}
            <section id="tech-stack" className={styles.section}>
              <h2>6. Modern Technology Stack &amp; Why It Matters</h2>
              <p>
                Choosing Next.js, React, Node.js, TypeScript, and PostgreSQL over bloated legacy templates directly improves
                page speed, mobile responsiveness, search engine crawlability, security, and future scalability into SaaS or
                internal automation dashboards.
              </p>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Layer</th>
                      <th>Technologies</th>
                      <th>Business Benefit</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td><strong>Frontend</strong></td><td>Next.js 15, React 19, TypeScript, Tailwind CSS</td><td>Fast SSR/SSG, Core Web Vitals, accessible UI</td></tr>
                    <tr><td><strong>Backend &amp; APIs</strong></td><td>Node.js, Next.js Route Handlers, Python, FastAPI</td><td>Type-safe validation, clean integrations</td></tr>
                    <tr><td><strong>Databases</strong></td><td>PostgreSQL, MySQL, Prisma ORM, SQL Server</td><td>ACID transactions, reliable schema migrations</td></tr>
                    <tr><td><strong>BI &amp; Automation</strong></td><td>Power BI, Microsoft Fabric, ExcelJS, n8n</td><td>Automated MIS reporting &amp; executive visibility</td></tr>
                    <tr><td><strong>AI &amp; Deployment</strong></td><td>Structured LLM Workflows, Hostinger Node.js, Vercel</td><td>Deterministic routing &amp; zero-downtime releases</td></tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* 7. Indicative Pricing */}
            <section id="pricing" ref={pricingRef} className={styles.section}>
              <h2>7. Indicative Development Pricing</h2>
              <p>Transparent starting ranges—final quotations depend strictly on agreed scope and features.</p>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Tier</th>
                      <th>Indicative Pricing</th>
                      <th>Typical Scope</th>
                      <th>Timeline</th>
                    </tr>
                  </thead>
                  <tbody>
                    {campaign.pricingTiers.map((tier) => (
                      <tr key={tier.name}>
                        <td><strong>{tier.name}</strong></td>
                        <td><strong>{tier.price}</strong></td>
                        <td>{tier.scope}</td>
                        <td>{tier.timeline}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 8. Development Process */}
            <section id="process" className={styles.section}>
              <h2>8. How the 7-Step Development Process Works</h2>
              <div className={styles.processGrid}>
                {PROCESS_STEPS.map((s) => (
                  <div key={s.step} className={styles.processCard}>
                    <span>{s.step}</span>
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 9. Eligibility */}
            <section id="eligibility" className={styles.section}>
              <h2>9. Who Should Apply?</h2>
              <ul>
                <li>Small businesses, agencies, and service providers needing a credible digital presence.</li>
                <li>Startup founders validating an MVP, booking portal, or SaaS workflow.</li>
                <li>Operations, logistics, and finance teams drowning in manual Excel reporting.</li>
                <li>Consultants, educators, and professionals seeking a high-converting portfolio or platform.</li>
              </ul>
              <p>
                Looking for deeper technical reading first? Explore our{' '}
                <Link href="/services" style={{ color: 'var(--accent)' }}>Services</Link>,{' '}
                <Link href="/blog/microsoft-fabric-architecture-explained-2026" style={{ color: 'var(--accent)' }}>Microsoft Fabric Architecture Guide</Link>, or{' '}
                <a href="https://fabric.dattasable.com/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>Fabric Master Platform</a>.
              </p>
            </section>

            {/* 10. FAQ */}
            <section id="faq" className={styles.section}>
              <h2>10. Frequently Asked Questions</h2>
              <div className={styles.faqList}>
                {campaign.faqs.map((item) => (
                  <details key={item.q} className={styles.faqItem}>
                    <summary>{item.q}</summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </div>
            </section>

            {/* 11. Terms */}
            <section id="terms" className={styles.section}>
              <h2>11. Campaign Terms &amp; Transparency</h2>
              <ul>
                <li>One eligible project will be selected for free starter website development based on feasibility and scope.</li>
                <li>The ₹{campaign.discoveryPrice} discovery offer applies to the first {campaign.discoveryCapacity} eligible discovery bookings.</li>
                <li>Domain registration, hosting, paid APIs, and third-party subscriptions are excluded unless explicitly agreed.</li>
                <li>Ownership, licensing, and source code terms are documented before development starts; no search ranking or revenue guarantees are made.</li>
                <li>Review our <Link href="/refund-policy" style={{ color: 'var(--accent)' }}>Refund Policy</Link> and <Link href="/privacy" style={{ color: 'var(--accent)' }}>Privacy Policy</Link> before payment.</li>
              </ul>
            </section>

            {/* 12. Application Form */}
            <section id="apply" className={styles.formSection}>
              <span className={styles.eyebrow}>Application Form</span>
              <h2 style={{ marginTop: 12 }}>Apply for the Founder&apos;s Development Initiative</h2>
              <p style={{ color: 'var(--muted)', fontSize: 14.5 }}>
                Complete the project brief below. You&apos;ll receive an immediate confirmation email with your reference ID.
              </p>

              {submissionResult ? (
                <div className={styles.successBox}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <CheckCircle2 size={22} color="var(--accent)" />
                    <strong style={{ fontSize: 18 }}>
                      {submissionResult.waitlisted ? 'Waitlist Application Received' : 'Application Received Successfully'}
                    </strong>
                  </div>
                  <p style={{ color: 'var(--text)', fontSize: 14.5, marginBottom: 8 }}>
                    Reference ID: <code>{submissionResult.leadId}</code> · Status: <strong>{submissionResult.status}</strong>
                  </p>
                  {submissionResult.paymentCompleted && (
                    <p style={{ color: 'var(--accent)', fontSize: 14, fontWeight: 600 }}>
                      Razorpay ₹{campaign.discoveryPrice} discovery payment verified and recorded!
                    </p>
                  )}
                  <p style={{ color: 'var(--muted)', fontSize: 14, marginBottom: 0 }}>
                    We&apos;ve sent a confirmation email and will contact you shortly regarding next steps.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} onFocus={markStarted}>
                  <input
                    type="text"
                    name="honeypot"
                    value={form.honeypot}
                    onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
                    style={{ display: 'none' }}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  <div className={styles.formGrid}>
                    <div className={styles.field}>
                      <label htmlFor="fullName">Full Name *</label>
                      <input id="fullName" required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="Your full name" />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="businessName">Business / Organization Name *</label>
                      <input id="businessName" required value={form.businessName} onChange={(e) => setForm({ ...form, businessName: e.target.value })} placeholder="Company or startup name" />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="email">Email Address *</label>
                      <input id="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="phone">Phone / WhatsApp Number *</label>
                      <input id="phone" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 98XXXXXXXX" />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="country">Country *</label>
                      <input id="country" required value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="city">City *</label>
                      <input id="city" required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="Mumbai, Bengaluru, etc." />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="existingWebsite">Existing Website URL (Optional)</label>
                      <input id="existingWebsite" value={form.existingWebsite} onChange={(e) => setForm({ ...form, existingWebsite: e.target.value })} placeholder="https://..." />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="projectCategory">Project Category *</label>
                      <select id="projectCategory" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                        {PROJECT_CATEGORIES.map((c) => <option key={c.num} value={c.name}>{c.name}</option>)}
                      </select>
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="projectName">Project Name *</label>
                      <input id="projectName" required value={form.projectName} onChange={(e) => setForm({ ...form, projectName: e.target.value })} placeholder="e.g. B2B Logistics Portal" />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="selectedOffer">Offer Selection *</label>
                      <select id="selectedOffer" value={selectedOffer} onChange={(e) => setSelectedOffer(e.target.value as typeof selectedOffer)}>
                        <option value="FREE_PROJECT">
                          {campaign.freeRemaining > 0 ? 'Apply for Free Starter Website (1 Slot)' : 'Join Free Project Waitlist'}
                        </option>
                        <option value="DISCOVERY_199">
                          ₹{campaign.discoveryPrice} Project Discovery ({campaign.discoveryRemaining > 0 ? `${campaign.discoveryRemaining} slots left` : 'Waitlist'})
                        </option>
                        <option value="CUSTOM_WEBSITE">Custom Website Development</option>
                        <option value="BUSINESS_AUTOMATION">Business Automation &amp; BI</option>
                        <option value="ADVANCED_APP">Advanced SaaS / Web Application</option>
                        <option value="OTHER">Other Requirements</option>
                      </select>
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="budgetRange">Estimated Budget *</label>
                      <select id="budgetRange" value={form.budgetRange} onChange={(e) => setForm({ ...form, budgetRange: e.target.value })}>
                        {BUDGET_OPTIONS.map((b) => <option key={b} value={b}>{b}</option>)}
                      </select>
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="expectedTimeline">Expected Timeline *</label>
                      <input id="expectedTimeline" required value={form.expectedTimeline} onChange={(e) => setForm({ ...form, expectedTimeline: e.target.value })} placeholder="e.g. 2–4 weeks" />
                    </div>
                    <div className={`${styles.field} ${styles.fieldFull}`}>
                      <label htmlFor="existingTech">Existing Technology Stack (Optional)</label>
                      <input id="existingTech" value={form.existingTech} onChange={(e) => setForm({ ...form, existingTech: e.target.value })} placeholder="e.g. WordPress, Excel, SQL Server, Shopify" />
                    </div>
                    <div className={`${styles.field} ${styles.fieldFull}`}>
                      <label htmlFor="requirements">Detailed Business Requirements *</label>
                      <textarea id="requirements" required rows={4} value={form.requirements} onChange={(e) => setForm({ ...form, requirements: e.target.value })} placeholder="Describe your business, goals, target users, and what you want built..." />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="existingChallenges">Existing Challenges (Optional)</label>
                      <textarea id="existingChallenges" rows={3} value={form.existingChallenges} onChange={(e) => setForm({ ...form, existingChallenges: e.target.value })} placeholder="Manual spreadsheets, slow site, no lead tracking..." />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="requiredFunctionality">Required Functionality (Optional)</label>
                      <textarea id="requiredFunctionality" rows={3} value={form.requiredFunctionality} onChange={(e) => setForm({ ...form, requiredFunctionality: e.target.value })} placeholder="Auth, admin panel, reports, payments..." />
                    </div>

                    <div className={`${styles.field} ${styles.fieldFull}`}>
                      <label>Additional Project Readiness &amp; Features</label>
                      <div className={styles.checkboxGrid}>
                        {[
                          ['hasDomain', 'Domain already purchased'],
                          ['hasHosting', 'Hosting already available'],
                          ['hasBranding', 'Logo & branding available'],
                          ['hasContent', 'Website content ready'],
                          ['needsMaintenance', 'Require ongoing maintenance'],
                          ['needsAdminDashboard', 'Require admin dashboard'],
                          ['needsPaymentIntegration', 'Require payment integration'],
                        ].map(([key, label]) => (
                          <label key={key} className={styles.checkLabel}>
                            <input
                              type="checkbox"
                              checked={Boolean(form[key as keyof typeof form])}
                              onChange={(e) => setForm({ ...form, [key]: e.target.checked })}
                            />
                            <span>{label}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className={`${styles.field} ${styles.fieldFull}`} style={{ paddingTop: 8, borderTop: '1px solid var(--border)' }}>
                      <label className={styles.checkLabel} style={{ color: 'var(--text)', marginBottom: 10 }}>
                        <input
                          type="checkbox"
                          required
                          checked={form.privacyConsent}
                          onChange={(e) => setForm({ ...form, privacyConsent: e.target.checked })}
                        />
                        <span>
                          I consent to Datta Sable processing my submitted project inquiry under the{' '}
                          <Link href="/privacy" style={{ color: 'var(--accent)' }}>Privacy Policy</Link>. *
                        </span>
                      </label>
                      <label className={styles.checkLabel}>
                        <input
                          type="checkbox"
                          checked={form.marketingConsent}
                          onChange={(e) => setForm({ ...form, marketingConsent: e.target.checked })}
                        />
                        <span>Optional: Send me occasional technical updates and engineering guides.</span>
                      </label>
                    </div>
                  </div>

                  {errorMsg && <div className={styles.errorBox} role="alert">{errorMsg}</div>}

                  <div style={{ marginTop: 22, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14 }}>
                    <button type="submit" className={styles.btnPrimary} disabled={submitting}>
                      {submitting ? <><Loader2 size={16} className="animate-spin" /> Submitting...</> : 'Submit Application'}
                    </button>
                    <span style={{ fontSize: 12.5, color: 'var(--muted)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <ShieldCheck size={15} color="var(--accent)" />
                      {selectedOffer === 'DISCOVERY_199' && !campaign.paymentConfigured
                        ? 'Inquiry-first flow: payment link arranged only after eligibility confirmation.'
                        : 'Protected by server-side validation and spam filtering.'}
                    </span>
                  </div>
                </form>
              )}
            </section>

            {/* Social Sharing & Related */}
            <section className={styles.section}>
              <h2>Share This Initiative</h2>
              <div className={styles.shareRow}>
                <a className={styles.btnSecondary} href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noopener noreferrer">
                  <Share2 size={14} /> LinkedIn
                </a>
                <a className={styles.btnSecondary} href={`https://wa.me/?text=${shareTitle}%20${encodeURIComponent(shareUrl)}`} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
                <button
                  type="button"
                  className={styles.btnSecondary}
                  onClick={() => {
                    navigator.clipboard?.writeText(shareUrl);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }}
                >
                  <Copy size={14} /> {copied ? 'Link Copied' : 'Copy Link'}
                </button>
              </div>

              {relatedPosts.length > 0 && (
                <div style={{ marginTop: 32 }}>
                  <h3>Related Engineering Guides</h3>
                  <div className={styles.processGrid}>
                    {relatedPosts.map((rp) => (
                      <Link key={rp.slug} href={`/blog/${rp.slug}`} className={styles.processCard} style={{ textDecoration: 'none', color: 'inherit' }}>
                        <span>{rp.category}</span>
                        <h3>{rp.title}</h3>
                        <p>{rp.excerpt?.slice(0, 120)}...</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
