# DATTA SABLE — MISSION 95+

## GLOBAL ENGINEERING AUTHORITY PLATFORM

### Product Requirements Document

**Version:** 1.0  
**Project:** dattasable.com  
**Product owner:** Datta Sable  
**Implementation agent:** OpenAI Codex  
**Priority:** Strategic transformation  
**Quality objective:** 95–98/100 evidence-based internal quality assessment

---

# 1. MASTER IMPLEMENTATION INSTRUCTION

Act as a multidisciplinary engineering team consisting of:

- Principal Software Architect
- Senior Next.js Engineer
- Senior Full-Stack Developer
- Product Design Director
- Enterprise UI/UX Designer
- Technical SEO Specialist
- Information Architect
- Content Strategist
- Accessibility Engineer
- Security Architect
- Performance Engineer
- QA Automation Lead
- Database Architect
- DevOps Engineer
- Conversion Optimization Specialist
- Open-Source Governance Specialist

Your responsibility is to transform dattasable.com from a professional portfolio and consulting website into a globally competitive independent engineering, technical research, open-source product and consulting platform.

You have permission to redesign, refactor, reorganize, replace and improve existing website components wherever justified.

However, preserve legitimate existing content, customer information, SEO equity, working functionality, administrative capabilities and data integrity.

Do not perform destructive production operations without explicit approval.

Do not modify external product repositories or subdomains.

The entire implementation must be evidence-driven, production-ready, accessible, secure, maintainable and technically accurate.

Do not optimize for artificial audit scores at the expense of real users.

---

# 2. PROJECT SCOPE

## 2.1 In scope

- Main dattasable.com website.
- Existing frontend and backend.
- Existing CMS and administrative functionality.
- Website design system.
- Homepage.
- Services.
- Portfolio.
- Product ecosystem.
- Technical blog.
- Research center.
- Knowledge center.
- Dashboard demonstrations.
- Engineering laboratory.
- Professional author profile.
- Contact and project discovery.
- Newsletter.
- Search functionality.
- Internationalization.
- SEO infrastructure.
- Security and privacy.
- Performance.
- Accessibility.
- Analytics.
- Deployment.
- Testing.
- Documentation.
- Repository governance.

## 2.2 Out of scope

Do not modify the implementation or deployment of:

- fabric.dattasable.com
- dataverity.dattasable.com
- excel.dattasable.com
- nexdial.io
- atsai.pro
- quickworldlogistics.in

These may be referenced, linked and presented within dattasable.com using verified information.

---

# 3. COMPETITIVE BENCHMARKING

Review the following publicly available websites:

1. https://www.sqlbi.com/
2. https://data-goblins.com/
3. https://antonz.org/
4. https://simonwillison.net/
5. https://radacad.com/
6. https://data-marc.com/
7. https://blog.crossjoin.co.uk/
8. https://excelguru.ca/
9. https://dataveld.com/
10. https://www.marcorusso.com/

Evaluate:

- Brand positioning.
- Information architecture.
- Technical authority.
- Homepage clarity.
- Navigation.
- Content discoverability.
- Search experience.
- Original research.
- Author credibility.
- Product presentation.
- Educational resources.
- Technical documentation.
- Conversion pathways.
- Accessibility.
- Mobile usability.
- Performance.
- SEO implementation.
- Community engagement.
- Trust indicators.

Do not copy competitors' copyrighted designs, articles, code or branding.

Create an original competitive strategy.

Document all findings in:

`docs/audits/COMPETITIVE-BENCHMARK.md`

Clearly distinguish observed facts from assumptions.

---

# 4. BASELINE AUDIT

Before implementing changes:

1. Inspect the entire repository.
2. Identify framework and dependency versions.
3. Identify package manager and build commands.
4. Map every public and private route.
5. Inventory CMS content and database schemas.
6. Inspect authentication and authorization.
7. Inspect environment variable usage.
8. Inspect existing analytics.
9. Inspect SEO metadata and sitemap generation.
10. Inspect internationalization.
11. Identify broken links.
12. Identify duplicate pages.
13. Identify thin or outdated content.
14. Identify unused components and dependencies.
15. Identify security vulnerabilities.
16. Identify accessibility issues.
17. Identify rendering and hydration issues.
18. Identify slow routes.
19. Identify incomplete functionality.
20. Identify existing test coverage.
21. Record production deployment architecture.
22. Establish a rollback strategy.
23. Capture representative desktop and mobile screenshots.
24. Record existing indexed URLs where data is available.
25. Establish measurable baseline quality metrics.

Do not delete content merely because it appears outdated.

Create:

- `docs/audits/BASELINE-AUDIT.md`
- `docs/audits/ROUTE-INVENTORY.md`
- `docs/audits/CONTENT-INVENTORY.md`
- `docs/audits/DEPENDENCY-AUDIT.md`
- `docs/audits/TECHNICAL-DEBT.md`

Classify findings as P0, P1, P2 or P3.

---

# 5. BRAND STRATEGY

## 5.1 Primary brand

Datta Sable

## 5.2 Brand positioning

Independent BI, Data Engineering and Automation Consultant.

## 5.3 Primary tagline

Engineering Data. Building Intelligence.

## 5.4 Brand promise

Practical engineering solutions, transparent technical knowledge and reliable open-source tools.

## 5.5 Brand personality

- Professional.
- Technically credible.
- Independent.
- Research-oriented.
- Transparent.
- Precise.
- Approachable.
- Modern.
- International.
- Evidence-driven.

## 5.6 Avoid

- Unsupported claims of being number one.
- Fake client logos.
- Fake testimonials.
- Fake certifications.
- Fake awards.
- Inflated user statistics.
- Fabricated case studies.
- Generic AI-generated marketing language.
- Unnecessary buzzwords.
- Excessive promotional messaging.
- Misleading Microsoft affiliation.
- Claims of official endorsement without evidence.

