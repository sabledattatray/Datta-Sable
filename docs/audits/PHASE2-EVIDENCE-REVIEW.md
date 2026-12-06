# Evidence and disclosure review — 6 December 2026

## Products

Fabric Master public homepage text identifies v5.0 and its GitHub repository identifies an MIT license. The source registry records checked dates and separates publisher claims from observed behavior. Excel homepage text exposes CSV/XLSX imports, templates and export controls; the UI text does not independently establish every workflow or privacy guarantee. DataVerity could not be verified. External browser requests returned 403 and those captures are kept only in ignored audit output, never presented as working product screenshots.

Homepage product screenshots are historical portfolio assets from 29 October 2026. Current public text was checked on 6 December. A screenshot is not evidence of current release maturity. License/version fields remain unknown where not verified. See lib/product-evidence.ts and app/products/engineering/page.tsx.

## Research and professional claims

The weighted KPI arithmetic is reproducible. The two additional studies execute PostgreSQL against synthetic fixtures: a non-random first-100 sample misses the one invalid record in 1,000 rows; a line join duplicates order revenue (250 instead of 150). These are correctness counterexamples, not production benchmark or client outcome claims. Raw results are downloadable at /research/fixtures/verified-experiments.json.

The community publication URL resolves to the expected title, but a text fetch did not independently expose byline/date. Experience, credentials and client outcomes remain owner-provided unless their exact supporting source was independently checked. No external adoption, backlinks, search ranking or global authority score is invented.

## Content management and multilingual scope

The existing CMS continues to own published articles and commerce. Executable research and curated learning paths remain repository-backed so fixture/code reviews accompany content changes. This hybrid decision avoids an unnecessary production schema migration. It does not provide CMS research authoring.

The current interface is English with html lang=en. No language switcher or translated locale routes were found. Hreflang translations are not invented. Unicode normalization is covered in search tests; that is not multilingual UI certification.

## Privacy and security

Removed unsupported blanket GDPR/CCPA compliance and PCI-DSS assertions and an inaccurate Stripe integration claim from the privacy page. The source uses Razorpay checkout and order/entitlement records. Consent controls gate optional analytics, while operational cookies support the account. Requests for access/deletion require operator review; universal automatic retention or self-service erasure is not claimed.

Contact storage, newsletter subscription/unsubscribe and authorization require real isolated HTTP/database verification. Email confirmation, delivery, payment reconciliation, media storage and campaign sending are not established by mocked UI tests. The staging script explicitly records these limits. No production writes or external messages were sent. Dependency audit reported no known production vulnerabilities at its run time; this is not a penetration test.

## Sources

- https://fabric.dattasable.com/
- https://github.com/sabledattatray/fabric-master
- https://fabric.dattasable.com/docs
- https://excel.dattasable.com/
- https://community.fabric.microsoft.com/blog/fiq_comm_blog/from-power-bi-semantic-models-to-ai-agents-enterprise-intelligence-with-fabric-i/5452509

The source registry, content-quality audit and final test report distinguish observed evidence, publisher assertions, historical assets and unverified items.

A later authenticated-environment, read-only production baseline on 6 December returned HTTP 200 and the expected homepage titles for Fabric, Excel and DataVerity. This establishes reachability/title matching, not independent verification of every product workflow, privacy claim or maturity level.
