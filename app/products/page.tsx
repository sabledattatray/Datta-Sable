import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Crosshair from '@/components/Crosshair';
import MarketplaceExplorer, { SerializedProduct } from '@/components/commerce/MarketplaceExplorer';
import { categoryCounts as countCategories } from '@/lib/commerce/discovery';
import { productDetailsMap } from '@/lib/commerce/product-settings';
import { defaultProductDetails, productReadiness, safeJsonLd } from '@/lib/commerce/product-details';
import styles from '@/components/commerce/Marketplace.module.css';
import {
  ArrowRight, FileCheck, CreditCard,
  DownloadCloud, BookOpen, ArrowUpRight, FolderHeart
} from 'lucide-react';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Digital Products & Data Architecture Blueprints',
  description: 'Enterprise data architecture blueprints, Microsoft Fabric templates, and practical digital resources by Datta Sable.',
  alternates: {
    canonical: 'https://dattasable.com/products',
  },
  openGraph: {
    title: 'Digital Products & Data Architecture Blueprints | Datta Sable',
    description: 'Enterprise data architecture blueprints and practical digital resources for data professionals.',
    url: 'https://dattasable.com/products',
    siteName: 'Datta Sable',
    locale: 'en_US',
    type: 'website',
    images: ['/products/opengraph-image'],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/products/opengraph-image'],
    title: 'Digital Products & Data Architecture Blueprints | Datta Sable',
    description: 'Enterprise data architecture blueprints and practical digital resources for data professionals.',
    creator: '@sabledattatray',
  },
};