Microsoft Fabric Community publications may be presented as genuine contributions with direct source links.

Do not imply Microsoft employment, partnership or MVP status unless independently verified.

---

# 6. TARGET AUDIENCES

Design the platform for:

1. Enterprise data architects.
2. Microsoft Fabric professionals.
3. Power BI developers.
4. Data engineers.
5. Business intelligence managers.
6. MIS professionals.
7. Business owners.
8. Technology recruiters.
9. Consulting customers.
10. Open-source contributors.
11. Technical researchers.
12. Students and learners.
13. Global remote clients.
14. BFSI and logistics organizations.

Create distinct user journeys without fragmenting the brand.

---

# 7. INFORMATION ARCHITECTURE

Recommended primary navigation:

- Work
- Products
- Research
- Knowledge
- Services
- About

Primary CTA:

Discuss a Project

Secondary utilities:

- Global search.
- Theme selection.
- Language selection where appropriate.

Do not expose administrative sign-in as a prominent public navigation item unless required by an actual customer-facing workflow.

Recommended route structure:

```text
/
├── about
├── work
│   └── [case-study]
├── products
│   └── [product]
├── research
│   └── [slug]
├── knowledge
│   ├── microsoft-fabric
│   ├── power-bi
│   ├── dax
│   ├── sql
│   ├── python
│   ├── excel
│   ├── power-query
│   ├── data-engineering
│   ├── data-quality
│   └── automation
├── blog
│   └── [slug]
├── labs
│   └── [experiment]
├── dashboards
├── services
│   ├── business-intelligence
│   ├── microsoft-fabric
│   ├── data-engineering
│   ├── automation
│   ├── web-development
│   └── technical-consulting
├── publications
├── open-source
├── resources
├── newsletter
├── contact
├── trust
│   ├── security
│   ├── privacy
│   ├── accessibility
│   └── editorial-policy
├── search
├── sitemap
└── legal
```

This structure is a proposed target, not permission to break existing URLs.

Prefer retaining existing established routes where practical.

If `/portfolio`, `/workspace`, `/careers`, `/faq` or other existing routes are valuable, retain or appropriately integrate them.

Create a complete redirect mapping before changing any URL.

---

# 8. DESIGN SYSTEM

## 8.1 Design direction

Create a premium editorial engineering aesthetic.

The website should feel like a combination of:

- A specialist technical publication.
- An independent research laboratory.
- A professional consulting practice.
- An open-source engineering ecosystem.

Avoid a generic SaaS landing page appearance.

## 8.2 Visual identity

Recommended light-mode colors:

- Primary ink: #102337
- Secondary ink: #475569
- Accent teal: #087F78
- Background: #FFFFFF
- Alternate surface: #F8FAFC
- Border: #E2E8F0

Create accessible dark-mode equivalents.

Use semantic design tokens instead of hardcoded colors throughout components.

## 8.3 Typography

Use a highly readable professional type system.

Requirements:

- Strong editorial headings.
- Comfortable long-form reading.
- Consistent monospace font for code.
- Responsive typography.
- Appropriate line height.
- Optimal article reading width.
- Limited font families and weights.
- Efficient font loading.
- No unnecessary layout shifts.

## 8.4 Layout

- Consistent responsive grid.
- Maximum content widths appropriate to page type.
- Generous but purposeful whitespace.
- Consistent vertical rhythm.
- Clear visual hierarchy.
- Responsive cards.
- Mobile-first navigation.
- Avoid horizontal overflow.
- Avoid excessive empty areas.

## 8.5 Components

Build or consolidate reusable components:

- Header.
- Footer.
- Breadcrumbs.
- Section headers.
- Article cards.
- Research cards.
- Product cards.
- Case study cards.
- Author profile.
- Evidence indicators.
- Technical tables.
- Code blocks.
- Callouts.
- Figures and captions.
- Search.
- Filters.
- Pagination.
- Dialogs.
- Forms.
- Empty states.
- Loading states.
- Error states.
- Accessible charts.
- Responsive media.
- Newsletter subscription.
- Related content.
- Citation components.

Use existing component libraries where appropriate.

Do not replace a reliable component system merely for novelty.

## 8.6 Animation

Use restrained, purposeful motion.

- Respect prefers-reduced-motion.
- Avoid scroll hijacking.
- Avoid heavy background animation.
- Avoid animation that delays content.
- Avoid custom cursors.
- Avoid unnecessary parallax.
- Prefer lightweight transitions.

---

# 9. HOMEPAGE REQUIREMENTS

Rebuild the homepage around authority, products, evidence and consulting.

## Section 1: Header

- Datta Sable brand.
- Clear primary navigation.
- Global search.
- Theme control.
- Primary contact CTA.
- Accessible mobile menu.

Remove global affiliate banners from the primary first-impression area.

## Section 2: Hero

Suggested headline:

Engineering Data. Building Intelligence.

Suggested supporting text:

I build reliable data platforms, business intelligence solutions, open-source engineering tools and automation systems that turn complex information into practical business decisions.

Primary CTA:

Explore My Work

Secondary CTA:

Discuss a Project

Supporting verified professional credentials.

Avoid oversized marketing text that obscures the actual value proposition.

## Section 3: Professional evidence

Present verified evidence only:

- Professional experience.
- Published technical articles.
- Open-source projects.
- Microsoft Fabric Community publications.
- Real project outcomes where permission exists.

Generate dynamic counts from reliable data sources when practical.

Do not hardcode inaccurate counters.

## Section 4: Featured products

Present actual products:

- Fabric Master.
- DataVerity.
- Excel Dashboard Studio.
- Other verified live products.

Each card must include:

- Product name.
- Problem solved.
- Current status.
- Actual screenshot.
- Primary capabilities.
- Technology summary.
- Live website link.
- Repository link where available.
- Documentation link.
- Last verified date.

