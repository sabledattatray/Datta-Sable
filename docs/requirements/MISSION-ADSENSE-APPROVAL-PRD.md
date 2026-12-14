# PRODUCT REQUIREMENTS DOCUMENT

# Mission AdSense Approval — dattasable.com

## 1. Project Overview

| Parameter | Details |
|---|---|
| Project name | Mission AdSense Approval |
| Domain | dattasable.com |
| Repository | sabledattatray/Datta-Sable |
| Framework | Existing Next.js architecture |
| Deployment | Existing Hostinger deployment pipeline |
| Priority | P0 — Critical |
| Version | 1.0 |
| Implementation | OpenAI Codex |
| Target readiness score | Minimum 95/100 |
| Target completion | 22 December 2026 |
| Review eligibility | 23 December 2026 |

## 2. Problem Statement

Google AdSense has rejected dattasable.com under the following classification:

**Low-value content — Your site isn't ready to show ads.**

Google requires the website to demonstrate:

- Authentic, high-quality information, tools or services.
- Substantial unique value.
- Ongoing editorial curation and structural maintenance.
- Genuine user interest.
- A consistent and trustworthy web presence.
- Compliance with applicable publisher and content policies.

The website has reached its review attempt limit and cannot request another review until 23 December 2026.

The exact URLs or content responsible for the rejection have not been disclosed by Google.

Codex must investigate the complete repository and available production evidence rather than assuming the rejection is caused by any single factor.

## 3. Mission Objectives

Conduct a comprehensive, evidence-based audit and remediation of the website to improve:

1. Content originality and usefulness.
2. Editorial quality.
3. Author credibility and transparency.
4. Indexable page quality.
5. Multilingual content quality.
6. Website information architecture.
7. User experience.
8. Search engine accessibility.
9. Publisher policy compliance.
10. Monetisation readiness.

The mission must preserve existing business functionality, technical tools, branding, search visibility, security controls and deployment compatibility.

AdSense approval is an external decision and must never be represented as guaranteed.

## 4. Mandatory Operating Instructions for Codex

Act as a multidisciplinary team consisting of:

- Senior Technical SEO Architect.
- Google Publisher Policy Compliance Specialist.
- Content Quality Auditor.
- Senior Next.js Engineer.
- Web Accessibility Specialist.
- Information Architecture Specialist.
- Editorial Quality Reviewer.
- Security Engineer.
- QA Automation Engineer.

### 4.1 Audit before implementation

Before modifying any files:

- Inspect the repository structure.
- Read existing README and AGENTS.md instructions.
- Identify the framework version and routing architecture.
- Inspect package.json and available scripts.
- Identify the content management architecture.
- Identify all supported languages.
- Identify existing SEO utilities.
- Identify sitemap and robots.txt implementations.
- Identify metadata and structured data generators.
- Identify existing automated tests.
- Identify deployment requirements.
- Inspect previous audit reports, if present.
- Record the current Git status.
- Establish a baseline readiness score.

Do not assume repository structure, file names or framework capabilities.

### 4.2 Non-negotiable restrictions

Do not:

- Delete valuable content merely because it has low traffic.
- Remove existing tools or working functionality without justification.
- Generate mass-produced articles.
- Create fake author credentials.
- Invent professional experience or case studies.
- Generate fake testimonials or customer reviews.
- Fabricate benchmark results.
- Fabricate article publication dates.
- Artificially update modification dates.
- Generate fake website traffic.
- Implement cloaking or doorway pages.
- Serve different substantive content to Google crawlers and users.
- Keyword-stuff titles, headings or descriptions.
- Add misleading structured data.
- Remove translations indiscriminately.
- Expose credentials, secrets or private configuration.
- Modify production infrastructure without authorization.
- Push directly to the main branch.
- Request an AdSense review automatically.
- Claim that the internal audit score is an official Google score.

Any destructive or high-risk changes must be documented and require owner approval.

## 5. Official Policy Reference Framework

Use the latest accessible official Google documentation.

Primary references:

- Google AdSense Programme Policies  
  https://support.google.com/adsense/answer/48182

- Google Publisher Policies  
  https://support.google.com/publisherpolicies/

- Google Search Spam Policies  
  https://developers.google.com/search/docs/essentials/spam-policies

- Creating Helpful, Reliable, People-First Content  
  https://developers.google.com/search/docs/fundamentals/creating-helpful-content

- Google Search Technical Requirements  
  https://developers.google.com/search/docs/essentials/technical

- Google Search Structured Data Guidelines  
  https://developers.google.com/search/docs/appearance/structured-data/sd-policies

- Managing Multilingual and Multiregional Sites  
  https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites

- Google Search Canonicalization  
  https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls

Record the reference URL, date accessed and relevant requirement in the audit report.

If external network access is unavailable, explicitly report that limitation. Do not fabricate policy verification.

Distinguish mandatory publisher policies from recommended SEO and editorial practices.

## 6. Scope of Work

Audit every publicly accessible page category, including those that actually exist in the repository:

- Homepage.
- Start Here.
- About.
- Services.
- Portfolio.
- Projects.
- Dashboards.
- Workspace.
- Blog listing.
- Individual blog articles.
- Categories and tags.
- Search results.
- Contact.
- Careers.
- FAQ.
- Newsletter.
- Privacy Policy.
- Terms and Conditions.
- Technical calculators.
- Interactive tools.
- Localized pages.
- Dynamic routes.
- Authentication pages.
- Administration pages.
- Error pages.
- API routes.
- Redirect routes.
- Pagination.
- Generated archive pages.

External subdomains, including Fabric Master and DataVerity, are outside the direct implementation scope unless their source code is available and separately authorized.

Audit their integration and representation on dattasable.com where applicable.

## 7. Phase 0 — Baseline and Safety

### FR-001: Create isolated implementation branch

Create a dedicated branch:

`audit/mission-adsense-approval`

Preserve all existing uncommitted user changes.

Do not reset, overwrite or discard unrelated modifications.

### FR-002: Establish technical baseline

Execute available repository commands for:

- Production build.
- Type checking.
- Linting.
- Unit tests.
- Integration tests.
- Existing security checks.

Record:

- Existing failures.
- Build duration.
- Test counts.
- Framework version.
- Route counts.
- Existing accessibility issues.
- Existing SEO issues.
- Available performance measurements.

Do not claim Lighthouse, Search Console or production results unless actually measured or supplied.

### FR-003: Create baseline audit report

Create:

`docs/audits/adsense/00-baseline.md`

Include:

- Executive summary.
- Repository architecture.
- Content architecture.
- Routing architecture.
- Current technical health.
- Existing known issues.
- Audit limitations.
- Initial readiness score.
- Recommended remediation sequence.

## 8. Phase 1 — Complete URL and Indexability Audit

### FR-004: Generate route inventory

Discover all actual routes from:

- Next.js routing configuration.
- Static and dynamic routes.
- Content source files.
- Sitemap entries.
- Locale configuration.
- Redirect rules.
- Generated category and tag pages.
- Production crawling, if permitted.

For every discovered URL, record:

- URL.
- Page type.
- Language.
- HTTP status, where verified.
- Indexability.
- Robots directive.
- Canonical URL.
- Sitemap inclusion.
- Title.
- Meta description.
- H1.
- Main content length.
- Internal incoming links.
- Internal outgoing links.
- Publication date, where applicable.
- Modification date, where applicable.
- Author attribution.
- Content completeness.
- Duplicate-content indicators.
- Placeholder indicators.
- Recommended action.
- Evidence.
- Risk classification.

### FR-005: Classify every URL

Use the following internal classifications:

| Classification | Meaning |
|---|---|
| KEEP | Useful, complete and appropriately indexable |
| IMPROVE | Valuable page requiring substantive improvement |
| CONSOLIDATE | Overlapping content requiring consolidation |
| NOINDEX | Useful to users but unsuitable for search indexing |
| REDIRECT | Obsolete or replaced URL with a relevant destination |
| REMOVE | Confirmed unnecessary content, subject to approval |
| MANUAL_REVIEW | Insufficient evidence for automated decisions |

Low traffic alone is not a valid reason for removal.

Short content alone is not a valid reason for removal.

### FR-006: Detect problematic URL patterns

Investigate:

- Empty pages.
- Placeholder pages.
- Coming-soon pages.
- Thin category pages.
- Empty tag archives.
- Duplicate locale routes.
- Unnecessary pagination.
- Internal search pages.
- Admin and authentication routes.
- Duplicate trailing-slash variants.
- Duplicate query-parameter URLs.
- Soft 404 pages.
- Orphan pages.
- Broken links.
- Incorrect canonical URLs.
- Redirect chains.
- Redirect loops.
- Sitemap entries returning errors.
- Publicly exposed development routes.

### FR-007: Generate machine-readable inventory

Create:

`docs/audits/adsense/01-url-inventory.csv`

`docs/audits/adsense/01-url-inventory.json`

`docs/audits/adsense/01-indexability-report.md`

The inventory must distinguish verified production URLs from repository-inferred routes.

## 9. Phase 2 — Content Quality and Originality Audit

### FR-008: Audit all published articles

Evaluate every published article against:

- Clear user intent.
- Accurate technical explanations.
- Original analysis.
- Practical usefulness.
- Meaningful examples.
- Technical depth.
- Factual accuracy.
- Appropriate references.
- Author transparency.
- Readability.
- Content freshness.
- Duplicate-content risk.
- Misleading claims.
- Excessive generic introductions.
- Repetitive conclusions.
- Unsupported statistics.
- Unnecessary promotional content.

Do not use AI-content detection tools as definitive evidence of low-quality content.

AI assistance alone does not establish a Google policy violation.

### FR-009: Article-level quality scoring

Use an internal 100-point rubric:

| Dimension | Maximum points |
|---|---:|
| Original contribution | 20 |
| User usefulness | 20 |
| Technical accuracy | 15 |
| Practical implementation | 15 |
| Evidence and references | 10 |
| Editorial completeness | 10 |
| Author transparency | 5 |
| Readability and structure | 5 |
| Total | 100 |

Internal classifications:

- 90–100: Excellent.
- 80–89: Strong.
- 65–79: Needs improvement.
- Below 65: Priority editorial review.

These are project-specific thresholds, not Google requirements.

### FR-010: Detect generic content patterns

Identify:

- Repeated introductory paragraphs.
- Repeated conclusions.
- Identical FAQ answers.
- Reused explanations across unrelated articles.
- Generic AI-style filler.
- Repetitive headings.
- Keyword-driven content without practical value.
- Articles that merely summarize official documentation.
- Multiple articles targeting substantially identical search intent.

Use similarity analysis as an investigation signal, not an automatic deletion rule.

### FR-011: Identify original contribution opportunities

For relevant technical articles, recommend:

- Original architecture diagrams.
- Actual implementation walkthroughs.
- Reproducible SQL examples.
- Tested DAX examples.
- Python or PySpark examples.
- Real troubleshooting observations.
- Original screenshots.
- Documented limitations.
- Practical decision matrices.
- Performance comparison methodology.
- Reproducible benchmark results.
- Downloadable sample datasets.
- Relevant GitHub repositories.

Do not invent any of these assets.

If an asset requires the owner's input, create a specific editorial task.

### FR-012: Prioritize existing high-value content

Locate and prioritize existing articles related to:

- DP-600 certification.
- DP-700 certification.
- DP-800 certification, if applicable.
- Microsoft Fabric architecture.
- Microsoft Fabric capacity planning.
- Direct Lake versus Import mode.
- Data Warehouse performance.
- Data quality frameworks.
- Medallion Architecture.
- Power BI performance.
- SQL optimization.
- Reporting automation.
- Semantic models.

Use actual Search Console data where available.

Preserve existing high-performing URLs and avoid unnecessary slug changes.

### FR-013: Establish editorial improvement backlog

Create:

`docs/audits/adsense/02-content-quality-report.md`

`docs/audits/adsense/02-article-scores.csv`

`docs/audits/adsense/02-editorial-backlog.md`

For every article requiring improvement, include:

- Current score.
- Specific deficiencies.
- Evidence.
- Recommended changes.
- Required owner-provided assets.
- Estimated effort.
- Priority.
- Expected user benefit.
- Implementation status.

## 10. Phase 3 — Multilingual Content Quality

### FR-014: Audit locale architecture

Inspect all configured languages.

Verify:

- Translation completeness.
- Language-specific metadata.
- Correct HTML lang attributes.
- Locale-specific canonical URLs.
- Hreflang consistency.
- Reciprocal hreflang relationships.
- Appropriate x-default configuration.
- Locale-specific sitemap entries.
- Language switcher behavior.
- Missing translation fallback behavior.
- Mixed-language content.
- Broken localized links.

### FR-015: Detect incomplete localized pages

Identify:

- Pages where only navigation is translated.
- English content presented as another language.
- Untranslated headings.
- Missing article bodies.
- Placeholder translations.
- Duplicate language routes.
- Poor-quality translations requiring human review.
- Locale pages without meaningful standalone content.

Do not assume machine-translated content is inherently noncompliant.

Evaluate actual usefulness and quality.

### FR-016: Implement locale-specific indexability controls

Where justified:

- Preserve useful localized content.
- Correct metadata and language annotations.
- Exclude genuinely incomplete localized pages from indexing.
- Remove noindexed URLs from XML sitemaps.
- Correct hreflang relationships for eligible pages.
- Preserve language-switching functionality.
- Prevent indexing of accidental fallback duplicates.

Do not globally disable all non-English content without evidence and owner approval.

Create:

`docs/audits/adsense/03-multilingual-quality-report.md`

## 11. Phase 4 — Author Credibility and Editorial Trust

### FR-017: Improve author representation

Ensure articles clearly identify their actual author.

Where verified, include:

- Author name.
- Professional role.
- Relevant BI and analytics experience.
- Technical specialization.
- Link to author profile.
- Relevant professional website.
- GitHub profile.
- LinkedIn profile.
- Microsoft Fabric Community profile.

Use only accurate, verifiable information.

Do not imply Microsoft employment, Microsoft MVP status or official endorsement unless verified.

### FR-018: Improve About page

The About page should explain:

- Who operates the website.
- Professional background.
- Website purpose.
- Target audience.
- Areas of technical expertise.
- Original tools and projects.
- Editorial approach.
- How readers can contact the owner.

Avoid inflated marketing claims.

### FR-019: Establish editorial policy

Create or improve an editorial policy page describing actual practices:

- Content research.
- Technical verification.
- Source attribution.
- Correction handling.
- AI-assisted editorial practices, where applicable.
- Article updates.
- Conflict-of-interest disclosures.
- Commercial relationship disclosures.

Do not claim every article is manually tested unless this is true.

### FR-020: Article transparency components

Where appropriate, introduce reusable components for:

- Author information.
- Publication date.
- Substantive modification date.
- Technical prerequisites.
- Source references.
- Tested environment.
- Limitations.
- Corrections.
- Related resources.

Components must not become empty boilerplate.

### FR-021: Structured data

Audit and improve valid structured data where appropriate:

- Person.
- WebSite.
- WebPage.
- BlogPosting or Article.
- BreadcrumbList.
- SoftwareApplication, where applicable.

Structured data must match visible page content.

Do not add fake ratings, reviews or unsupported organization affiliations.

Create:

`docs/audits/adsense/04-editorial-trust-report.md`

## 12. Phase 5 — Original Tools and Project Value

### FR-022: Showcase genuine first-party contributions

Audit the website's presentation of existing projects, including:

- Fabric Master.
- DataVerity.
- BI dashboards.
- Power BI projects.
- SQL projects.
- Python automation projects.
- Open-source repositories.
- Technical calculators.
- Microsoft Fabric educational resources.

Only include projects that can be verified.

### FR-023: Improve project detail pages

Where appropriate, project pages should communicate:

- Problem being solved.
- Intended users.
- Functional capabilities.
- Architecture.
- Technology stack.
- Usage instructions.
- Actual screenshots.
- Example workflows.
- Limitations.
- Repository links.
- Live application links.
- Licensing information.

Avoid pages containing only a project name, short promotional paragraph and external link.

### FR-024: Improve interactive tool pages

Where applicable, ensure tools provide:

- Clear purpose.
- Meaningful functionality.
- Input explanations.
- Output explanations.
- Calculation methodology.
- Assumptions.
- Relevant examples.
- Limitations.
- Privacy information.
- Appropriate references.
- Error handling.
- Accessible controls.

A genuinely useful interactive tool does not need arbitrary amounts of surrounding text.

### FR-025: Prevent low-value generated pages

Investigate whether tools generate:

- Indexable empty results.
- Duplicate parameterized URLs.
- Unnecessary result pages.
- Programmatically generated keyword landing pages.
- Pages with no meaningful standalone value.

Implement appropriate indexability controls where justified.

Create:

`docs/audits/adsense/05-original-value-report.md`

## 13. Phase 6 — Website Information Architecture

### FR-026: Review navigation

Verify that users can easily access:

- Homepage.
- About.
- Blog.
- Services.
- Portfolio.
- Projects.
- Contact.
- Relevant policy pages.

Ensure navigation works on desktop and mobile.

Avoid excessive menu complexity.

### FR-027: Improve homepage clarity

The homepage must communicate:

- Website identity.
- Primary purpose.
- Intended audience.
- Main professional expertise.
- Original technical resources.
- Clear navigation to substantive content.

Do not transform the homepage into an advertising-first landing page.

### FR-028: Improve content discovery

Implement or improve:

- Meaningful article categories.
- Related articles.
- Breadcrumbs.
- Relevant internal links.
- Topic-based learning pathways.
- Project-to-article relationships.
- Article-to-tool relationships.

Avoid irrelevant or automatically generated internal links.

### FR-029: Review thin taxonomy pages

For category and tag pages:

- Verify meaningful content collections.
- Remove empty archives from indexing.
- Avoid unnecessary overlapping categories.
- Preserve useful navigation.
- Provide useful category descriptions where justified.
- Prevent indexing of empty search results.

### FR-030: Resolve orphan content

Identify valuable pages without meaningful incoming internal links.

Add contextual links from relevant pages.

Do not link every page to every other page.

Create:

`docs/audits/adsense/06-information-architecture-report.md`

## 14. Phase 7 — Publisher Policy and Legal Compliance

### FR-031: Privacy policy audit

Verify that the privacy policy accurately reflects:

- Website ownership.
- Analytics usage.
- Cookies and similar technologies.
- Contact forms.
- Newsletter processing.
- Third-party services.
- Data retention practices.
- Applicable advertising-related disclosures.
- User privacy choices.
- Contact information.

Do not invent data processing practices.

Flag unresolved legal questions for owner review.

### FR-032: Advertising privacy requirements

Investigate applicable Google publisher requirements for:

- Advertising cookies.
- Third-party advertising providers.
- Personalised advertising.
- User consent.
- Regional privacy obligations.
- Google-certified consent management platforms, where required.

Determine actual applicability before implementation.

Do not claim worldwide legal compliance without appropriate review.

### FR-033: Consent architecture

Audit existing consent handling.

Where required:

- Prevent applicable non-essential tracking before valid consent.
- Provide meaningful consent choices.
- Provide a method to modify consent preferences.
- Avoid misleading consent interfaces.
- Verify regional requirements.
- Preserve accessibility.

Do not assume a custom cookie banner automatically satisfies Google's publisher consent requirements.

### FR-034: Review policy and contact pages

Verify:

- Privacy Policy.
- Terms and Conditions.
- Contact.
- Editorial Policy, if implemented.
- Advertising or affiliate disclosures, where applicable.

These pages must contain accurate, meaningful information rather than generic placeholders.

### FR-035: Audit publisher ownership configuration

Inspect existing:

- AdSense verification tags.
- Publisher identifiers.
- ads.txt.
- AdSense script configuration.
- Existing advertising integrations.

Do not invent publisher IDs.

Do not remove valid ownership verification.

Do not introduce unauthorized ads.txt entries.

### FR-036: Advertising placement readiness

If ad components already exist, verify that they do not appear in inappropriate contexts, including:

- Empty pages.
- Error pages.
- Authentication pages.
- Administrative pages.
- Navigation-only screens.
- Pages without meaningful publisher content.
- Pages where placement could cause accidental clicks.
- Screens where advertisements overwhelm publisher content.

Do not activate advertising prematurely.

Create:

`docs/audits/adsense/07-publisher-compliance-report.md`

## 15. Phase 8 — Technical SEO and Crawl Hygiene

### FR-037: Sitemap integrity

Ensure sitemap entries:

- Represent intended indexable pages.
- Use correct production URLs.
- Resolve successfully, where verified.
- Match canonical URLs.
- Exclude redirects.
- Exclude noindexed pages.
- Exclude administrative pages.
- Exclude empty generated pages.
- Use truthful modification dates.

### FR-038: Robots.txt audit

Verify:

- Intended public content is crawlable.
- Required rendering resources are accessible.
- Sitemap references are correct.
- Sensitive routes are protected by authentication, not merely robots.txt.
- Pages intended for deindexing remain crawlable where necessary for search engines to observe noindex directives.

### FR-039: Canonical integrity

Verify:

- Self-referencing canonicals for eligible pages.
- Correct canonical destinations.
- No canonical loops.
- No canonical links to error pages.
- No unintended cross-language canonicalization.
- Consistent canonical and sitemap URLs.
- Correct production domain.

### FR-040: Metadata audit

Check:

- Accurate page titles.
- Meaningful meta descriptions.
- Correct robots directives.
- Open Graph metadata.
- Appropriate social preview images.
- Logical heading hierarchy.
- Descriptive image alternative text.
- Accurate structured data.

Avoid keyword stuffing and misleading search snippets.

### FR-041: Rendering and crawl accessibility

Verify important content is accessible to users and search crawlers.

Investigate:

- Client-side rendering failures.
- Hydration errors.
- Empty initial responses.
- Broken JavaScript dependencies.
- Content hidden behind unnecessary interaction.
- Middleware blocking legitimate crawlers.
- Incorrect production redirects.
- Authentication requirements on public content.

Do not implement crawler-specific substantive content.

### FR-042: Error handling

Verify:

- Missing pages return appropriate HTTP status codes.
- Error pages are not included in sitemaps.
- Broken internal links are corrected.
- Redirects lead to relevant destinations.
- Soft 404 behavior is minimized.

Create:

`docs/audits/adsense/08-technical-seo-report.md`

## 16. Phase 9 — User Experience and Performance

### FR-043: Preserve existing visual identity

Preserve:

- Existing brand identity.
- Established typography.
- Design system.
- Responsive layouts.
- Existing functional components.
- Professional portfolio presentation.

Do not introduce a full redesign.

### FR-044: Accessibility audit

Check:

- Keyboard navigation.
- Focus indicators.
- Heading hierarchy.
- Form labels.
- Accessible error messages.
- Image alternative text.
- Color contrast.
- Mobile navigation.
- Dialog behavior.
- Consent interface accessibility.

