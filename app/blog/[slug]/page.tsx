import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getServerSession } from 'next-auth';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BlogPostContent from '@/components/BlogPostContent';
import FoundersInitiativeView from '@/components/campaign/FoundersInitiativeView';
import { getPublishedBlogPost, getPublishedBlogSlugs, getPublishedBlogPostSummaries } from '@/lib/blog-posts';
import { prepareArticleNavigation } from '@/lib/article-navigation';
import { getCampaignSnapshot, INITIATIVE_POST_SLUG } from '@/lib/development-initiative/service';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import articleStyles from '@/components/ArticleLayout.module.css';

export const revalidate = 3600; // Revalidate every 1 hour

interface Props {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ preview?: string }>;
}

export async function generateStaticParams() {
  const slugs = await getPublishedBlogSlugs();

  return slugs.slice(0, 10).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const baseUrl = 'https://dattasable.com';
  let post = null;
  try {
    post = await getPublishedBlogPost(slug);
  } catch (error) {
    console.error(`Failed to retrieve blog post metadata for ${slug}:`, error);
  }

  if (!post) {
    return {
      title: 'Draft Preview | Datta Sable',
      robots: { index: false, follow: false },
    };
  }

  const rawImage = (post as any).image;
  const ogImage = rawImage
    ? rawImage.startsWith('http://') || rawImage.startsWith('https://')
      ? rawImage
      : `${baseUrl}${rawImage}`
    : `${baseUrl}/api/og?title=${encodeURIComponent(post.title)}&category=${encodeURIComponent(post.category)}&date=${encodeURIComponent(post.date || '')}`;
    
  let publishDate = new Date().toISOString();
  if ((post as any).createdAt) {
    publishDate = typeof (post as any).createdAt.toISOString === 'function'
      ? (post as any).createdAt.toISOString()
      : (post as any).createdAt;
  } else if ((post as any).date) {
    const parsed = new Date((post as any).date);
    if (!isNaN(parsed.getTime())) {
      publishDate = parsed.toISOString();
    } else {
      try {
        const parts = (post as any).date.split(/[\s,]+/);
        if (parts.length >= 3) {
          const months: Record<string, number> = {
            jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5,
            jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11
          };
          const monthStr = parts[0].toLowerCase().substring(0, 3);
          const day = parseInt(parts[1], 10);
          const year = parseInt(parts[2], 10);
          if (monthStr in months && !isNaN(day) && !isNaN(year)) {
            publishDate = new Date(year, months[monthStr], day).toISOString();
          }
        }
      } catch (e) {}
    }
  }

  let seoMeta: Record<string, any> = {};
  const rawBlocks = (post as any).blocks;
  if (rawBlocks && typeof rawBlocks === 'object') {
    seoMeta = rawBlocks;
  } else if (typeof rawBlocks === 'string') {
    try {
      seoMeta = JSON.parse(rawBlocks);
    } catch {}
  }

  const baseTitle = (typeof seoMeta.seoTitle === 'string' && seoMeta.seoTitle.trim()) || post.title;
  // " | Datta Sable" = 14 chars. Google truncates titles > 60 chars total.
  // Only append suffix if the combined result will be ≤ 60 chars.
  const finalTitle = baseTitle.length > 46 ? baseTitle : `${baseTitle} | Datta Sable`;
  let seoDesc = (typeof seoMeta.metaDescription === 'string' && seoMeta.metaDescription.trim()) || post.excerpt || '';
  if (seoDesc.length < 120) {
    seoDesc = `${seoDesc} Read the full technical breakdown, system architecture benchmarks, and implementation strategies.`.slice(0, 155);
  }

  const metaKeywords: string[] = [];
  if (typeof seoMeta.focusedKeyword === 'string' && seoMeta.focusedKeyword.trim()) {
    metaKeywords.push(seoMeta.focusedKeyword.trim());
  }
  if (Array.isArray(seoMeta.secondaryKeywords)) {
    for (const kw of seoMeta.secondaryKeywords) {
      if (typeof kw === 'string' && kw.trim() && !metaKeywords.includes(kw.trim())) {
        metaKeywords.push(kw.trim());
      }
    }
  }

  const articleContent = (post as any).content || '';
  const articleWords = articleContent.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().split(' ').length;
  const isThinArticle = articleWords < 550;
  const isPublished = Boolean((post as any).published);

  return {
    title: { absolute: finalTitle },
    description: seoDesc,
    ...(metaKeywords.length > 0 ? { keywords: metaKeywords } : {}),
    robots: !isPublished
      ? { index: false, follow: false }
      : isThinArticle
        ? { index: false, follow: true }
        : { index: true, follow: true },
    alternates: {
      canonical: (typeof seoMeta.canonicalUrl === 'string' && seoMeta.canonicalUrl.trim()) || `${baseUrl}/blog/${slug}`,
    },
    openGraph: {
      title: baseTitle,
      description: seoDesc,
      images: [ogImage],
      type: 'article',
      ...(isPublished && publishDate ? { publishedTime: publishDate } : {}),
      authors: ['Datta Sable'],
    },
    twitter: {
      card: 'summary_large_image',
      title: baseTitle,
      description: seoDesc,
      images: [ogImage],
    }
  };
}

