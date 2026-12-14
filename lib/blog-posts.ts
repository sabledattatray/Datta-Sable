import { cache } from 'react';
import { connection } from 'next/server';
import { mergePublishedPosts, isPlaceholderPost, type CatalogPost } from './blog-catalog';
import { correctEditorialContent } from './editorial-content';
export interface PublicBlogPost extends CatalogPost {title:string;category:string;excerpt:string;image?:string|null;tags?:string[];}
import { prisma } from '@/lib/prisma';
import { posts as staticPosts } from '@/app/blog/data';

type BlogPost = (typeof staticPosts)[number] | Record<string, any>;

function serializeDbPost(dbPost: any) {
  if (!dbPost) return null;
  let image = dbPost.image;
  // Replace the legacy cover without changing the stored article or CMS record.
  if (image === '/images/blog/sql-window-functions-guide-2026.webp') {
    image = '/images/blog/sql-window-functions-guide-2026-v2.webp';
  }
  // Fallback to static post canonical image if DB image is missing or is an ephemeral /uploads/ link
  if (!image || image.startsWith('/uploads/')) {
    const staticPost = staticPosts.find((p) => p.slug === dbPost.slug);
    if (staticPost && (staticPost as any).image && !(staticPost as any).image.startsWith('/uploads/')) {
      image = (staticPost as any).image;
    } else if (image === '/uploads/media-11925dcb-9fc1-4366-848c-8a71917d5179.webp') {
      image = '/images/blog/power-bi-calculation-groups-in-2026.webp';
    }
  }

  let blocks = dbPost.blocks;
  if (typeof blocks === 'string') {
    try {
      const parsed = JSON.parse(blocks);
      blocks = Array.isArray(parsed) ? parsed : undefined;
    } catch {
      blocks = undefined;
    }
  } else if (!Array.isArray(blocks)) {
    blocks = undefined;
  }

  return {
    ...dbPost,
    image,
    blocks,
    createdAt: dbPost.createdAt instanceof Date ? dbPost.createdAt.toISOString() : dbPost.createdAt,
    updatedAt: dbPost.updatedAt instanceof Date ? dbPost.updatedAt.toISOString() : dbPost.updatedAt,
  };
}

export const getPublishedBlogPostSummaries = cache(async function getPublishedBlogPostSummaries() {
  let databasePosts: any[] = [];
  try {
    databasePosts = (
      await prisma.post.findMany({
        where: {
          published: true,
          NOT: {
            content: {
              contains: 'In the rapidly evolving world of digital infrastructure and technology',
            },
          },
        },
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          title: true,
          slug: true,
          category: true,
          excerpt: true,
          readTime: true,
          date: true,
          image: true,
          published: true,
          createdAt: true,
          updatedAt: true,
        },
      })
    ).map((p) => ({ ...serializeDbPost(p), content: 'summary' }));
  } catch {
    // A partial source catalog must never become the cached public inventory.
    await connection();
    console.warn('Database unavailable for blog summaries; serving an uncached source fallback.');
  }
  return mergePublishedPosts(
    staticPosts.map(({ content, ...rest }: any) => {
      const summary = { ...rest };
      delete summary.blocks;
      return { ...summary, content: content ? 'summary' : '' } as CatalogPost;
    }),
    databasePosts
  ).map((post: any) => {
    const summary = { ...post };
    delete summary.content;
    return summary;
  }) as PublicBlogPost[];
});

export const getPublishedBlogPosts = cache(async function getPublishedBlogPosts() {
  let databasePosts: any[] = [];
  try {
    databasePosts = (await prisma.post.findMany({ orderBy: { createdAt: 'desc' } })).map(serializeDbPost);
  } catch {
    // Retry the database on the next request instead of caching the smaller source catalog.
    await connection();
    console.warn('Database unavailable for blog posts; serving an uncached source fallback.');
  }
  return mergePublishedPosts(staticPosts, databasePosts).map(correctEditorialContent) as PublicBlogPost[];
});