### FR-045: Performance regression protection

Investigate:

- Largest Contentful Paint.
- Interaction to Next Paint.
- Cumulative Layout Shift.
- JavaScript bundle growth.
- Image optimization.
- Font loading.
- Third-party scripts.
- Layout stability.
- Mobile rendering.

Target good Core Web Vitals where measurable:

- LCP at or below 2.5 seconds.
- INP at or below 200 milliseconds.
- CLS at or below 0.1.

Distinguish field measurements from laboratory estimates.

Preserve or improve existing verified performance.

### FR-046: Remove intrusive experience patterns

Investigate:

- Excessive popups.
- Intrusive newsletter overlays.
- Unnecessary sticky components.
- Misleading buttons.
- Broken interactions.
- Content-obscuring elements.
- Unexpected redirects.
- Excessive promotional calls to action.

Create:

`docs/audits/adsense/09-ux-performance-report.md`

## 17. Phase 10 — Genuine User Interest and Analytics

### FR-047: Analytics implementation audit

Inspect existing Google Analytics configuration.

Verify, where possible:

- Correct measurement configuration.
- Production-only tracking behavior.
- Duplicate tracking prevention.
- Consent integration.
- Page view tracking.
- Relevant engagement events.
- Internal or administrative traffic considerations.
- Accurate navigation tracking.

Do not expose private analytics credentials.

### FR-048: Search Console evidence

If actual Search Console exports are available, analyze:

- Search impressions.
- Organic clicks.
- Click-through rate.
- Top-performing pages.
- Indexed pages.
- Non-indexed pages.
- Crawl issues.
- Canonical discrepancies.
- Search queries.
- Content growth opportunities.

If data is unavailable, create an owner-input request.

Do not invent Search Console data.

### FR-049: Genuine engagement indicators

Where existing analytics support it, evaluate:

- Article engagement.
- Tool usage.
- Returning visitors.
- Navigation to related resources.
- Project exploration.
- Meaningful conversion events.
- Organic traffic trends.

Do not establish arbitrary traffic minimums for AdSense approval.

### FR-050: Sustainable growth plan

Recommend legitimate methods:

- Original technical articles.
- Useful open-source resources.
- Microsoft Fabric Community participation.
- Relevant professional social media distribution.
- Technical newsletters.
- Meaningful internal linking.
- Updates to existing useful content.
- Community-driven improvements.

Do not purchase traffic, clicks or artificial engagement.

Create:

`docs/audits/adsense/10-analytics-engagement-report.md`

## 18. Phase 11 — Automated Quality Governance

### FR-051: Implement reusable audit tooling

Create repository-compatible audit scripts for:

- URL inventory generation.
- Sitemap validation.
- Canonical validation.
- Metadata completeness.
- Broken internal links.
- Placeholder detection.
- Missing author attribution.
- Locale completeness.
- Duplicate-content indicators.
- Empty taxonomy pages.
- Indexability conflicts.

Use existing project dependencies where practical.

Avoid unnecessary dependency expansion.

### FR-052: Content quality checks

Implement configurable editorial warnings for:

- Missing article titles.
- Missing article bodies.
- Placeholder text.
- Missing required metadata.
- Broken references.
- Invalid publication dates.
- Missing author attribution.
- Duplicate slugs.
- Missing localized content.

Do not enforce arbitrary article word counts as Google policy.

Subjective content quality findings must remain advisory and require human judgment.

### FR-053: Package scripts

Where compatible, introduce commands such as:

```json
{
  "audit:adsense": "node scripts/audit-adsense.mjs",
  "audit:content": "node scripts/audit-content.mjs",
  "audit:seo": "node scripts/audit-seo.mjs",
  "audit:links": "node scripts/audit-links.mjs"
}
```

These are proposed interfaces.

Adapt them to the actual repository language, tooling and package manager.

### FR-054: Continuous integration

Integrate deterministic quality checks into the existing CI workflow where appropriate.

Block builds for confirmed critical defects such as:

- Invalid sitemap generation.
- Duplicate route identifiers.
- Broken required metadata generation.
- Incorrect production canonical domain.
- Missing mandatory configuration.
- Existing regression test failures introduced by this mission.

Do not block builds based solely on subjective content scores.

Create:

`docs/audits/adsense/11-quality-governance-report.md`

## 19. Internal Readiness Scoring Framework

Use the following project-specific scoring model:

| Audit category | Weight |
|---|---:|
| Content originality and usefulness | 25 |
| Indexable page quality | 15 |
| Editorial credibility and trust | 15 |
| Publisher policy readiness | 15 |
| Multilingual quality | 10 |
| Technical SEO and crawlability | 10 |
| User experience and accessibility | 5 |
| Analytics and engagement integrity | 5 |
| Total | 100 |

