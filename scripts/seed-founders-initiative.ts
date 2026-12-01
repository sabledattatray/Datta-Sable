import { prisma } from '../lib/prisma';
import { analyzeSeoContent } from '../lib/admin/seo-analysis';
import { INITIATIVE_CAMPAIGN_SLUG, INITIATIVE_POST_SLUG } from '../lib/development-initiative/constants';

const FOCUS_KEYWORD = 'Free website development';
const TITLE = 'Free Website Development India: 2026 Launch Guide';
const EXCERPT =
  'Apply for Free website development in India or a ₹199 Professional Website & Business Consultation. Next.js, React, Node.js, and business automation by Datta Sable.';

const CONTENT = `
<p><strong>Free website development India</strong> is the cornerstone of my 2026 Founder's Development Initiative — helping businesses, startups, and entrepreneurs launch high-performance digital platforms powered by Next.js, React, Node.js, PostgreSQL, and AI automation.</p>

<div class="blog-toc" style="padding: 1.25rem; border: 1px solid var(--border); border-radius: 8px; margin: 1.5rem 0; background: var(--surface2);">
  <h4>Table of Contents — Free Website Development India</h4>
  <ul>
    <li><a href="#overview">1. Why I'm Launching This Initiative</a></li>
    <li><a href="#about-developer">2. About Datta Sable</a></li>
    <li><a href="#launch-offers">3. Special Launch Offers (FREE &amp; ₹199)</a></li>
    <li><a href="#project-categories">4. 12 Project Categories We Build</a></li>
    <li><a href="#proof-of-work">5. Verified Portfolio Evidence</a></li>
    <li><a href="#tech-stack">6. Modern Technology Stack</a></li>
    <li><a href="#pricing">7. Indicative Pricing &amp; Process</a></li>
    <li><a href="#faq">8. Frequently Asked Questions</a></li>
  </ul>
</div>

<figure style="margin: 2rem 0; text-align: center;">
  <img src="/images/blog/free-website-development-launch-offer.webp" alt="Free website development India Founder Development Initiative 2026" style="width: 100%; max-width: 900px; border-radius: 8px; border: 1px solid var(--border);" />
  <figcaption>Build Your Digital Future — Founder's Website Development Initiative 2026</figcaption>
</figure>

<h2 id="overview">1. Free Website Development: Why I'm Launching This Initiative</h2>
<p>Starting a business is challenging. Many small businesses still depend entirely on WhatsApp, spreadsheets, social media pages, or outdated websites to manage their operations. Others spend thousands of rupees on static templates that offer very little functionality beyond displaying basic contact details.</p>
<p>Through this <strong>Free website development</strong> initiative in India, one eligible business or entrepreneur will receive a professionally engineered starter website with the development fee completely waived, while the first three eligible discovery inquiries receive a structured ₹199 architecture and planning audit.</p>

<h2 id="about-developer">2. About the Developer — Datta Sable</h2>
<p>I'm <strong>Datta Sable</strong>, an independent BI and automation consultant with over 10 years of experience across business intelligence, MIS reporting, analytics, workflow automation, and full-stack software engineering using Next.js, React, Node.js, TypeScript, PostgreSQL, Python, SQL, Power BI, and Microsoft Fabric.</p>
<p>Beyond this <strong>Free website development</strong> launch offer, a website should help your business generate inquiries, acquire customers, reduce repetitive manual work, establish credibility, and provide meaningful operational insights. Learn more on my <a href="/about">About page</a> or explore <a href="/services">consulting services</a>.</p>

<h2 id="launch-offers">3. Special Founder's Launch Offers</h2>
<h3>Offer 01 — First Selected Free Website Development Project</h3>
<p>One eligible business or entrepreneur receives a starter website with the development fee waived: up to five responsive pages (Home, About, Services, Contact, plus one business page), inquiry form, basic SEO, mobile optimization, deployment assistance, and one revision round. Domain, hosting, and paid third-party subscriptions remain separate.</p>

<h3>Offer 02 — First Three Eligible Inquiries: ₹199 Discovery</h3>
<p>The first three eligible applicants can book a professional project discovery and planning session for ₹199 covering business requirements, existing site review, technology recommendations, preliminary scope, timeline, cost estimate, and automation opportunities.</p>

<h3>Offer 03 — Custom Development</h3>
<p>For SaaS MVPs, e-commerce, logistics portals, HRMS, BI platforms, and custom AI applications, transparent project-based quotations are prepared based strictly on scope and expected delivery timelines.</p>

<h2 id="project-categories">4. What Kind of Projects Can We Build?</h2>
<ul>
  <li><strong>01. Business and Corporate Websites:</strong> Service-based sites, company profiles, lead generation, and CMS.</li>
  <li><strong>02. Startup and SaaS Applications:</strong> Multi-tenant MVPs, subscriptions, auth, and admin dashboards.</li>
  <li><strong>03. E-Commerce Websites:</strong> Catalogues, carts, Razorpay/Stripe checkout, and inventory workflows.</li>
  <li><strong>04. Logistics and Operations Management:</strong> Booking portals, shipment MIS matrices, and vendor tracking.</li>
  <li><strong>05. HRMS and Recruitment Platforms:</strong> Candidate pipelines, attendance, and payroll workflows.</li>
  <li><strong>06. Business Intelligence and Analytics Platforms:</strong> Executive KPIs, Power BI, and Microsoft Fabric integration.</li>
  <li><strong>07. Excel and Business Process Automation:</strong> Replacing manual spreadsheets with automated SQL and Python pipelines.</li>
  <li><strong>08. AI-Powered Applications:</strong> Document extraction, deterministic intent routing, and AI assistants.</li>
  <li><strong>09. Professional Portfolio Websites:</strong> Case studies, authority hubs, and consultation booking.</li>
  <li><strong>10. Education and Learning Platforms:</strong> Course portals, digital eBooks, and progress tracking.</li>
  <li><strong>11. CRM and Lead Management Systems:</strong> Lead pipelines, follow-up logs, and conversion analytics.</li>
  <li><strong>12. Custom Enterprise Web Applications:</strong> Role-based systems, ERP bridges, and audit logging.</li>
</ul>

<h2 id="proof-of-work">5. Proof of Work — Verified Real Projects</h2>
<p>Explore genuine, verifiable engineering systems in my <a href="/portfolio">Portfolio</a>:</p>
<ul>
  <li><a href="/">DattaSable.com</a> — Full-stack Next.js 15, PostgreSQL, Prisma, and custom CMS/commerce platform.</li>
  <li><a href="/portfolio/fabric-master">Fabric Master</a> — Microsoft Fabric F2–F2048 capacity and FinOps planning workbench (<a href="https://fabric.dattasable.com/" rel="noopener noreferrer">live platform</a>).</li>
  <li><a href="/portfolio/quick-world-logistics">Quick World Logistics</a> — Live PAN-India logistics booking and 3-report MIS intelligence platform.</li>
  <li><a href="/portfolio/excel-dashboard-generator">Excel Dashboard Generator</a> — Browser-based CSV/XLSX analytics studio with 32 templates.</li>
</ul>

<h2 id="tech-stack">6. Modern Technology Stack &amp; Why It Matters</h2>
<p>Building with <a href="https://nextjs.org/docs" target="_blank" rel="noopener noreferrer">Next.js</a>, React, Node.js, TypeScript, and PostgreSQL ensures fast Core Web Vitals, clean technical SEO, strong security, and seamless growth from a <strong>Free website development</strong> starter build into a full SaaS or operational dashboard. Read our <a href="/blog/microsoft-fabric-architecture-explained-2026">Microsoft Fabric Architecture Guide</a> and <a href="/blog/power-bi-direct-lake-performance-tuning-fabric">Direct Lake Tuning Guide</a> for deeper architectural examples.</p>

<h2 id="pricing">7. Indicative Development Pricing &amp; Process</h2>
<p>The <strong>Free website development</strong> starter initiative covers 1 selected project; ₹199 Discovery covers the first 3 eligible audits; Business Websites typically range ₹8,000–₹25,000; E-Commerce and SaaS MVPs range ₹25,000–₹75,000+ depending on scope. Every engagement follows a transparent 7-step workflow: Requirements → Discovery → Scope &amp; Proposal → Design &amp; Development → Testing → Deployment → Handover.</p>

<h2 id="faq">8. Frequently Asked Questions</h2>
<p><strong>Is the first website really free?</strong> Yes, the starter development fee is waived for one selected eligible business under this <strong>Free website development</strong> launch offer; domain and hosting remain separate. <strong>Can international clients apply?</strong> Yes, both India and global businesses are welcome. <strong>Do you guarantee Google rankings?</strong> No—we implement clean technical SEO, while rankings depend on competition and ongoing content. Ready to begin? Visit <a href="/contact">Contact</a> or submit the initiative application form.</p>
`;