export const getPublishedBlogPost = cache(async function getPublishedBlogPost(slug: string) {
  try {
    const dbPost = await prisma.post.findUnique({
      where: { slug },
    });

    if (dbPost) {
      // If DB record exists, respect its publication status (AUD-14)
      if (dbPost.published && !isPlaceholderPost(dbPost)) {
        return correctEditorialContent(serializeDbPost(dbPost));
      }
      // If explicitly marked as unpublished in the database, suppress static fallback
      return null;
    }
  } catch (error) {
    // A database-only article must not acquire a cached 404 during an outage.
    await connection();
    console.warn(`Database unavailable for blog post "${slug}"; checking static posts.`, error);
  }

  // Static posts fallback if no DB record overrides it
  const staticPost = staticPosts.find((post) => post.slug === slug);
  return staticPost && (staticPost as CatalogPost).published !== false && !isPlaceholderPost(staticPost) ? correctEditorialContent(staticPost) : null;
});

export async function getPublishedBlogSlugs() {
  // generateStaticParams runs without a request scope. Seed it from the local
  // catalog; CMS-only slugs still render on demand and each page read checks
  // the authoritative publication state. Never call connection() during this step.
  return mergePublishedPosts(staticPosts, []).map(post => post.slug);
}

export function filterPostsByCategory(posts: BlogPost[], categoryName: string, slug: string) {
  const targetSlug = slug.toLowerCase();
  
  return posts.filter((post) => {
    // 1. Exact match on category
    const category = ((post as any).category || '').toLowerCase();
    const cleanCategorySlug = category.replace(/\s+/g, '-').replace(/&/g, 'and');
    if (category === categoryName.toLowerCase() || 
        category.replace(/\s+/g, '-') === targetSlug ||
        cleanCategorySlug === targetSlug) {
      return true;
    }

    // 2. Keyword fallback matching for broader content clusters
    const title = ((post as any).title || '').toLowerCase();
    const excerpt = ((post as any).excerpt || '').toLowerCase();
    const tags = Array.isArray((post as any).tags) 
      ? (post as any).tags.map((t: string) => t.toLowerCase()) 
      : [];
    
    const matchesKeyword = (kw: string) => {
      const escapedKw = kw.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
      // Use boundaries with optional trailing 's' for short keywords
      const useBoundary = kw.length <= 4 || kw === 'power bi' || kw === 'next.js';
      const pattern = useBoundary ? `\\b${escapedKw}s?\\b` : escapedKw;
      const regex = new RegExp(pattern, 'i');

      return regex.test(title) || 
             regex.test(excerpt) || 
             tags.some((t: string) => regex.test(t)) ||
             regex.test(category);
    };

    if (targetSlug === 'microsoft-fabric') {
      return matchesKeyword('fabric') || matchesKeyword('onelake') || matchesKeyword('dp-600') || matchesKeyword('dp-700');
    }
    if (targetSlug === 'power-bi') {
      return matchesKeyword('power bi') || matchesKeyword('dax') || matchesKeyword('powerquery');
    }
    if (targetSlug === 'sql') {
      return matchesKeyword('sql') || matchesKeyword('database') || matchesKeyword('postgres') || matchesKeyword('mysql') || matchesKeyword('sqlite') || matchesKeyword('duckdb') || matchesKeyword('rdbms') || matchesKeyword('query tuning') || matchesKeyword('query optimization') || matchesKeyword('joins') || matchesKeyword('window functions') || matchesKeyword('deadlock') || matchesKeyword('columnstore') || matchesKeyword('snowflake') || matchesKeyword('nosql');
    }
    if (targetSlug === 'python') {
      return matchesKeyword('python') || matchesKeyword('pandas') || matchesKeyword('numpy') || matchesKeyword('data engineering') || matchesKeyword('etl');
    }
    if (targetSlug === 'nextjs') {
      return matchesKeyword('next.js') || matchesKeyword('react') || matchesKeyword('vercel') || matchesKeyword('tailwind') || matchesKeyword('typescript') || matchesKeyword('server components') || matchesKeyword('rsc') || matchesKeyword('frontend engineering') || matchesKeyword('web performance') || matchesKeyword('spa') || matchesKeyword('nextjs');
    }
    if (targetSlug === 'seo') {
      return matchesKeyword('seo') || matchesKeyword('search engine') || matchesKeyword('adsense') || matchesKeyword('marketing') || matchesKeyword('pagespeed');
    }
    if (targetSlug === 'ai-automation') {
      return matchesKeyword('ai') || matchesKeyword('automation') || matchesKeyword('n8n') || matchesKeyword('prompt') || matchesKeyword('llm') || matchesKeyword('agent');
    }

    return false;
  });
}