### Scoring requirements

Every awarded score must include:

- Supporting evidence.
- Verification method.
- Relevant files or URLs.
- Identified deficiencies.
- Remediation status.

Unknown or unverified requirements must be explicitly identified.

Do not award full points for unverified requirements.

### Readiness thresholds

- Below 70: Not ready.
- 70–84: Significant improvements required.
- 85–94: Further remediation required.
- 95–100: Internally ready for owner review, subject to external verification.

A score of 95 does not guarantee AdSense approval.

### Hard-stop conditions

Regardless of the numerical score, mark the project NOT READY if any confirmed critical issue remains, including:

- Known publisher policy violations.
- Materially misleading content.
- Unresolved privacy or consent requirements.
- Public exposure of sensitive information.
- Broken primary navigation.
- Significant accidental indexing of incomplete pages.
- Invalid production deployment.
- Critical regressions introduced by this mission.

## 20. Non-Functional Requirements

### NFR-001: Security

- Preserve existing authentication.
- Preserve MFA and authorization controls.
- Do not expose environment variables.
- Do not weaken security headers.
- Do not introduce unsafe HTML rendering.
- Do not expose private administration functionality.

### NFR-002: Maintainability

- Reuse existing components.
- Preserve TypeScript conventions.
- Avoid duplicated SEO logic.
- Use centralized configuration where appropriate.
- Document new utilities.
- Avoid unnecessary architectural complexity.

### NFR-003: Performance

- No material unexplained performance regression.
- Avoid unnecessary client-side JavaScript.
- Avoid unnecessary third-party dependencies.
- Preserve image and font optimization.
- Maintain responsive behavior.

### NFR-004: SEO preservation

- Preserve valuable existing URLs.
- Preserve verified canonical relationships.
- Avoid unnecessary redirect chains.
- Preserve existing search visibility where possible.
- Document all indexability changes.

### NFR-005: Deployment compatibility

- Preserve Hostinger deployment compatibility.
- Preserve existing build commands.
- Preserve environment configuration.
- Do not change DNS.
- Do not change hosting infrastructure.
- Do not deploy automatically without authorization.

## 21. Testing and Acceptance Criteria

### AC-001: Route coverage

- All discoverable public routes are inventoried.
- Every audited route has a documented classification.
- Audit limitations are clearly stated.

### AC-002: Content quality

- Every published article receives an editorial assessment.
- High-priority content deficiencies have documented remediation.
- No fabricated evidence or credentials are introduced.
- No mass-generated filler content is added.

### AC-003: Indexability

- No confirmed unintended indexable placeholder pages remain.
- No known sitemap entries conflict with intended indexability.
- Canonical URLs are validated.
- Administrative and sensitive routes are appropriately protected.

### AC-004: Multilingual quality

- Every supported locale is assessed.
- Incomplete translations are handled appropriately.
- Hreflang and canonical relationships are validated.
- No valuable language content is removed without justification.

### AC-005: Trust and compliance

- Author information is accurate.
- Privacy disclosures match actual implementation.
- Applicable consent requirements are addressed or explicitly escalated.
- Existing AdSense verification is preserved.

### AC-006: Technical integrity

- Production build succeeds.
- Type checking succeeds.
- Existing required lint checks succeed.
- Existing tests pass or pre-existing failures are documented.
- New audit scripts operate successfully.
- No new critical security defects are introduced.

### AC-007: Final readiness

- Internal readiness score reaches at least 95/100, or the actual lower score is reported.
- No confirmed hard-stop conditions remain.
- Unverified external requirements are clearly disclosed.
- Owner approval is obtained before deployment and AdSense resubmission.

## 22. Required Deliverables

Create the following documentation structure, adapting it only when necessary to match repository conventions:

```text
docs/
  audits/
    adsense/
      README.md
      00-baseline.md
      01-url-inventory.csv
      01-url-inventory.json
      01-indexability-report.md
      02-content-quality-report.md
      02-article-scores.csv
      02-editorial-backlog.md
      03-multilingual-quality-report.md
      04-editorial-trust-report.md
      05-original-value-report.md
      06-information-architecture-report.md
      07-publisher-compliance-report.md
      08-technical-seo-report.md
      09-ux-performance-report.md
      10-analytics-engagement-report.md
      11-quality-governance-report.md
      12-remediation-tracker.md
      13-before-after-scorecard.md
      14-manual-owner-actions.md
      15-deployment-checklist.md
      16-adsense-resubmission-checklist.md
      FINAL-READINESS-REPORT.md
```

Do not place sensitive data or private analytics exports in publicly served directories.

