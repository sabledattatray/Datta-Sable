import { loadEnvConfig } from '@next/env';
import { PrismaClient } from '@prisma/client';
import { mergePublishedPosts } from '../lib/blog-catalog';
import { correctEditorialContent } from '../lib/editorial-content';
import fs from 'node:fs';
import path from 'node:path';
import { load } from 'cheerio';
import { posts } from '../app/blog/data';
import { prepareArticleNavigation } from '../lib/article-navigation';
import { formatPostDate } from '../lib/post-metadata';

// A structural audit is not a factual certification. CMS-only articles are outside this offline inventory.
const reportDirectory = process.env.EDITORIAL_REPORT_DIR || 'output/quality-editorial';
async function audit() {
  let catalog = [...posts] as { slug: string; title: string; date: string | Date; updatedAt?: string | Date | null; content: string; image?: string | null; blocks?: { type: string; content: string }[] }[];
  const includeCms = process.argv.includes('--include-cms');
  if (includeCms) {
    loadEnvConfig(process.cwd());
    const client = new PrismaClient();
    try {
      const databasePosts = await client.post.findMany({ select: { slug: true, title: true, date: true, updatedAt: true, content: true, image: true, published: true, blocks: true } });
      catalog = mergePublishedPosts(posts, databasePosts) as typeof catalog;
    } catch { throw new Error('CMS catalog unavailable; the audit did not complete.'); }
    finally { await client.$disconnect(); }
  }
  catalog = catalog.map(correctEditorialContent);
  const seen = new Set<string>();
const results = catalog.map(post => {
  const issues: string[] = [];
  const review: string[] = [];
  if (seen.has(post.slug)) issues.push('duplicate-slug');
  seen.add(post.slug);
  if (!String(post.date || '').trim()) (includeCms ? review : issues).push('publication-date-needed');
  else if (!formatPostDate(post.date)) issues.push('invalid-publication-date');
  const blocks = Array.isArray(post.blocks) ? post.blocks.filter(block => block && typeof block.type === 'string' && typeof block.content === 'string') : undefined;
  const prepared = prepareArticleNavigation({ content: post.content || '', blocks });
  const $ = load(prepared.blocks?.map(block => block.content).join('\n') || prepared.content);
  $('script,style').remove();
  const words = $.text().trim().split(/\s+/).filter(Boolean).length;
  const brokenAnchors: string[] = [];
  const ids = new Set($('[id]').map((_, element) => $(element).attr('id')!).get());
  $('a[href^="#"]').each((_, element) => {
    const href = $(element).attr('href') || '';
    let id: string;
    try { id = decodeURIComponent(href.slice(1)); } catch { issues.push('invalid-anchor-encoding'); return; }
    // These actions are handled by FoundersInitiativeView's hash listener, not article headings.
    if (post.slug === 'free-website-development-launch-offer' && ['apply-free', 'apply-consultation', 'apply-custom'].includes(id)) return;
    if (id && !['toc', 'article-toc'].includes(id) && !ids.has(id)) brokenAnchors.push(id);
  });
  const missingImages: string[] = [];
  const images = [post.image, ...$('img[src]').map((_, element) => $(element).attr('src')).get()].filter((value): value is string => Boolean(value));
  for (const image of images) {
    if (!image.startsWith('/') || image.startsWith('//')) continue;
    const relative = decodeURIComponent(image.split(/[?#]/, 1)[0]);
    const target = path.resolve('public', '.' + relative);
    if (!target.startsWith(path.resolve('public') + path.sep) || !fs.existsSync(target)) missingImages.push(relative);
  }
  if (missingImages.length) issues.push('missing-local-image');
  if (brokenAnchors.length) review.push('unresolved-in-article-anchor');
  if (words < 400) review.push('short-article-review');
  if (!$('a[href^="https://"]').length) review.push('source-attribution-review');
  const published = formatPostDate(post.date);
  const lastUpdated = formatPostDate(post.updatedAt) || published;
  if (lastUpdated && Date.now() - Date.parse(lastUpdated.dateTime) > 180 * 86400000) review.push('age-sensitive-review');
  return { slug: post.slug, title: post.title, words, headings: prepared.headings.length, readingMinutes: Math.max(1, Math.ceil(words / 220)), published: published?.dateTime, lastUpdated: lastUpdated?.dateTime, issues, review, brokenAnchors: [...new Set(brokenAnchors)], missingImages: [...new Set(missingImages)] };
});
fs.mkdirSync(reportDirectory, { recursive: true });
const errors = results.filter(item => item.issues.length);
fs.writeFileSync(path.join(reportDirectory, 'report.json'), JSON.stringify({ generatedAt: new Date().toISOString(), scope: includeCms ? 'Merged public source and CMS catalog after existing editorial corrections. Read-only. No factual certification or external-link availability check.' : 'Repository catalog after existing editorial corrections. No factual certification, CMS-only content or external-link availability check.', total: results.length, errors: errors.length, review: results.filter(item => item.review.length).length, results }, null, 2));
console.log(JSON.stringify({ total: results.length, errors: errors.map(({ slug, issues, missingImages }) => ({ slug, issues, missingImages })), review: results.filter(item => item.review.length).length }, null, 2));
if (errors.length) process.exitCode = 1;

}
audit().catch(() => { console.error('Editorial audit could not complete. Check the catalog and database connection.'); process.exitCode = 1; });
