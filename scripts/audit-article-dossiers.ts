import fs from 'node:fs';
import { load } from 'cheerio';
import { posts } from '../app/blog/data';
import { mergePublishedPosts, type CatalogPost } from '../lib/blog-catalog';
import { correctEditorialContent } from '../lib/editorial-content';
const records = JSON.parse(fs.readFileSync('output/mission95-phase2/published-content.json', 'utf8')).map((post: CatalogPost) => ({ ...post, published: true }));
const dossiers = mergePublishedPosts<CatalogPost>(posts, records).map(correctEditorialContent).map(post => {
  const $ = load(post.content || ''); $('script,style').remove();
  const text = $.text().replace(/\s+/g, ' ').trim();
  const paragraphs = $('p').map((_, element) => $(element).text().replace(/\s+/g, ' ').trim()).get();
  return { slug: post.slug, title: post.title, words: text.split(' ').length,
    headings: $('h2,h3').map((_, element) => $(element).text()).get(),
    introduction: paragraphs.slice(0, 2).join(' '),
    claimReview: paragraphs.filter(text => /\d+(?:\.\d+)?\s*%|guarantee|always|never|100x|\bMVP\b|our client|we achieved|million|benchmark/i.test(text)),
    references: $('a[href^="https://"]').map((_, element) => $(element).attr('href')).get(),
    codeBlocks: $('pre').length, paragraphs, content: post.content };
});
fs.writeFileSync('output/adsense-article-dossiers.json', JSON.stringify(dossiers, null, 2) + '\n');
console.log(JSON.stringify({ dossiers: dossiers.length, scope: 'Full delivered HTML and review evidence from source plus read-only published CMS export; no CMS mutation.' }));