Clearly identify alpha, beta, stable and archived products.

## Section 5: Featured engineering research

Display original technical experiments and research.

Include:

- Research question.
- Publication date.
- Methodology summary.
- Main finding.
- Evidence availability.
- Link to complete research.

Do not classify ordinary articles as original research without supporting work.

## Section 6: Selected work

Present verified projects with:

- Business problem.
- Engineering approach.
- Technologies.
- Deliverables.
- Results.
- Screenshots.
- Project status.

Clearly distinguish client work, personal projects and demonstrations.

## Section 7: Interactive demonstration

Retain and improve the existing analytics demonstration where useful.

Requirements:

- Accurate simulated calculations.
- Clear sample-data disclosure.
- Keyboard accessibility.
- Mobile usability.
- Efficient loading.
- Chart descriptions.
- Data table alternative.
- Reset functionality.
- No misleading real-client attribution.

Move heavy interactive components below critical content or lazy-load them appropriately.

## Section 8: Technical expertise

Organize expertise into:

- Microsoft Fabric.
- Power BI and DAX.
- Data engineering.
- SQL and Python.
- Excel and Power Query.
- Business automation.
- Full-stack engineering.

Link to relevant services, research and articles.

## Section 9: Community contributions

Present verified external publications and contributions.

Use original source links.

Include publication title, publisher, date and context.

## Section 10: Latest knowledge

Show recent and featured technical articles.

Include topic, publication date, updated date and reading time where accurate.

## Section 11: Consulting services

Explain problems solved rather than only listing technologies.

## Section 12: About the author

Include a genuine professional profile and actual portrait if supplied and authorized.

## Section 13: Newsletter

Present a clear value proposition.

No deceptive subscription defaults.

## Section 14: Final CTA

Provide a professional project inquiry pathway.

## Section 15: Footer

Include:

- Main navigation.
- Product links.
- Knowledge categories.
- GitHub.
- LinkedIn.
- Community profile.
- RSS.
- Contact.
- Privacy.
- Security.
- Accessibility.
- Editorial policy.
- Affiliate disclosure where applicable.

---

# 10. PRODUCT ECOSYSTEM

Create a comprehensive product directory.

Each product detail page must contain:

1. Product overview.
2. Problem statement.
3. Target audience.
4. Main capabilities.
5. Actual screenshots.
6. Architecture overview where available.
7. Privacy and data handling.
8. Current maturity.
9. Known limitations.
10. Release history.
11. Documentation.
12. GitHub repository.
13. Live product link.
14. Related articles.
15. Feedback and issue reporting.
16. Product-specific FAQ.

Do not invent product capabilities.

Do not modify external products.

Where GitHub metadata is displayed:

- Use public information or authorized APIs.
- Cache responses.
- Handle API limits.
- Display freshness timestamps.
- Do not expose access tokens.
- Provide graceful fallback.
- Never fabricate stars, downloads or contributors.

---

# 11. RESEARCH CENTER

Create `/research` as a dedicated original engineering research section.

Supported research types:

- Technical experiments.
- Performance benchmarks.
- Architecture comparisons.
- Engineering investigations.
- Reproducible case studies.
- Data quality evaluations.
- Capacity planning experiments.

Recommended research structure:

1. Abstract.
2. Research question.
3. Context.
4. Environment.
5. Dataset.
6. Methodology.
7. Assumptions.
8. Experiment.
9. Results.
10. Interpretation.
11. Limitations.
12. Reproduction instructions.
13. References.
14. Author.
15. Publication and revision history.

Support:

- Tables.
- Accessible charts.
- Architecture diagrams.
- Code examples.
- Downloadable sample datasets where appropriate.
- GitHub links.
- Citation information.
- Versioned findings.

Do not generate fictional benchmark results.

Unexecuted examples must be labeled illustrative.

Do not claim peer review unless genuine peer review occurred.

---

# 12. KNOWLEDGE CENTER

Create topic-based learning hubs.

Initial topics:

- Microsoft Fabric.
- Power BI.
- DAX.
- SQL.
- Python.
- Excel.
- Power Query.
- Data engineering.
- Data quality.
- Automation.
- Full-stack engineering.

Each topic hub must contain:

- Clear topic introduction.
- Learning prerequisites.
- Beginner resources.
- Intermediate resources.
- Advanced resources.
- Related research.
- Practical examples.
- Relevant tools.
- Related services.
- Curated official references.
- Logical learning sequence.

Do not create thin category pages merely to target keywords.

Only publish indexable hubs with meaningful original content.

Implement related content through genuine topical relationships rather than random tags.

---

# 13. BLOG TRANSFORMATION

Audit every existing article.

Classify articles as:

- Retain.
- Update.
- Expand.
- Consolidate.
- Archive.
- Redirect.
- Remove only after approval where appropriate.

Evaluate:

- Technical correctness.
- Originality.
- Search intent.
- User usefulness.
- Author credibility.
- Source quality.
- Code accuracy.
- Content freshness.
- Duplicate intent.
- Internal linking.
- Accessibility.
- Metadata.
- Image quality.

Do not automatically rewrite all articles.

Preserve valuable original writing and existing search equity.

## Article page requirements

Every technical article should support:

- Descriptive H1.
- Article summary.
- Author information.
- Published date.
- Meaningful updated date.
- Reading time.
- Table of contents.
- Logical heading hierarchy.
- Syntax-highlighted code.
- Copy-code functionality.
- Accessible tables.
- Figures and captions.
- Original sources.
- Technical limitations.
- Related articles.
- Related products.
- Relevant topic hub.
- Feedback or correction mechanism.
- Author disclosure where applicable.

Do not change publication dates to manufacture freshness.

## Editorial policy

Create a public editorial policy covering:

- Research standards.
- Source verification.
- Technical review.
- AI-assisted drafting.
- Corrections.
- Affiliate disclosures.
- Conflicts of interest.
- Simulated data.
- Illustrative examples.
- Publication updates.