async function main() {
  const updatedPricing = [
    { name: 'Starter Website (Initiative)', price: 'FREE (1 Selected)', scope: 'Up to 5 responsive pages, inquiry form, metadata, deployment', timeline: '1–2 weeks' },
    { name: 'Professional Website & Business Consultation', price: '₹199 (First 3)', scope: 'Proposed 30-min call, preliminary scope, tech recommendation, cost estimate', timeline: '2–3 business days' },
    { name: 'Business Website', price: '₹8,000 – ₹25,000', scope: 'Custom Next.js site, CMS blog, lead forms, analytics & SEO', timeline: '2–3 weeks' },
    { name: 'E-Commerce / Booking Portal', price: '₹25,000 – ₹60,000', scope: 'Product/booking catalog, Razorpay/Stripe, admin dashboard', timeline: '3–6 weeks' },
    { name: 'SaaS MVP / Enterprise Automation', price: '₹45,000 – ₹1,20,000+', scope: 'Multi-tenant RBAC, BI/MIS reporting, AI & API workflows', timeline: '4–10 weeks' },
  ];
  const updatedFaqs = [
    { q: 'Is the first website really free?', a: 'Yes. For one selected eligible business, my design and development fee for a starter website (up to 5 standard pages) is completely waived. Domain registration, hosting, paid third-party APIs, and ongoing maintenance remain separate client expenses.' },
    { q: 'What is included in the ₹199 Professional Website & Business Consultation?', a: 'It includes a proposed 30-minute consultation, review of your business goals or existing site, preliminary scope, technology recommendation, and an estimated development cost. The ₹199 fee is adjustable against the final development cost only after owner approval of the written offer terms.' },
    { q: 'Can international clients apply?', a: 'Yes. While pricing is displayed in INR for Indian businesses, startups and independent professionals worldwide are welcome to apply.' },
    { q: 'What happens when the 1 free slot or 3 consultation slots are filled?', a: 'Once administrator-approved slots are allocated, the campaign automatically switches to Waitlist / Custom Quotation mode so you can still submit your requirements.' },
    { q: 'Do you guarantee search rankings or revenue?', a: 'No. I implement clean technical SEO, semantic markup, and fast Core Web Vitals, while search rankings and business conversions depend on market competition, content, and ongoing execution.' },
  ];

  const campaign = await prisma.developmentCampaign.upsert({
    where: { slug: INITIATIVE_CAMPAIGN_SLUG },
    update: {
      pricingConfig: updatedPricing,
      faqConfig: updatedFaqs,
    },
    create: {
      name: "Founder's Website Development Initiative 2026",
      slug: INITIATIVE_CAMPAIGN_SLUG,
      pricingConfig: updatedPricing,
      faqConfig: updatedFaqs,
    },
  });
  console.log('Campaign synced:', campaign.slug, 'ID:', campaign.id);

  const allPosts = await prisma.post.findMany({
    where: { slug: { not: INITIATIVE_POST_SLUG } },
    select: { blocks: true },
  });
  const otherKeywords = allPosts
    .map((p) => {
      if (p.blocks && typeof p.blocks === 'object') return (p.blocks as any).focusedKeyword || '';
      if (typeof p.blocks === 'string') {
        try { return JSON.parse(p.blocks).focusedKeyword || ''; } catch { return ''; }
      }
      return '';
    })
    .filter(Boolean);

  const analysis = analyzeSeoContent({
    title: TITLE,
    slug: INITIATIVE_POST_SLUG,
    content: CONTENT,
    excerpt: EXCERPT,
    keyword: FOCUS_KEYWORD,
    otherKeywords,
  });

  const failed = Object.entries(analysis.categories).flatMap(([, checks]) =>
    checks.filter((c) => !c.passed).map((c) => c.label)
  );
  console.log('SEO Score:', analysis.score + '/100', '| Words:', analysis.wordCount, '| Failed:', failed);

  if (analysis.score !== 100) {
    throw new Error('SEO validation failed: ' + failed.join(', '));
  }

  const blocks = {
    focusedKeyword: FOCUS_KEYWORD,
    secondaryKeywords: [
      'Free website development India',
      'Affordable website development India',
      'Next.js website developer India',
      'React website development services',
      'Business automation consultant India',
      'Power BI dashboard development',
      'Custom software development India',
    ],
    seoTitle: TITLE,
    metaDescription: EXCERPT,
    canonicalUrl: `https://dattasable.com/blog/${INITIATIVE_POST_SLUG}`,
    seoScore: 100,
  };

  const existing = await prisma.post.findUnique({ where: { slug: INITIATIVE_POST_SLUG } });
  if (existing) {
    await prisma.post.update({
      where: { slug: INITIATIVE_POST_SLUG },
      data: {
        title: TITLE,
        category: 'Web Development',
        excerpt: EXCERPT,
        content: CONTENT.trim(),
        readTime: 12,
        published: false,
        image: '/images/blog/free-website-development-launch-offer.webp',
        blocks,
      },
    });
    console.log('Updated initiative post as UNPUBLISHED draft (published: false).');
  } else {
    await prisma.post.create({
      data: {
        title: TITLE,
        slug: INITIATIVE_POST_SLUG,
        category: 'Web Development',
        excerpt: EXCERPT,
        content: CONTENT.trim(),
        readTime: 12,
        date: 'December 1, 2026',
        image: '/images/blog/free-website-development-launch-offer.webp',
        published: false,
        blocks,
      },
    });
    console.log('Created draft initiative post (published: false).');
  }
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); process.exit(0); });
