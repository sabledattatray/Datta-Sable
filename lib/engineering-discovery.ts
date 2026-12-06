export type SearchDocument = { title: string; description: string; href: string; type: string; topic: string; content?: string; published?: boolean };
export const engineeringDocuments: SearchDocument[] = [
  { title: 'Engineering research', description: 'Reproducible investigations and evidence standards.', href: '/research', type: 'Research', topic: 'Data quality' },
  { title: 'How group size changes an overall completion KPI', description: 'Synthetic arithmetic investigation comparing mean group rates with the ratio of totals.', href: '/research/weighted-kpi-aggregation', type: 'Research', topic: 'Data quality' },
  { title: 'Weighted KPI calculator', description: 'Browser-local interactive experiment with editable sample counts.', href: '/labs/weighted-kpi', type: 'Lab', topic: 'Data quality' },
  { title: 'Fabric Master case study', description: 'Microsoft Fabric learning platform: problem, implementation and source evidence.', href: '/portfolio/fabric-master', type: 'Case study', topic: 'Microsoft Fabric' },
  { title: 'Excel Dashboard Studio case study', description: 'Spreadsheet reporting and interactive dashboard engineering.', href: '/portfolio/excel-dashboard-generator', type: 'Case study', topic: 'Excel' },
  { title: 'QuickWorld Logistics case study', description: 'Client website implementation and ongoing project context.', href: '/portfolio/quick-world-logistics', type: 'Case study', topic: 'Web development' },
  { title: 'Business intelligence consulting', description: 'Power BI reporting, semantic models and dashboard development.', href: '/services/dashboards', type: 'Service', topic: 'Power BI' },
  { title: 'Microsoft Fabric architecture consulting', description: 'Data platforms, architecture and integration.', href: '/services/fabric-architecture', type: 'Service', topic: 'Microsoft Fabric' },
  { title: 'Business automation', description: 'Repeatable workflows and reporting automation.', href: '/services/automation', type: 'Service', topic: 'Automation' },
  { title: 'Engineering products and resources', description: 'Digital resources and links to independent engineering platforms.', href: '/products', type: 'Product', topic: 'Engineering' },
  { title: 'Community publications', description: 'Original-source links to external technical contributions.', href: '/publications', type: 'Publication', topic: 'Microsoft Fabric' },
  { title: 'Open-source projects', description: 'Repository source snapshots and documented limitations.', href: '/open-source', type: 'Resource', topic: 'Engineering' },
];

export function isPublicSearchPath(href: string) {
  try {
    if (!href.startsWith('/') || href.startsWith('//') || href.includes('\\')) return false;
    const url = new URL(href, 'https://dattasable.com');
    let pathname = url.pathname;
    for (let i = 0; i < 2; i++) pathname = decodeURIComponent(pathname);
    if (pathname.includes('\\')) return false;
    const normalized = new URL(pathname, 'https://dattasable.com');
    pathname = normalized.pathname;
    return normalized.origin === 'https://dattasable.com' && !/^\/(admin|api|account|checkout|sign-in|sign-up|preview)(\/|$)/i.test(pathname) && !/^\/ebooks\/(library|access|download)(\/|$)/i.test(pathname);
  } catch { return false; }
}
const normalizeSearchText = (value: string) => value.normalize('NFKC').toLocaleLowerCase('en');
export function searchDocuments(documents: readonly SearchDocument[], query: string, type = '', topic = '') {
  const terms = normalizeSearchText(query.trim()).slice(0, 160).split(/\s+/).filter(Boolean).slice(0, 12);
  return documents.filter(d => d.published !== false && isPublicSearchPath(d.href))
    .filter(d => (!type || d.type === type) && (!topic || d.topic === topic))
    .map(d => { const title = normalizeSearchText(d.title); const text = normalizeSearchText(`${title} ${d.description} ${d.topic} ${d.content || ''}`); return { document: d, score: terms.every(term => text.includes(term)) ? (terms.length && title === normalizeSearchText(query.trim()) ? 100 : 0) + terms.reduce((sum, term) => sum + (title.includes(term) ? 3 : 1), 0) : -1 }; })
    .filter(d => d.score >= 0).sort((a, b) => b.score - a.score || a.document.title.localeCompare(b.document.title)).map(d => d.document);
}