Never claim content is entirely human-written if AI assistance was used.

---

# 14. ORIGINAL CONTENT STRATEGY

Prioritize content that provides practical value unavailable from generic summaries.

Recommended editorial pillars:

## Microsoft Fabric

- Capacity sizing.
- FinOps.
- Direct Lake architecture.
- Semantic models.
- Warehouse performance.
- OneLake architecture.
- Workload optimization.
- Capacity Metrics interpretation.
- Migration planning.
- Governance.

## Power BI

- DAX correctness.
- Semantic model design.
- Performance diagnostics.
- Dashboard engineering.
- Data modeling.
- Enterprise reporting.

## Excel and Power Query

- MIS automation.
- Large-file processing.
- Folder consolidation.
- Reconciliation.
- Weighted KPI calculations.
- Operational reporting.

## Data reliability

- Data profiling.
- Schema contracts.
- Data validation.
- Reconciliation.
- Privacy-first analytics.
- Exact versus sampled computation.

## Business applications

- Logistics systems.
- BFSI analytics.
- Workflow automation.
- Enterprise application architecture.
- Practical engineering trade-offs.

Do not publish bulk AI-generated articles.

Prioritize quality over article count.

Every new article must have a distinct purpose, meaningful original contribution and appropriate technical verification.

---

# 15. INTERACTIVE ENGINEERING LAB

Create a lightweight `/labs` section.

Potential experiments:

- Weighted KPI calculation demonstration.
- SQL query examples.
- DAX calculation explanations.
- Power Query transformations.
- Data quality rule examples.
- Dashboard interaction demonstrations.
- Architecture decision visualizations.

Only implement experiments that provide genuine value.

Prefer browser-local execution.

Do not duplicate complete functionality already available in external products.

Where executable code is supported:

- Sandbox execution.
- Restrict resource usage.
- Prevent arbitrary server execution.
- Avoid access to credentials.
- Provide clear error handling.
- Document limitations.

Experiments must include explanation, example input, output and expected behavior.

---

# 16. PORTFOLIO AND CASE STUDIES

Transform portfolio entries into structured case studies.

Each case study must contain:

- Project classification.
- Client name only when authorized.
- Business context.
- Problem.
- Constraints.
- Requirements.
- Engineering approach.
- Architecture.
- Implementation.
- Technology stack.
- Screenshots.
- Testing.
- Results.
- Lessons learned.
- Current status.

Use verified measurable results where available.

Never invent:

- Revenue improvements.
- Cost savings.
- Customer counts.
- Performance improvements.
- Testimonials.
- Client relationships.

If no measured result exists, describe actual delivered functionality instead.

Use anonymization where required.

---

# 17. SERVICES AND CONSULTING

Create dedicated service pages for:

1. Business intelligence and Power BI.
2. Microsoft Fabric consulting.
3. Data engineering.
4. Excel and MIS automation.
5. AI and business automation.
6. Web and business application development.
7. Technical architecture and modernization.

Each service page must include:

- Business problems addressed.
- Suitable customer profiles.
- Expected deliverables.
- Engagement process.
- Technologies.
- Relevant project evidence.
- Relevant articles.
- Limitations.
- FAQ.
- Contact CTA.

Avoid keyword-stuffed location pages.

Do not create fake offices or geographic business addresses.

Clearly communicate remote and global consulting availability.

---

# 18. PROJECT DISCOVERY EXPERIENCE

Improve the existing contact workflow.

Create an accessible, structured project inquiry form.

Suggested fields:

- Name.
- Email.
- Organization.
- Service category.
- Project description.
- Existing technology.
- Expected timeline.
- Budget range, optional.
- Preferred contact method.
- Privacy acknowledgment.

Requirements:

- Server-side validation.
- Client-side feedback.
- Rate limiting.
- Spam protection.
- Accessible labels.
- Clear error messages.
- Duplicate submission protection.
- Secure storage.
- Appropriate retention policy.
- Confirmation message.
- Reliable notification delivery.

Do not request confidential datasets or passwords through public forms.

Avoid unnecessary required fields.

Preserve existing functioning lead-management capabilities.

---

# 19. ABOUT AND PROFESSIONAL AUTHORITY

Create a comprehensive About page.

Include verified:

- Professional background.
- Relevant experience.
- Technical expertise.
- Career timeline.
- Engineering philosophy.
- Open-source work.
- Community contributions.
- Published articles.
- Certifications actually earned.
- Public professional profiles.
- Consulting availability.

Distinguish exam preparation from earned certification.

Provide a downloadable résumé only if a current authorized document is available.

Create a professional author profile shared across articles and research pages.

Ensure the author identity is consistent throughout the website.

---

# 20. PUBLICATIONS AND COMMUNITY

Create `/publications`.

Include:

- Microsoft Fabric Community articles.
- Original research.
- External guest publications.
- Verified presentations.
- Technical contributions.

For each publication:

- Title.
- Publisher.
- Publication date.
- Summary.
- Original link.
- Related topics.

Do not republish copyrighted third-party articles in full without permission.

Prefer original summaries and links.

---

# 21. OPEN-SOURCE CENTER

Create `/open-source`.

Present verified public repositories.

Each repository entry should support:

- Name.
- Description.
- Language.
- License.
- Repository link.
- Documentation.
- Current status.
- Release information.
- Contribution instructions.
- Public metadata where available.

Implement filters for technology and project category.

Avoid misleading claims about popularity.

Display unavailable metrics as unavailable.

---

# 22. GLOBAL SEARCH

Implement fast, accessible site-wide search.

Searchable content:

- Articles.
- Research.
- Products.
- Case studies.
- Services.
- Documentation.
- Resources.

Requirements:

- Search by title and content.
- Topic filtering.
- Content-type filtering.
- Useful ranking.
- Keyboard navigation.
- Search result highlighting.
- Empty state.
- Mobile support.
- Accessible dialog behavior.
- Shareable query URLs where appropriate.

Use a lightweight index for public content where practical.

Never include private CMS records or confidential content in the public search index.

Prevent arbitrary search query pages from generating uncontrolled indexable URLs.

---

# 23. TECHNICAL SEO

Follow current Google Search Central documentation.

Reference:

https://developers.google.com/search/docs

## 23.1 Crawlability

- Ensure important public content is accessible to search crawlers.
- Render meaningful page content in initial HTML.
- Avoid requiring user interaction to discover essential content.
- Verify production robots.txt.
- Prevent staging and private routes from being indexed.
- Avoid accidental noindex directives.
- Return appropriate HTTP status codes.

## 23.2 Canonicalization

- Use one preferred HTTPS hostname.
- Define consistent trailing-slash behavior.
- Generate correct canonical URLs.
- Prevent duplicate URL variants.
- Avoid canonicalizing unrelated pages together.
- Validate pagination behavior.
- Preserve existing indexed URLs where practical.

## 23.3 XML sitemaps

Generate valid XML sitemaps.

Include canonical, indexable URLs only.

Exclude:

- Admin routes.
- Authentication routes.
- Private pages.
- Search query combinations.
- Duplicate URLs.
- Redirected URLs.
- Error pages.
- Noindex pages.

Use meaningful lastmod values based on actual updates.

Split sitemaps when necessary.

## 23.4 Metadata

Every indexable page must have:

- Unique descriptive title.
- Relevant meta description.
- Canonical URL.
- Appropriate robots directives.
- Open Graph metadata.
- Social sharing image.
- Accurate language metadata.

Avoid repetitive titles and keyword stuffing.

## 23.5 Structured data

Implement valid structured data where applicable:

- Person.
- WebSite.
- WebPage.
- Article.
- BlogPosting.
- BreadcrumbList.
- Organization only where genuinely applicable.
- SoftwareApplication for suitable product pages.
- ProfilePage for the author profile.
- VideoObject for eligible actual videos.
- Dataset for genuine published datasets.

Structured data must match visible page content.

Do not add fake ratings, reviews or organization information.

Do not promise rich results.

Do not add irrelevant schema solely to increase markup volume.

## 23.6 Internal linking

Create a coherent internal linking system.

Connect:

- Articles to topic hubs.
- Research to relevant products.
- Products to documentation.
- Services to relevant case studies.
- Case studies to technical articles.
- Author profile to publications.

Detect orphaned important pages.

Use descriptive anchor text.

Avoid excessive repetitive links.

## 23.7 Redirects

Create a version-controlled redirect manifest.

Requirements:

- Preserve valuable legacy URLs.
- Use permanent redirects for permanent migrations.
- Avoid redirect chains.
- Avoid redirect loops.
- Avoid redirecting unrelated content to the homepage.
- Verify redirects automatically.

## 23.8 International SEO

Audit existing multilingual implementation.

Requirements:

- Valid language codes.
- Correct HTML lang attributes.
- Accurate reciprocal hreflang.
- Self-referencing canonicals.
- Correct locale routing.
- Localized metadata.
- High-quality translations.
- Consistent navigation.

Do not index low-quality automated translations.

Do not remove existing language routes without migration analysis.

## 23.9 Search Console

Prepare for:

- Sitemap submission.
- URL inspection.
- Index coverage monitoring.
- Core Web Vitals monitoring.
- Search performance tracking.
- Structured data monitoring.

Do not fabricate Search Console results.

If credentials or access are unavailable, document manual verification steps.

---

# 24. AI SEARCH DISCOVERABILITY

Improve discoverability through accurate, accessible and well-structured content.

Requirements:

- Clear author identity.
- Direct answers to technical questions.
- Original research.
- Source references.
- Descriptive headings.
- Accessible HTML.
- Stable URLs.
- Machine-readable metadata.
- RSS feeds.
- Explicit publication and revision dates.
- Accurate technical definitions.

An optional llms.txt file may be provided if useful.

Do not claim llms.txt guarantees AI citations or search rankings.

Do not create hidden content, prompt injections or manipulative instructions targeting AI crawlers.

Respect crawler access decisions and content rights.

---

# 25. CONTENT MANAGEMENT SYSTEM

Preserve and improve the existing CMS.

Audit current content models before introducing schema changes.

Recommended content entities:

- Article.
- Topic.
- Research.
- Product.
- Case study.
- Publication.
- Service.
- Author.
- Resource.
- Newsletter issue.
- Redirect.
- Media asset.
- Site settings.
- Inquiry.

Recommended content fields:

- Stable ID.
- Slug.
- Title.
- Summary.
- Body.
- Content type.
- Status.
- Author.
- Published date.
- Updated date.
- Review date.
- Topic relationships.
- References.
- SEO metadata.
- Canonical override where justified.
- Featured image.
- Alt text.
- Language.
- Disclosure.
- Revision history.

Implement:

- Drafts.
- Preview.
- Publishing workflow.
- Validation.
- Safe content rendering.
- Revision tracking.
- Media management.
- Scheduled publication only if supported reliably.
- Role-based permissions.
- Backup and restoration.

Use migrations for schema changes.

Do not destroy existing CMS data.

---

# 26. PERFORMANCE ENGINEERING

Target excellent real-world performance.

Core Web Vitals targets at the 75th percentile:

- LCP: 2.5 seconds or less.
- INP: 200 milliseconds or less.
- CLS: 0.1 or less.

Laboratory targets:

- Lighthouse Performance: 95+ where feasible.
- Lighthouse Accessibility: 95+.
- Lighthouse Best Practices: 95+.
- Lighthouse SEO: 100 where applicable.

These are targets, not evidence of actual production results.

Implementation requirements:

- Optimize images.
- Use appropriate responsive image sizes.
- Use modern image formats.
- Optimize font loading.
- Reduce unnecessary client components.
- Prefer server rendering where suitable.
- Split heavy interactive modules.
- Remove unused dependencies.
- Optimize JavaScript bundles.
- Cache appropriate public content.
- Avoid unnecessary network requests.
- Avoid blocking third-party scripts.
- Minimize hydration work.
- Prevent layout shifts.
- Optimize critical rendering.
- Lazy-load noncritical content.

Establish route-specific performance budgets.

Measure homepage, article, product, research and service routes separately.

Do not disable legitimate functionality solely to achieve artificial Lighthouse scores.

---

# 27. ACCESSIBILITY

Target WCAG 2.2 AA.

Requirements:

- Semantic HTML.
- Correct heading hierarchy.
- Keyboard navigation.
- Visible focus states.
- Skip links.
- Accessible dialogs.
- Proper form labels.
- Accessible error messages.
- Meaningful alternative text.
- Sufficient color contrast.
- Reduced-motion support.
- Accessible navigation.
- Accessible tables.
- Accessible charts and text alternatives.
- Responsive text.
- Zoom support.
- Appropriate touch targets.
- Screen reader compatibility.
- No keyboard traps.

Run automated accessibility checks and manual verification.

Automated tools alone cannot establish full compliance.

Document unresolved issues honestly.

---

# 28. SECURITY

Conduct a complete security review.

Requirements:

- Secure authentication.
- Authorization on every protected server operation.
- Input validation.
- Output encoding.
- XSS prevention.
- CSRF protection where applicable.
- Secure cookies.
- Session management.
- Rate limiting.
- Dependency vulnerability review.
- Secret management.
- Secure file uploads.
- Content sanitization.
- Appropriate security headers.
- Content Security Policy.
- HTTPS enforcement.
- Safe redirect handling.
- Protection against injection attacks.
- Protection against server-side request forgery where applicable.
- Administrative audit logging.
- Database backup procedures.

Do not expose environment variables or secrets.

Do not place private information in client bundles.

Do not force dependency upgrades without compatibility verification.

Resolve or explicitly document security findings.

---

# 29. PRIVACY AND TRUST CENTER

Create a transparent `/trust` section.

Include:

- Privacy policy.
- Security policy.
- Accessibility statement.
- Editorial policy.
- Affiliate disclosure.
- Data handling.
- Cookie information.
- Contact for security reports.
- Correction policy.
- Product status links where available.

Explain:

- What data is collected.
- Why it is collected.
- Where it is processed.
- How long it is retained.
- Relevant third-party services.
- User choices.

Implement consent where legally required.

Do not claim legal compliance or security certifications without evidence and appropriate review.

Do not collect sensitive personal information unnecessarily.

---

# 30. NEWSLETTER

Improve the existing newsletter functionality.

Requirements:

- Clear subscription purpose.
- Consent.
- Reliable email validation.
- Confirmation workflow where appropriate.
- Unsubscribe.
- Subscription management.
- Privacy disclosure.
- Accessible forms.
- Spam protection.
- Error handling.
- Newsletter archive if actual issues exist.

Do not add users without permission.

Do not fabricate subscriber counts.

---

# 31. ANALYTICS AND MEASUREMENT

Implement privacy-conscious analytics using the existing approved provider where practical.

Track meaningful events:

- Product link clicks.
- GitHub link clicks.
- Article engagement.
- Research downloads.
- Search usage.
- Contact form completion.
- Newsletter subscription.
- Service inquiries.
- Dashboard interactions.

Do not capture:

- Passwords.
- Confidential project descriptions.
- Raw form contents unnecessarily.
- Uploaded business datasets.
- Sensitive personal information.

Create documented event names and parameters.

Monitor:

- Organic clicks.
- Organic impressions.
- Non-branded search visibility.
- Indexed pages.
- Returning visitors.
- Qualified inquiries.
- Product referrals.
- Newsletter conversions.
- User task completion.

Use real data only.

---

# 32. SEO CONTENT CLUSTERS

Establish focused keyword and topic clusters.

## Cluster A: Microsoft Fabric consulting

- Microsoft Fabric consultant.
- Fabric architecture consulting.
- Fabric capacity planning.
- Fabric performance optimization.
- Fabric migration consulting.

## Cluster B: Power BI engineering

- Power BI consultant.
- Power BI semantic model optimization.
- DAX performance.
- Enterprise Power BI reporting.
- Power BI dashboard development.

## Cluster C: Data engineering

- SQL data engineering.
- Data pipeline development.
- Data warehouse consulting.
- Data integration.
- Data reliability.

## Cluster D: Excel and MIS

- Excel automation.
- Power Query automation.
- MIS reporting automation.
- Operational dashboard development.

## Cluster E: Business automation

- Business workflow automation.
- Custom business applications.
- API integration.
- Reporting automation.

Validate keyword opportunities using available real search data.

Do not fabricate search volume or keyword difficulty.

Avoid doorway pages, keyword stuffing and mass-generated content.

Create a search-intent map to prevent unnecessary competition between pages.

---

# 33. CONTENT AUTHORITY AND BACKLINK STRATEGY

Implement website features that support legitimate organic authority growth.

- Original research pages.
- Reproducible benchmarks.
- Useful free tools.
- Technical reference pages.
- Downloadable examples.
- Accurate citations.
- Shareable technical diagrams.
- Stable deep links.
- RSS.
- Research citation information.
- Public GitHub resources.

Prepare an external promotion strategy based on:

- Genuine community contributions.
- Technical collaborations.
- Conference participation.
- Original research.
- Useful open-source projects.
- Professional networking.

Do not purchase manipulative backlinks.

Do not automate spam comments or outreach.

Do not fabricate editorial endorsements.

---

# 34. ERROR HANDLING

Implement professional:

