import 'server-only';
import { engineeringDocuments, type SearchDocument } from './engineering-discovery';
import { getPublishedBlogPosts } from './blog-posts';
import { engineeringTopics } from './engineering-topics';
import { productEvidence } from './product-evidence';
import { executedStudies } from '@/data/research/studies';
import { servicesData } from '@/data/servicesData';
import { flagshipProjects } from '@/app/portfolio/data';
import { EXCEL_PROJECTS } from '@/data/excelProjects';
import { KNOWLEDGE_ARTICLES } from '@/data/knowledge';
import { fabricCommunity } from './community-contributions';
import { prisma } from './prisma';
import { productDetailsMap } from './commerce/product-settings';
import { defaultProductDetails, productReadiness } from './commerce/product-details';

export async function getPublicSearchDocuments(): Promise<SearchDocument[]> {
  const [posts, products] = await Promise.all([
    getPublishedBlogPosts(),
    prisma.commerceProduct.findMany({
      where: { status: 'PUBLISHED' },
      select: { id: true, slug: true, title: true, excerpt: true, description: true, category: true, status: true, salesEnabled: true, deliveryReady: true, resources: { where: { active: true }, select: { title: true } } },
    }).catch(() => []),
  ]);
  const details = await productDetailsMap(products.map(p => p.id)).catch(() => new Map());
  const publicProducts = products.filter(p => productReadiness(p, details.get(p.id) || defaultProductDetails()) === 'READY_FOR_SALE');
  const documents: SearchDocument[] = [
    ...engineeringDocuments,
    ...posts.map(p => ({ title: p.title, description: p.excerpt || '', content: (p.content || '').replace(/<[^>]*>/g, ' '), href: '/blog/' + p.slug, type: 'Article', topic: p.category })),
    ...publicProducts.map(p => ({ title: p.title, description: p.excerpt, content: p.description.replace(/<[^>]*>/g, ' '), href: '/products/' + p.slug, type: 'Product', topic: p.category })),
    ...productEvidence.map(p => ({ title: p.name, description: p.description, content: p.capabilities.join(' ') + ' ' + p.limitation, href: '/products/engineering#' + p.slug, type: 'Product', topic: 'Engineering' })),
    ...engineeringTopics.map(t => ({ title: t.name + ' learning path', description: t.prerequisite + ' ' + t.exercise, href: '/knowledge/' + t.slug, type: 'Knowledge', topic: t.name })),
    ...KNOWLEDGE_ARTICLES.map(a => ({ title: a.title, description: a.description, content: a.content.replace(/<[^>]*>/g, ' '), href: '/knowledge/' + a.slug, type: 'Knowledge', topic: a.category })),
    ...servicesData.map(s => ({ title: s.title, description: s.desc, href: '/services/' + s.slug, type: 'Service', topic: 'Engineering' })),
    ...flagshipProjects.map(p => ({ title: p.title, description: p.desc, content: p.problem + ' ' + p.solution, href: '/portfolio/' + p.flagship!.slug, type: 'Case study', topic: p.category })),
    ...EXCEL_PROJECTS.map(p => ({ title: p.title, description: p.executiveSummary, href: '/dashboards/' + p.slug, type: 'Dashboard', topic: 'Business intelligence' })),
    ...executedStudies.map(s => ({ title: s.title, description: s.question, content: s.method + ' ' + s.actual + ' ' + s.limitations, href: '/research/' + s.slug, type: 'Research', topic: s.topic })),
    { title: fabricCommunity.title, description: 'Independent contribution published on ' + fabricCommunity.publication, href: '/publications', type: 'Publication', topic: 'Microsoft Fabric' },
    { title: 'Engineering workspace and resources', description: 'Browser tools, reference material and practical utilities.', href: '/tools', type: 'Resource', topic: 'Engineering' },
    { title: 'Data engineering learning path', description: 'Source contracts, data grain, pipeline reconciliation and incremental processing.', href: '/knowledge/data-engineering', type: 'Knowledge', topic: 'Data engineering' },
  ];
  return [...new Map(documents.map(d => [d.href, d])).values()];
}