export default async function ProductsPage() {
  let unavailable = false;
  let serializedProducts: SerializedProduct[] = [];
  let publishedArticles: Array<{ slug: string; title: string; category: string; excerpt: string; readTime: number }> = [];
  try {
    const raw = await prisma.commerceProduct.findMany({ where: { status: 'PUBLISHED', ebook: { is: null } }, select: { id:true, slug:true, title:true, excerpt:true, category:true, image:true, priceMinor:true, currency:true, status:true, salesEnabled:true, deliveryReady:true, createdAt:true, resources: { where: { active: true }, select: { title: true } } }, orderBy: { createdAt: 'desc' } });
    const settings = await productDetailsMap(raw.map(p => p.id));
    serializedProducts = raw.map(p => { const details = settings.get(p.id) || defaultProductDetails(); return {
      id: p.id, slug: p.slug, title: p.title, excerpt: p.excerpt, category: p.category, image: p.image,
      priceMinor: p.priceMinor, currency: p.currency, status: p.status, createdAt: p.createdAt.toISOString(),
      technologies: details.technologies.length ? details.technologies : [p.category], readiness: productReadiness(p,details),
    }; });
  } catch { unavailable = true; console.error('Store catalog read failed.'); }
  // Article availability must not determine whether products can be loaded.
  try {
    const topics = [...new Set(serializedProducts.flatMap(p => p.technologies))].slice(0, 8);
    if (topics.length) publishedArticles = await prisma.post.findMany({ where: { published: true, OR: topics.flatMap(topic => [{ title: { contains: topic, mode: 'insensitive' as const } }, { category: { contains: topic, mode: 'insensitive' as const } }]) }, select: { slug: true, title: true, category: true, excerpt: true, readTime: true }, take: 3, orderBy: { createdAt: 'desc' } });
  } catch { console.error('Store educational links unavailable.'); }
  const categoryCounts = countCategories(serializedProducts);
  const featured = serializedProducts[0];

  // Schema.org structured data for the catalog
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Digital Products & Data Architecture Blueprints',
    description: 'Enterprise data architecture blueprints, Microsoft Fabric templates, and practical digital resources by Datta Sable.',
    url: 'https://dattasable.com/products',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: serializedProducts.filter(p => p.readiness === 'READY_FOR_SALE').map((p, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `https://dattasable.com/products/${p.slug}`,
        name: p.title,
      })),
    },
  };

  return (
    <>
      <Navbar />

      <div className="boxed-wrapper" style={{ position: 'relative', marginBottom: '40px' }}>
        <Crosshair position="tl" />

        <main className={styles.pageWrapper}>
          <div className={styles.ambientGlow} />

        <div className={styles.container}>
          {/* Breadcrumbs & User Shortcut */}
          <nav className={styles.topNav} aria-label="Breadcrumb navigation">
            <div className={styles.breadcrumbs}>
              <Link href="/">Home</Link>
              <span>/</span>
              <span className={styles.current}>Digital Products</span>
            </div>

            <div className={styles.userLinks}>{process.env.EBOOK_STORE_ENABLED === 'true' && <Link href="/ebooks">Browse eBooks</Link>}
              <Link href="/account/orders">
                My Orders
              </Link>
              <Link href="/account/purchases">
                <FolderHeart size={14} />
                My Purchases
              </Link>
            </div>
          </nav>

          <p style={{ marginBlock: 24 }}><Link href="/products/engineering">Explore Fabric Master, Excel Dashboard Studio and the engineering product ecosystem →</Link></p>
          {/* ----------------------------------------------------------------
              Hero Section
              ---------------------------------------------------------------- */}
          <section className={styles.hero} aria-labelledby="store-hero-heading">
            <div className={styles.heroLayout}><div className={styles.heroCopy}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowPulse} />
              PROFESSIONAL DIGITAL RESOURCES
            </div>

            <h1 id="store-hero-heading" className={styles.heroTitle}>
              Practical Tools. Real Skills.{' '}
              <span className={styles.heroTitleHighlight}>Better Results.</span>
            </h1>

            <p className={styles.heroSubtitle}>
              Production-grade architectural templates, Power BI design frameworks, and specialized automation resources developed for enterprise data teams.
            </p>

            <div className={styles.heroActions}>
              <a href="#products" className={styles.btnPrimary}>
                Explore Products
                <ArrowRight size={16} />
              </a>
              <Link href="/portfolio" className={styles.btnSecondary}>
                View My Portfolio
              </Link>
            </div>
            <div className={styles.heroFootnote}><span>INDEPENDENT BY DESIGN</span><span>MADE FOR DATA PROFESSIONALS</span></div>
            </div><aside className={styles.resourceDesk} aria-label="Collection preview">
              <div className={styles.deskGrid} aria-hidden="true" />
              <div className={styles.deskHeading}><span>THE RESOURCE DESK</span><BookOpen size={17}/></div>
              <div className={styles.paperBack} aria-hidden="true"/><div className={styles.paperMid} aria-hidden="true"/>
              <div className={styles.paperFront}><div className={styles.paperLabel}><span>DATTA SABLE / FIELD NOTES</span><ArrowUpRight size={18}/></div><div className={styles.paperArtwork} aria-hidden="true"><span/><span/><span/><i/></div><span className={styles.paperCategory}>{featured?.category || 'Independent resources'}</span><h2>{featured?.title || 'Your next chapter starts here.'}</h2><div className={styles.paperBottom}><span>{featured ? 'EXPLORE THE COLLECTION' : 'FIELD NOTE · REFERENCE ARCHITECTURE'}</span><BookOpen size={17}/></div></div>
              <div className={styles.deskFooter}><span>Thoughtfully structured.<br/>Clearly documented.</span>{featured && <Link href={'/products/'+featured.slug} aria-label={'Explore '+featured.title}><ArrowUpRight size={20}/></Link>}</div>
            </aside></div>
          </section>

          {/* ----------------------------------------------------------------
              Trust & Value Pillars (4 Genuine Benefits)
              ---------------------------------------------------------------- */}
          <section className={styles.trustGrid} aria-labelledby="store-commitments"><h2 id="store-commitments" className="sr-only">Store commitments</h2>
            <div className={styles.trustCard}>
              <div className={styles.trustIcon}>
                <FileCheck size={20} />
              </div>
              <div className={styles.trustInfo}>
                <h3>Practical Learning</h3>
                <p>Review each product’s published contents before deciding whether it fits your needs.</p>
              </div>
            </div>

            <div className={styles.trustCard}>
              <div className={styles.trustIcon}>
                <BookOpen size={20} />
              </div>
              <div className={styles.trustInfo}>
                <h3>Clear Documentation</h3>
                <p>File formats, requirements and delivery information appear on each product page.</p>
              </div>
            </div>

            <div className={styles.trustCard}>
              <div className={styles.trustIcon}>
                <CreditCard size={20} />
              </div>
              <div className={styles.trustInfo}>
                <h3>Direct Consulting Access</h3>
                <p>Enterprise deliverables include implementation guidance and direct architectural review.</p>
              </div>
            </div>

            <div className={styles.trustCard}>
              <div className={styles.trustIcon}>
                <DownloadCloud size={20} />
              </div>
              <div className={styles.trustInfo}>
                <h3>Digital Delivery</h3>
                <p>Direct download access via your account library for eligible, ready resources.</p>
              </div>
            </div>
          </section>

          {/* ----------------------------------------------------------------
              Marketplace Interactive Explorer (Categories, Search, Grid)
              ---------------------------------------------------------------- */}
          <Suspense fallback={<div className="min-h-[400px]" />}>
            <MarketplaceExplorer
              initialProducts={serializedProducts}
              categoryCounts={categoryCounts}
              unavailable={unavailable}
            />
          </Suspense>

          {/* ----------------------------------------------------------------
              Educational Content Integration ("Learn Before You Buy")
              ---------------------------------------------------------------- */}
          {publishedArticles.length > 0 && (
            <section className={styles.educationalSection} aria-labelledby="learn-first-title">
              <div className={styles.sectionHeader} style={{ marginBottom: 0 }}>
                <div>
                  <span className={styles.eyebrow} style={{ marginBottom: '8px' }}>
                    EDUCATIONAL FOUNDATIONS
                  </span>
                  <h2 id="learn-first-title" className={styles.sectionTitle}>
                    Learn Before You Buy
                  </h2>
                  <p className={styles.sectionSubtitle}>
                    Read comprehensive technical tutorials and architecture guides directly from the DattaSable publication.
                  </p>
                </div>
                <Link href="/blog" className={styles.btnSecondary}>
                  Browse All Articles
                  <ArrowUpRight size={14} />
                </Link>
              </div>

              <div className={styles.educationalGrid}>
                {publishedArticles.map(article => (
                  <Link
                    key={article.slug}
                    href={`/blog/${article.slug}`}
                    className={styles.articleCard}
                  >
                    <span className={styles.articleCategory}>{article.category}</span>
                    <h3 className={styles.articleTitle}>{article.title}</h3>
                    <p className={styles.articleExcerpt}>{article.excerpt}</p>
                    <div className={styles.articleFooter}>
                      <span>{article.readTime} min read</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: 'var(--accent)' }}>
                        Read Article <ArrowUpRight size={12} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* ----------------------------------------------------------------
              Practitioner Architecture & Buyer Guide
              ---------------------------------------------------------------- */}
          <section className={styles.educationalSection} aria-labelledby="products-architecture-guide">
            <div className={styles.sectionHeader} style={{ marginBottom: '1.5rem' }}>
              <div>
                <span className={styles.eyebrow} style={{ marginBottom: '8px' }}>
                  ARCHITECTURE &amp; EVALUATION GUIDE
                </span>
                <h2 id="products-architecture-guide" className={styles.sectionTitle}>
                  Choosing the Right Architecture for Your Data Team
                </h2>
                <p className={styles.sectionSubtitle}>
                  How digital blueprints, local-first engineering tools, and bespoke consulting engagements differ in runtime boundaries, privacy guarantees, and maintenance ownership.
                </p>
              </div>
            </div>

            <div style={{ display: 'grid', gap: '2rem', color: 'var(--muted)', lineHeight: 1.75, fontSize: '0.96rem' }}>
              <div>
                <h3 style={{ color: 'var(--text)', fontSize: '1.15rem', fontWeight: 600, marginBottom: '0.6rem' }}>
                  1. Architecture Comparison: Blueprints, Local-First Tools, and Consulting
                </h3>
                <p style={{ marginBottom: '0.75rem' }}>
                  Every artifact published on Datta Sable belongs to one of three distinct delivery models. Understanding the boundary between them prevents teams from buying a static template when they need an interactive workflow—or commissioning custom consulting when a documented reference pattern already solves the bottleneck.
                </p>
                <div style={{ overflowX: 'auto', border: '1px solid var(--border)', borderRadius: '8px', background: 'var(--surface)' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)' }}>
                        <th style={{ padding: '0.75rem 1rem' }}>Dimension</th>
                        <th style={{ padding: '0.75rem 1rem' }}>Digital Resources (/products)</th>
                        <th style={{ padding: '0.75rem 1rem' }}>Engineering Tools (/products/engineering)</th>
                        <th style={{ padding: '0.75rem 1rem' }}>Advisory &amp; Audits (/services)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--text)', fontWeight: 600 }}>Primary Artifact</td>
                        <td style={{ padding: '0.75rem 1rem' }}>PBIX models, DAX pattern libraries, Fabric study packs, and SQL/Python starter kits</td>
                        <td style={{ padding: '0.75rem 1rem' }}>Browser-native utilities such as <Link href="/tools/open-mis" style={{ color: 'var(--accent)' }}>OpenMIS</Link> and <Link href="/tools/mermaid-forge" style={{ color: 'var(--accent)' }}>Mermaid Forge</Link></td>
                        <td style={{ padding: '0.75rem 1rem' }}>Custom Medallion Lakehouses, VertiPaq audits, and automated reporting pipelines</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--text)', fontWeight: 600 }}>Execution &amp; Privacy</td>
                        <td style={{ padding: '0.75rem 1rem' }}>Runs inside your own Power BI Desktop, Fabric workspace, or local Python environment</td>
                        <td style={{ padding: '0.75rem 1rem' }}>Client-side browser execution with zero server upload (interactive synthetic MIS presets and client-side diagrams)</td>
                        <td style={{ padding: '0.75rem 1rem' }}>Executed inside your corporate tenant under mutual NDA and least-privilege IAM</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--text)', fontWeight: 600 }}>Customization</td>
                        <td style={{ padding: '0.75rem 1rem' }}>Self-adapted by your BI engineers to match internal schemas and RLS rules</td>
                        <td style={{ padding: '0.75rem 1rem' }}>Configurable via UI controls, templates, or open-source MIT forks</td>
                        <td style={{ padding: '0.75rem 1rem' }}>Tailored end-to-end to your ERP, CRM, warehouse, and compliance constraints</td>
                      </tr>
                      <tr>
                        <td style={{ padding: '0.75rem 1rem', color: 'var(--text)', fontWeight: 600 }}>Best Fit</td>
                        <td style={{ padding: '0.75rem 1rem' }}>Teams accelerating semantic modeling, <Link href="/knowledge/dax" style={{ color: 'var(--accent)' }}>DAX</Link>, or <Link href="/certification" style={{ color: 'var(--accent)' }}>certification</Link> readiness</td>
                        <td style={{ padding: '0.75rem 1rem' }}>Analysts needing instant local profiling or architecture diagrams without IT provisioning</td>
                        <td style={{ padding: '0.75rem 1rem' }}>Organizations resolving slow Direct Lake queries, fragmented KPIs, or manual MIS bottlenecks</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h3 style={{ color: 'var(--text)', fontSize: '1.15rem', fontWeight: 600, marginBottom: '0.6rem' }}>
                  2. Local-First Privacy, Entitlements, and Data Boundaries
                </h3>
                <p style={{ marginBottom: '0.75rem' }}>
                  Enterprise analytics teams frequently hesitate to adopt external templates or web utilities because of legitimate data-governance concerns. Every tool and downloadable asset in this catalog is designed around strict boundary separation. When you download a Power BI semantic model template, calculation group script, or <Link href="/products/dp-700-study-package" style={{ color: 'var(--accent)' }}>DP-700 study package</Link>, the files execute exclusively on your workstation or inside your organization&apos;s Microsoft Fabric capacity—never on third-party SaaS servers.
                </p>
                <p style={{ marginBottom: '0.75rem' }}>
                  On the commerce side, checkout and file delivery are decoupled from any analytical workload. Purchases are authenticated against your account, fulfilled via short-lived signed download URLs in <Link href="/account/purchases" style={{ color: 'var(--accent)' }}>My Purchases</Link>, and governed by explicit <Link href="/trust/security" style={{ color: 'var(--accent)' }}>security practices</Link>, <Link href="/delivery-policy" style={{ color: 'var(--accent)' }}>delivery rules</Link>, and <Link href="/refund-policy" style={{ color: 'var(--accent)' }}>refund terms</Link>. No product embeds telemetry beacons or phone-home scripts inside PBIX, SQL, or Python deliverables.
                </p>
              </div>

              <div>
                <h3 style={{ color: 'var(--text)', fontSize: '1.15rem', fontWeight: 600, marginBottom: '0.6rem' }}>
                  3. Practitioner Use Cases Across the Analytics Lifecycle
                </h3>
                <ul style={{ paddingLeft: '1.25rem', display: 'grid', gap: '0.65rem' }}>
                  <li>
                    <strong style={{ color: 'var(--text)' }}>Semantic Model Standardization:</strong> BI leads use reference star-schema layouts and <Link href="/knowledge/dax" style={{ color: 'var(--accent)' }}>DAX calculation group patterns</Link> to eliminate duplicated time-intelligence measures across finance, sales, and collections workspaces. Pair any model with our <Link href="/research/weighted-kpi-aggregation" style={{ color: 'var(--accent)' }}>weighted KPI aggregation research</Link> and <Link href="/labs/weighted-kpi" style={{ color: 'var(--accent)' }}>interactive lab</Link> to avoid ratio-averaging errors.
                  </li>
                  <li>
                    <strong style={{ color: 'var(--text)' }}>Microsoft Fabric &amp; Lakehouse Readiness:</strong> Data engineers migrating from legacy SQL Server or Import-mode Power BI datasets use the <Link href="/products/engineering" style={{ color: 'var(--accent)' }}>engineering product ecosystem</Link> and <Link href="/knowledge/microsoft-fabric" style={{ color: 'var(--accent)' }}>Microsoft Fabric knowledge tracks</Link> to evaluate Direct Lake framing, Delta Parquet compaction, and Medallion layer separation before committing capacity units.
                  </li>
                  <li>
                    <strong style={{ color: 'var(--text)' }}>Interactive MIS &amp; Threshold Reference:</strong> Finance, logistics, and HR operations analysts reviewing executive reporting structures can explore synthetic MIS KPIs, threshold alerts, and formula-audit patterns in <Link href="/tools/open-mis" style={{ color: 'var(--accent)' }}>Nexdial OpenMIS</Link> directly in the browser with zero server uploads.
                  </li>
                  <li>
                    <strong style={{ color: 'var(--text)' }}>Structured Exam &amp; Architecture Preparation:</strong> Practitioners preparing for DP-600 or DP-700 pair hands-on Lakehouse labs with independent study blueprints that emphasize failure modes—such as V-Order trade-offs, fallback to DirectQuery, and incremental refresh partitioning—rather than rote memorization.
                  </li>
                </ul>
              </div>

              <div>
                <h3 style={{ color: 'var(--text)', fontSize: '1.15rem', fontWeight: 600, marginBottom: '0.6rem' }}>
                  4. Pre-Deployment Checklist for Production Teams
                </h3>
                <p style={{ marginBottom: '0.75rem' }}>
                  Before promoting any downloaded template or blueprint into a shared workspace, run a four-point engineering check: (1) map source column types and nullability against your warehouse schema so Power Query folding is preserved; (2) inspect VertiPaq cardinality and dictionary size to confirm no high-cardinality GUIDs or unsplit timestamps remain in fact tables; (3) test Row-Level Security (RLS) roles under a non-admin viewer account; and (4) document refresh SLAs and ownership in your repository. For teams that want an independent review, explore our <Link href="/pricing" style={{ color: 'var(--accent)' }}>Power BI &amp; Fabric Audit</Link> or <Link href="/project-planner" style={{ color: 'var(--accent)' }}>Project Planner</Link>, or inspect live architectural evidence in the <Link href="/portfolio" style={{ color: 'var(--accent)' }}>engineering portfolio</Link> and <Link href="/trust" style={{ color: 'var(--accent)' }}>trust center</Link>.
                </p>
              </div>

              <div>
                <h3 style={{ color: 'var(--text)', fontSize: '1.15rem', fontWeight: 600, marginBottom: '0.6rem' }}>
                  5. Architectural Deep Dive by Product Category
                </h3>
                <p style={{ marginBottom: '0.75rem' }}>
                  <strong style={{ color: 'var(--text)' }}>Power BI &amp; DAX Semantic Models:</strong> Rather than shipping superficial visual themes, these resources focus on the storage engine and formula engine boundary. You will find explicit separation between base additive measures, semi-additive snapshot calculations (such as closing inventory or active loan balances), and weighted ratio aggregations that remain accurate across arbitrary hierarchy rollups. When you pair these models with <Link href="/knowledge/power-query" style={{ color: 'var(--accent)' }}>Power Query transformation standards</Link>, your refresh window stays predictable even as fact tables grow into tens of millions of rows.
                </p>
                <p style={{ marginBottom: '0.75rem' }}>
                  <strong style={{ color: 'var(--text)' }}>Microsoft Fabric &amp; Lakehouse Blueprints:</strong> Modern Fabric implementations often fail not because of Spark syntax, but because of uncoordinated Medallion boundaries, small-file proliferation in Delta tables, and unexpected Direct Lake fallback to DirectQuery. Our Fabric resources document concrete partitioning thresholds, Lakehouse versus Warehouse selection criteria, and CI/CD workspace promotion patterns. For deeper architectural trade-offs, review our <Link href="/knowledge/comparisons" style={{ color: 'var(--accent)' }}>platform comparisons</Link> and <Link href="/knowledge/data-engineering" style={{ color: 'var(--accent)' }}>data engineering guides</Link>.
                </p>
                <p style={{ marginBottom: '0.75rem' }}>
                  <strong style={{ color: 'var(--text)' }}>Automation &amp; SQL/Python Toolkits:</strong> Operational MIS teams spend disproportionate hours reconciling CSV exports, validating schema drift, and emailing static attachments. These toolkits provide deterministic validation patterns, idempotent upsert scripts, and <Link href="/knowledge/automation" style={{ color: 'var(--accent)' }}>n8n / Python orchestration workflows</Link> with explicit error-handling paths so a failed upstream extract never silently publishes stale KPIs to executive stakeholders.
                </p>
              </div>

              <div>
                <h3 style={{ color: 'var(--text)', fontSize: '1.15rem', fontWeight: 600, marginBottom: '0.6rem' }}>
                  6. Licensing, Team Usage, and Update Policy
                </h3>
                <p style={{ marginBottom: '0.75rem' }}>
                  Each individual resource listing specifies its exact license scope, compatible software versions, and file formats before checkout. Individual purchases cover single-practitioner study or internal prototyping; enterprise reference blueprints include internal commercial deployment rights for your engineering team without per-seat royalties. When Microsoft Fabric or Power BI introduces breaking engine changes—such as updated Direct Lake framing behavior or TMDL serialization updates—revision notes and compatibility dates are published directly on the product detail page. If you are unsure whether a resource fits your current stack, inspect the free <Link href="/knowledge/standards" style={{ color: 'var(--accent)' }}>engineering standards</Link>, test your workflow assumptions in the <Link href="/tools/bi-roi-calculator" style={{ color: 'var(--accent)' }}>BI ROI calculator</Link>, or <Link href="/contact" style={{ color: 'var(--accent)' }}>ask a pre-purchase question</Link> before ordering.
                </p>
              </div>
            </div>
          </section>

          {/* ----------------------------------------------------------------
              Closing Call to Action
              ---------------------------------------------------------------- */}
          <section className={styles.closingCta}>
            <h2 className={styles.closingCtaTitle}>Build Skills. Create Better Work.</h2>
            <p className={styles.closingCtaDesc}>
              Practical resources developed for professionals working with data, analytics, and business intelligence.
            </p>
            <a href="#products" className={styles.btnPrimary}>
              Browse All Products
              <ArrowRight size={16} />
            </a>
          </section>
        </div>
        </main>

        <Crosshair position="br" />
      </div>

      <Footer />

      {/* Structured Data Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
    </>
  );
}