export default async function BlogPostPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const resolvedSearch = searchParams ? await searchParams : {};

  const [fetchedPost, allPostsResult, campaign] = await Promise.all([
    getPublishedBlogPost(slug).catch((error) => {
      console.error(`Failed to retrieve blog post details for ${slug}:`, error);
      return null;
    }),
    getPublishedBlogPostSummaries().catch((e) => {
      console.error('Failed to fetch related posts:', e);
      return [] as Awaited<ReturnType<typeof getPublishedBlogPostSummaries>>;
    }),
    slug === INITIATIVE_POST_SLUG ? getCampaignSnapshot() : Promise.resolve(null),
  ]);

  let post = fetchedPost;
  let isDraftPreview = false;
  if (!post && slug === INITIATIVE_POST_SLUG && resolvedSearch?.preview === '1') {
    const session = await getServerSession(authOptions);
    const role = (session?.user as { role?: string } | undefined)?.role?.toUpperCase();
    if (process.env.NODE_ENV === 'development' || role === 'ADMIN') {
      const draft = await prisma.post.findUnique({ where: { slug } }).catch(() => null);
      if (draft) {
        post = draft;
        isDraftPreview = !draft.published;
      }
    }
  }

  if (!post) {
    notFound();
  }

  // Filter related posts (for the initiative post, keep only relevant web/Next.js/automation/software engineering articles)
  let relatedPosts: any[] = [];
  if (slug === INITIATIVE_POST_SLUG) {
    relatedPosts = allPostsResult
      .filter(
        (p) =>
          p.slug !== slug &&
          /web|next\.js|react|automation|software|engineering|performance|typescript|node|api/i.test(
            `${p.title} ${p.category}`
          )
      )
      .slice(0, 3);
  } else {
    relatedPosts = allPostsResult
      .filter((p) => p.slug !== slug && p.category === post.category)
      .slice(0, 3);

    if (relatedPosts.length < 3) {
      const extra = allPostsResult.filter((p) => p.slug !== slug && !relatedPosts.some((r) => r.slug === p.slug));
      relatedPosts.push(...extra.slice(0, 3 - relatedPosts.length));
    }
  }

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <Navbar />
      <div className={articleStyles.frame}>
        <section className={articleStyles.section}>
          <BlogPostContent
            post={prepareArticleNavigation(post as any)}
            relatedPosts={relatedPosts}
            authorRole={
              campaign
                ? 'Independent Technology Consultant | Full-Stack Development, BI & Automation'
                : undefined
            }
            customReferences={
              campaign
                ? [
                    { name: 'Next.js Official Documentation', url: 'https://nextjs.org/docs' },
                    { name: 'NexDial — Data Organization, MIS & Excel Automation', url: 'https://nexdial.io' },
                    { name: 'ATS AI — Workforce Command Center', url: 'https://atsai.pro/dashboard' },
                    { name: 'BI Expert — Power BI & Tableau Advisory', url: 'https://biexpert.online/' },
                  ]
                : undefined
            }
            heroBanner={
              campaign ? (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                    gap: '0.85rem',
                  }}
                >
                  <div
                    style={{
                      padding: '1rem 1.1rem',
                      borderRadius: 12,
                      border: '1px solid var(--accent)',
                      background: 'var(--surface2)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '0.65rem',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent)' }}>
                        Offer 01 · Free Starter Website
                      </div>
                      <div style={{ fontSize: '0.95rem', fontWeight: 600, marginTop: 4, color: 'var(--text)' }}>
                        {campaign.freeRemaining > 0 && !campaign.isExpired
                          ? `${campaign.freeRemaining} of ${campaign.freeProjectCapacity} slot available`
                          : 'Selected slot allocated · Waitlist open'}
                      </div>
                    </div>
                    <a
                      href={campaign.freeRemaining > 0 && !campaign.isExpired ? '#apply-free' : '#apply-custom'}
                      style={{
                        display: 'inline-block',
                        alignSelf: 'flex-start',
                        padding: '0.45rem 0.9rem',
                        borderRadius: 8,
                        background: 'var(--accent)',
                        color: 'var(--btn-primary-text, #050508)',
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        textDecoration: 'none',
                      }}
                    >
                      {campaign.freeRemaining > 0 && !campaign.isExpired ? 'Apply for Free Website' : 'Join Free Website Waitlist'}
                    </a>
                  </div>

                  <div
                    style={{
                      padding: '1rem 1.1rem',
                      borderRadius: 12,
                      border: '1px solid var(--border)',
                      background: 'var(--surface2)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '0.65rem',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent)' }}>
                        Offer 02 · ₹{campaign.discoveryPrice} Consultation
                      </div>
                      <div style={{ fontSize: '0.95rem', fontWeight: 600, marginTop: 4, color: 'var(--text)' }}>
                        {campaign.discoveryRemaining > 0 && !campaign.isExpired
                          ? `${campaign.discoveryRemaining} of ${campaign.discoveryCapacity} consultation slots left`
                          : 'Initial 3 slots filled · Custom quote open'}
                      </div>
                    </div>
                    <a
                      href={campaign.discoveryRemaining > 0 && !campaign.isExpired ? '#apply-consultation' : '#apply-custom'}
                      style={{
                        display: 'inline-block',
                        alignSelf: 'flex-start',
                        padding: '0.45rem 0.9rem',
                        borderRadius: 8,
                        border: '1px solid var(--border)',
                        background: 'var(--surface)',
                        color: 'var(--text)',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        textDecoration: 'none',
                      }}
                    >
                      {campaign.discoveryRemaining > 0 && !campaign.isExpired ? `Book ₹${campaign.discoveryPrice} Consultation` : 'Request Custom Quotation'}
                    </a>
                  </div>
                </div>
              ) : undefined
            }
            afterContent={
              campaign ? (
                <FoundersInitiativeView
                  embedOnly
                  post={{
                    title: post.title,
                    slug: post.slug,
                    date: post.date,
                    readTime: post.readTime,
                    excerpt: post.excerpt,
                    published: Boolean(post.published),
                  }}
                  campaign={campaign}
                  relatedPosts={[]}
                  isDraftPreview={isDraftPreview}
                />
              ) : undefined
            }
          />
        </section>
      </div>
      <Footer />
    </div>
  );
}