## 23. Remediation Tracker Requirements

Each finding must contain:

- Unique finding ID.
- Audit category.
- Severity.
- Affected URL or file.
- Description.
- Supporting evidence.
- Applicable policy or recommendation.
- User impact.
- Proposed remediation.
- Implementation status.
- Verification status.
- Owner approval requirement.
- Regression risk.

Severity classifications:

- P0: Critical.
- P1: High.
- P2: Medium.
- P3: Low.

Status classifications:

- OPEN.
- IN_PROGRESS.
- FIXED.
- VERIFIED.
- BLOCKED.
- OWNER_ACTION_REQUIRED.
- NOT_APPLICABLE.

Do not mark a finding VERIFIED without executing an appropriate verification method.

## 24. Execution Schedule

### 13–14 December: Discovery and baseline

- Repository inspection.
- Route inventory.
- Content inventory.
- Baseline tests.
- Initial readiness score.
- Prioritized findings.

### 15–17 December: Content and editorial remediation

- Priority article improvements.
- Duplicate-content remediation.
- Author transparency.
- Project and tool presentation.
- Multilingual quality assessment.

### 18–20 December: Structural and policy remediation

- Indexability corrections.
- Navigation improvements.
- Sitemap and canonical corrections.
- Publisher compliance review.
- Privacy and consent verification.
- Automated quality tooling.

### 21–22 December: Final validation

- Full regression testing.
- Production build.
- Final readiness assessment.
- Owner review.
- Deployment approval.
- Production verification, if authorized.
- Resubmission checklist.

### 23 December: Owner-controlled review

The owner may request an AdSense review only if the website is genuinely ready.

Do not treat the eligibility date as a mandatory resubmission deadline.

## 25. Git and Change Management

Use small, logically scoped commits.

Suggested commit messages:

```text
docs(audit): establish AdSense readiness baseline

chore(audit): inventory public routes and content

fix(seo): resolve verified indexability conflicts

fix(i18n): correct incomplete locale indexability

feat(editorial): improve author and source transparency

fix(content): resolve verified low-value page issues

fix(compliance): align privacy and publisher configuration

test(audit): add automated content and SEO checks

docs(audit): finalize AdSense readiness assessment
```

Do not commit secrets, private exports or unrelated changes.

Do not force-push.

Do not merge automatically.

## 26. Final Readiness Report

The final report must include:

### Executive summary

- Initial readiness score.
- Final readiness score.
- Score improvement.
- Critical findings.
- Resolved findings.
- Remaining findings.
- External verification limitations.

### Quantitative results

- Total routes discovered.
- Total routes audited.
- Total articles audited.
- Total articles improved.
- Total indexability corrections.
- Total duplicate-content findings.
- Total broken links resolved.
- Total locale issues resolved.
- Total automated checks added.
- Build and test results.

### Before-and-after comparison

Provide evidence for each claimed improvement.

### Owner actions

Identify remaining actions that require:

- Original screenshots.
- Professional credential verification.
- Editorial review.
- Search Console access.
- Analytics access.
- Privacy or legal review.
- Deployment approval.
- AdSense account access.

### Final verdict

Use one of:

- READY FOR OWNER REVIEW.
- CONDITIONALLY READY — OWNER ACTION REQUIRED.
- NOT READY.

Never report an unsupported success score.

## 27. Definition of Done

The mission is complete when:

- The repository has been comprehensively audited.
- Findings are supported by evidence.
- Safe, verified remediations are implemented.
- Destructive changes have appropriate approval.
- Content improvements provide genuine user value.
- Existing functionality remains intact.
- Required technical checks pass.
- All remaining limitations are documented.
- The owner receives a clear resubmission decision.

Google AdSense approval remains outside the direct control of Codex.

## 28. Immediate Execution Instruction

Begin with Phase 0 and Phase 1.

Inspect the actual repository before proposing implementation details.

Produce the baseline report, complete route inventory, preliminary content assessment and prioritized remediation backlog.

Then present:

1. Current readiness score with supporting evidence.
2. Confirmed critical findings.
3. Suspected issues requiring further verification.
4. Recommended remediation sequence.
5. Files expected to change.
6. Risks and required owner decisions.

After establishing the baseline, proceed with safe, reversible, evidence-supported fixes.

Pause for owner approval before destructive content removal, broad indexability changes, material legal-policy changes or production deployment.

Continue through all applicable phases.

Do not stop after creating documentation. Implement verified technical fixes, execute tests and provide measurable before-and-after results.

Do not artificially inflate the final readiness score.

**Primary mission: Build a genuinely useful, trustworthy, technically sound and publisher-policy-ready website — not merely a website designed to pass an AdSense review.**
