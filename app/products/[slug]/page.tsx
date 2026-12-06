import type { Metadata } from 'next';
import { cache } from 'react';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { customer } from '@/lib/commerce/access';
import { assertCheckout } from '@/lib/commerce/config';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductDetailClient from '@/components/commerce/ProductDetailClient';
import { productDetailsMap } from '@/lib/commerce/product-settings';
import { defaultProductDetails, productReadiness, resourceFormatLabel, safeJsonLd } from '@/lib/commerce/product-details';
import styles from '@/components/commerce/ProductDetail.module.css';
export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ slug: string }> };
const loadProduct = cache(async (slug: string) => {
  const product = await prisma.commerceProduct.findUnique({where:{slug},include:{ebook:true,resources:{where:{active:true},select:{id:true,title:true,pathname:true}}}});
  if (!product) return null;
  if (product.ebook) { if (product.status !== 'PUBLISHED' || process.env.EBOOK_STORE_ENABLED !== 'true') return null; permanentRedirect('/ebooks/' + product.slug); }
  if (product.status !== 'PUBLISHED') { try { await customer(true); } catch { return null; } }
  const details = (await productDetailsMap([product.id])).get(product.id) || defaultProductDetails();
  return {product,details,readiness:productReadiness(product,details)};
});
export async function generateMetadata({params}:Props):Promise<Metadata> {
  const data=await loadProduct((await params).slug);
  if(!data)return {title:'Resource unavailable',robots:{index:false,follow:false}};
  const {product:p,readiness}=data,title=p.seoTitle||p.title,description=p.seoDescription||p.excerpt,url='https://dattasable.com/products/'+p.slug;
  return {title,description,alternates:{canonical:url},robots:{index:p.status==='PUBLISHED'&&readiness==='READY_FOR_SALE',follow:true},openGraph:{title,description,url,type:'website',images:[{url:'/products/opengraph-image',width:1200,height:630,alt:'Datta Sable digital resources'}]},twitter:{card:'summary_large_image',title,description,images:['/products/opengraph-image']}};
}
export default async function ProductPage({params}:Props){
  const data=await loadProduct((await params).slug);if(!data)notFound();const {product:p,details,readiness}=data;
  let configured=true;try{assertCheckout();}catch{configured=false;}
  const topics=details.technologies.length?details.technologies:[p.category];
  const relatedPosts=await prisma.post.findMany({where:{published:true,OR:topics.slice(0,8).flatMap(t=>[{title:{contains:t,mode:'insensitive' as const}},{category:{contains:t,mode:'insensitive' as const}}])},select:{slug:true,title:true},take:3,orderBy:{createdAt:'desc'}}).catch(()=>[]);
  const url='https://dattasable.com/products/'+p.slug;
  const jsonLd={'@context':'https://schema.org','@graph':[
    {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:'https://dattasable.com'},{'@type':'ListItem',position:2,name:'Digital products',item:'https://dattasable.com/products'},{'@type':'ListItem',position:3,name:p.title,item:url}]},
    ...(readiness==='READY_FOR_SALE'?[{
      '@type':'Product',
      name:p.title,
      description:p.excerpt,
      url,
      image: p.image || 'https://dattasable.com/images/og-main.webp',
      brand:{'@type':'Brand',name:'Datta Sable'},
      offers: {
        '@type': 'Offer',
        price: (p.priceMinor / 100).toFixed(2),
        priceCurrency: p.currency || 'INR',
        availability: 'https://schema.org/InStock',
        url,
        priceValidUntil: '2027-12-31',
        seller: {
          '@type': 'Person',
          name: 'Datta Sable',
          url: 'https://dattasable.com',
        },
      },
    }]:[]),
  ]};
  return <><Navbar/><main className={styles.pageWrapper}><div className={styles.container}><nav className={styles.topNav} aria-label="Breadcrumb"><div className={styles.breadcrumbs}><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/products">Digital products</Link><span aria-hidden="true">/</span><span className={styles.current} aria-current="page">{p.title}</span></div><div className={styles.accountLinks}><Link href="/account/orders">My Orders</Link><Link href="/account/purchases">My Purchases</Link></div></nav>
    {p.status!=='PUBLISHED'&&<p role="note">Administrator preview · {p.status} · hidden from public catalog.</p>}
    <ProductDetailClient product={{id:p.id,slug:p.slug,title:p.title,excerpt:p.excerpt,description:p.description,category:p.category,image:p.image,priceMinor:p.priceMinor,currency:p.currency,status:p.status,salesEnabled:p.salesEnabled,deliveryReady:p.deliveryReady,features:p.features,includedResources:p.includedResources,resources:p.resources.map(r=>({id:r.id,title:r.title,format:resourceFormatLabel(r.pathname)})),details,readiness,updatedAt:p.updatedAt.toISOString()}} isConfigured={configured}/>
    {p.slug === 'dp-700-study-package' && (
      <section className={styles.infoBlock} aria-labelledby="dp700-architecture-guide">
        <h2 id="dp700-architecture-guide" className={styles.blockTitle}>DP-700 Engineering Readiness: Architecture, Trade-Offs, and Practical Scope</h2>
        <p className={styles.proseText}>
          Implementing Data Engineering Solutions Using Microsoft Fabric (DP-700) tests operational judgment under realistic Lakehouse, Warehouse, and Real-Time Intelligence constraints—not isolated vocabulary recall. Candidates and working engineers frequently lose marks or misdesign production workspaces when they treat Fabric items as interchangeable rather than understanding how OneLake storage, Delta Parquet framing, and compute engines interact.
        </p>
        <h3>Core Architectural Decisions Covered in This Study Blueprint</h3>
        <ul>
          <li><strong>Lakehouse vs. Data Warehouse Selection:</strong> When your transformations rely on PySpark notebooks, semi-structured JSON ingestion, or machine-learning feature engineering, a Lakehouse with managed Delta tables provides native flexibility. When your team operates primarily in T-SQL with multi-table ACID transactions, stored procedures, and strict schema enforcement, a Fabric Data Warehouse reduces operational friction.</li>
          <li><strong>Direct Lake vs. Import vs. DirectQuery Framing:</strong> Direct Lake eliminates scheduled import duplication by loading Parquet column segments directly from OneLake into VertiPaq memory. However, unsupported Lakehouse views, row-level security configurations on certain endpoints, or capacity memory limits can silently trigger DirectQuery fallback—degrading interactive report latency unless fallback behavior is explicitly tested and monitored.</li>
          <li><strong>Delta Table Maintenance and V-Order Optimization:</strong> High-frequency streaming or micro-batch writes create small Parquet files that inflate metadata overhead and slow Spark/SQL scans. Practicing scheduled <code>OPTIMIZE</code>, V-Order sorting, and <code>VACUUM</code> retention windows ensures both read performance and predictable OneLake storage costs.</li>
          <li><strong>Deployment Pipelines and Git Integration:</strong> Production readiness requires separating development, test, and production workspaces with parameterized connections, Lakehouse shortcut rewiring, and automated validation checks rather than manual workspace publishing.</li>
        </ul>
        <p className={styles.proseText}>
          Pair this package with our <Link href="/certification">certification readiness guide</Link>, <Link href="/knowledge/microsoft-fabric">Microsoft Fabric architecture track</Link>, <Link href="/knowledge/data-engineering">data engineering standards</Link>, and <Link href="/knowledge/comparisons">engine comparison notes</Link> to validate every concept in a live tenant.
        </p>
      </section>
    )}
    <section className={styles.infoBlock} aria-labelledby="product-architecture-privacy">
      <h2 id="product-architecture-privacy" className={styles.blockTitle}>Architecture Comparison, Local-First Privacy, and Practical Use Cases</h2>
      <p className={styles.proseText}>
        Every digital deliverable in the Datta Sable catalog is built to run inside your own workstation, BI desktop client, or enterprise cloud tenant. Unlike hosted SaaS subscriptions that require uploading proprietary schemas, credentials, or operational CSVs to an external vendor platform, downloadable blueprints and study packages leave zero runtime footprint outside your environment.
      </p>
      <h3>1. Delivery Model vs. Browser Utilities vs. Custom Consulting</h3>
      <p className={styles.proseText}>
        If you need repeatable code, PBIX semantic models, SQL scripts, or structured exam-prep workbooks that you own and modify locally, this digital resource format is the right fit. If you need instant, zero-upload browser profiling on an ad-hoc spreadsheet before modeling, use our local-first <Link href="/tools/open-mis">Nexdial OpenMIS</Link> or <Link href="/tools/mermaid-forge">Mermaid Forge</Link> utilities listed in the <Link href="/products/engineering">engineering product ecosystem</Link>. If your team needs hands-on remediation of an existing enterprise semantic model, Direct Lake capacity bottleneck, or Medallion ETL pipeline, explore our fixed-scope <Link href="/pricing">Power BI &amp; Fabric Audit</Link> or <Link href="/services">advisory services</Link>.
      </p>
      <h3>2. Local-First Privacy &amp; Account Entitlement Boundaries</h3>
      <p className={styles.proseText}>
        Your account and payment metadata are strictly isolated from your engineering work. Checkout is processed securely, and verified buyers receive authenticated, short-lived download links inside <Link href="/account/purchases">My Purchases</Link>. Downloaded archives contain plain, inspectable artifacts—no telemetry scripts, no license-verification phone-home calls, and no hidden macros. Review our <Link href="/trust/security">security practices</Link>, <Link href="/delivery-policy">delivery policy</Link>, and <Link href="/refund-policy">refund policy</Link> for full operational transparency.
      </p>
      <h3>3. Recommended Implementation &amp; Verification Workflow</h3>
      <ol>
        <li><strong>Inspect Prerequisites &amp; Formats:</strong> Confirm the supported tool versions (Power BI Desktop, Microsoft Fabric workspace permissions, SQL Server, or Python runtime) listed in the requirements table above before importing into a shared environment.</li>
        <li><strong>Validate Against Synthetic Data First:</strong> Test DAX measures, Power Query folding, or Lakehouse notebooks against non-sensitive sample records, and cross-check ratio aggregations with our <Link href="/labs/weighted-kpi">Weighted KPI Lab</Link> and <Link href="/research/weighted-kpi-aggregation">aggregation research</Link>.</li>
        <li><strong>Check Standards &amp; Governance:</strong> Align naming conventions, incremental refresh partitions, and Row-Level Security (RLS) roles with our <Link href="/knowledge/standards">engineering standards</Link> and <Link href="/knowledge/dax">DAX reference patterns</Link>.</li>
        <li><strong>Document Ownership:</strong> Store customized templates in your team&apos;s Git repository and diagram system boundaries using <Link href="/tools/mermaid-forge">Mermaid Forge</Link> so future maintainers can trace every KPI back to its source table.</li>
      </ol>
      <h3>4. Common Pitfalls When Adopting External BI &amp; Data Blueprints</h3>
      <p className={styles.proseText}>
        Even well-structured templates fail when teams copy formulas or notebooks without verifying grain, filter context, and refresh topology. In Power BI semantic models, the most frequent failure is mixing different fact granularities (for example, daily operational targets with transaction-level invoices) without an explicit bridge or date-grain alignment, which produces inflated totals on parent rows. Always verify additive versus non-additive behavior using our <Link href="/knowledge/power-bi">Power BI modeling guides</Link> and <Link href="/knowledge/sql">SQL engineering patterns</Link>.
      </p>
      <p className={styles.proseText}>
        A second pitfall is breaking query folding early in Power Query M by applying custom Python/R scripts or non-foldable row-index operations before filtering dates and status columns. Keep source-native filters and joins at the top of your transformation chain so upstream SQL Server, PostgreSQL, or Fabric Warehouse engines execute the heavy scan before data enters VertiPaq. Finally, never ship a shared report without testing Row-Level Security (RLS) under a standard viewer role, as workspace Admin and Member roles bypass RLS filters by default and mask permission leaks during development.
      </p>
      <h3>5. Continue Exploring Related Resources</h3>
      <p className={styles.proseText}>
        Browse the full <Link href="/products">digital resource catalog</Link>, inspect live architectural case studies in the <Link href="/portfolio">portfolio</Link>, estimate reporting automation payback with the <Link href="/tools/bi-roi-calculator">BI ROI calculator</Link>, or <Link href="/contact">contact Datta Sable</Link> if you need help adapting a blueprint to your organization&apos;s stack.
      </p>
    </section>
    {relatedPosts.length>0&&<section className={styles.infoBlock}><h2>Learn before you buy</h2><p>Free published articles, separate from purchased deliverables.</p><ul>{relatedPosts.map(post=><li key={post.slug}><Link href={'/blog/'+post.slug}>{post.title}</Link></li>)}</ul></section>}
  </div></main><Footer/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:safeJsonLd(jsonLd)}}/></>;
}
