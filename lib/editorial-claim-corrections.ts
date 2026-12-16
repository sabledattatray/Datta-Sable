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
  // Legacy rich-text blocks must not restore a corrected false assertion.
  if (result.content !== post.content) result.blocks = undefined;
  return result;
}