- 404 pages.
- Server error pages.
- Loading states.
- Empty states.
- Form error states.
- Search no-result states.
- External service fallback states.

Return correct HTTP status codes.

Do not redirect all errors to the homepage.

Provide useful recovery actions.

---

# 35. TESTING STRATEGY

Create meaningful automated tests.

## Unit tests

Cover:

- Utility functions.
- Metadata generation.
- URL generation.
- Redirect mapping.
- Content validation.
- Form validation.
- Analytics calculations.
- Search indexing.
- Access-control helpers.

## Integration tests

Cover:

- CMS publishing.
- Database operations.
- Contact submissions.
- Newsletter workflow.
- Authentication.
- Authorization.
- Content retrieval.
- Sitemap generation.
- Search indexing.

## End-to-end tests

Cover:

- Homepage navigation.
- Mobile menu.
- Product discovery.
- Article discovery.
- Research discovery.
- Global search.
- Contact submission.
- Newsletter subscription.
- Theme switching.
- Language switching.
- Administrative authentication.
- CMS publishing.
- Legacy redirects.
- Error handling.

Use controlled test data.

Never submit automated test inquiries to real customers or production email recipients.

## Additional tests

- Accessibility.
- Visual regression.
- Performance.
- Security.
- Broken links.
- Structured data.
- Internationalization.
- Cross-browser behavior.

Test Chromium, Firefox and WebKit where supported.

---

# 36. DEVOPS AND DEPLOYMENT

Preserve the existing deployment environment unless a justified migration is approved.

Inspect:

- Build pipeline.
- Environment variables.
- DNS.
- CDN.
- Caching.
- Deployment configuration.
- Database connections.
- Production secrets.
- Monitoring.
- Rollback procedures.

Implement:

- Pull request checks.
- Type checking.
- Linting.
- Automated tests.
- Production build verification.
- Dependency scanning.
- Preview deployments where available.
- Release documentation.

Do not deploy incomplete changes.

Do not change DNS, billing, hosting accounts or production secrets without approval.

Do not push destructive database migrations directly to production.

---

# 37. REQUIRED DOCUMENTATION

Create or update:

```text
docs/
├── audits/
│   ├── BASELINE-AUDIT.md
│   ├── COMPETITIVE-BENCHMARK.md
│   ├── ROUTE-INVENTORY.md
│   ├── CONTENT-INVENTORY.md
│   ├── TECHNICAL-DEBT.md
│   ├── SEO-AUDIT.md
│   ├── SECURITY-AUDIT.md
│   ├── ACCESSIBILITY-AUDIT.md
│   └── PERFORMANCE-AUDIT.md
├── architecture/
│   ├── SYSTEM-ARCHITECTURE.md
│   ├── INFORMATION-ARCHITECTURE.md
│   ├── CONTENT-MODEL.md
│   └── DESIGN-SYSTEM.md
├── seo/
│   ├── KEYWORD-STRATEGY.md
│   ├── TOPICAL-AUTHORITY-MAP.md
│   ├── REDIRECT-MANIFEST.md
│   └── INDEXING-STRATEGY.md
├── testing/
│   ├── TEST-STRATEGY.md
│   ├── TEST-RESULTS.md
│   └── RELEASE-QUALITY-GATES.md
├── MISSION-95-PRD.md
├── IMPLEMENTATION-ROADMAP.md
├── REQUIREMENTS-TRACEABILITY-MATRIX.md
├── TASK-COMPLETION-TRACKER.md
├── RELEASE-READINESS-REPORT.md
└── POST-LAUNCH-MONITORING.md
```

Also update relevant existing repository documentation.

Avoid creating redundant files where equivalent documentation already exists.

---

# 38. IMPLEMENTATION PHASES

## Phase 0: Discovery and baseline

- Repository audit.
- Competitive analysis.
- Content inventory.
- Route inventory.
- Existing functionality verification.
- Baseline screenshots.
- Risk assessment.
- Implementation plan.

## Phase 1: Critical foundation

- Security corrections.
- Broken functionality.
- Data integrity.
- Routing.
- SEO infrastructure.
- Build stability.
- Dependency review.

## Phase 2: Brand and design system

- Brand positioning.
- Typography.
- Design tokens.
- Header.
- Footer.
- Navigation.
- Responsive layout.
- Shared components.

## Phase 3: Homepage and core pages

- Homepage.
- About.
- Services.
- Portfolio.
- Product directory.
- Contact.

## Phase 4: Technical authority

- Research center.
- Knowledge hubs.
- Publications.
- Open-source center.
- Article template.
- Content improvements.
- Global search.

## Phase 5: Trust and conversion

- Trust center.
- Editorial policy.
- Project discovery.
- Newsletter.
- Analytics.
- Accessibility.

## Phase 6: Verification

- Unit tests.
- Integration tests.
- End-to-end tests.
- Accessibility review.
- Performance review.
- SEO review.
- Security review.
- Redirect verification.
- Content review.

## Phase 7: Release preparation

- Production build.
- Migration review.
- Rollback plan.
- Release notes.
- Deployment checklist.
- Final evidence report.

Complete each phase with documented acceptance criteria.

Do not stop after producing an audit or redesign mockup.

Proceed with safe implementation within the authorized repository.

---

# 39. PRIORITY DEFINITIONS

## P0 — Critical

- Security vulnerabilities.
- Data loss risks.
- Broken production functionality.
- Incorrect authentication or authorization.
- Indexing failures.
- Incorrect redirects.
- Build failures.
- Misleading claims.

## P1 — High

- Homepage transformation.
- Brand positioning.
- Content architecture.
- Technical SEO.
- Performance.
- Accessibility.
- Product presentation.
- Research center.
- Consulting conversion.

## P2 — Medium

- Advanced search.
- Additional knowledge hubs.
- Interactive experiments.
- Enhanced CMS workflows.
- Advanced analytics.
- Additional integrations.

