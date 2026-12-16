// Narrow corrections to legacy assertions; no new measurements or CMS writes.
const replacements: [string, string][] = [
  ['Fraud Sentinel: Complete Enterprise Guide to 10M-Record Detection 2026', 'Fraud Sentinel: Architecture Planning for High-Volume Detection'],
  ['10M-Row AI-BI Agent Guide: Architecting Sub-Second DuckDB Systems (2026)', 'AI-BI Agent Guide: Planning a DuckDB Analytical Architecture'],
  ['10M-Row AI-BI Agent Guide: Architecting Sub-Second DuckDB Systems', 'AI-BI Agent Guide: Planning a DuckDB Analytical Architecture'],
  ['Architecting a 10M-Record Fraud Detection System', 'Planning a High-Volume Fraud Detection System'],
  ['Learn how to engineer a production 10M-Row AI-BI Agent using embedded DuckDB, Python state machines, and Parquet pushdown for sub-second analytics.', 'Plan an analytical AI agent using DuckDB, Python and Parquet, with explicit validation of query correctness, access control and workload-dependent latency.'],
  ['Achieve Feature Engineering Mastery in 2026 with leakage-safe scikit-learn pipelines, DuckDB feature aggregations, and zero-skew online feature stores.', 'Design feature pipelines with scikit-learn, DuckDB and online stores; validate leakage boundaries and training/serving consistency.'],
  ['Master SQL Deadlock Prevention in 2026: eliminate Error 1205 rollbacks with RCSI, consistent lock ordering, covering indexes, and Extended Events XML graphs.', 'Investigate SQL Server deadlocks with Extended Events, transaction design, indexes and bounded retries; distinguish mitigation from guaranteed prevention.'],
  ['Build a sub-second Fraud Sentinel for 10M+ BFSI transactions in 2026 using Kafka, ClickHouse MergeTree, DuckDB vectorized scans, and velocity SQL rules.', 'Plan a high-volume fraud-detection architecture using Kafka, ClickHouse and DuckDB, with explicit workload and latency validation requirements.'],
  ['AI Governance BI: Complete Enterprise Guide to Zero-Leakage LLM Analytics', 'AI Governance BI: Enterprise Guide to Data-Access Boundaries'],
  ['Our Fraud Sentinel pipeline processes 10M+ transaction events using Kafka partitioning, ClickHouse MergeTree, and DuckDB.', 'Illustrative architecture using Kafka, ClickHouse and DuckDB. Ten million records is a capacity-planning target, not a measured deployment result.'],
  ['process ten million rows in milliseconds', 'execute analytical queries with performance dependent on the workload, storage and available memory'],
  ['teams guarantee byte-identical transforms from training to production', 'teams can test training/serving consistency against known-answer fixtures and explicitly versioned dependencies'],
  ['guarantees that fit() executes exclusively on training splits while transform() applies frozen statistics to validation and live inference payloads', 'helps separate fitting from transformation when the pipeline is fitted only on training data; callers must still enforce split boundaries and validate each transformer'],
  ['the same feature definition populates an in-memory Redis or DynamoDB online store with sub-10ms p99 retrieval latency, guaranteeing consistent feature semantics across our 10M-record fraud detection architecture', 'the same feature definition can populate an online store. Measure retrieval latency and verify training/serving consistency independently; this guide does not establish a ten-million-record deployment or a p99 latency result'],
  ['guaranteeing exact read-your-latest-write consistency for fraud analysts', 'selecting the highest visible version per group; concurrent writes, duplicate versions and replica visibility still require explicit consistency checks'],
  ['checking XACT_STATE() <> 0 guarantees clean transaction rollback before retrying Error 1205', 'checking XACT_STATE() <> 0 allows rollback of an active transaction before a bounded retry; the retry must also handle errors and preserve operation idempotency'],
  ['Sorting rows via ORDER BY account_id ASC FOR UPDATE guarantees that two concurrent transfers between the same pair of accounts always acquire locks in identical sequence, making circular SQL Deadlock Prevention mathematically guaranteed.', 'A consistent lock acquisition order can reduce deadlock risk, but ORDER BY alone is not a universal guarantee across engines, query plans and concurrent transactions. PostgreSQL FOR UPDATE syntax and SQL Server locking hints are different. Test the actual engine and retain bounded deadlock retries.'],
];
export function correctLegacyClaims<T extends { slug: string; content?: string | null }>(post: T): T {
  let result = { ...post } as T & { title?: string; excerpt?: string; blocks?: unknown };
  for (const key of ['title', 'excerpt', 'content'] as const) {
    let value = result[key];
    if (typeof value !== 'string') continue;
    for (const [before, after] of replacements) value = value.split(before).join(after);
    result = { ...result, [key]: value };
  }
  if (post.slug === 'engineering-10m-row-ai-bi-agent' && result.content) {
    result.content = result.content.replace(/<p\b[^>]*>[\s\S]*?<\/p>/gi, paragraph => {
      if (paragraph.includes('intercepts 38%')) return '<p>A semantic cache may reduce repeated work, but measure cache hit rate and end-to-end latency on representative requests. Include tenant authorization, data freshness and invalidation in the cache key and policy. No cache-hit percentage or response-time result is established here.</p>';
      if (paragraph.includes('99.8% execution accuracy')) return '<p>Validate generated SQL against an allowlisted schema and read-only database permissions. Syntax validation and bounded retries do not establish semantic correctness or an accuracy percentage. Evaluate known-answer queries, authorization failures and resource limits separately.</p>';
      if (paragraph.includes('benchmark table below contrasts')) return '<p>The following table is an illustrative planning budget, not an executed PostgreSQL-versus-DuckDB benchmark. Validate every stage and total latency using a recorded dataset, hardware profile, engine version, cache state and concurrent workload.</p>';
      return paragraph;
    });
    if (result.content.includes('10M-Row AI-BI Agent') && !result.content.includes('data-editorial-scope="capacity-planning"')) {
      result.content = '<p data-editorial-scope="capacity-planning"><strong>Scope:</strong> This is an architectural planning guide. Ten million rows and the latency budgets below are illustrative targets, not recorded benchmark results. No measured deployment, cache-hit rate or execution-accuracy result is established here.</p>' + result.content;
    }
  }
  if (post.slug === 'architecting-10m-record-fraud-sentinel' && result.content) {
    result.content = result.content.replace('100k–1M rows/sec', 'Measure bulk-ingestion throughput').replace('5–40 ms (Materialized Views)', 'Measure materialized-view query latency').replace('120–250 ms (Vectorized SIMD)', 'Measure vectorized-query latency').replace('Seconds to minutes (row scans)', 'Measure the selected PostgreSQL plan');
    if (result.content.includes('10M-record ingestion') && !result.content.includes('data-editorial-scope="capacity-planning"')) {
      result.content = '<p data-editorial-scope="capacity-planning"><strong>Scope:</strong> Ten million records is a capacity-planning scenario. This guide does not report an executed ten-million-row deployment or establish a sub-second service guarantee.</p>' + result.content;
    }
  }
  const scopedParagraphs: Record<string, [string, string][]> = {
    'nextjs-vercel-cloudflare-free-stack': [
      ['provides enterprise reliability at zero infrastructure cost', 'Vercel and Cloudflare can be evaluated together, but a free plan is not a guarantee of production suitability, unlimited capacity or a particular availability level.'],
      ['zero monthly hosting fees', 'Check plan eligibility, limits and commercial-use terms before choosing this architecture. Vercel Hobby is intended for personal, non-commercial use. This guide does not establish zero-cost enterprise hosting, a service-level agreement or global latency results. See <a href="https://vercel.com/docs/plans/hobby">Vercel’s current Hobby plan documentation</a>.'],
      ['absorbs 85% to 95%', 'Measure the cache-hit ratio for your actual workload. Placing a proxy in front of an origin does not establish a fixed request reduction, eliminate compute limits or guarantee that provider limits cannot be reached.'],
      ['secure encrypted tunnel', 'A proxied request normally has separate client-to-proxy and proxy-to-origin connections. Configure supported TLS verification for the origin. This is not automatically a private tunnel or mutual client-certificate authentication.'],
      ['set your nameservers to Cloudflare', 'Use the DNS records and domain-validation steps shown for the actual Vercel project and current Cloudflare configuration. Proxying can change request headers, caching and certificate validation; test these in staging rather than treating one hard-coded CNAME as universal.'],
      ["Vercel's free tier limits optimized images to 1,000", 'Image delivery and transformation quotas depend on the current plan and billing model. Check the provider documentation rather than relying on a fixed image count. Compare responsive static assets with on-demand transformations using the actual pages and usage estimate.'],
      ['cache static assets, next/image outputs, and public JSON endpoints', 'Cache only responses whose public cacheability has been established. Do not apply Cache Everything or public immutable caching to authenticated HTML, personalized JSON, authorization responses or cookie-dependent routes. Test cache keys and invalidation with two separate identities before enabling any shared cache rule.'],
      ['guarantees high availability and zero operational costs', 'TLS and firewall controls address particular risks; they do not guarantee uptime, eliminate abuse or establish zero operational cost. Monitor both proxy and origin behavior, including any supported direct-origin access controls.'],
      ['mutual cryptographic validation', 'Use supported origin certificate validation. Full (Strict) validates the origin certificate; mutual TLS requires separate explicit client-certificate support and configuration.'],
      ['millions of concurrent global requests', 'Capacity depends on provider limits, workload, cacheability and downstream services. Measure a representative request distribution and failure case before making a scale or cost commitment.'],
      ['without financial risk', 'For a production decision, record plan eligibility, usage limits, operating costs and a rollback path. A convenient deployment workflow does not remove financial or availability risk.'],
      ['guarantees zero-cost operation', 'Evaluate this option against current plan terms, supported proxy behavior and measured workload results rather than a zero-cost or security guarantee.'],
      ['completely free of charge', 'Keep a documented cost estimate and monitor actual usage. Choose a plan and deployment design appropriate to commercial use, data handling and recovery requirements.'],
    ],
    'live-performance-benchmarking-2025': [
      ['is an empirical study evaluating', 'This is a proposed benchmarking workflow. The repository does not contain the original run logs, dataset, hardware configuration or measurements needed to reproduce the historical results stated in this article. Treat the table values as illustrative, not observed platform rankings.'],
      ['executed 50,000 automated queries', 'A reproducible experiment should specify the query corpus, dataset and schema versions, hardware, region, concurrency, cache state and engine configuration. No 50,000-query or ten-million-row execution is attested by this guide.'],
      ['Telemetry was recorded via automated', 'Record browser and database measurements separately. Identify which collector or engine produced each value, preserve raw output and define whether a number is an individual observation, median or percentile. The table below contains illustrative values only.'],
      ['A critical revelation in the', 'Separate backend execution time from end-to-end rendering time. A query finishing quickly does not establish when the user can see or interact with its result. Correlate traces without treating a database timing as a browser performance metric.'],
      ['cut overall executive render latency by 64%', 'Compare visual complexity with a controlled before-and-after test. This article does not establish a measured percentage improvement from reducing chart density.'],
      ['Direct Lake mode demonstrated the highest efficiency', 'Direct Lake, Import, serverless SQL and PostgreSQL have different query paths and operating conditions. Compare them only with a stated workload, correctness check, freshness requirement and cost model; this guide does not establish a universal winner.'],
      ['Under synthetic loads scaling from 10 to 500', 'Concurrency tests should record queueing, errors, timeouts and completed work as well as successful response latency. No particular 10-to-500-thread test or no-dropped-connection outcome is evidenced here.'],
      ['reducing initial connection latency by up to 65%', 'HTTP/3 behavior depends on connection reuse, network conditions and server support. QUIC reduces particular transport-level head-of-line blocking effects, but does not remove application blocking or guarantee zero-round-trip establishment for every connection. Measure the actual deployment.'],
      ['sub-100ms Time to First Byte (TTFB) to global visitors', 'No transport protocol guarantees sub-100ms responses worldwide. Network distance, cache misses, origin work and the client connection still affect latency.'],
      ['guarantees world-class digital delivery', 'Use the recorded evidence to prioritize a specific regression or bottleneck; neither a test framework nor an unverified benchmark guarantees a particular user experience.'],
      ['maintain sub-second response times under peak production concurrency', 'Measure end-to-end response percentiles and error rates under a representative workload. Architecture patterns and monitoring do not by themselves establish sub-second performance at peak concurrency.'],
    ],
    'how-to-improve-website-performance-100-gtmetrix': [
      ['A flawless audit grade proves', 'A GTmetrix result is a laboratory observation under specified test conditions. A score of 100 does not prove instantaneous feedback, zero layout shifts for every visitor or good field interactivity. No original report establishing a 100/100 result or sub-600ms LCP is attached to this guide.'],
      ['LCP under 800ms', 'GTmetrix scoring depends on its current methodology and test configuration, not a universal rule of LCP below 800ms, TBT below 50ms and CLS exactly zero. Distinguish the GTmetrix grade, Performance score and Structure score. Consult <a href="https://gtmetrix.com/blog/everything-you-need-to-know-about-the-new-gtmetrix-report-powered-by-lighthouse/">the report methodology</a>.'],
      ['14% to 20% size reduction', 'Compare compressed sizes for the actual assets and encoding settings. Brotli is not guaranteed to save a fixed percentage, and an expensive compression setting may belong in a build step rather than on every dynamic response. Next.js compress configuration alone does not establish that a proxy serves Brotli.'],
      ['guaranteeing subsequent page navigations resolve instantly', 'Immutable caching is appropriate for content-addressed static assets. It does not guarantee instantaneous navigation or authorize shared caching of personalized responses. Verify actual response headers and cache behavior.'],
      ['securing sub-300ms First Contentful Paint', 'Inlining a carefully measured critical subset can reduce a rendering dependency, but does not guarantee a particular FCP. Check stylesheet coverage, CSP behavior, cache reuse and total HTML size before making that change.'],
      ['First Contentful Paint (FCP) in under 0.4 seconds', 'Choose script loading based on dependency and execution requirements. defer and async have different ordering behavior, and neither guarantees an FCP threshold. Keep required functionality and consent behavior intact while measuring a production build.'],
      ['achieving 50% to 70% smaller file sizes', 'Compare responsive AVIF, WebP and existing image variants at acceptable visual quality. Savings vary by image content and encoder settings; no fixed percentage is established here.'],
      ['compress files up to 70% smaller', 'Test appropriate modern formats and responsive dimensions for the actual image. Format selection alone does not establish a fixed size saving or a latency target.'],
      ['guarantee zero layout shifts when custom typefaces load', 'Measure fallback and loaded-font metrics for the actual typeface and text. Metric overrides can reduce shifts, but arbitrary percentages in an example are not a universal prescription or a zero-shift guarantee.'],
      ['Time to First Byte (TTFB) below 80ms worldwide', 'Cache public responses only where valid, and measure cache hits separately from origin work. Edge delivery does not guarantee TTFB below 80ms worldwide, especially for personalized or uncached requests.'],
      ['verified Website Performance 100 GTmetrix score on every audit', 'Repeat comparable tests and retain the report URL, date, location, device and connection settings. A guide cannot guarantee a verified 100 score on every run. Use <a href="https://web.dev/articles/vitals">field Core Web Vitals</a> alongside laboratory diagnostics.'],
      ['Website Performance 100 GTmetrix benchmark permanently', 'Maintain comparable reports over time; changes in content, tooling, test conditions and visitor devices can alter results. A single score is not a permanent certification.'],
      ['guarantees exceptional user retention and search engine visibility', 'Performance improvements should be evaluated alongside usability and actual field outcomes. They do not guarantee retention or search visibility.'],
    ],
    'case-study-workflow-automation-roi': [
      ['delivered 400+ saved hours', 'Workflow automation ROI should be evaluated with an explicit cost model and recorded operational evidence.'],
      ['This real-world case study documents', 'This is an illustrative logistics MIS cost model, not an audited client case study. Staffing, hours, rates, error counts and delivery times below are hypothetical assumptions. Replace them with authorized source records before presenting a business outcome.'],
      ['Prior to automation, an enterprise supply chain team', 'For this hypothetical planning exercise, assume a reporting team consolidates four source extracts. Establish the actual baseline by recording active preparation time, review time, exception handling and report frequency. The assumed monthly baseline in the table is 140 hours; do not infer it from an inconsistent weekly staffing estimate.'],
      ['The manual process resulted in an average of 4.2', 'The error-rate row illustrates a proposed comparison, not observed production accuracy. Define an error, count all reviewed reports and retain both the denominator and the severity of each discrepancy. Zero observed errors in a small sample would not prove that errors are impossible.'],
      ['We engineered an event-driven automation pipeline', 'One possible architecture uses Python extraction, typed staging data and a scheduled orchestration task. Validate source permissions, credential storage and reconciliation rules before choosing the deployment model. No deployment of this illustrative architecture is evidenced here.'],
      ['A rigorous audit of this initiative confirmed', 'Illustrative arithmetic: 136 hours per month at $45 per hour equals $6,120 of released capacity. Twelve months gives $73,440 before costs; subtracting an assumed $6,400 implementation cost gives $67,040 before ongoing maintenance, licensing and exceptions. These inputs do not establish cash savings, avoided invoice disputes or an audited client return.'],
      ['The enterprise success documented', 'The proposed design replaces repeated spreadsheet steps with explicit extraction, validation and reconciliation stages. Keep raw inputs available under an appropriate retention policy, version the transformations, and define the operational owner. A design description is not evidence that these stages ran successfully for a client.'],
      ['The total net return on investment exceeded 300%', 'Calculate ROI using a stated horizon and all incremental costs. Released analyst time becomes a cash saving only when expenditure actually falls; otherwise describe the time as available capacity and document how it is used.'],
      ['The most lasting benefit of this project was', 'A possible benefit is moving analysts from repetitive preparation toward exception analysis. Validate that outcome with the people doing the work and retain time for review, training and maintenance rather than assuming every released hour becomes productive capacity.'],
    ],
    'deep-work-protocol-technical-focus-2026': [
      ['Context switching carries an immense biological penalty', 'Switching between complex tasks can make it harder to resume an unfinished line of reasoning. Try a protected work period and record whether it helps your particular task. Ninety minutes is an optional scheduling example, not a universal biological optimum or a guarantee that distraction is eliminated.'],
      ['studies confirm that the mere presence', 'Experiment with keeping your phone out of reach during a chosen focus period. Adjust notification rules to your responsibilities and accessibility needs; preserve a reliable path for urgent incidents. This guide does not establish a universal effect size for device presence.'],
      ['Deep concentration consumes glycogen and neurotransmitters rapidly', 'Plan breaks and an end-of-day handover that match your workload and responsibilities. A short review of pending tasks can make the next session easier to start. This is a work-planning suggestion, not a medical or neurological explanation of fatigue.'],
      ['ninety minutes of high-intensity cognitive focus followed by twenty minutes', 'Focus periods and breaks should be adaptable. Test a schedule that fits the task, accessibility needs and team coverage, then review its effect on completed work and error rates. The schedule shown here is illustrative; fixed 90/20-minute cycles and claims about restoring neurotransmitters are not established by this article.'],
      ['This psychological closure frees the subconscious mind', 'A written handover can preserve the current hypothesis, next action and unresolved question for the following session. It does not guarantee that a solution will appear overnight or that everyone will wake rested.'],
    ],
    'data-driven-product-management-roi': [
      ['Features utilized by less than 2%', 'Low usage is a prompt for investigation, not an automatic deprecation threshold. Check whether a feature supports a critical minority workflow, accessibility need, contractual obligation or rare recovery task. Discuss alternatives and migration with affected users before scheduling any removal.'],
      ['Use quantitative feature audit data to identify tools used by less than 2%', 'Use feature telemetry alongside customer interviews, support cases and workflow criticality. A low usage percentage alone does not establish that a feature has no value. Obtain the relevant owner decision and preserve a migration or rollback path before removing functionality.'],
      ['increases conversions by 2% but increases customer support complaints by 15%', 'A change that improves conversion while increasing support complaints needs a joint assessment. Percentages with different denominators cannot determine net financial impact by themselves. Compare absolute counts, support cost, customer harm, retention and statistical uncertainty before choosing a rollout.'],
    ],
  };
  const fixes = scopedParagraphs[post.slug];
  if (fixes && result.content) {
    result.content = result.content.replace(/<p\b[^>]*>[\s\S]*?<\/p>/gi, paragraph => {
      const text = paragraph.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
      const fix = fixes.find(([needle]) => text.includes(needle));
      return fix ? '<p>' + fix[1] + '</p>' : paragraph;
    });
    if (post.slug === 'case-study-workflow-automation-roi') {
      if (result.title === 'Workflow Automation ROI: Complete Guide and Case Study Saving 400+ Hours in 2026') {
        result.title = 'Workflow Automation ROI: An Illustrative Logistics Cost Model';
        result.excerpt = 'Evaluate a hypothetical logistics reporting workflow with explicit cost assumptions, reconciliation limits and a distinction between released capacity and cash savings.';
      }
      result.content = result.content.replaceAll('Audited Payback Velocity', 'Illustrative Payback Model').replaceAll('We positioned this initiative', 'A team could position this initiative').replaceAll('guarantees enthusiastic executive support', 'can support a reviewable investment discussion');
    }
    if (post.slug === 'deep-work-protocol-technical-focus-2026') {
      result.content = result.content.replaceAll('https://hubermanlab.com/neural-network-enhancement/', 'https://handbook.gitlab.com/handbook/communication/');
      result.content = result.content.replaceAll('Huberman Lab Neuroscience Research', 'GitLab’s asynchronous working guidance');
    }
    if (post.slug === 'data-driven-product-management-roi') {
      result.content = result.content.replaceAll('guarantees product initiatives drive real business value', 'helps make assumptions and outcomes reviewable').replaceAll('guarantees that product roadmaps receive enthusiastic executive funding', 'can inform an investment discussion without guaranteeing funding');
    }
  }
  const legacyTitles: Record<string, [string, string, string]> = {
    'nextjs-vercel-cloudflare-free-stack': ['Vercel Cloudflare Free Stack: Complete Guide to Zero-Dollar Hosting in 2026', 'Vercel and Cloudflare: Check Plan Limits, Caching and Origin Security', 'Evaluate plan eligibility, commercial-use restrictions, cache boundaries and origin protection without zero-cost or global-latency promises.'],
    'live-performance-benchmarking-2025': ['Live Performance Benchmarking 2025: Complete Guide to Production Web Audits', 'Planning Reproducible Web and Analytics Performance Benchmarks', 'Separate proposed test methodology, illustrative table values, database timings and real browser measurements; no historical benchmark run is attested.'],
    'how-to-improve-website-performance-100-gtmetrix': ['Website Performance 100 GTmetrix: Complete Optimization Guide for 2026', 'How to Interpret GTmetrix Reports and Test Performance Changes', 'Use comparable laboratory reports and field metrics to investigate images, fonts, JavaScript and caching without promising a perfect score.'],
  };
  const titleCorrection = legacyTitles[post.slug];
  if (titleCorrection && result.title === titleCorrection[0]) {
    result.title = titleCorrection[1];
    result.excerpt = titleCorrection[2];
  }
  // Legacy rich-text blocks must not restore a corrected false assertion.
  if (result.content !== post.content) result.blocks = undefined;
  return result;
}
