'use client';

import { useCallback } from 'react';
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Check, CheckCircle2, Copy, Loader2, Share2, ShieldCheck, Globe2, MessagesSquare, UserRound, Layers3, FileCheck2 } from 'lucide-react';
import styles from './FoundersInitiative.module.css';
import applicationStyles from './InitiativeApplication.module.css';

const OFFER_NAMES = {
  FREE_PROJECT: 'Free Starter Website',
  DISCOVERY_199: 'Professional Consultation',
  CUSTOM_WEBSITE: 'Custom Website Development',
  BUSINESS_AUTOMATION: 'Business Automation & BI',
  ADVANCED_APP: 'Advanced SaaS / Web Application',
  OTHER: 'Other Requirements',
};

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
  { id: 'launch-offers', label: '3. Launch Offers & Terms' },
  { id: 'project-categories', label: '4. What I Can Build (12)' },
  { id: 'proof-of-work', label: '5. Portfolio Case Studies' },
  { id: 'tech-stack', label: '6. Technology & Outcomes' },
  { id: 'pricing', label: '7. Indicative Pricing' },
  { id: 'process', label: '8. 7-Step Process' },
  { id: 'eligibility', label: '9. Who Should Apply' },
  { id: 'faq', label: '10. Frequently Asked Questions' },
  { id: 'terms', label: '11. Transparency & Expenses' },
  { id: 'apply', label: '12. Submit Your Application' },
];

const PROJECT_CATEGORIES = [
  { num: '01', name: 'Business and Corporate Websites', fit: 'Small businesses, agencies, consultants', caps: ['Generate more inquiries', 'Lead capture', 'SEO foundation'] },
  { num: '02', name: 'Startup and SaaS Applications', fit: 'Founders & digital product teams', caps: ['SaaS MVPs', 'Role-based auth', 'Subscriptions & APIs'] },
  { num: '03', name: 'E-Commerce Websites', fit: 'Retailers, wholesalers, D2C sellers', caps: ['Catalogues & carts', 'Payment gateways', 'Order tracking'] },
  { num: '04', name: 'Logistics and Operations Management', fit: 'Logistics vendors & courier teams', caps: ['Booking portals', 'Centralized MIS', 'Agent telemetry'] },
  { num: '05', name: 'HRMS and Recruitment Platforms', fit: 'HR teams & growing organizations', caps: ['Candidate tracking', 'Attendance & payroll', 'Role portals'] },
  { num: '06', name: 'Business Intelligence and Analytics Platforms', fit: 'Leadership, finance & MIS teams', caps: ['Power BI & Fabric', 'Executive KPIs', 'Better decisions'] },
  { num: '07', name: 'Excel and Business Process Automation', fit: 'Teams replacing manual spreadsheets', caps: ['Save operational time', 'Automate reporting', 'Scheduled exports'] },
  { num: '08', name: 'AI-Powered Applications', fit: 'Modern workflows & knowledge teams', caps: ['Document extraction', 'AI assistants', 'Deterministic routing'] },
  { num: '09', name: 'Professional Portfolio Websites', fit: 'Consultants, executives & creators', caps: ['Case studies', 'Credentials', 'Booking links'] },
  { num: '10', name: 'Education and Learning Platforms', fit: 'Trainers, institutes & course creators', caps: ['Course portals', 'Digital eBooks', 'Progress tracking'] },
  { num: '11', name: 'CRM and Lead Management Systems', fit: 'Sales & client services teams', caps: ['Lead pipelines', 'Follow-up logs', 'Conversion metrics'] },
  { num: '12', name: 'Custom Enterprise Web Applications', fit: 'Organizations with unique workflows', caps: ['Custom RBAC', 'ERP/API bridges', 'Audit logging'] },
];

const PROOF_PROJECTS = [
  {
    title: 'DattaSable.com',
    status: 'Verified Live Production',
    img: '/images/datta-sable-og.webp',
    problem: 'Needed a unified independent consulting platform combining editorial publishing, digital product delivery, and structured client intake.',
    solution: 'Built a full-stack Next.js and PostgreSQL platform with custom CMS workflows, automated SEO checks, and transactional lead intake.',
    functionality: 'Dynamic blog engine, lead & slot allocation API, admin review portal, and automated email confirmations.',
    stack: 'Next.js 15, React 19, TypeScript, PostgreSQL, Prisma ORM',
    href: '/portfolio',
    label: 'Explore Portfolio',
  },
  {
    title: 'Fabric Master',
    status: 'Verified Live · fabric.dattasable.com',
    img: '/images/portfolio/fabric-home.webp',
    problem: 'Data engineering teams lacked a quick, accurate way to estimate Microsoft Fabric F-SKU capacity costs and governance trade-offs.',
    solution: 'Engineered an interactive Microsoft Fabric capacity planner and architecture reference workbench.',
    functionality: 'Covers 11 F-SKU tiers (F2–F2048), interactive cost modeling, and 25 structured technical guides.',
    stack: 'React, TypeScript, Vite, FinOps Modeling',
    href: '/portfolio/fabric-master',
    label: 'View Case Study',
  },
  {
    title: 'Quick World Logistics',
    status: 'Verified Live Production',
    img: '/images/portfolio/quickworld-home.webp',
    problem: 'Manual courier booking tracking and fragmented hub spreadsheets slowed down daily operations and MIS reporting.',
    solution: 'Delivered a live booking and operations MIS web portal with automated reporting exports and resilient data fallback.',
    functionality: '18-column Hub MIS matrix, 30-second auto-refresh agent telemetry, ExcelJS exports, and BigQuery fallback.',
    stack: 'Next.js 15, MySQL, ExcelJS, Google BigQuery',
    href: '/portfolio/quick-world-logistics',
    label: 'View Case Study',
  },
  {
    title: 'Excel Dashboard Generator',
    status: 'Verified Live Case Study',
    img: '/images/portfolio/excel-dashboard.webp',
    problem: 'Business teams spent hours manually formatting CSV and XLSX exports before leadership could review weekly KPIs.',
    solution: 'Created a browser-based CSV/XLSX analytics studio paired with a reconciled Power BI retail reporting architecture.',
    functionality: '32 instant browser-side dashboard templates and a 9-page reconciled Power BI executive suite.',
    stack: 'React, SheetJS, Power BI, DAX, SQL',
    href: '/portfolio/excel-dashboard-generator',
    label: 'View Case Study',
  },
];

