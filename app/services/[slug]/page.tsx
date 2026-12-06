import { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Crosshair from '@/components/Crosshair';
import ServiceGuidance from '@/components/planning/ServiceGuidance';
import { servicesData, getServiceBySlug } from '@/data/servicesData';
import { Check, ArrowRight, ArrowLeft, Shield, Clock, MessageSquare, ChevronRight, HelpCircle, Layers, FileCheck2, BookOpen } from 'lucide-react';

interface ServicePhase {
  phase: string;
  title: string;
  objective: string;
  artifacts: string;
  exitGate: string;
}

interface GovernanceCheck {
  control: string;
  verification: string;
  threshold: string;
}

interface DeliverableSpec {
  artifact: string;
  format: string;
  acceptanceCriteria: string;
}

interface ServiceEnrichment {
  architectureIntro: string;
  phases: ServicePhase[];
  governanceIntro: string;
  governanceChecks: GovernanceCheck[];
  deliverablesMatrix: DeliverableSpec[];
  operatingNotes: string[];
  relatedLinks: { href: string; label: string; context: string }[];
}

const SERVICE_ARCHITECTURE_DATA: Record<string, ServiceEnrichment> = {
  consulting: {
    architectureIntro:
      'Analytics consulting engagements succeed when metric definitions are locked before a single visual is drawn. Rather than patching symptoms in downstream reports, this workflow traces every executive KPI back to its source-system grain, documents transformation rules, and isolates query bottlenecks across the warehouse and semantic layer.',
    phases: [
      {
        phase: 'PHASE 01',
        title: 'Source Lineage & Schema Discovery',
        objective: 'Inventory ERP, CRM, and operational databases to map primary keys, slowly changing dimensions, and ingestion latency.',
        artifacts: 'Entity-relationship diagram, table grain register, and null/duplicate anomaly profile.',
        exitGate: 'All core fact tables have documented primary keys and refresh SLAs signed off by data owners.',
      },
      {
        phase: 'PHASE 02',
        title: 'Semantic Metric & KPI Governance',
        objective: 'Eliminate conflicting spreadsheet definitions by codifying numerator, denominator, filter context, and time-intelligence rules.',
        artifacts: 'Metric specification matrix covering MTD/LMTD, gross vs. net margin, and cohort retention formulas.',
        exitGate: 'Finance and operations stakeholders approve a single canonical formula per executive metric.',
      },
      {
        phase: 'PHASE 03',
        title: 'Query & Pipeline Bottleneck Audit',
        objective: 'Profile slow SQL views, non-folding Power Query steps, and high-cardinality DAX iterators inflating capacity consumption.',
        artifacts: 'Execution-plan diff, DAX Studio server-timing trace, and prioritized remediation backlog.',
        exitGate: 'Critical reporting queries meet sub-3-second p95 interactive response targets in staging.',
      },
      {
        phase: 'PHASE 04',
        title: 'Executive Enablement & Handover',
        objective: 'Transfer ownership to internal analysts with runbooks, schema change checklists, and self-serve semantic boundaries.',
        artifacts: 'Architecture decision log, analyst onboarding guide, and 30-day governance cadence.',
        exitGate: 'Internal team executes an end-to-end refresh and metric validation cycle independently.',
      },
    ],
    governanceIntro:
      'Every advisory engagement enforces explicit reconciliation controls so executive numbers match general ledger and operational systems of record.',
    governanceChecks: [
      {
        control: 'Grain Integrity & Fan-Out Prevention',
        verification: 'Verify many-to-one relationship cardinality and test SUM/COUNTROWS against raw staging tables.',
        threshold: '0% row inflation across all star-schema fact-to-dimension joins.',
      },
      {
        control: 'Weighted vs. Unweighted Aggregation Audit',
        verification: 'Replace naive AVERAGE of ratios with explicit SUM(numerator)/SUM(denominator) measures.',
        threshold: '100% of margin, conversion, and SLA rates evaluated at aggregate grain.',
      },
      {
        control: 'Query Folding & Incremental Refresh Check',
        verification: 'Inspect native SQL pushdown in Power Query and partition boundaries in warehouse views.',
        threshold: 'Full query folding retained through all structural filter and join steps.',
      },
      {
        control: 'Role-Based Access & PII Scoping',
        verification: 'Audit column-level sensitivity and Row-Level Security (RLS) filter propagation.',
        threshold: 'Zero unmasked PII columns exposed in consumption-layer semantic models.',
      },
    ],
    deliverablesMatrix: [
      { artifact: 'Canonical KPI Dictionary', format: 'Markdown + CSV Registry', acceptanceCriteria: 'Every board metric mapped to source table, grain, owner, and edge-case rule.' },
      { artifact: 'Star-Schema Blueprint', format: 'ERD + SQL DDL Specs', acceptanceCriteria: 'Fact and dimension tables normalized to eliminate bidirectional cross-filtering.' },
      { artifact: 'Performance Audit Report', format: 'PDF + Trace Captures', acceptanceCriteria: 'Before/after CPU, memory, and duration metrics for top 10 slowest queries.' },
      { artifact: 'Handover Runbook', format: 'Internal Wiki / Git Docs', acceptanceCriteria: 'Step-by-step incident triage and schema-drift verification procedures.' },
    ],
    operatingNotes: [
      'Advisory engagements prioritize reversible, low-lock-in SQL and semantic-layer improvements before introducing new paid tooling.',
      'All metric reconciliations are tested against historical closed periods rather than synthetic snapshots alone.',
    ],
    relatedLinks: [
      { href: '/knowledge/data-quality', label: 'Data Quality & Reconciliation Standards', context: 'Explore validation gates and freshness SLAs.' },
      { href: '/research/weighted-kpi-aggregation', label: 'Weighted KPI Aggregation Research', context: 'Why naive averages distort executive ratios.' },
      { href: '/portfolio/enterprise-power-bi-dashboard', label: 'Enterprise Power BI Case Study', context: 'See 66 audited DAX measures in practice.' },
      { href: '/trust', label: 'Engineering Trust & Verification', context: 'How evidence and scope boundaries are documented.' },
    ],
  },
  dashboards: {
    architectureIntro:
      'Production dashboards fail when visual layout is treated separately from semantic modeling. Each dashboard build pairs a disciplined star schema with deterministic DAX or Tableau calculations, ensuring cross-filtering remains fast, predictable, and auditable under executive scrutiny.',
    phases: [
      {
        phase: 'PHASE 01',
        title: 'Decision Hierarchy & Wireframe Spec',
        objective: 'Map executive questions to a three-tier visual hierarchy: summary KPIs, variance drivers, and transaction drill-through.',
        artifacts: 'Annotated page wireframe, slicer interaction map, and drill-through navigation matrix.',
        exitGate: 'Every visual answers a specific operational question with defined comparison baseline.',
      },
      {
        phase: 'PHASE 02',
        title: 'Star Schema & Semantic Model Build',
        objective: 'Shape clean fact and conformed dimension tables, eliminating bi-directional relationships and calculated-column bloat.',
        artifacts: 'PBIX / semantic model file, date-dimension table, and VertiPaq cardinality summary.',
        exitGate: 'Model size and column encoding verified with zero many-to-many ambiguity.',
      },
      {
        phase: 'PHASE 03',
        title: 'Measure Engineering & Visual Polish',
        objective: 'Author modular DAX measures (MTD, LMTD, YoY, rolling windows) and apply accessible typography, contrast, and responsive grids.',
        artifacts: 'Formatted measure groups, custom tooltips, and bookmark-free clean state transitions.',
        exitGate: 'All visual totals reconcile to SQL control queries within 0.01% rounding tolerance.',
      },
      {
        phase: 'PHASE 04',
        title: 'RLS Deployment & Service Handover',
        objective: 'Configure workspace roles, scheduled refresh alerts, and dynamic Row-Level Security for regional or departmental managers.',
        artifacts: 'RLS test matrix, workspace deployment checklist, and end-user navigation brief.',
        exitGate: 'Test personas verified across all restricted territories prior to workspace publish.',
      },
    ],
    governanceIntro:
      'Dashboard delivery includes automated reconciliation and rendering checks so stakeholders never encounter broken visuals or mismatched totals.',
    governanceChecks: [
      {
        control: 'SQL-to-Visual Ledger Reconciliation',
        verification: 'Run parallel SQL aggregation scripts against the underlying warehouse for every KPI card.',
        threshold: 'Exact match on transaction counts and within rounding tolerance on currency sums.',
      },
      {
        control: 'Visual Render Latency Budget',
        verification: 'Measure Performance Analyzer timings across cold-cache and filtered slicer states.',
        threshold: 'Under 2,500ms total page render on standard 8-visual executive pages.',
      },
      {
        control: 'Row-Level Security Boundary Test',
        verification: 'Validate "View as Role" across restricted regions, cost centers, and hierarchy levels.',
        threshold: 'Zero cross-tenant data leakage across drill-through and export actions.',
      },
      {
        control: 'Color Contrast & Accessibility',
        verification: 'Audit status indicators so meaning is conveyed via labels/icons, not color alone.',
        threshold: 'WCAG AA contrast compliance across primary KPI cards and table headers.',
      },
    ],
    deliverablesMatrix: [
      { artifact: 'Production Dashboard Workbook', format: '.pbix / .twbx / Web App', acceptanceCriteria: 'Cleanly organized measure folders, zero unused columns, and responsive layout.' },
      { artifact: 'DAX & Measure Specification', format: 'Markdown Reference', acceptanceCriteria: 'Every measure documented with business formula, grain, and edge-case handling.' },
      { artifact: 'RLS & Workspace Config', format: 'Deployment Guide', acceptanceCriteria: 'Role definitions mapped to Entra ID / security groups with test evidence.' },
      { artifact: 'Executive Walkthrough', format: 'Recorded Loom / Live Session', acceptanceCriteria: 'Stakeholders trained on slicers, drill-throughs, and export workflows.' },
    ],
    operatingNotes: [
      'Custom visuals are avoided unless native core visuals cannot express the analytical requirement cleanly.',
      'Date tables are always marked explicitly and cover complete fiscal years to prevent partial-period time-intelligence bugs.',
    ],
    relatedLinks: [
      { href: '/knowledge/dax', label: 'DAX Engineering Reference', context: 'Evaluation context, CALCULATE, and time intelligence.' },
      { href: '/knowledge/power-bi', label: 'Power BI Architecture Patterns', context: 'VertiPaq compression and star-schema rules.' },
      { href: '/dashboards', label: 'Interactive Dashboard Gallery', context: 'Inspect live financial and operational models.' },
      { href: '/labs/weighted-kpi', label: 'Weighted KPI Interactive Lab', context: 'Test aggregation behavior on sample cohorts.' },
    ],
  },
  'web-solutions': {
    architectureIntro:
      'Enterprise web platforms require strict separation between server-side data mutations, edge-cached read paths, and client-side interactivity. Builds leverage Next.js App Router, TypeScript strictness, and schema-validated API contracts so business workflows remain fast, secure, and maintainable.',
    phases: [
      {
        phase: 'PHASE 01',
        title: 'Domain Modeling & Route Architecture',
        objective: 'Define PostgreSQL/Prisma schemas, authentication boundaries, and Server vs. Client Component rendering splits.',
        artifacts: 'Route map, database schema migration plan, and API payload contracts.',
        exitGate: 'Zero sensitive credentials or admin mutations exposed in client-bundled modules.',
      },
      {
        phase: 'PHASE 02',
        title: 'Core Platform & API Engineering',
        objective: 'Implement server-rendered pages, Zod-validated route handlers, and transactional database operations.',
        artifacts: 'Typed API endpoints, idempotent webhook handlers, and structured error boundaries.',
        exitGate: 'All endpoints pass schema validation and authorization checks under negative test cases.',
      },
      {
        phase: 'PHASE 03',
        title: 'Performance & Core Web Vitals Tuning',
        objective: 'Optimize bundle splitting, font loading, image sizing, and database query indexing for low-latency delivery.',
        artifacts: 'Bundle analyzer report, index migration, and Lighthouse/Web Vitals trace.',
        exitGate: 'Zero layout shift regressions and clean TypeScript compilation.',
      },
      {
        phase: 'PHASE 04',
        title: 'Security Hardening & Production Rollout',
        objective: 'Configure CSP/security headers, rate limiting, environment validation, and zero-downtime deployment.',
        artifacts: 'Deployment runbook, environment variable matrix, and monitoring checklist.',
        exitGate: 'Production smoke tests verified across authentication, forms, and checkout/API flows.',
      },
    ],
    governanceIntro:
      'Full-stack engineering follows deterministic build checks, strict input validation, and least-privilege database access.',
    governanceChecks: [
      {
        control: 'TypeScript & Schema Contract Parity',
        verification: 'Enforce `tsc --noEmit` and Zod runtime parsing on all external request bodies.',
        threshold: 'Zero `any` escapes on API boundaries and 100% validated mutation inputs.',
      },
      {
        control: 'Authentication & CSRF Protection',
        verification: 'Audit session cookies, server-side role checks, and webhook signature verification.',
        threshold: 'Every protected route verifies identity server-side before querying records.',
      },
      {
        control: 'SQL Injection & N+1 Query Guard',
        verification: 'Use parameterized ORM queries and inspect eager-loading/select projections.',
        threshold: 'Zero raw interpolated SQL strings and bounded query counts per page render.',
      },
      {
        control: 'Core Web Vitals & Accessibility',
        verification: 'Check semantic landmarks, keyboard navigation, and CLS/LCP budgets.',
        threshold: 'CLS < 0.05 and full keyboard operability on interactive controls.',
      },
    ],
    deliverablesMatrix: [
      { artifact: 'Full-Stack Application Source', format: 'Git Repository', acceptanceCriteria: 'Clean Next.js / TypeScript codebase with modular components and linted commits.' },
      { artifact: 'Database Schema & Migrations', format: 'Prisma / SQL Migrations', acceptanceCriteria: 'Versioned, reversible migrations with foreign-key constraints and indexes.' },
      { artifact: 'API & Webhook Documentation', format: 'Markdown / OpenAPI Notes', acceptanceCriteria: 'Request/response shapes, status codes, and retry semantics documented.' },
      { artifact: 'Deployment & Ops Checklist', format: 'Runbook', acceptanceCriteria: 'Environment variables, health checks, and rollback steps verified.' },
    ],
    operatingNotes: [
      'Server Components handle data fetching and SEO metadata by default; client boundaries are pushed to leaf interactive widgets.',
      'Payment, webhook, and email workflows are decoupled so transient notification failures never corrupt transactional state.',
    ],
    relatedLinks: [
      { href: '/knowledge/full-stack-engineering', label: 'Full-Stack Engineering Guide', context: 'App Router boundaries, caching, and API safety.' },
      { href: '/portfolio/quick-world-logistics', label: 'Quick World Logistics Case Study', context: 'Production logistics portal and operations workspace.' },
      { href: '/trust/security', label: 'Security & Data Handling Practices', context: 'Review credential, webhook, and input validation standards.' },
      { href: '/portfolio/fabric-master', label: 'Fabric Master Platform', context: 'Interactive Next.js engineering workspace.' },
    ],
  },
  'graphic-design': {
    architectureIntro:
      'Corporate visual systems succeed when brand assets scale cleanly from high-DPI print collateral to lightweight web SVGs and executive slide decks. Design engagements emphasize vector precision, strict typographic hierarchy, and reproducible component tokens.',
    phases: [
      {
        phase: 'PHASE 01',
        title: 'Brand Audit & Visual Positioning',
        objective: 'Review existing collateral, competitor visual language, and audience touchpoints to establish clear design guardrails.',
        artifacts: 'Visual audit board, color-contrast matrix, and typographic pairing proposal.',
        exitGate: 'Stakeholders sign off on primary palette, type scale, and brand tone.',
      },
      {
        phase: 'PHASE 02',
        title: 'Vector Identity & Grid Construction',
        objective: 'Craft scalable logos, geometric marks, and iconography on snapped pixel and mathematical grids.',
        artifacts: 'Master vector files (AI/SVG), monochrome/reversed variants, and clear-space rules.',
        exitGate: 'Marks remain legible down to 16px favicon scale and crisp at billboard resolution.',
      },
      {
        phase: 'PHASE 03',
        title: 'Collateral & Presentation Systems',
        objective: 'Build reusable templates for pitch decks, social campaigns, technical whitepapers, and print materials.',
        artifacts: 'Editable Figma/PowerPoint/Illustrator master templates and export presets.',
        exitGate: 'Internal teams can swap copy and charts without breaking alignment or spacing.',
      },
      {
        phase: 'PHASE 04',
        title: 'Asset Packaging & Design Tokens',
        objective: 'Deliver organized web-optimized and print-ready packages with CSS/hex/CMYK specifications.',
        artifacts: 'Brand guidelines PDF, SVG sprite/icon pack, and CMYK/Pantone print specs.',
        exitGate: 'All deliverables verified for color profile accuracy and font licensing.',
      },
    ],
    governanceIntro:
      'Visual deliverables are checked for technical print readiness, web performance, and accessibility contrast.',
    governanceChecks: [
      {
        control: 'Vector Path & SVG Hygiene',
        verification: 'Outline fonts where required, merge redundant anchor points, and strip editor bloat from web SVGs.',
        threshold: 'Zero rasterized bitmaps embedded inside supposedly vector logo deliverables.',
      },
      {
        control: 'Color Space & Contrast Verification',
        verification: 'Verify CMYK/Pantone print conversions alongside WCAG AA text contrast for digital UI.',
        threshold: 'Minimum 4.5:1 contrast ratio on body text and primary UI labels.',
      },
      {
        control: 'Typography Licensing & Fallbacks',
        verification: 'Confirm commercial font licensing and define clean system fallback stacks.',
        threshold: '100% licensed or open-source typefaces across all template files.',
      },
      {
        control: 'Export Resolution & Bleed Marks',
        verification: 'Inspect 300 DPI + 3mm bleed on print PDFs and WebP/AVIF compression on web graphics.',
        threshold: 'Zero pixelation or clipped margins on final press-ready proofs.',
      },
    ],
    deliverablesMatrix: [
      { artifact: 'Master Vector Identity Kit', format: '.ai, .svg, .eps, .pdf', acceptanceCriteria: 'Full color, dark-mode, and single-color variants with clear-space specs.' },
      { artifact: 'Brand Style Guide', format: 'PDF + Token Sheet', acceptanceCriteria: 'Exact hex, RGB, CMYK values, type hierarchy, and usage dos/don’ts.' },
      { artifact: 'Executive Deck & Report Templates', format: 'Figma / PPTX', acceptanceCriteria: 'Master slide layouts for KPIs, timelines, and case studies.' },
      { artifact: 'Social & Web Asset Pack', format: 'WebP / PNG / SVG', acceptanceCriteria: 'Sized for Open Graph (1200×630), LinkedIn, and responsive web banners.' },
    ],
    operatingNotes: [
      'Every brand system is designed to pair naturally with data visualizations and executive dashboards without visual clutter.',
      'All source files are handed over unlocked so internal marketing or product teams retain full autonomy.',
    ],
    relatedLinks: [
      { href: '/services/web-design', label: 'UI/UX & Web Design Services', context: 'Translate brand identity into responsive web interfaces.' },
      { href: '/services/dashboards', label: 'Executive Dashboard Design', context: 'Apply clean visual hierarchy to BI reporting.' },
      { href: '/trust/accessibility', label: 'Accessibility Standards', context: 'Contrast, readability, and inclusive visual design.' },
      { href: '/contact', label: 'Discuss a Brand or Deck Project', context: 'Share your collateral scope and timeline.' },
    ],
  },
  'seo-optimization': {
    architectureIntro:
      'Sustainable organic growth comes from matching search intent with authoritative, technically sound content architecture. Rather than chasing vanity keywords, this service builds topic clusters, structured schema, and internal linking graphs that compound qualified traffic.',
    phases: [
      {
        phase: 'PHASE 01',
        title: 'Search Intent & Topic Cluster Mapping',
        objective: 'Audit existing rankings, cannibalization issues, and high-intent commercial/informational gaps.',
        artifacts: 'Keyword-to-URL mapping matrix, competitor content gap sheet, and priority cluster plan.',
        exitGate: 'Zero keyword cannibalization across core commercial and educational landing pages.',
      },
      {
        phase: 'PHASE 02',
        title: 'On-Page Semantic & Metadata Engineering',
        objective: 'Refine H1–H3 hierarchy, title tags, meta descriptions, and entity-rich copy aligned with search intent.',
        artifacts: 'Updated metadata templates, semantic heading outlines, and editorial briefs.',
        exitGate: 'Every target URL has unique canonical, title, description, and clear primary topic.',
      },
      {
        phase: 'PHASE 03',
        title: 'Internal Linking & Schema Graph',
        objective: 'Connect hub pages, knowledge guides, and conversion pages with descriptive anchor text and JSON-LD markup.',
        artifacts: 'Internal link topology map and validated JSON-LD (Service, Article, FAQ, BreadcrumbList).',
        exitGate: 'Zero orphan money pages and 100% valid structured data in schema validators.',
      },
      {
        phase: 'PHASE 04',
        title: 'Search Console Telemetry & Iteration',
        objective: 'Track impressions, CTR curves, and indexation coverage post-deployment to refine underperforming pages.',
        artifacts: 'GSC performance baseline, CTR optimization log, and 60-day refresh roadmap.',
        exitGate: 'Clean indexation of priority routes with measurable impression and click progression.',
      },
    ],
    governanceIntro:
      'SEO implementations avoid brittle hacks and prioritize clean HTML semantics, canonical consistency, and verifiable claims.',
    governanceChecks: [
      {
        control: 'Canonical & Redirect Chain Audit',
        verification: 'Verify self-referencing canonicals and eliminate 301/302 redirect loops.',
        threshold: 'Max 1 hop on legacy redirects; 100% canonical parity with sitemap URLs.',
      },
      {
        control: 'Structured Data Validation',
        verification: 'Validate JSON-LD payloads for required properties and accurate on-page parity.',
        threshold: 'Zero schema syntax errors or misleading review/rating markup.',
      },
      {
        control: 'Thin & Duplicate Content Gate',
        verification: 'Audit word depth, unique value proposition, and boilerplate ratio per route.',
        threshold: 'Every indexed route delivers distinct, intent-complete technical or commercial depth.',
      },
      {
        control: 'Crawl Budget & Sitemap Hygiene',
        verification: 'Ensure `robots.txt` and XML sitemaps exclude internal utility, filter, and draft endpoints.',
        threshold: 'Only 200-OK, indexable canonical URLs listed in XML sitemaps.',
      },
    ],
    deliverablesMatrix: [
      { artifact: 'Keyword & Intent Architecture', format: 'Spreadsheet + Cluster Map', acceptanceCriteria: 'Target terms mapped 1:1 to existing or planned canonical URLs.' },
      { artifact: 'On-Page Optimization Spec', format: 'Markdown / CMS Briefs', acceptanceCriteria: 'Titles, metas, H2/H3 structure, and internal link targets ready to ship.' },
      { artifact: 'JSON-LD Schema Pack', format: 'TypeScript / JSON Snippets', acceptanceCriteria: 'Breadcrumb, Article, Service, and FAQ schemas tailored per template.' },
      { artifact: 'GSC & Ranking Telemetry Report', format: 'Dashboard / PDF', acceptanceCriteria: 'Baseline vs. post-rollout indexation, CTR, and query visibility.' },
    ],
    operatingNotes: [
      'Technical SEO and content architecture are treated as one system—fast pages without intent alignment will not convert.',
      'All copy recommendations avoid generic AI filler and anchor on practitioner-grade examples and verifiable specifications.',
    ],
    relatedLinks: [
      { href: '/services/technical-seo-audit', label: 'Technical SEO Audit Service', context: 'Deep crawl, Core Web Vitals, and rendering diagnostics.' },
      { href: '/knowledge', label: 'Engineering Knowledge Base', context: 'See structured topic-cluster architecture in action.' },
      { href: '/services/web-solutions', label: 'Next.js Web Engineering', context: 'Server-rendered metadata and edge performance.' },
      { href: '/contact', label: 'Request an SEO Growth Roadmap', context: 'Share your domain and target markets.' },
    ],
  },
  'technical-seo-audit': {
    architectureIntro:
      'Modern JavaScript frameworks and large content sites often lose organic visibility due to hydration delays, broken canonicals, unindexed dynamic routes, or Core Web Vitals regressions. This audit inspects rendering pipelines, crawl logs, and DOM structure at code level.',
    phases: [
      {
        phase: 'PHASE 01',
        title: 'Full Crawl & Indexation Diagnostics',
        objective: 'Crawl all routes to uncover 4xx/5xx responses, redirect chains, orphan pages, and robots/noindex conflicts.',
        artifacts: 'Crawl status matrix, sitemap-vs-indexation diff, and canonical conflict register.',
        exitGate: 'Complete visibility into every status code and indexation blocker across the domain.',
      },
      {
        phase: 'PHASE 02',
        title: 'SSR, Hydration & Metadata Inspection',
        objective: 'Verify that search bots receive complete HTML content, canonical tags, and JSON-LD in the initial server response.',
        artifacts: 'Raw-HTML vs. rendered-DOM diff and Next.js metadata/route audit.',
        exitGate: 'Critical copy and links present in initial SSR payload without client-only delays.',
      },
      {
        phase: 'PHASE 03',
        title: 'Core Web Vitals & Asset Profiling',
        objective: 'Diagnose LCP bottlenecks, CLS layout shifts, blocking scripts, and unoptimized image/font delivery.',
        artifacts: 'Waterfall trace, bundle size breakdown, and prioritized engineering tickets.',
        exitGate: 'Actionable code-level fixes scoped for LCP, INP, and CLS thresholds.',
      },
      {
        phase: 'PHASE 04',
        title: 'Fix Verification & Regression Guardrails',
        objective: 'Re-crawl staging/production after engineering fixes and establish automated CI/metadata checks.',
        artifacts: 'Post-fix verification report and regression checklist for future releases.',
        exitGate: 'Zero critical crawl, canonical, or structured-data errors remaining.',
      },
    ],
    governanceIntro:
      'Technical audits deliver developer-ready specifications rather than vague tool exports.',
    governanceChecks: [
      {
        control: 'SSR HTML Completeness',
        verification: 'Inspect curl/server HTML output to ensure headings, body copy, and links render without JS execution.',
        threshold: '100% of primary content and internal `<a href>` links present in initial HTML.',
      },
      {
        control: 'Canonical & Hreflang Consistency',
        verification: 'Check trailing slashes, www/apex redirects, and parameter handling.',
        threshold: 'Single canonical URL variant returning HTTP 200 across the entire site.',
      },
      {
        control: 'Core Web Vitals Field & Lab Parity',
        verification: 'Compare CrUX field telemetry with Lighthouse/WebPageTest traces on key templates.',
        threshold: 'LCP < 2.5s, CLS < 0.1, INP < 200ms on primary landing templates.',
      },
      {
        control: 'Sitemap & Robots.txt Accuracy',
        verification: 'Cross-check XML sitemap entries against live HTTP status and meta robots directives.',
        threshold: 'Zero non-200 or `noindex` URLs inside submitted XML sitemaps.',
      },
    ],
    deliverablesMatrix: [
      { artifact: 'Executive Audit Scorecard', format: 'PDF + Summary Deck', acceptanceCriteria: 'Severity-ranked findings (Critical / High / Medium) with business impact.' },
      { artifact: 'Developer Remediation Backlog', format: 'CSV / Jira-Ready Specs', acceptanceCriteria: 'Exact file paths, code patterns, and acceptance tests for engineers.' },
      { artifact: 'Schema & Metadata Spec', format: 'JSON-LD Templates', acceptanceCriteria: 'Validated structured data payloads for each page template.' },
      { artifact: 'Post-Fix Verification Audit', format: 'Re-Crawl Report', acceptanceCriteria: 'Side-by-side confirmation that all critical tickets are resolved.' },
    ],
    operatingNotes: [
      'Audits distinguish between cosmetic tool warnings and actual indexation or ranking bottlenecks.',
      'Where sites run on Next.js, recommendations target exact `generateMetadata`, `sitemap.ts`, and streaming boundaries.',
    ],
    relatedLinks: [
      { href: '/services/seo-optimization', label: 'Ongoing SEO & Content Growth', context: 'Pair technical fixes with intent-led topic clusters.' },
      { href: '/services/web-solutions', label: 'Full-Stack Web Engineering', context: 'Implement SSR, caching, and metadata fixes cleanly.' },
      { href: '/knowledge/full-stack-engineering', label: 'Full-Stack Architecture Notes', context: 'Rendering patterns and performance budgets.' },
      { href: '/contact', label: 'Book a Technical SEO Audit', context: 'Share your domain for an initial crawl review.' },
    ],
  },
  automation: {
    architectureIntro:
      'Operational automation fails when scripts lack idempotency, retry backoff, and dead-letter alerting. Using n8n, Python, and SQL pipelines, this service replaces fragile manual copy-paste routines with observable, fault-tolerant workflows.',
    phases: [
      {
        phase: 'PHASE 01',
        title: 'Process Mapping & Failure-Mode Analysis',
        objective: 'Document manual triggers, API rate limits, schema edge cases, and current human exception handling.',
        artifacts: 'Workflow sequence diagram, API quota matrix, and exception taxonomy.',
        exitGate: 'Every external integration has documented auth, pagination, and rate-limit rules.',
      },
      {
        phase: 'PHASE 02',
        title: 'Idempotent Pipeline & Node Engineering',
        objective: 'Build modular n8n workflows or Python workers with deduplication keys, schema validation, and batching.',
        artifacts: 'Version-controlled workflow JSON / Python modules and environment templates.',
        exitGate: 'Re-running any workflow on the same payload produces zero duplicate records.',
      },
      {
        phase: 'PHASE 03',
        title: 'Error Handling, Retries & Alerting',
        objective: 'Configure exponential backoff, dead-letter queues, and Slack/email/webhook alerts on partial failures.',
        artifacts: 'Error-branch subworkflows, audit log table, and alert routing rules.',
        exitGate: 'Simulated API 429/500 failures trigger clean retries and structured alert payloads.',
      },
      {
        phase: 'PHASE 04',
        title: 'Load Testing & Operator Handover',
        objective: 'Benchmark throughput under peak batch volumes and train operations staff on monitoring and replay.',
        artifacts: 'Throughput benchmark log, operator runbook, and credential rotation guide.',
        exitGate: 'Operations team successfully inspects logs and replays a failed item in staging.',
      },
    ],
    governanceIntro:
      'Automated pipelines are built with strict observability so silent failures never corrupt downstream reporting.',
    governanceChecks: [
      {
        control: 'Idempotency & Deduplication',
        verification: 'Test duplicate webhook deliveries and overlapping cron runs against target tables.',
        threshold: 'Zero duplicate inserts or double-dispatched notifications.',
      },
      {
        control: 'Schema Drift & Payload Validation',
        verification: 'Validate incoming JSON/CSV payloads before transformation and reject malformed rows to quarantine.',
        threshold: 'Malformed records isolated with diagnostic context without crashing the batch.',
      },
      {
        control: 'Credential & Secret Isolation',
        verification: 'Store API keys in encrypted credential vaults or environment secrets—never hardcoded in nodes.',
        threshold: 'Zero plaintext secrets in exported workflow JSON or Git history.',
      },
      {
        control: 'Execution Logging & SLA Alerts',
        verification: 'Log run ID, row counts, duration, and status for every scheduled or webhook execution.',
        threshold: '100% of failures surface an actionable alert within 60 seconds.',
      },
    ],
    deliverablesMatrix: [
      { artifact: 'Production Automation Workflows', format: 'n8n JSON / Python Repo', acceptanceCriteria: 'Modular, documented workflows with clean error branches and retries.' },
      { artifact: 'Ingestion & Audit Log Schema', format: 'SQL DDL / Warehouse Table', acceptanceCriteria: 'Tracks run timestamps, processed counts, and quarantined record IDs.' },
      { artifact: 'Benchmark & Test Suite', format: 'Test Scripts + Metrics', acceptanceCriteria: 'Verified throughput and edge-case handling documented before go-live.' },
      { artifact: 'Operator Runbook', format: 'Markdown Guide', acceptanceCriteria: 'Clear instructions for credential rotation, log inspection, and manual replay.' },
    ],
    operatingNotes: [
      'AI/LLM extraction steps are always wrapped with deterministic JSON schema validation and confidence thresholds.',
      'Batch sizes and concurrency are tuned to respect downstream SaaS API rate limits.',
    ],
    relatedLinks: [
      { href: '/portfolio/enterprise-n8n-intelligence-automation', label: 'n8n Automation Case Study', context: '8 workflows, 51 tests, and benchmarked ingestion.' },
      { href: '/knowledge/automation', label: 'Automation Architecture Patterns', context: 'Idempotency, retries, and dead-letter queues.' },
      { href: '/knowledge/python', label: 'Python Data & Automation Notes', context: 'Async workers, pandas/polars, and API clients.' },
      { href: '/knowledge/rfc/002-execution-chains', label: 'RFC-002: Execution Chains', context: 'Deterministic multi-step agent and pipeline design.' },
    ],
  },
  'web-design': {
    architectureIntro:
      'High-converting B2B web design balances editorial clarity with engineering feasibility. Every layout is designed directly around responsive CSS grids, accessible contrast, and clear conversion paths—never bloated templates that collapse on mobile.',
    phases: [
      {
        phase: 'PHASE 01',
        title: 'Information Architecture & User Flows',
        objective: 'Structure navigation, landing-page sections, and conversion funnels around buyer questions and proof points.',
        artifacts: 'Sitemap, low-fidelity wireframes, and primary CTA hierarchy.',
        exitGate: 'Key user journeys reach primary conversion or documentation within two clicks.',
      },
      {
        phase: 'PHASE 02',
        title: 'Design System & Component Tokens',
        objective: 'Establish spacing scales, dark/light surface tokens, typography, and interactive state specifications.',
        artifacts: 'Figma design system with button, card, table, and form component states.',
        exitGate: 'All interactive states (hover, focus-visible, disabled, error) defined consistently.',
      },
      {
        phase: 'PHASE 03',
        title: 'Responsive Breakpoint Prototyping',
        objective: 'Validate layouts across mobile (375px), tablet (768px), and desktop (1440px) viewports.',
        artifacts: 'Interactive Figma prototypes and responsive grid specifications.',
        exitGate: 'Zero horizontal overflow, clipped labels, or unreachable navigation on mobile.',
      },
      {
        phase: 'PHASE 04',
        title: 'Developer Handoff & QA Review',
        objective: 'Deliver annotated specs, exported SVG/WebP assets, and conduct pixel/accessibility QA on staging builds.',
        artifacts: 'Handoff spec, asset bundle, and staging visual QA checklist.',
        exitGate: 'Implemented staging build matches spacing, contrast, and motion specifications.',
      },
    ],
    governanceIntro:
      'Design deliverables are audited for accessibility, motion restraint, and clean front-end implementation.',
    governanceChecks: [
      {
        control: 'WCAG AA Contrast & Focus States',
        verification: 'Test foreground/background ratios and visible keyboard focus rings on all interactive elements.',
        threshold: 'Minimum 4.5:1 body contrast and 3:1 UI component contrast.',
      },
      {
        control: 'Typography & Reading Measure',
        verification: 'Constrain body copy line lengths (60–75ch) and enforce legible mobile font sizes.',
        threshold: 'Minimum 15px–16px effective body copy with 1.5+ line height.',
      },
      {
        control: 'Asset Weight & CLS Prevention',
        verification: 'Specify explicit width/height aspect ratios on media containers and use vector icons.',
        threshold: 'Zero layout shifts caused by late-loading images or web fonts.',
      },
      {
        control: 'Reduced-Motion Respect',
        verification: 'Ensure decorative transitions degrade cleanly under `prefers-reduced-motion: reduce`.',
        threshold: '100% of core content and navigation usable without animation.',
      },
    ],
    deliverablesMatrix: [
      { artifact: 'Responsive Figma File', format: 'Figma Workspace', acceptanceCriteria: 'Auto-layout frames for desktop, tablet, and mobile with named tokens.' },
      { artifact: 'UI Component Library', format: 'Design Tokens + Specs', acceptanceCriteria: 'Buttons, inputs, modals, tables, and navigation states documented.' },
      { artifact: 'Optimized Media & Icon Kit', format: 'SVG / WebP Bundle', acceptanceCriteria: 'Clean vector icons and compressed hero/section imagery.' },
      { artifact: 'Staging QA Sign-Off', format: 'Annotation Checklist', acceptanceCriteria: 'Verified spacing, typography, and responsive behavior in browser.' },
    ],
    operatingNotes: [
      'Designs are built with CSS Grid/Flexbox realities in mind so developers never fight brittle absolute positioning.',
      'Dark-mode and technical enterprise aesthetics prioritize scannability and data legibility over decorative noise.',
    ],
    relatedLinks: [
      { href: '/services/web-solutions', label: 'Next.js Web Development', context: 'Ship the design system in production TypeScript.' },
      { href: '/trust/accessibility', label: 'Accessibility & UI Standards', context: 'Keyboard navigation, contrast, and semantic HTML.' },
      { href: '/services/graphic-design', label: 'Brand & Vector Collateral', context: 'Cohesive identity across web and print.' },
      { href: '/contact', label: 'Start a UI/UX Engagement', context: 'Share your product or marketing site goals.' },
    ],
  },
  'fabric-architecture': {
    architectureIntro:
      'Microsoft Fabric consolidates ingestion, lakehouse storage, Spark/SQL compute, and Power BI into a single capacity pool—which means poorly governed workspaces quickly trigger throttling and runaway CU costs. This architecture service designs Medallion Delta tables, DirectLake semantic models, and F-SKU capacity guardrails.',
    phases: [
      {
        phase: 'PHASE 01',
        title: 'Workload Sizing & F-SKU Capacity Plan',
        objective: 'Profile concurrent users, refresh schedules, and Spark/SQL compute spikes to right-size F-SKU capacity and smoothing.',
        artifacts: 'CU consumption model, workspace isolation topology, and pause/scale schedule.',
        exitGate: 'Baseline CU budget accommodates peak morning refresh without hitting throttling thresholds.',
      },
      {
        phase: 'PHASE 02',
        title: 'OneLake Medallion & Delta-Parquet Design',
        objective: 'Structure Bronze (raw), Silver (conformed), and Gold (star-schema) lakehouse layers with V-Order and Z-Order optimization.',
        artifacts: 'OneLake folder/shortcut topology, Delta compaction schedule, and partitioning spec.',
        exitGate: 'Gold tables maintain optimal row-group sizes for fast DirectLake framing.',
      },
      {
        phase: 'PHASE 03',
        title: 'DirectLake Semantic Models & Pipelines',
        objective: 'Connect Power BI directly to OneLake Delta tables in DirectLake mode with clean fallback and incremental pipeline orchestration.',
        artifacts: 'Fabric Data Pipelines / Notebooks, DirectLake semantic model, and DAX measure layer.',
        exitGate: 'DirectLake queries resolve in-memory without unintended DirectQuery fallback.',
      },
      {
        phase: 'PHASE 04',
        title: 'Deployment Pipelines & FinOps Governance',
        objective: 'Establish Dev/Test/Prod deployment pipelines, Git integration, and Capacity Metrics App alerting.',
        artifacts: 'CI/CD workspace setup, CU spike alert thresholds, and governance runbook.',
        exitGate: 'Changes promote cleanly from Dev to Prod with automated capacity monitoring active.',
      },
    ],
    governanceIntro:
      'Fabric implementations enforce strict workspace boundaries, Delta table hygiene, and capacity FinOps controls.',
    governanceChecks: [
      {
        control: 'DirectLake Fallback Prevention',
        verification: 'Verify column data types, view references, and row/column limits against DirectLake guardrails.',
        threshold: 'Zero silent DirectQuery fallbacks on primary executive report pages.',
      },
      {
        control: 'Delta Table Maintenance & V-Order',
        verification: 'Schedule `OPTIMIZE` and `VACUUM` jobs to eliminate small-file proliferation.',
        threshold: 'Target parquet file sizes maintained within recommended 128MB–1GB bands.',
      },
      {
        control: 'Capacity Unit (CU) Smoothing & Throttling Audit',
        verification: 'Monitor interactive vs. background CU utilization in the Fabric Capacity Metrics App.',
        threshold: 'Sustained utilization below 80% during peak business hours.',
      },
      {
        control: 'OneLake Security & Workspace Isolation',
        verification: 'Separate ingestion, engineering, and business consumption into distinct workspaces with least-privilege roles.',
        threshold: 'Business consumers hold Viewer/Read roles only on Gold consumption artifacts.',
      },
    ],
    deliverablesMatrix: [
      { artifact: 'Fabric Capacity & Workspace Blueprint', format: 'Architecture Spec', acceptanceCriteria: 'F-SKU sizing, workspace roles, and Dev/Test/Prod promotion flow.' },
      { artifact: 'Medallion Lakehouse Pipelines', format: 'Notebooks + Data Pipelines', acceptanceCriteria: 'Idempotent Bronze-to-Gold transformations with Delta maintenance.' },
      { artifact: 'DirectLake Semantic Model', format: 'TMDL / Semantic Artifact', acceptanceCriteria: 'Star schema with verified measures, RLS, and zero fallback warnings.' },
      { artifact: 'FinOps & Monitoring Runbook', format: 'Markdown + Alert Rules', acceptanceCriteria: 'CU spike triage steps and automated capacity notifications.' },
    ],
    operatingNotes: [
      'DirectLake shines on clean Gold star schemas; complex multi-hop joins belong in Silver/Gold Spark or Warehouse SQL—not DAX.',
      'Separating development and production capacities prevents ad-hoc notebook experiments from throttling executive dashboards.',
    ],
    relatedLinks: [
      { href: '/portfolio/fabric-master', label: 'Fabric Master Engineering Platform', context: 'Explore interactive F-SKU sizing and architecture planning.' },
      { href: '/knowledge/microsoft-fabric', label: 'Microsoft Fabric Knowledge Hub', context: 'OneLake, DirectLake, and CU governance notes.' },
      { href: '/knowledge/data-engineering', label: 'Data Engineering & Medallion Patterns', context: 'Incremental loads, idempotency, and Delta hygiene.' },
      { href: '/knowledge/dax', label: 'DAX & Semantic Layer Reference', context: 'Designing fast measures over DirectLake models.' },
    ],
  },
  'database-optimization': {
    architectureIntro:
      'Slow analytical queries and locked transactional tables rarely require expensive hardware upgrades—they almost always stem from missing composite indexes, non-SARGable predicates, stale statistics, or unpartitioned fact tables. This service profiles execution plans and refactors SQL workloads for predictable sub-second performance.',
    phases: [
      {
        phase: 'PHASE 01',
        title: 'Wait-Stats & Execution Plan Profiling',
        objective: 'Capture Query Store / pg_stat_statements telemetry to isolate top CPU, I/O, and lock-contention queries.',
        artifacts: 'Top-20 bottleneck inventory, actual execution plans, and wait-statistics breakdown.',
        exitGate: 'Root cause classified per query (scan, sort spill, parameter sniffing, or lock wait).',
      },
      {
        phase: 'PHASE 02',
        title: 'Indexing, Partitioning & Statistics',
        objective: 'Design covering composite indexes, filtered indexes, and date-range partitions while pruning redundant index bloat.',
        artifacts: 'DDL index migration scripts, partition scheme, and statistics maintenance plan.',
        exitGate: 'Key lookups and table scans eliminated on high-frequency filter/join paths.',
      },
      {
        phase: 'PHASE 03',
        title: 'SQL Refactoring & Stored Procedure Tuning',
        objective: 'Rewrite correlated subqueries, cursor loops, and non-SARGable expressions into set-based CTEs and window functions.',
        artifacts: 'Refactored SQL views/procedures with before/after logical read comparisons.',
        exitGate: 'Logical reads and tempdb/disk spills reduced measurably in staging benchmarks.',
      },
      {
        phase: 'PHASE 04',
        title: 'Regression Testing & Maintenance Automation',
        objective: 'Validate result-set parity across refactored queries and schedule automated index/vacuum/stats jobs.',
        artifacts: 'Row-by-row parity test script and automated maintenance schedule.',
        exitGate: '100% output equivalence confirmed with p95 latency targets met under load.',
      },
    ],
    governanceIntro:
      'Every database optimization is verified for exact result equivalence and safe online deployment without production table locks.',
    governanceChecks: [
      {
        control: 'Result-Set Parity Verification',
        verification: 'Run `EXCEPT` / checksum comparisons between original and refactored queries on production snapshots.',
        threshold: 'Zero row or value discrepancies across all edge-case inputs and NULLs.',
      },
      {
        control: 'Online Index Deployment Safety',
        verification: 'Use `ONLINE = ON` (SQL Server) or `CONCURRENTLY` (PostgreSQL) to avoid blocking live traffic.',
        threshold: 'Zero extended exclusive table locks during migration windows.',
      },
      {
        control: 'Write-Amplification Balance',
        verification: 'Audit existing unused indexes before adding new covering indexes to protect OLTP insert/update speed.',
        threshold: 'Net index footprint justified by measured read-to-write workload ratio.',
      },
      {
        control: 'SARGability & Plan Stability',
        verification: 'Eliminate functions on indexed predicate columns and guard against parameter sniffing regressions.',
        threshold: 'Predictable index-seek plans verified across skewed parameter values.',
      },
    ],
    deliverablesMatrix: [
      { artifact: 'Execution Plan & Bottleneck Audit', format: 'PDF + Plan Captures', acceptanceCriteria: 'Before/after CPU, logical reads, and duration for every tuned query.' },
      { artifact: 'Index & Partition Migration Scripts', format: 'Idempotent SQL DDL', acceptanceCriteria: 'Rollback-safe scripts tested in staging with online-build flags.' },
      { artifact: 'Refactored Views & Procedures', format: 'Versioned SQL Files', acceptanceCriteria: 'Clean, commented set-based SQL verified for exact result parity.' },
      { artifact: 'Maintenance & Telemetry Guide', format: 'DBA Runbook', acceptanceCriteria: 'Automated stats, vacuum/rebuild thresholds, and Query Store alerts.' },
    ],
    operatingNotes: [
      'Analytical reporting queries should hit read replicas, materialized views, or warehouse tables—never heavy locks on live OLTP checkout tables.',
      'Adding indexes without fixing non-SARGable WHERE clauses (e.g., `YEAR(order_date) = 2026`) wastes storage; predicates are always rewritten first.',
    ],
    relatedLinks: [
      { href: '/knowledge/sql', label: 'SQL Engineering & Window Functions', context: 'SARGable predicates, CTEs, and execution plans.' },
      { href: '/knowledge/data-engineering', label: 'Data Engineering Pipelines', context: 'Incremental loads and warehouse partitioning.' },
      { href: '/portfolio/enterprise-global-business-analytics-3m', label: '3M Record Analytics Case Study', context: 'Columnar aggregation and SQL verification checks.' },
      { href: '/contact', label: 'Schedule a Database Performance Audit', context: 'Share your engine (SQL Server / Postgres) and bottlenecks.' },
    ],
  },
};


interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const params: { slug: string }[] = [];
  servicesData.forEach((s) => {
    params.push({ slug: s.slug });
    s.aliases.forEach((alias) => {
      params.push({ slug: alias });
    });
  });
  return params;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: 'Service Not Found | Datta Sable',
    };
  }

  const canonicalUrl = `https://dattasable.com/services/${service.slug}`;

  return {
    title: { absolute: service.metaTitle },
    description: service.metaDesc,
    twitter: { card: 'summary_large_image', title: service.metaTitle, description: service.metaDesc, images: ['/images/datta-sable-og.webp'] },
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDesc,
      url: canonicalUrl,
      type: 'website',
      images: [
        {
          url: '/images/datta-sable-og.webp',
          width: 1200,
          height: 630,
          alt: service.title,
        },
      ],
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  if (slug !== service.slug) permanentRedirect('/services/' + service.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.desc,
    provider: {
      '@type': 'Person',
      name: 'Datta Sable',
      url: 'https://dattasable.com',
      jobTitle: 'BI Expert & Data Engineer',
    },
    serviceType: service.title,
    url: `https://dattasable.com/services/${service.slug}`,
  };

  const breadcrumbsJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://dattasable.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Services',
        item: 'https://dattasable.com/services',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: service.title,
        item: `https://dattasable.com/services/${service.slug}`,
      },
    ],
  };

  const otherServices = servicesData.filter((s) => s.id !== service.id);
  const enrichment = SERVICE_ARCHITECTURE_DATA[service.slug];

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', color: 'var(--text)' }}>
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />

      <Navbar />

      <main id="main-content" className="boxed-wrapper" style={{ position: 'relative', marginBottom: '60px' }}>
        <Crosshair position="tl" />

        {/* ── Breadcrumb & Navigation Bar ── */}
        <div style={{ paddingTop: 'clamp(5rem, 8vw, 6.5rem)', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' }}>
          <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: 'var(--text-small)', color: 'var(--muted)' }}>
              <Link href="/services" style={{ color: 'var(--muted)', textDecoration: 'none' }} className="hover:text-white transition-colors">
                Services
              </Link>
              <ChevronRight size={14} />
              <span style={{ color: 'var(--accent)' }}>{service.title}</span>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase transition-colors"
              style={{ color: 'var(--muted)', textDecoration: 'none' }}
            >
              <ArrowLeft size={14} /> All Services
            </Link>
          </div>
        </div>

        {/* ── Hero Section ── */}
        <section className="section" style={{ paddingTop: '3rem', paddingBottom: '4rem', borderBottom: '1px solid var(--border)' }}>
          <div className="container">
            <div style={{ maxWidth: '850px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', padding: '0.4rem 1rem', background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: '4px', marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '1.25rem' }}>{service.icon}</span>
                <span className="mono" style={{ fontSize: 'var(--text-small)', letterSpacing: '0.15em', textTransform: 'uppercase', color: service.color, fontWeight: 700 }}>
                  SPECIALIZED SERVICE PACKAGE
                </span>
              </div>

              <h1
                style={{
                  fontSize: 'clamp(2.4rem, 5vw, 48px)',
                  fontWeight: 700,
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                  marginBottom: '1.25rem',
                }}
              >
                {service.title}
              </h1>

              <p style={{ fontSize: '1.2rem', color: 'var(--text)', lineHeight: 1.6, marginBottom: '1.25rem', opacity: 0.9 }}>
                {service.tagline}
              </p>

              <p style={{ color: 'var(--muted)', fontSize: '1.02rem', lineHeight: 1.8, marginBottom: '2.5rem' }}>
                {service.desc}
              </p>

              {/* Pricing & Guarantee Box */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '1.5rem',
                  padding: '1.5rem',
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderLeft: `3px solid ${service.color}`,
                  marginBottom: '2.5rem',
                }}
              >
                <div>
                  <div style={{ fontSize: 'var(--text-small)', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--muted)', marginBottom: '0.25rem' }}>INVESTMENT</div>
                  <div className="mono" style={{ fontSize: '1.35rem', fontWeight: 700, color: service.color }}>{service.price}</div>
                </div>

                <div style={{ width: '1px', height: '40px', background: 'var(--border)' }} className="hidden sm:block" />

                <div>
                  <div style={{ fontSize: 'var(--text-small)', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--muted)', marginBottom: '0.25rem' }}>TYPICAL TIMELINE</div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Clock size={16} style={{ color: 'var(--muted)' }} /> {service.deliveryTime}
                  </div>
                </div>

                <div style={{ width: '1px', height: '40px', background: 'var(--border)' }} className="hidden sm:block" />

                <div>
                  <div style={{ fontSize: 'var(--text-small)', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--muted)', marginBottom: '0.25rem' }}>GOVERNANCE</div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Shield size={16} style={{ color: 'var(--accent)' }} /> Access & NDA agreed in scope
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                <Link
                  href={`/contact?service=${encodeURIComponent(service.slug)}`}
                  className="btn-primary inline-flex items-center gap-2"
                  style={{
                    padding: '0.9rem 2rem',
                    fontWeight: 700,
                    textDecoration: 'none',
                    borderRadius: '4px',
                    fontSize: '0.95rem',
                  }}
                >
                  <span>{service.cta}</span>
                  <ArrowRight size={16} />
                </Link>

                <a
                  href={`https://wa.me/918010803756?text=${encodeURIComponent(`Hi Datta, I am interested in discussing your ${service.title} services.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline inline-flex items-center gap-2"
                  style={{
                    padding: '0.9rem 1.75rem',
                    textDecoration: 'none',
                    borderRadius: '4px',
                    fontSize: '0.95rem',
                  }}
                >
                  <MessageSquare size={16} />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── Key Deliverables Checklist ── */}
        <section className="section" style={{ paddingTop: '4rem', paddingBottom: '4rem', borderBottom: '1px solid var(--border)' }}>
          <div className="container">
            <div className="label-tech mb-3" style={{ letterSpacing: '0.25em' }}>WHAT IS INCLUDED</div>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 32px)', fontWeight: 600, marginBottom: '2.5rem' }}>
              Deliverables to agree in your scope
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {service.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="card"
                  style={{
                    padding: '1.5rem',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.85rem',
                    borderLeft: `2px solid ${service.color}`,
                  }}
                >
                  <div
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      background: 'rgba(201, 243, 29, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: '2px',
                    }}
                  >
                    <Check size={14} style={{ color: service.color }} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--text)' }}>{feat}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Capabilities Deep-Dive ── */}
        <section className="section" style={{ paddingTop: '4rem', paddingBottom: '4rem', borderBottom: '1px solid var(--border)' }}>
          <div className="container">
            <div className="label-tech mb-3" style={{ letterSpacing: '0.25em' }}>TECHNICAL EXCELLENCE</div>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 32px)', fontWeight: 600, marginBottom: '2.5rem' }}>
              Core Capabilities & Methodology
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {service.capabilities.map((cap, idx) => (
                <div
                  key={idx}
                  className="card"
                  style={{
                    padding: '2rem',
                    background: 'var(--surface)',
                  }}
                >
                  <div className="mono text-xs mb-2" style={{ color: service.color }}>0{idx + 1} // CAPABILITY</div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '0.75rem' }}>{cap.title}</h3>
                  <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.75 }}>{cap.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ServiceGuidance serviceId={service.id} />

        {/* ── Architecture Phases & Execution Blueprint ── */}
        {enrichment && (
          <section className="section" style={{ paddingTop: '4rem', paddingBottom: '4rem', borderBottom: '1px solid var(--border)' }}>
            <div className="container">
              <div className="label-tech mb-3" style={{ letterSpacing: '0.25em' }}>DELIVERY ARCHITECTURE</div>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 32px)', fontWeight: 600, marginBottom: '1rem' }}>
                Four-Phase Execution Blueprint for {service.title}
              </h2>
              <p style={{ color: 'var(--muted)', fontSize: '0.98rem', lineHeight: 1.8, maxWidth: '820px', marginBottom: '2.5rem' }}>
                {enrichment.architectureIntro}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {enrichment.phases.map((p) => (
                  <div
                    key={p.phase}
                    className="card"
                    style={{
                      padding: '2rem',
                      background: 'var(--surface)',
                      borderTop: `2px solid ${service.color}`,
                    }}
                  >
                    <div className="mono text-xs mb-2" style={{ color: service.color, fontWeight: 700 }}>
                      {p.phase} // EXECUTION GATE
                    </div>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '0.75rem' }}>{p.title}</h3>
                    <p style={{ color: 'var(--muted)', fontSize: '0.93rem', lineHeight: 1.7, marginBottom: '1rem' }}>
                      {p.objective}
                    </p>
                    <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.85rem', fontSize: '0.85rem', lineHeight: 1.6 }}>
                      <div style={{ marginBottom: '0.4rem' }}>
                        <strong style={{ color: 'var(--text)' }}>Primary Artifacts:</strong>{' '}
                        <span style={{ color: 'var(--muted)' }}>{p.artifacts}</span>
                      </div>
                      <div>
                        <strong style={{ color: 'var(--text)' }}>Exit Gate:</strong>{' '}
                        <span style={{ color: 'var(--muted)' }}>{p.exitGate}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── Data & Code Governance Checks ── */}
        {enrichment && (
          <section className="section" style={{ paddingTop: '4rem', paddingBottom: '4rem', borderBottom: '1px solid var(--border)' }}>
            <div className="container">
              <div className="label-tech mb-3" style={{ letterSpacing: '0.25em' }}>VERIFICATION &amp; GOVERNANCE</div>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 32px)', fontWeight: 600, marginBottom: '1rem' }}>
                Data, Code &amp; Quality Governance Checks
              </h2>
              <p style={{ color: 'var(--muted)', fontSize: '0.98rem', lineHeight: 1.8, maxWidth: '820px', marginBottom: '2.5rem' }}>
                {enrichment.governanceIntro}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5" style={{ marginBottom: '3rem' }}>
                {enrichment.governanceChecks.map((check) => (
                  <div
                    key={check.control}
                    className="card"
                    style={{
                      padding: '1.75rem',
                      background: 'var(--surface)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.65rem',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                      <FileCheck2 size={17} style={{ color: service.color, flexShrink: 0 }} />
                      <h3 style={{ fontSize: '1.08rem', fontWeight: 600 }}>{check.control}</h3>
                    </div>
                    <p style={{ color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.7 }}>
                      {check.verification}
                    </p>
                    <div className="mono" style={{ fontSize: '0.8rem', color: service.color, paddingTop: '0.4rem', borderTop: '1px solid var(--border)' }}>
                      ACCEPTANCE: {check.threshold}
                    </div>
                  </div>
                ))}
              </div>

              {/* Deliverables Matrix */}
              <h3 style={{ fontSize: '1.35rem', fontWeight: 600, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Layers size={18} style={{ color: service.color }} />
                Engagement Deliverables &amp; Acceptance Criteria
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4" style={{ marginBottom: '2.5rem' }}>
                {enrichment.deliverablesMatrix.map((item) => (
                  <div
                    key={item.artifact}
                    style={{
                      padding: '1.35rem',
                      background: 'var(--surface2)',
                      border: '1px solid var(--border)',
                      borderRadius: '4px',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.75rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
                      <strong style={{ fontSize: '1rem', color: 'var(--text)' }}>{item.artifact}</strong>
                      <span className="mono" style={{ fontSize: '0.75rem', color: service.color }}>{item.format}</span>
                    </div>
                    <p style={{ color: 'var(--muted)', fontSize: '0.88rem', lineHeight: 1.65 }}>
                      {item.acceptanceCriteria}
                    </p>
                  </div>
                ))}
              </div>

              {/* Operating Notes & Related Technical Reading */}
              <div
                style={{
                  padding: '1.75rem',
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderLeft: `3px solid ${service.color}`,
                  marginBottom: '2.5rem',
                }}
              >
                <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: '0.75rem' }}>Practitioner Operating Notes</h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.7, paddingLeft: '1.15rem' }}>
                  {enrichment.operatingNotes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 600, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <BookOpen size={17} style={{ color: service.color }} />
                  Related Engineering Guides, Case Studies &amp; Standards
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {enrichment.relatedLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="card group hover:border-[var(--accent)] transition-all"
                      style={{ padding: '1.25rem', textDecoration: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}
                    >
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.98rem', color: 'var(--text)', marginBottom: '0.25rem' }} className="group-hover:text-[var(--accent)] transition-colors">
                          {link.label}
                        </div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>{link.context}</div>
                      </div>
                      <ArrowRight size={16} style={{ color: service.color, flexShrink: 0 }} />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── Tools & Technologies ── */}
        <section className="section" style={{ paddingTop: '4rem', paddingBottom: '4rem', borderBottom: '1px solid var(--border)' }}>
          <div className="container">
            <div className="label-tech mb-3" style={{ letterSpacing: '0.25em' }}>STACK ARCHITECTURE</div>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 32px)', fontWeight: 600, marginBottom: '2rem' }}>
              Technologies & Infrastructure Deployed
            </h2>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {service.technologies.map((tech, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '0.6rem 1.25rem',
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: '4px',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    color: 'var(--text)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                  }}
                >
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: service.color }} />
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Service Specific FAQs ── */}
        <section className="section" style={{ paddingTop: '4rem', paddingBottom: '4rem', borderBottom: '1px solid var(--border)' }}>
          <div className="container">
            <div className="label-tech mb-3" style={{ letterSpacing: '0.25em' }}>FREQUENTLY ASKED QUESTIONS</div>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 32px)', fontWeight: 600, marginBottom: '2.5rem' }}>
              Got Questions About {service.title}?
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '850px' }}>
              {service.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="card"
                  style={{
                    padding: '1.75rem',
                    background: 'var(--surface)',
                  }}
                >
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <HelpCircle size={18} style={{ color: service.color, flexShrink: 0 }} />
                    {faq.q}
                  </h3>
                  <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.7, paddingLeft: '1.75rem' }}>
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Conversion Section ── */}
        <section className="section" style={{ paddingTop: '4.5rem', paddingBottom: '4.5rem', background: 'var(--surface2)', borderBottom: '1px solid var(--border)' }}>
          <div className="container" style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto' }}>
            <div className="label-tech mb-3" style={{ letterSpacing: '0.25em', justifyContent: 'center' }}>ENGAGEMENT SPRINT</div>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 36px)', fontWeight: 700, marginBottom: '1.25rem' }}>
              Ready to execute on <span style={{ color: service.color }}>{service.title}</span>?
            </h2>
            <p style={{ color: 'var(--muted)', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '2.5rem' }}>
              Let’s schedule a technical walkthrough to review your data schemas, KPIs, or site architecture and produce a definitive project milestone plan.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <Link
                href={`/contact?service=${encodeURIComponent(service.slug)}`}
                className="btn-primary inline-flex items-center gap-2"
                style={{
                  padding: '1rem 2.5rem',
                  fontWeight: 700,
                  fontSize: '1rem',
                  textDecoration: 'none',
                  borderRadius: '4px',
                }}
              >
                <span>{service.cta}</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* ── Explore Other Services ── */}
        <section className="section" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
          <div className="container">
            <div className="label-tech mb-3" style={{ letterSpacing: '0.25em' }}>EXPLORE MORE</div>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 32px)', fontWeight: 600, marginBottom: '2.5rem' }}>
              Explore Other Specialized Packages
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {otherServices.map((other) => (
                <Link
                  key={other.id}
                  href={`/services/${other.slug}`}
                  className="card group hover:border-[var(--accent)] transition-all"
                  style={{
                    padding: '1.75rem',
                    textDecoration: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>{other.icon}</div>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.5rem' }} className="group-hover:text-[var(--accent)] transition-colors">
                      {other.title}
                    </h3>
                    <p style={{ color: 'var(--muted)', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                      {other.tagline}
                    </p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                    <span className="mono" style={{ fontSize: 'var(--text-small)', fontWeight: 700, color: other.color }}>{other.price}</span>
                    <span style={{ fontSize: 'var(--text-small)', fontWeight: 600, color: 'var(--text)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      Details <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