## P3 — Optional

- Decorative animations.
- Experimental visual effects.
- Nonessential personalization.
- Cosmetic enhancements without measurable value.

Never prioritize P3 work above unresolved P0 issues.

---

# 40. QUALITY SCORECARD

Use the following weighted internal quality methodology.

| Category | Weight |
|---|---:|
| Brand and positioning | 8 |
| UI/UX and responsive design | 10 |
| Information architecture | 8 |
| Technical content quality | 12 |
| Original research and authority | 12 |
| Technical SEO | 12 |
| Performance | 10 |
| Accessibility | 8 |
| Security and privacy | 8 |
| Conversion experience | 5 |
| Maintainability and testing | 7 |
| Total | 100 |

For each category:

1. Define measurable criteria.
2. Record baseline.
3. Record target.
4. Execute verification.
5. Attach evidence.
6. Identify limitations.
7. Calculate the actual achieved score.

Do not assign 95+ automatically.

Do not award points for unverified work.

Separate implementation readiness from external reputation and market adoption.

---

# 41. MANDATORY ACCEPTANCE CRITERIA

Before declaring implementation complete:

- Production build passes.
- Type checking passes.
- Linting passes.
- Critical automated workflows pass.
- No unresolved critical security findings.
- No unresolved high-risk production vulnerabilities without documented approval.
- No broken critical navigation.
- No accidental loss of existing content.
- No unintended indexing changes.
- Legacy redirects verified.
- Canonical URLs verified.
- XML sitemap validated.
- Structured data validated.
- Forms function correctly.
- Private routes remain protected.
- Mobile navigation functions correctly.
- Accessibility issues are documented and addressed according to severity.
- Performance measurements are recorded.
- Existing CMS functionality remains operational.
- Content claims are supported.
- No fake testimonials or statistics.
- No placeholder production content.
- No unnecessary production secrets exposed.
- Release and rollback procedures documented.

---

# 42. POST-LAUNCH GROWTH STRATEGY

Prepare a measurable 12-month strategy.

Track:

- Organic impressions.
- Organic clicks.
- Non-branded keyword visibility.
- Search position for defined keyword groups.
- Qualified consulting inquiries.
- Product referral traffic.
- Research engagement.
- Returning visitors.
- Newsletter subscriptions.
- Relevant backlinks.
- External citations.
- Independent reviews.

Use baseline-relative improvement targets after real data is available.

Suggested content cadence:

- One or two original research publications monthly.
- Two to four substantial technical articles monthly.
- Regular updates to important existing articles.
- Genuine case studies when available.
- Product announcements when meaningful.

Do not prioritize publishing volume over quality.

Do not promise number-one rankings.

---

# 43. REQUIREMENTS TRACEABILITY

Assign unique requirement identifiers.

Examples:

- DS-BRAND-001
- DS-UI-001
- DS-SEO-001
- DS-CONTENT-001
- DS-RESEARCH-001
- DS-PERF-001
- DS-SEC-001
- DS-A11Y-001
- DS-CMS-001
- DS-QA-001

Each requirement must include:

- Requirement ID.
- Description.
- Priority.
- Implementation status.
- Acceptance criteria.
- Related files.
- Test evidence.
- Verification status.
- Known limitations.

Allowed statuses:

- Not Started.
- In Progress.
- Implemented but Unverified.
- Partially Verified.
- Verified Complete.
- Deferred.
- Not Applicable.
- Blocked.

Do not mark a requirement complete based solely on code existence.

---

# 44. FINAL REPORTING

At completion provide:

1. Executive summary.
2. Baseline assessment.
3. Competitive gap analysis.
4. Architecture changes.
5. Design changes.
6. Content changes.
7. SEO improvements.
8. Security improvements.
9. Accessibility improvements.
10. Performance improvements.
11. Test results.
12. Files changed.
13. Database migrations.
14. Redirect changes.
15. Remaining risks.
16. Deferred requirements.
17. Before-and-after screenshots.
18. Actual weighted quality score.
19. Deployment readiness.
20. Rollback instructions.
21. Recommended post-launch actions.

Every claim must be supported by actual evidence.

Do not fabricate metrics or describe unexecuted tests as passed.

---

# 45. NON-NEGOTIABLE EXECUTION RULES

- Inspect before changing.
- Preserve existing legitimate functionality.
- Protect user data.
- Protect SEO equity.
- Avoid unnecessary rewrites.
- Use incremental implementation.
- Do not modify external projects.
- Do not invent professional achievements.
- Do not fabricate research.
- Do not fabricate customer evidence.
- Do not create manipulative SEO content.
- Do not hide unresolved problems.
- Do not artificially inflate the quality score.
- Do not expose secrets.
- Do not perform unauthorized production operations.
- Document important architectural decisions.
- Verify every critical workflow.
- Prefer maintainability over complexity.
- Prefer real usefulness over decorative features.
- Prefer original technical knowledge over content volume.

---

# 46. FINAL EXECUTION COMMAND

Begin by inspecting the complete dattasable.com repository.

Read all existing project instructions, architecture documentation, package configuration, CMS models, deployment configuration and existing tests.

Establish the baseline and create the implementation roadmap.

Then execute the authorized transformation incrementally, beginning with critical correctness, security, SEO preservation and architecture issues.

Continue through the design system, homepage, products, research, knowledge, services, content, accessibility, performance and verification phases.

Where requirements conflict with existing architecture, select the safest maintainable approach and document the decision.

Where required credentials, evidence, external access or professional verification are unavailable, record the blocker and continue with other independent tasks.

Do not stop at recommendations.

Implement, test, verify and document.

The final objective is to establish dattasable.com as a distinctive, trustworthy, globally competitive independent engineering platform capable of earning long-term industry recognition through genuine technical excellence.

END OF PRODUCT REQUIREMENTS DOCUMENT.