const PROCESS_STEPS = [
  { step: 'STEP 01', title: 'Submit Your Application', desc: 'Share your contact details, project category, goals, and timeline in the three-step brief below.' },
  { step: 'STEP 02', title: 'Consultation & Feasibility', desc: 'I review your workflow and goals—or conduct a proposed 30-minute Professional Website & Business Consultation.' },
  { step: 'STEP 03', title: 'Written Scope & Estimate', desc: 'Receive a clear breakdown of pages, features, recommended technology stack, milestones, and estimated cost.' },
  { step: 'STEP 04', title: 'Design & Engineering', desc: 'Iterative development using Next.js, React, TypeScript, and PostgreSQL with clean responsive layouts.' },
  { step: 'STEP 05', title: 'Review & Verification', desc: 'Cross-device testing from 320px mobile to desktop, form validation checks, and Core Web Vitals verification.' },
  { step: 'STEP 06', title: 'Production Launch', desc: 'Deployment assistance on your domain and hosting environment with HTTPS, SEO metadata, and analytics.' },
  { step: 'STEP 07', title: 'Handover & Guidance', desc: 'Walkthrough of your platform, documentation, and optional ongoing maintenance or feature expansion.' },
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
  embedOnly = false,
}: {
  post: { title: string; slug: string; date?: string; readTime?: number; excerpt?: string; published?: boolean };
  campaign: CampaignSnapshotDto;
  relatedPosts: { slug: string; title: string; category: string; excerpt?: string }[];
  isDraftPreview?: boolean;
  embedOnly?: boolean;
}) {
  const [campaign, setCampaign] = useState<CampaignSnapshotDto>(initialCampaign);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedCategory, setSelectedCategory] = useState(PROJECT_CATEGORIES[0].name);
  const [selectedOffer, setSelectedOffer] = useState<
    'FREE_PROJECT' | 'DISCOVERY_199' | 'CUSTOM_WEBSITE' | 'BUSINESS_AUTOMATION' | 'ADVANCED_APP' | 'OTHER'
  >('FREE_PROJECT');
  const [formStarted, setFormStarted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [pendingOrder, setPendingOrder] = useState<{
    razorpayOrderId: string;
    amountMinor: number;
    currency: string;
    key: string;
    prefill: { name: string; email: string; contact: string };
  } | null>(null);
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

  const jumpToForm = useCallback((offer: typeof selectedOffer, category?: string) => {
    setSelectedOffer(offer);
    if (category) setSelectedCategory(category);
    if (offer === 'FREE_PROJECT') {
      setForm(f => ({ ...f, budgetRange: 'Free initiative' }));
      trackEvent('free_project_cta_click', { freeRemaining: campaign.freeRemaining });
    } else if (offer === 'DISCOVERY_199') {
      setForm(f => ({ ...f, budgetRange: 'Below ₹5,000' }));
      trackEvent('discovery_cta_click', { discoveryRemaining: campaign.discoveryRemaining });
    }
    document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
  }, [campaign.freeRemaining, campaign.discoveryRemaining]);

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

    const onHashOrClick = (ev: MouseEvent) => {
      const anchor = (ev.target as HTMLElement | null)?.closest('a[href^="#apply-"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (hash === '#apply-free') {
        ev.preventDefault();
        jumpToForm('FREE_PROJECT');
      } else if (hash === '#apply-consultation') {
        ev.preventDefault();
        jumpToForm('DISCOVERY_199');
      } else if (hash === '#apply-custom') {
        ev.preventDefault();
        jumpToForm('CUSTOM_WEBSITE');
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('click', onHashOrClick);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('click', onHashOrClick);
    };
  }, [campaign.slug, jumpToForm]);

  function refreshSnapshot() {
    fetch('/api/development-initiative')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.id) setCampaign(data);
      })
      .catch(() => {});
  }

  

  function markStarted() {
    if (!formStarted) {
      setFormStarted(true);
      trackEvent('application_started', { campaign: campaign.slug });
    }
  }

  function validateStep(currentStep: 1 | 2): boolean {
    setErrorMsg('');
    if (currentStep === 1) {
      if (form.fullName.trim().length < 2) {
        setErrorMsg('Please enter your full name (at least 2 characters).');
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        setErrorMsg('Please enter a valid email address.');
        return false;
      }
      return true;
    }

    if (form.projectName.trim().length < 2) {
      setErrorMsg('Please enter a short project name or title.');
      return false;
    }
    if (form.expectedTimeline.trim().length < 2) {
      setErrorMsg('Please specify your expected timeline.');
      return false;
    }
    if (form.requirements.trim().length < 20) {
      setErrorMsg('Please describe your business requirements in at least 20 characters.');
      return false;
    }
    return true;
  }

  function goToNextStep() {
    if (step === 1 && validateStep(1)) {
      setStep(2);
    } else if (step === 2 && validateStep(2)) {
      setStep(3);
    }
  }

  async function launchRazorpay(
    order: {
      razorpayOrderId: string;
      amountMinor: number;
      currency: string;
      key: string;
      prefill: { name: string; email: string; contact: string };
    },
    leadId: string
  ) {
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
      setErrorMsg('Unable to load Razorpay checkout. Please use the payment button below.');
      setSubmissionResult({ leadId, status: 'NEW', waitlisted: false, paymentCompleted: false });
      return;
    }

    const RazorpayCtor = (window as unknown as { Razorpay: new (opts: Record<string, unknown>) => { open: () => void } }).Razorpay;
    const rzp = new RazorpayCtor({
      key: order.key,
      amount: order.amountMinor,
      currency: order.currency,
      name: 'Datta Sable',
      description: 'Professional Website & Business Consultation (₹199)',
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
    if (!validateStep(1)) {
      setStep(1);
      return;
    }
    if (!validateStep(2)) {
      setStep(2);
      return;
    }
    if (!form.privacyConsent) {
      setErrorMsg('Please accept the Privacy Policy consent to submit your application.');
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
        setPendingOrder(data.razorpayOrder);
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
        ...(post.published && post.date ? { datePublished: post.date } : {}),
        author: { '@type': 'Person', name: 'Datta Sable', url: 'https://dattasable.com/about' },
        publisher: { '@type': 'Person', name: 'Datta Sable', url: 'https://dattasable.com' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://dattasable.com' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://dattasable.com/blog' },
          { '@type': 'ListItem', position: 3, name: "Founder's Development Initiative 2026", item: shareUrl },
        ],
      },
      {
        '@type': 'Service',
        name: 'Website Engineering, Business Applications & Automation',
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
    <div className={embedOnly ? styles.rootEmbed : styles.root}>{isDraftPreview && <aside role="status" className={styles.previewNotice}>Draft preview · This version has not been published.</aside>}
      {!embedOnly && (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
          />
          <div className={styles.progressTrack} aria-hidden="true">
            <div className={styles.progressFill} style={{ width: `${progress}%` }} />
          </div>
        </>
      )}

      <div className={styles.container} style={embedOnly ? { padding: 0, maxWidth: '100%' } : undefined}>
        {!embedOnly && (
          <>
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
            <span className={styles.eyebrow}>FOUNDER&apos;S DEVELOPMENT INITIATIVE / 2026</span>
            <span className={styles.statusBadge}>
              {campaign.isActive ? 'Applications Open · India & International' : 'Waitlist Open'}
            </span>
          </div>
          <h1>Your Vision. My Engineering. Your Digital Future.</h1>
          <p className={styles.heroLead}>
            Professional websites, intelligent business applications and automation solutions built with modern technology.
          </p>

          <div className={styles.metaRow}>
            <div className={styles.authorChip}>
              <Image
                src="/images/author.webp"
                alt="Datta Sable"
                width={32}
                height={32}
                style={{ borderRadius: '50%', objectFit: 'cover' }}
              />
              <span>Datta Sable · Independent Engineering &amp; BI Practice</span>
            </div>
            {post.published && post.date ? (
              <span>Published: {post.date}</span>
            ) : (
              <span>Status: Draft Review</span>
            )}
            <span>{post.readTime || 12} min read</span>
          </div>

          <div className={styles.availabilityRow}>
            <div className={styles.slotBox}>
              <small>Offer 01 · Starter Website</small>
              <strong>Free starter website development for one selected business.</strong>
              <span className={styles.slotMeta}>
                {campaign.freeRemaining > 0
                  ? `Live availability: ${campaign.freeRemaining} of ${campaign.freeProjectCapacity} slot open`
                  : 'Slot allocated · Waitlist open'}
              </span>
            </div>
            <div className={styles.slotBox}>
              <small>Offer 02 · Professional Consultation</small>
              <strong>Professional project consultation for ₹{campaign.discoveryPrice} for the first three eligible applicants.</strong>
              <span className={styles.slotMeta}>
                {campaign.discoveryRemaining > 0
                  ? `Live availability: ${campaign.discoveryRemaining} of ${campaign.discoveryCapacity} slots remaining`
                  : 'All 3 slots allocated · Custom quote open'}
              </span>
            </div>
          </div>

          <div className={styles.heroActions}>
            <button
              type="button"
              className={styles.btnPrimary}
              onClick={() => jumpToForm(campaign.freeRemaining > 0 ? 'FREE_PROJECT' : 'DISCOVERY_199')}
            >
              Apply for the Initiative
              <ArrowUpRight size={16} />
            </button>
            <Link
              href="/portfolio"
              className={styles.btnSecondary}
              onClick={() => trackEvent('portfolio_click', { location: 'hero' })}
            >
              Explore My Work
            </Link>
          </div>

          <p className={styles.disclosureNote}>
            <strong>Expense transparency:</strong> The free starter website offer covers my design and development time for up to 5 standard pages. Domain registration, hosting infrastructure, paid third-party APIs, ongoing maintenance, and external subscriptions remain separate client-borne expenses unless explicitly agreed in writing.
          </p>

          <div className={styles.techStrip}>
            {['Next.js', 'React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Python', 'Power BI', 'AI & Automation'].map((t) => (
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
          </>
        )}

        <div className={styles.layout} style={embedOnly ? { gridTemplateColumns: '1fr', marginTop: 0 } : undefined}>
          {/* Sticky Desktop TOC */}
          {!embedOnly && (
            <aside className={styles.tocDesktop} aria-label="Table of Contents">
              <h2 className={styles.tocTitle}>On This Page</h2>
              <ul className={styles.tocList}>
                {TOC_ITEMS.map((item) => (
                  <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>
                ))}
              </ul>
            </aside>
          )}

          <main className={styles.mainColumn}>
            {!embedOnly && (
              <>
            {/* 1. Overview */}
            <section id="overview" className={styles.section}>
              <h2>1. Why I&apos;m Launching This Development Initiative</h2>
              <p>
                Many capable businesses still rely on scattered spreadsheets, manual WhatsApp follow-ups, or outdated brochure websites that neither build customer trust nor capture structured inquiries.
              </p>
              <p>
                I created the <strong>Founder&apos;s Development Initiative 2026</strong> as an independent consulting initiative to help business owners, startups, and solo professionals move to fast, reliable websites and practical workflow automation—with clear scope and zero agency bloat.
              </p>
            </section>

            {/* 2. About the Developer */}
            <section id="about-developer" className={styles.section}>
              <h2>2. About Datta Sable</h2>
              <p>
                I&apos;m <strong>Datta Sable</strong>, an independent technology consultant (<Link href="/about" className={styles.inlineLink}>view full profile</Link>). My background combines <strong>10+ years of professional experience in Business Intelligence, MIS reporting, and enterprise data analytics</strong> with hands-on <strong>full-stack web and application engineering</strong> using Next.js, React, Node.js, TypeScript, and PostgreSQL.
              </p>
              <p>Every system I build is focused on measurable customer outcomes rather than decorative complexity:</p>
              <ul>
                <li><strong>Generate more inquiries</strong> with clear messaging, fast load times, and structured intake forms.</li>
                <li><strong>Save operational time</strong> by replacing repetitive manual copy-pasting with automated workflows.</li>
                <li><strong>Automate repetitive reporting</strong> through centralized databases, Excel automation, and BI dashboards.</li>
                <li><strong>Improve customer experience</strong> with clean mobile-first interfaces and straightforward navigation.</li>
                <li><strong>Centralize business information</strong> and <strong>make better business decisions</strong> from reliable data.</li>
              </ul>
            </section>

            {/* 3. Special Launch Offers */}
            <section id="launch-offers" className={styles.section}>
              <h2>3. Launch Offers &amp; Terms</h2>
              <p>Slot counts below reflect live administrator-approved records in the database—never artificial timers.</p>
              <div className={styles.offerGrid}>
                <article className={`${styles.offerCard} ${styles.offerCardHighlight}`}>
                  <span className={styles.offerBadge}>
                    Offer 01 · {campaign.freeRemaining > 0 ? `${campaign.freeRemaining} Slot Left` : 'Waitlist Open'}
                  </span>
                  <h3>Free Starter Website</h3>
                  <div className={styles.offerPrice}>FREE</div>
                  <ul className={styles.offerList}>
                    <li><Check size={15} color="var(--accent-secondary)" /> Up to 5 responsive pages</li>
                    <li><Check size={15} color="var(--accent-secondary)" /> Home, About, Services, Contact + 1 page</li>
                    <li><Check size={15} color="var(--accent-secondary)" /> Inquiry form, metadata &amp; mobile QA</li>
                    <li><Check size={15} color="var(--accent-secondary)" /> Deployment assistance &amp; 1 revision round</li>
                  </ul>
                  <button
                    type="button"
                    className={styles.btnPrimary}
                    onClick={() => jumpToForm('FREE_PROJECT')}
                  >
                    {campaign.freeRemaining > 0 ? 'Apply for Free Starter Website' : 'Join Free Website Waitlist'}
                  </button>
                </article>

                <article className={styles.offerCard}>
                  <span className={styles.offerBadge}>
                    Offer 02 · {campaign.discoveryRemaining > 0 ? `${campaign.discoveryRemaining}/${campaign.discoveryCapacity} Slots Left` : 'Slots Filled'}
                  </span>
                  <h3>Professional Website &amp; Business Consultation</h3>
                  <div className={styles.offerPrice}>₹{campaign.discoveryPrice}</div>
                  <ul className={styles.offerList}>
                    <li><Check size={15} color="var(--accent-secondary)" /> Proposed 30-minute consultation call</li>
                    <li><Check size={15} color="var(--accent-secondary)" /> Preliminary scope &amp; architecture review</li>
                    <li><Check size={15} color="var(--accent-secondary)" /> Technology recommendation &amp; cost estimate</li>
                    <li><Check size={15} color="var(--accent-secondary)" /> ₹{campaign.discoveryPrice} adjustable against final build cost upon owner approval of offer terms</li>
                  </ul>
                  <button
                    type="button"
                    className={styles.btnSecondary}
                    onClick={() => jumpToForm(campaign.discoveryRemaining > 0 ? 'DISCOVERY_199' : 'CUSTOM_WEBSITE')}
                  >
                    {campaign.discoveryRemaining > 0 ? `Request ₹${campaign.discoveryPrice} Consultation` : 'Request Custom Quote'}
                  </button>
                </article>

                <article className={styles.offerCard}>
                  <span className={styles.offerBadge}>Offer 03 · Always Open</span>
                  <h3>Custom Website &amp; Application</h3>
                  <div className={styles.offerPrice}>Custom Quote</div>
                  <ul className={styles.offerList}>
                    <li><Check size={15} color="var(--accent-secondary)" /> SaaS MVPs, e-commerce &amp; portals</li>
                    <li><Check size={15} color="var(--accent-secondary)" /> Power BI, Fabric &amp; Excel automation</li>
                    <li><Check size={15} color="var(--accent-secondary)" /> AI workflows, APIs &amp; payment gateways</li>
                    <li><Check size={15} color="var(--accent-secondary)" /> Direct collaboration with no agency overhead</li>
                  </ul>
                  <button
                    type="button"
                    className={styles.btnSecondary}
                    onClick={() => jumpToForm('CUSTOM_WEBSITE')}
                  >
                    Request Custom Quotation
                  </button>
                </article>
              </div>
              <p className={styles.disclosureNote}>
                <strong>Consultation &amp; payment policy:</strong> Online payment collection is only enabled when approved payment configuration and refund terms are active. Otherwise, consultation requests are reviewed first and payment details are shared only after eligibility confirmation. The ₹{campaign.discoveryPrice} fee is adjustable against the final development cost only after owner approval of the written offer terms.
              </p>
            </section>

            {/* 4. 12 Project Categories */}
            <section id="project-categories" className={styles.section}>
              <h2>4. What I Can Build for Your Business</h2>
              <p>Select any category below to pre-select it in the application form.</p>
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
              <h2>5. Verified Portfolio Case Studies</h2>
              <p>
                Every project below is a verified system engineered by me, shown with genuine screenshots and documented scope—without confidential client disclosures or fabricated metrics.
              </p>
              <div className={styles.proofGrid}>
                {PROOF_PROJECTS.map((proj) => (
                  <article key={proj.title} className={styles.proofCard}>
                    <div className={styles.proofImgWrap}>
                      <Image
                        src={proj.img}
                        alt={proj.title}
                        fill
                        sizes="(max-width: 680px) 100vw, 450px"
                        style={{ objectFit: 'cover', objectPosition: 'top' }}
                      />
                    </div>
                    <div className={styles.proofBody}>
                      <span className={styles.proofStatus}>{proj.status}</span>
                      <h3>{proj.title}</h3>
                      <dl className={styles.proofMetaList}>
                        <div>
                          <dt>Business problem</dt>
                          <dd>{proj.problem}</dd>
                        </div>
                        <div>
                          <dt>Implemented solution</dt>
                          <dd>{proj.solution}</dd>
                        </div>
                        <div>
                          <dt>Key functionality</dt>
                          <dd>{proj.functionality}</dd>
                        </div>
                        <div>
                          <dt>Technology stack</dt>
                          <dd>{proj.stack}</dd>
                        </div>
                      </dl>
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
              <h2>6. Modern Technology &amp; Business Outcomes</h2>
              <p>
                Modern engineering choices directly translate into faster pages, lower maintenance friction, and systems that grow with your business instead of needing a rebuild every year.
              </p>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Layer</th>
                      <th>Technologies</th>
                      <th>Customer Outcome</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Frontend</strong></td>
                      <td>Next.js, React, TypeScript, Tailwind CSS</td>
                      <td>Fast load speeds, mobile usability, clear customer experience</td>
                    </tr>
                    <tr>
                      <td><strong>Backend &amp; APIs</strong></td>
                      <td>Node.js, Next.js Route Handlers, Python</td>
                      <td>Reliable form handling, structured validation, clean integrations</td>
                    </tr>
                    <tr>
                      <td><strong>Databases</strong></td>
                      <td>PostgreSQL, MySQL, Prisma ORM, SQL Server</td>
                      <td>Centralized business records with reliable transactional storage</td>
                    </tr>
                    <tr>
                      <td><strong>BI &amp; Automation</strong></td>
                      <td>Power BI, Microsoft Fabric, ExcelJS, n8n</td>
                      <td>Save operational time and automate repetitive reporting</td>
                    </tr>
                    <tr>
                      <td><strong>AI &amp; Deployment</strong></td>
                      <td>Structured LLM Workflows, Node.js Hosting</td>
                      <td>Practical workflow assistance with predictable production hosting</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* 7. Indicative Pricing */}
            <section id="pricing" ref={pricingRef} className={styles.section}>
              <h2>7. Indicative Development Pricing</h2>
              <p>Transparent starting ranges—final quotations depend on agreed scope, integrations, and timeline.</p>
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
              <h2>8. How My 7-Step Process Works</h2>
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
                <li>Small businesses, agencies, and service providers looking to generate more qualified inquiries.</li>
                <li>Founders validating an MVP, booking portal, or custom customer workflow.</li>
                <li>Operations, logistics, and finance teams seeking to automate repetitive Excel reporting.</li>
                <li>Consultants, educators, and independent professionals building a credible digital presence.</li>
              </ul>
              <p>
                Want to explore services or technical writing first? Visit{' '}
                <Link href="/services" className={styles.inlineLink}>Services</Link>,{' '}
                <Link href="/portfolio" className={styles.inlineLink}>Portfolio</Link>, or{' '}
                <a href="https://fabric.dattasable.com/" target="_blank" rel="noopener noreferrer" className={styles.inlineLink}>
                  Fabric Master
                </a>.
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
              <h2>11. Transparency, Security Practices &amp; Expenses</h2>
              <ul>
                <li>One eligible project is selected for free starter website development based on scope fit and readiness.</li>
                <li>The ₹{campaign.discoveryPrice} Professional Website &amp; Business Consultation covers a proposed 30-minute consultation, preliminary scope, technology recommendation, and estimated development cost for the first {campaign.discoveryCapacity} eligible applicants.</li>
                <li>Adjustment of the ₹{campaign.discoveryPrice} consultation fee against the final build cost applies only after owner approval of the written offer terms.</li>
                <li>Domain registration, hosting, paid third-party APIs, maintenance, and external subscriptions are separate expenses unless explicitly agreed in writing.</li>
                <li><strong>Security &amp; quality practices:</strong> Applications use server-side Zod schema validation, honeypot spam filtering, parameterized Prisma/PostgreSQL queries, HTTPS transport, and responsive testing across mobile and desktop viewports. No search-ranking or revenue outcomes are guaranteed.</li>
                <li>Review the <Link href="/refund-policy" className={styles.inlineLink}>Refund Policy</Link> and <Link href="/privacy" className={styles.inlineLink}>Privacy Policy</Link> prior to submission.</li>
              </ul>
            </section>
          </>
        )}

            {/* 12. 3-Step Application Form */}
            <section id="apply" className={`${styles.formSection} ${applicationStyles.application}`} style={embedOnly ? { marginTop: 0 } : undefined}>
              <div className={applicationStyles.header}>
                <span className={applicationStyles.kicker}><FileCheck2 size={16} /> YOUR NEXT PROJECT STARTS HERE</span>
                <h2>Apply for the Founder&apos;s Development Initiative</h2>
                <p>Three short steps to tell me about your business and what you want to build. Your details stay with you as you move between steps. After submission, you’ll receive an email confirmation with your reference ID.</p>
              </div>
              {embedOnly && (
                <div className={applicationStyles.offerGrid} aria-label="Initiative availability">
                  <div className={applicationStyles.offer}>
                    <div className={applicationStyles.offerHeading}><Globe2 size={23} strokeWidth={1.5} /><span>Free Starter Website</span></div>
                    <strong>Free</strong>
                    <small>{campaign.isActive && !campaign.isExpired && campaign.freeRemaining > 0 ? `${campaign.freeRemaining} of ${campaign.freeProjectCapacity} slot available` : 'Slot allocated · Waitlist open'}</small>
                  </div>
                  <div className={applicationStyles.offer}>
                    <div className={applicationStyles.offerHeading}><MessagesSquare size={23} strokeWidth={1.5} /><span>Professional Consultation</span></div>
                    <strong>₹{campaign.discoveryPrice}</strong>
                    <small>{campaign.isActive && !campaign.isExpired && campaign.discoveryRemaining > 0 ? `${campaign.discoveryRemaining} of ${campaign.discoveryCapacity} slots remaining` : 'Initial slots filled · Custom quote open'}</small>
                  </div>
                </div>
              )}

              {!submissionResult && (
                <div className={applicationStyles.stepper} role="navigation" aria-label="Application steps">
                  {[
                    { num: 1 as const, label: 'Contact', detail: 'Your details' },
                    { num: 2 as const, label: 'Project', detail: 'Goals & scope' },
                    { num: 3 as const, label: 'Review', detail: 'Final checks' },
                  ].map((item) => {
                    const isActive = step === item.num;
                    const isDone = step > item.num;
                    return (
                      <button
                        key={item.num}
                        type="button"
                        className={applicationStyles.stepButton}
                        data-complete={isDone}
                        disabled={item.num > step}
                        onClick={() => {
                          if (item.num < step) {
                            setErrorMsg('');
                            setStep(item.num);
                          }
                        }}
                        aria-current={isActive ? 'step' : undefined}
                      >
                        <span className={applicationStyles.stepNumber}>{isDone ? <Check size={15} /> : `0${item.num}`}</span>
                        <span className={applicationStyles.stepText}><strong>{item.label}</strong><small>{item.detail}</small></span>
                      </button>
                    );
                  })}
                </div>
              )}

              {submissionResult ? (
                <div className={styles.successBox}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <CheckCircle2 size={22} color="var(--accent-secondary)" />
                    <strong style={{ fontSize: 18 }}>
                      {submissionResult.waitlisted ? 'Waitlist Application Received' : 'Application Received Successfully'}
                    </strong>
                  </div>
                  <p style={{ color: 'var(--text)', fontSize: 14.5, marginBottom: 8 }}>
                    Reference ID: <code>{submissionResult.leadId}</code> · Status: <strong>{submissionResult.status}</strong>
                  </p>
                  {submissionResult.paymentCompleted && (
                    <p style={{ color: 'var(--accent-secondary)', fontSize: 14, fontWeight: 600 }}>
                      Razorpay ₹{campaign.discoveryPrice} consultation payment verified and recorded.
                    </p>
                  )}
                  {!submissionResult.paymentCompleted && pendingOrder && (
                    <div style={{ margin: '12px 0' }}>
                      <button type="button" className={styles.btnPrimary} onClick={() => launchRazorpay(pendingOrder, submissionResult.leadId)}>
                        Complete ₹{campaign.discoveryPrice} Consultation Payment
                      </button>
                    </div>
                  )}
                  <p style={{ color: 'var(--fi-muted)', fontSize: 14, marginBottom: 0 }}>
                    Your application has been recorded under this reference ID. I will review your requirements and follow up by email.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} onFocus={markStarted} noValidate>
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

                  <div className={applicationStyles.stageHeading}>
                    <span className={applicationStyles.stageIcon}>{step === 1 ? <UserRound size={22} strokeWidth={1.5} /> : step === 2 ? <Layers3 size={22} strokeWidth={1.5} /> : <FileCheck2 size={22} strokeWidth={1.5} />}</span>
                    <div aria-live="polite"><h3>{step === 1 ? 'Let’s start with you.' : step === 2 ? 'Tell me what you have in mind.' : 'A few final details.'}</h3><p>{step === 1 ? 'Only your name and email are required here.' : step === 2 ? 'Choose a service and share your goals, budget, and timeline.' : 'Add optional requirements and check your brief before sending.'}</p></div>
                  </div>

                  {step === 1 && (
                    <div className={styles.formGrid}>
                      <div className={`${styles.field} ${applicationStyles.field}`}>
                        <label htmlFor="fullName">Full Name *</label>
                        <input
                          id="fullName"
                          autoComplete="name"
                          required
                          value={form.fullName}
                          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                          placeholder="Your full name"
                        />
                      </div>
                      <div className={`${styles.field} ${applicationStyles.field}`}>
                        <label htmlFor="businessName">Business / Organization Name (Optional)</label>
                        <input
                          id="businessName"
                          autoComplete="organization"
                          value={form.businessName}
                          onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                          placeholder="Company, brand, or leave blank if individual"
                        />
                      </div>
                      <div className={`${styles.field} ${applicationStyles.field}`}>
                        <label htmlFor="email">Email Address *</label>
                        <input
                          id="email"
                          autoComplete="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@company.com"
                        />
                      </div>
                      <div className={`${styles.field} ${applicationStyles.field}`}>
                        <label htmlFor="phone">Phone / WhatsApp Number (Optional)</label>
                        <input
                          id="phone"
                          type="tel" autoComplete="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 98XXXXXXXX"
                        />
                      </div>
                      <div className={`${styles.field} ${applicationStyles.field}`}>
                        <label htmlFor="country">Country (Optional)</label>
                        <input
                          id="country"
                          autoComplete="country-name"
                          value={form.country}
                          onChange={(e) => setForm({ ...form, country: e.target.value })}
                        />
                      </div>
                      <div className={`${styles.field} ${applicationStyles.field}`}>
                        <label htmlFor="city">City (Optional)</label>
                        <input
                          id="city"
                          autoComplete="address-level2"
                          value={form.city}
                          onChange={(e) => setForm({ ...form, city: e.target.value })}
                          placeholder="Mumbai, Bengaluru, Pune, etc."
                        />
                      </div>
                      <div className={`${styles.field} ${styles.fieldFull} ${applicationStyles.field}`}>
                        <label htmlFor="existingWebsite">Existing Website URL (Optional)</label>
                        <input
                          id="existingWebsite"
                          type="url" autoComplete="url"
                          value={form.existingWebsite}
                          onChange={(e) => setForm({ ...form, existingWebsite: e.target.value })}
                          placeholder="https://..."
                        />
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className={styles.formGrid}>
                      <div className={`${styles.field} ${applicationStyles.field}`}>
                        <label htmlFor="projectCategory">Project Category *</label>
                        <select
                          id="projectCategory"
                          value={selectedCategory}
                          onChange={(e) => setSelectedCategory(e.target.value)}
                        >
                          {PROJECT_CATEGORIES.map((c) => (
                            <option key={c.num} value={c.name}>{c.name}</option>
                          ))}
                        </select>
                      </div>
                      <div className={`${styles.field} ${applicationStyles.field}`}>
                        <label htmlFor="selectedOffer">Offer Selection *</label>
                        <select
                          id="selectedOffer"
                          value={selectedOffer}
                          onChange={(e) => setSelectedOffer(e.target.value as typeof selectedOffer)}
                        >
                          <option value="FREE_PROJECT">
                            {campaign.freeRemaining > 0
                              ? 'Free Starter Website (1 Selected Business)'
                              : 'Join Free Starter Website Waitlist'}
                          </option>
                          <option value="DISCOVERY_199">
                            ₹{campaign.discoveryPrice} Professional Consultation ({campaign.discoveryRemaining > 0 ? `${campaign.discoveryRemaining} slots left` : 'Waitlist'})
                          </option>
                          <option value="CUSTOM_WEBSITE">Custom Website Development</option>
                          <option value="BUSINESS_AUTOMATION">Business Automation &amp; BI</option>
                          <option value="ADVANCED_APP">Advanced SaaS / Web Application</option>
                          <option value="OTHER">Other Requirements</option>
                        </select>
                      </div>
                      <div className={`${styles.field} ${applicationStyles.field}`}>
                        <label htmlFor="projectName">Project Name *</label>
                        <input
                          id="projectName"
                          required
                          value={form.projectName}
                          onChange={(e) => setForm({ ...form, projectName: e.target.value })}
                          placeholder="e.g. Client Inquiry & Operations Portal"
                        />
                      </div>
                      <div className={`${styles.field} ${applicationStyles.field}`}>
                        <label htmlFor="budgetRange">Estimated Budget *</label>
                        <select
                          id="budgetRange"
                          value={form.budgetRange}
                          onChange={(e) => setForm({ ...form, budgetRange: e.target.value })}
                        >
                          {BUDGET_OPTIONS.map((b) => (
                            <option key={b} value={b}>{b}</option>
                          ))}
                        </select>
                      </div>
                      <div className={`${styles.field} ${styles.fieldFull} ${applicationStyles.field}`}>
                        <label htmlFor="expectedTimeline">Expected Timeline *</label>
                        <input
                          id="expectedTimeline"
                          required
                          value={form.expectedTimeline}
                          onChange={(e) => setForm({ ...form, expectedTimeline: e.target.value })}
                          placeholder="e.g. 2–4 weeks"
                        />
                      </div>
                      <div className={`${styles.field} ${styles.fieldFull} ${applicationStyles.field}`}>
                        <label htmlFor="requirements">Business Goals &amp; Requirements *</label>
                        <textarea
                          id="requirements"
                          required
                          rows={4}
                          value={form.requirements}
                          onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                          placeholder="Describe your business, what outcomes you want (more inquiries, automated reporting, centralized portal), and key pages or workflows needed (minimum 20 characters)..."
                        />
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className={styles.formGrid}>
                      <div className={`${styles.field} ${styles.fieldFull} ${applicationStyles.field}`}>
                        <label htmlFor="existingTech">Current Tools or Technology Stack (Optional)</label>
                        <input
                          id="existingTech"
                          value={form.existingTech}
                          onChange={(e) => setForm({ ...form, existingTech: e.target.value })}
                          placeholder="e.g. Excel, WhatsApp, WordPress, SQL Server, Shopify"
                        />
                      </div>
                      <div className={`${styles.field} ${applicationStyles.field}`}>
                        <label htmlFor="existingChallenges">Current Operational Bottlenecks (Optional)</label>
                        <textarea
                          id="existingChallenges"
                          rows={3}
                          value={form.existingChallenges}
                          onChange={(e) => setForm({ ...form, existingChallenges: e.target.value })}
                          placeholder="Manual spreadsheets, slow site, scattered leads..."
                        />
                      </div>
                      <div className={`${styles.field} ${applicationStyles.field}`}>
                        <label htmlFor="requiredFunctionality">Key Functionality Needed (Optional)</label>
                        <textarea
                          id="requiredFunctionality"
                          rows={3}
                          value={form.requiredFunctionality}
                          onChange={(e) => setForm({ ...form, requiredFunctionality: e.target.value })}
                          placeholder="Lead form, admin panel, reports, payment integration..."
                        />
                      </div>

                      <div className={`${styles.field} ${styles.fieldFull} ${applicationStyles.field}`}>
                        <label>Project Readiness &amp; Optional Requirements</label>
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
                            <label key={key} className={`${styles.checkLabel} ${applicationStyles.checkLabel}`}>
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

                      <div className={`${styles.field} ${styles.fieldFull} ${applicationStyles.field}`}>
                        <div className={applicationStyles.review}>
                          <div className={applicationStyles.reviewHeading}><FileCheck2 size={21} /><h4>Your project brief, at a glance</h4></div>
                          <dl>
                            <div><dt>Applicant</dt><dd>{form.fullName}{form.businessName ? ` · ${form.businessName}` : ''}</dd></div>
                            <div><dt>Contact</dt><dd>{form.email}{form.phone ? ` · ${form.phone}` : ''}</dd></div>
                            <div><dt>Location</dt><dd>{[form.city, form.country].filter(Boolean).join(', ') || 'Not provided'}</dd></div>
                            <div><dt>Project</dt><dd>{form.projectName}<br />{selectedCategory}</dd></div>
                            <div><dt>Selected service</dt><dd>{selectedOffer === 'DISCOVERY_199' ? `₹${campaign.discoveryPrice} Professional Consultation` : OFFER_NAMES[selectedOffer]}</dd></div>
                            <div><dt>Budget &amp; timeline</dt><dd>{form.budgetRange}<br />{form.expectedTimeline}</dd></div>
                            <div data-full><dt>Goals &amp; requirements</dt><dd>{form.requirements}</dd></div>
                          </dl>
                        </div>
                      </div>

                      <div className={`${styles.field} ${styles.fieldFull} ${applicationStyles.field}`} style={{ paddingTop: 8, borderTop: '1px solid var(--border)' }}>
                        <label className={`${styles.checkLabel} ${applicationStyles.checkLabel}`} style={{ color: 'var(--text)', marginBottom: 10 }}>
                          <input
                            type="checkbox"
                            required
                            checked={form.privacyConsent}
                            onChange={(e) => setForm({ ...form, privacyConsent: e.target.checked })}
                          />
                          <span>
                            I consent to Datta Sable processing my submitted project inquiry under the{' '}
                            <Link href="/privacy" className={styles.inlineLink}>Privacy Policy</Link>. *
                          </span>
                        </label>
                        <label className={`${styles.checkLabel} ${applicationStyles.checkLabel}`}>
                          <input
                            type="checkbox"
                            checked={form.marketingConsent}
                            onChange={(e) => setForm({ ...form, marketingConsent: e.target.checked })}
                          />
                          <span>Optional: Send me occasional technical updates and engineering articles.</span>
                        </label>
                      </div>
                    </div>
                  )}

                  {errorMsg && <div className={styles.errorBox} role="alert">{errorMsg}</div>}

                  <div className={applicationStyles.footer}>
                    <div className={applicationStyles.footerActions}>
                      {step > 1 && (
                        <button
                          type="button"
                          className={styles.btnSecondary}
                          onClick={() => {
                            setErrorMsg('');
                            setStep((s) => (s === 3 ? 2 : 1));
                          }}
                        >
                          <ArrowLeft size={15} /> Back
                        </button>
                      )}
                      {step < 3 ? (
                        <button type="button" className={styles.btnPrimary} onClick={goToNextStep}>
                          Continue to Step {step + 1}
                        </button>
                      ) : (
                        <button type="submit" className={styles.btnPrimary} disabled={submitting}>
                          {submitting ? <><Loader2 size={16} className="animate-spin" /> Submitting...</> : 'Submit Application'}
                        </button>
                      )}
                    </div>
                    <span className={applicationStyles.footerNote}>
                      <ShieldCheck size={15} color="var(--fi-brand-2)" />
                      {selectedOffer === 'DISCOVERY_199'
                        ? 'Review our Refund Policy and Privacy Policy prior to consultation payment.'
                        : 'Your inquiry is recorded with a reference ID for direct follow-up.'}
                    </span>
                  </div>
                </form>
              )}
            </section>

            {/* Social Sharing & Related */}
            {!embedOnly && (
              <section className={styles.section}>
              <h2>Share This Initiative</h2>
              <div className={styles.shareRow}>
                <a
                  className={styles.btnSecondary}
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Share2 size={14} /> LinkedIn
                </a>
                <a
                  className={styles.btnSecondary}
                  href={`https://wa.me/?text=${shareTitle}%20${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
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
                  <h3>Recommended Web &amp; Automation Articles</h3>
                  <div className={styles.processGrid}>
                    {relatedPosts.map((rp) => (
                      <Link
                        key={rp.slug}
                        href={`/blog/${rp.slug}`}
                        className={styles.processCard}
                        style={{ textDecoration: 'none', color: 'inherit' }}
                      >
                        <span>{rp.category}</span>
                        <h3>{rp.title}</h3>
                        <p>{rp.excerpt?.slice(0, 120)}...</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              </section>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
