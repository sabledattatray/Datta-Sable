// Public text checked 6 December 2026. Public screenshots are historical where noted.
export const productEvidence = [
  {
    slug: 'fabric-master', name: 'Fabric Master', live: 'https://fabric.dattasable.com/',
    repository: 'https://github.com/sabledattatray/fabric-master', documentation: 'https://fabric.dattasable.com/docs',
    version: 'v5.0 displayed on the public homepage', releaseDate: null,
    maturity: 'Public application; stable-release certification not established', license: 'MIT (public repository)',
    checkedAt: '2026-12-06', image: '/images/portfolio/fabric-home.webp', screenshotDate: '2026-10-29',
    description: 'A planning workbench for estimating Fabric capacity, comparing costs and sketching architectures.',
    capabilities: ['Capacity planning', 'Cost comparisons', 'Architecture planning', 'Documented calculation assumptions'],
    privacy: 'The publisher describes the workspace as local-first. This is a publisher claim, not an independent data-flow audit.',
    limitation: 'Planning outputs are estimates. Public text was readable; a new browser capture returned HTTP 403, so the dated historical screenshot is retained.',
    caseStudy: '/portfolio/fabric-master', technology: 'TypeScript · React · Vite',
  },
  {
    slug: 'excel-dashboard-studio', name: 'Excel Dashboard Studio', live: 'https://excel.dattasable.com/',
    repository: null, documentation: null, version: 'No public version verified', releaseDate: null,
    maturity: 'Public application; release maturity not independently established', license: 'Not verified',
    checkedAt: '2026-12-06', image: '/images/portfolio/excel-home.webp', screenshotDate: '2026-10-29',
    description: 'A spreadsheet reporting studio with a built-in synthetic model and workbook export interface.',
    capabilities: ['CSV/XLSX/XLS import interface', 'Template selection', 'Sample dashboard exploration', 'Excel workbook export interface'],
    privacy: 'The publisher states in-browser processing. No private workbook was supplied and no independent privacy certification is claimed.',
    limitation: 'Capabilities were observed in public interface text; current export correctness and browser data flows were not independently tested. A new browser capture returned HTTP 403.',
    caseStudy: '/portfolio/excel-dashboard-generator', technology: 'Browser-based spreadsheet analytics; current source stack unverified',
  },
] as const;
