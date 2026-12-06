import results from './verified-experiments.json';

export type StudyCodeExample = {
  label: string;
  language: string;
  code: string;
  note: string;
};

export type StudyChecklistItem = {
  title: string;
  detail: string;
};

export type StudyCrossLink = {
  label: string;
  href: string;
  context: string;
};

export type ExecutedStudy = {
  slug: string;
  title: string;
  question: string;
  dataset: string;
  method: string;
  expected: string;
  actual: string;
  interpretation: string;
  limitations: string;
  topic: string;
  related: string;
  domainContext: readonly string[];
  workedExample: {
    heading: string;
    intro: string;
    tableCaption: string;
    tableHeaders: readonly string[];
    tableRows: readonly (readonly string[])[];
    analysis: readonly string[];
  };
  codeExamples: readonly StudyCodeExample[];
  preventionChecklist: readonly StudyChecklistItem[];
  crossLinks: readonly StudyCrossLink[];
};

export const executedStudies = [
  {
    slug: 'exact-versus-sampled-profiling',
    title: 'A small profile can miss a rare defect',
    question: 'Does checking the first 100 records establish that every record has an email?',
    dataset:
      '1,000 synthetic records, with one deliberately empty email at record 901. The sample is the first 100 rows, not a randomized sample.',
    method:
      'Evaluate the same nonempty-email rule over the full array and the first 100 rows. Retain the generated row ID of the planted defect.',
    expected: 'Exact scan finds one invalid record; the fixed prefix sample finds zero.',
    actual:
      'Exact: ' +
      results.profiling.invalid +
      ' / ' +
      results.profiling.population +
      ' invalid. Prefix sample: ' +
      results.profiling.sampleInvalid +
      ' / ' +
      results.profiling.sampled +
      ' invalid.',
    interpretation:
      'The two checks examine different populations. A clean prefix does not establish a clean dataset. This constructed counterexample does not estimate a random sample error rate.',
    limitations:
      'The fixture is deliberately adversarial and nonrandom. The rule only checks a nonempty field; it does not establish deliverability, valid email syntax, representativeness or performance.',
    topic: 'Data quality',
    related: '/knowledge/data-quality',
    domainContext: [
      'Prefix profiling (LIMIT 100, TOP 100, df.head(100), or Power Query column profiling over the first 1,000 rows) is the default inspection mode in most desktop BI tools and notebook workflows. It feels fast and reassuring during exploratory analysis, which leads teams to confuse a clean preview with a clean table.',
      'In operational MIS and warehouse ingestion pipelines, defects are rarely distributed uniformly across row order. Legacy CRM migrations, late-arriving batch files, regional branch uploads, and end-of-month manual overrides frequently cluster at the tail of an extract or inside specific partition keys. When a table is ordered by created_at ASC or primary_id ASC, inspecting the first 100 or 1,000 rows systematically skips newer schema drift, edge-case vendor feeds, and rare null-handling regressions.',
      'Even a single null or malformed key in a 100,000-row dimension table can break downstream referential integrity, trigger silent LEFT JOIN dropouts in Power BI, or cause automated email-dispatch jobs to fail halfway through a run. Distinguishing between exploratory previewing and full-population assertion is therefore a foundational boundary in data quality engineering.',
    ],
    workedExample: {
      heading: 'Worked BI scenario: Power Query 1,000-row profiling vs. full-table ingestion',
      intro:
        'Consider a monthly customer onboarding extract of 1,000 rows loaded into Power BI Desktop. By default, Power Query profiles column distribution and quality using only the top 1,000 rows (or a developer runs SELECT TOP 100 * in SQL Server Management Studio). Suppose records 1–900 originate from a validated web-checkout form, while record 901 originates from a legacy branch CSV import where the Email column is an empty string.',
      tableCaption: 'Comparison of prefix inspection vs. full-population validation on the synthetic 1,000-row fixture',
      tableHeaders: ['Validation mode', 'Rows inspected', 'Scope rule', 'Defects observed', 'Operational decision'],
      tableRows: [
        [
          'Prefix preview (first 100 rows)',
          '100 (rows 1–100)',
          'Non-empty email check',
          `${results.profiling.sampleInvalid} invalid`,
          'False confidence: pipeline promoted without null guard',
        ],
        [
          'Full-population exact scan',
          `${results.profiling.population} (rows 1–1,000)`,
          'Non-empty email check',
          `${results.profiling.invalid} invalid (row 901)`,
          'Defect isolated before downstream join or notification run',
        ],
      ],
      analysis: [
        'Notice that the prefix check is not buggy in its arithmetic: within rows 1–100, zero emails are empty. The failure is a scope mismatch between the question asked ("does every record have an email?") and the population evaluated ("do the first 100 records have an email?").',
        'In real MIS operations, the same trap appears when teams test an ETL script on a 500-row dev slice or rely on IDE data-preview grids. Once promoted to production, the 901st row—or a 4:00 AM batch from a secondary branch—introduces an empty string, whitespace-only value, or "N/A" sentinel that passes preview checks unnoticed.',
      ],
    },
    codeExamples: [
      {
        label: 'JavaScript: Exact vs. prefix rule evaluation (experiment harness)',
        language: 'javascript',
        code: `const exact = rows.filter(row => !row.email || row.email.trim() === '');
const prefix = rows.slice(0, 100).filter(row => !row.email || row.email.trim() === '');

// Assert full-population invariant before downstream load
if (exact.length > 0) {
  throw new Error(\`Validation failed: \${exact.length} row(s) missing email (first id: \${exact[0].id})\`);
}`,
        note: 'Always evaluate completeness assertions over the full batch or partition, and log the offending row identifier for deterministic triage.',
      },
      {
        label: 'SQL (PostgreSQL / T-SQL): Full-scan completeness audit with exception isolation',
        language: 'sql',
        code: `-- Full-table completeness check (never use LIMIT / TOP on validation gates)
SELECT
  COUNT(*) AS total_rows,
  COUNT(*) FILTER (WHERE email IS NULL OR BTRIM(email) = '') AS invalid_email_rows,
  MIN(id) FILTER (WHERE email IS NULL OR BTRIM(email) = '') AS first_invalid_id
FROM staging_customers;

-- Quarantine offending rows rather than silently dropping or passing them
SELECT id, customer_name, source_system
FROM staging_customers
WHERE email IS NULL OR BTRIM(email) = '';`,
        note: 'Using FILTER (or CASE WHEN in T-SQL) lets a single sequential scan compute both population size and defect count without subqueries.',
      },
      {
        label: 'Python (pandas / Polars): Full-DataFrame invariant check',
        language: 'python',
        code: `invalid_mask = df["email"].isna() | (df["email"].astype(str).str.strip() == "")
invalid_count = int(invalid_mask.sum())

if invalid_count > 0:
    sample_ids = df.loc[invalid_mask, "id"].head(5).tolist()
    raise ValueError(f"Found {invalid_count} empty emails; sample IDs: {sample_ids}")`,
        note: 'Calling df.head(100) for visual inspection is fine for schema discovery, but automated pipeline gates must compute masks over the entire DataFrame.',
      },
    ],
    preventionChecklist: [
      {
        title: 'Separate preview queries from validation gates',
        detail:
          'Allow LIMIT/TOP/head() only for interactive schema inspection. Require full-partition or full-table scans for any NOT NULL, uniqueness, or domain-format assertion.',
      },
      {
        title: 'Switch Power Query profiling to Entire Data Set during QA',
        detail:
          'In Power BI Power Query Editor, toggle the bottom-left status bar from "Column profiling based on top 1000 rows" to "Column profiling based on entire data set" before signing off on a dimension table.',
      },
      {
        title: 'Normalize empty strings and sentinel tokens before counting',
        detail:
          'Whitespace ("   "), empty strings (""), and text placeholders ("N/A", "null", "-") often bypass SQL IS NULL checks. Trim and normalize before running completeness assertions.',
      },
      {
        title: 'Quarantine and surface failed row IDs',
        detail:
          'Do not silently filter out bad rows in a view. Route invalid records to a quarantine table with batch_id and source_system so operational owners can fix the upstream entry.',
      },
    ],
    crossLinks: [
      {
        label: 'Data quality engineering guide',
        href: '/knowledge/data-quality',
        context: 'Completeness, uniqueness, timeliness, and quarantine patterns.',
      },
      {
        label: 'SQL engineering fundamentals',
        href: '/knowledge/sql',
        context: 'Set-based validation queries and grain-safe aggregations.',
      },
      {
        label: 'Power Query transformation patterns',
        href: '/knowledge/power-query',
        context: 'Avoiding preview-only assumptions in Power BI ingestion.',
      },
      {
        label: 'Weighted KPI aggregation lab',
        href: '/labs/weighted-kpi',
        context: 'Explore how denominator mistakes distort executive metrics.',
      },
      {
        label: 'Trust & verification standards',
        href: '/trust',
        context: 'How synthetic fixtures and evidence boundaries are documented.',
      },
    ],
  },
  {
    slug: 'sql-join-aggregation',
    title: 'Why a detail join can inflate an order total',
    question: 'Does summing an order-level amount after joining detail lines preserve its grain?',
    dataset:
      'Orders: (1,100), (2,50). Detail lines: (1,1), (2,1), (3,2), represented as line ID and order ID.',
    method:
      'Execute both SQL queries in the embedded PostgreSQL engine. Compare a direct join sum with an EXISTS-filtered sum at order grain.',
    expected: 'Join sum: 250. Order-grain sum: 150.',
    actual:
      'Executed join sum: ' +
      results.sql.naiveTotal +
      '. Executed order-grain sum: ' +
      results.sql.correctTotal +
      '.',
    interpretation:
      'Order 1 appears twice after joining two lines. EXISTS selects orders with lines while preserving one row per order. SUM(DISTINCT amount) is not a general repair because different orders may share the same amount.',
    limitations:
      'Two orders and three lines establish this counterexample only. Amounts use integer units. No null, currency, tax, missing-order, query-plan or throughput claim is tested.',
    topic: 'SQL',
    related: '/knowledge/sql',
    domainContext: [
      'Fan-out join inflation (also called a chasm trap or grain mismatch) is one of the most expensive silent bugs in SQL reporting and BI semantic models. Because the query executes without syntax errors and returns a plausible positive number, inflated revenue, duplicated freight charges, or double-counted loan balances can survive in production scorecards for months.',
      'The root cause is mixing two different table grains in the same FROM/JOIN clause before aggregating. An orders table has one row per order_id, whereas an order_lines table has one row per line_id (many lines per order). Joining them multiplies every order-header attribute—such as order_total, shipping_fee, or discount_amount—by the number of detail lines belonging to that order.',
      'Analysts sometimes attempt a quick patch using SUM(DISTINCT o.amount), which fails catastrophically as soon as two distinct orders happen to have the exact same monetary value (for example, two $100 subscriptions collapse into $100 instead of $200). The only reliable fix is to aggregate or filter at the grain of the measure being summed.',
    ],
    workedExample: {
      heading: 'Worked BI scenario: Order-header revenue joined to order-line fulfillment',
      intro:
        'Suppose a finance analyst wants to calculate total revenue for orders that have at least one fulfilled line item. Order 1 has an order_amount of 100 and 2 detail lines; Order 2 has an order_amount of 50 and 1 detail line. The true order-level revenue is 100 + 50 = 150.',
      tableCaption: 'Row-level expansion produced by joining orders (header grain) to lines (detail grain)',
      tableHeaders: ['Order ID', 'Line ID', 'Header amount (o.amount)', 'Included in naive SUM?', 'Contribution to naive total'],
      tableRows: [
        ['1', '1', '100', 'Yes (row 1 of Order 1)', '100'],
        ['1', '2', '100', 'Yes (row 2 of Order 1 — duplicated)', '100'],
        ['2', '3', '50', 'Yes (row 1 of Order 2)', '50'],
      ],
      analysis: [
        `In the joined intermediate result set, Order 1 appears twice because it has two child rows in lines. Summing o.amount over that joined result produces ${results.sql.naiveTotal} instead of ${results.sql.correctTotal}—a 66.7% overstatement on this tiny two-order fixture.`,
        'In real enterprise warehouses—such as joining invoice headers to payment installments, shipments to tracking events, or CRM opportunities to activity logs—the inflation factor scales with average child cardinality. An order with 12 SKUs inflates header shipping cost by 12×.',
      ],
    },
    codeExamples: [
      {
        label: 'Naive SQL (produces inflated grain: 250)',
        language: 'sql',
        code: `-- BUG: Header amount is multiplied by child line count
SELECT SUM(o.amount) AS naive_total
FROM orders o
JOIN lines l ON l.order_id = o.id;`,
        note: 'Never sum a parent-grain column after a 1-to-many join without first reducing the child table to 1 row per parent key.',
      },
      {
        label: 'Order-grain SQL with EXISTS (preserves grain: 150)',
        language: 'sql',
        code: `-- CORRECT: Filter existence without multiplying parent rows
SELECT SUM(o.amount) AS order_grain_total
FROM orders o
WHERE EXISTS (
  SELECT 1
  FROM lines l
  WHERE l.order_id = o.id
);`,
        note: 'EXISTS evaluates to true/false per order row and never duplicates the outer table, regardless of how many matching lines exist.',
      },
      {
        label: 'Pre-aggregated CTE pattern (when you also need line-level metrics)',
        language: 'sql',
        code: `-- CORRECT: Reduce child table to parent grain before joining
WITH line_summary AS (
  SELECT
    order_id,
    COUNT(*) AS line_count
  FROM lines
  GROUP BY order_id
)
SELECT
  SUM(o.amount) AS order_grain_total,
  SUM(ls.line_count) AS total_lines
FROM orders o
JOIN line_summary ls ON ls.order_id = o.id;`,
        note: 'When a dashboard needs both order-level amounts and line-level counts in one query, pre-aggregate the child table to order_id first so the join becomes 1-to-1.',
      },
    ],
    preventionChecklist: [
      {
        title: 'Verify row counts before and after every JOIN',
        detail:
          'Check COUNT(*) of your base fact table before joining dimensions or bridge tables. If row count increases unexpectedly, you have introduced a fan-out join.',
      },
      {
        title: 'Never patch fan-out inflation with SUM(DISTINCT amount)',
        detail:
          'Distinct on a measure collapses legitimate separate transactions that happen to share the same dollar amount. Deduplicate by primary key or aggregate at the true grain instead.',
      },
      {
        title: 'Use EXISTS or pre-aggregated CTEs for semi-joins',
        detail:
          'When you only need to know whether child records exist (e.g., orders with shipments, accounts with active tickets), use WHERE EXISTS rather than an INNER JOIN.',
      },
      {
        title: 'Enforce 1-to-many star schema direction in Power BI',
        detail:
          'Keep header-level measures in a header fact or bridge-free star schema, and avoid bi-directional cross-filtering between two fact tables at different grains.',
      },
    ],
    crossLinks: [
      {
        label: 'SQL query & grain correctness guide',
        href: '/knowledge/sql',
        context: 'Joins, CTEs, window functions, and preventing chasm traps.',
      },
      {
        label: 'Power BI & star-schema modeling',
        href: '/knowledge/power-bi',
        context: 'Handling multi-grain fact tables cleanly in semantic models.',
      },
      {
        label: 'Weighted KPI aggregation study',
        href: '/research/weighted-kpi-aggregation',
        context: 'Another common aggregation trap: unweighted means vs. weighted ratios.',
      },
      {
        label: 'Weighted KPI interactive lab',
        href: '/labs/weighted-kpi',
        context: 'Test denominator sensitivity interactively in your browser.',
      },
      {
        label: 'Trust & verification standards',
        href: '/trust',
        context: 'Inspect how in-process PostgreSQL experiments are verified.',
      },
    ],
  },
] as const satisfies readonly ExecutedStudy[];

export { results };
