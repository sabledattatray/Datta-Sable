export interface TopicConcept {
  title: string;
  detail: string;
}

export interface TopicPitfall {
  symptom: string;
  cause: string;
  fix: string;
}

export interface EngineeringTopic {
  slug: string;
  name: string;
  keywords: readonly string[];
  prerequisite: string;
  exercise: string;
  overview: readonly string[];
  coreConcepts: readonly TopicConcept[];
  productionPitfalls: readonly TopicPitfall[];
  checklist: readonly string[];
  nextSteps: readonly { label: string; href: string }[];
}

export const engineeringTopics: readonly EngineeringTopic[] = [
  {
    slug: 'microsoft-fabric',
    name: 'Microsoft Fabric',
    keywords: ['fabric', 'onelake', 'lakehouse'],
    prerequisite: 'Basic SQL, data modeling, and familiarity with cloud workspaces and identity permissions.',
    exercise: 'Map source, ingestion, OneLake storage, and semantic-model boundaries before selecting a Fabric workload.',
    overview: [
      'Microsoft Fabric unifies ingestion, Spark engineering, T-SQL warehousing, real-time intelligence, and Power BI DirectLake reporting on top of a single OneLake Delta storage layer. In practice, teams struggle not because Fabric lacks features, but because they treat every workload as interchangeable without defining clear medallion boundaries.',
      'A disciplined Fabric implementation separates raw Bronze landing zones from conformed Silver Delta tables and business-ready Gold star schemas. When schemas, partitioning, and capacity units (CUs) are planned upfront, DirectLake semantic models query OneLake directly without duplicating terabytes into scheduled import caches.',
      'Before provisioning an F-SKU capacity, model your peak concurrency, Spark autoscale bursts, and background refresh smoothing windows so finance and engineering share realistic cost expectations.',
    ],
    coreConcepts: [
      {
        title: 'OneLake & Delta Parquet Foundation',
        detail: 'All Fabric engines read and write open Delta Lake tables inside OneLake. Standardizing on Delta prevents vendor-locked copies between Spark notebooks, Warehouse T-SQL, and Power BI semantic models.',
      },
      {
        title: 'DirectLake vs Import vs DirectQuery',
        detail: 'DirectLake loads Parquet columns directly into VertiPaq memory on demand, avoiding scheduled dataset refreshes while keeping sub-second DAX interactivity—provided tables avoid fallback triggers like SQL views or unsupported calculated columns.',
      },
      {
        title: 'Capacity Units (CUs) & Smoothing',
        detail: 'Fabric bills compute in Capacity Units with background smoothing over 24 hours. Unbounded Spark notebooks or unpartitioned full-table scans can exhaust smoothing budgets and trigger interactive throttling.',
      },
      {
        title: 'Workspace Isolation & Git Governance',
        detail: 'Separating Dev, Test, and Prod workspaces with deployment pipelines and Git integration prevents ad-hoc schema edits in production semantic models.',
      },
    ],
    productionPitfalls: [
      {
        symptom: 'DirectLake silently falls back to DirectQuery, slowing dashboards from 200ms to 12+ seconds.',
        cause: 'Referencing T-SQL views, row-level security expressions, or oversized Delta files that exceed SKU memory guardrails.',
        fix: 'Materialize Gold tables as physical Delta tables, run OPTIMIZE/V-Order maintenance, and monitor DirectLake fallback events.',
      },
      {
        symptom: 'Capacity throttling freezes morning executive reports.',
        cause: 'Heavy overnight Spark backfill jobs overlap with 8:00 AM interactive Power BI traffic without workload isolation.',
        fix: 'Separate heavy ETL capacities from executive BI consumption or stagger batch windows and cap Spark autoscale nodes.',
      },
      {
        symptom: 'Duplicate or drifted metrics between Warehouse SQL and Power BI.',
        cause: 'Business ratios are defined in ad-hoc SQL views instead of governed Gold semantic measures.',
        fix: 'Centralize numerator/denominator definitions in the Gold semantic model and document grain contracts.',
      },
    ],
    checklist: [
      'Document Bronze, Silver, and Gold ownership, retention, and refresh cadence before writing notebooks.',
      'Verify V-Order optimization and target file sizes on high-volume Gold Delta tables.',
      'Test DirectLake framing behavior and confirm zero unexpected DirectQuery fallback under RLS.',
      'Estimate F-SKU CU consumption and reserved-instance break-even using synthetic workload assumptions.',
      'Configure workspace Git sync and separate development from production credentials.',
    ],
    nextSteps: [
      { label: 'Explore Fabric Master Capacity Workbench', href: '/portfolio/fabric-master' },
      { label: 'Microsoft Fabric Architecture Consulting', href: '/services/fabric-architecture' },
      { label: 'Compare SQL Join Aggregation Study', href: '/research/sql-join-aggregation' },
      { label: 'Read Power BI Learning Path', href: '/knowledge/power-bi' },
    ],
  },
  {
    slug: 'power-bi',
    name: 'Power BI',
    keywords: ['power bi', 'semantic model'],
    prerequisite: 'Tabular data literacy, primary/foreign keys, and basic aggregation measures.',
    exercise: 'Define the exact grain of a fact table and document every single-direction relationship before adding visuals.',
    overview: [
      'Power BI succeeds or fails in the semantic model long before a single chart is placed on the canvas. Most slow, brittle, or contradictory Power BI reports trace back to flat wide tables, bidirectional many-to-many filters, and calculated columns masquerading as measures.',
      'A clean star schema separates measurable events (fact tables at a single, documented grain) from descriptive attributes (dimension tables such as Date, Customer, Product, and Geography). When relationships flow cleanly from dimensions down to facts, DAX formulas stay short, predictable, and fast under VertiPaq compression.',
      'Good Power BI engineering also treats governance as part of the build: explicit date tables, Row-Level Security (RLS) tested with real role personas, and automated refresh monitoring so stakeholders never make decisions on stale numbers.',
    ],
    coreConcepts: [
      {
        title: 'Star Schema & Fact Grain Discipline',
        detail: 'Every fact table must represent one unambiguous grain—such as one row per invoice line or one row per daily inventory snapshot. Mixing header-level budgets with line-level sales in the same table causes silent double counting.',
      },
      {
        title: 'VertiPaq Columnar Compression',
        detail: 'Power BI compresses columns based on cardinality. Removing high-cardinality timestamps, unused GUIDs, and unsplit datetime columns shrinks model memory by 50–80% and accelerates every visual query.',
      },
      {
        title: 'Single-Direction Filter Propagation',
        detail: 'One-to-many single-direction filters from dimensions to facts prevent ambiguous filter paths and eliminate circular dependency errors across multi-fact models.',
      },
      {
        title: 'Incremental Refresh & Query Folding',
        detail: 'Pushing RangeStart/RangeEnd filters back to SQL Server or Lakehouse engines via Power Query folding keeps daily refreshes to seconds rather than reloading multi-year history.',
      },
    ],
    productionPitfalls: [
      {
        symptom: 'Report totals disagree with the ERP financial trial balance.',
        cause: 'A many-to-many join or bidirectional filter duplicates fact rows across unmatched dimension keys.',
        fix: 'Enforce strict 1:* relationships, map unknown keys to an explicit "Unassigned" dimension row, and reconcile totals against SQL.',
      },
      {
        symptom: 'Visuals spin for 15+ seconds when slicers are clicked.',
        cause: 'High-cardinality calculated columns, bloated auto-date/time tables, or row-by-row SUMX over millions of rows.',
        fix: 'Disable Auto Date/Time, move static flags upstream into SQL/Power Query, and replace iterators with base column sums.',
      },
      {
        symptom: 'Scheduled gateway refresh times out randomly.',
        cause: 'Unfolded M transformations pulling entire unindexed tables into mashup memory.',
        fix: 'Inspect Native Query folding in Power Query and push joins/filters into SQL views or warehouse tables.',
      },
    ],
    checklist: [
      'State the exact row grain of every fact table in the model description.',
      'Disable Auto Date/Time and mark a dedicated calendar table as the official Date Table.',
      'Verify zero bidirectional filters unless justified by an explicit bridge pattern.',
      'Run Performance Analyzer on the heaviest executive page and keep DAX queries under 500ms.',
      'Test Row-Level Security using "View as" across at least three distinct regional or manager roles.',
    ],
    nextSteps: [
      { label: 'Deepen DAX Filter Context Skills', href: '/knowledge/dax' },
      { label: 'Explore Enterprise Power BI Case Study', href: '/portfolio/enterprise-power-bi-dashboard' },
      { label: 'Practice Weighted KPI Arithmetic', href: '/labs/weighted-kpi' },
      { label: 'Power BI Dashboard Services', href: '/services/dashboards' },
    ],
  },
  {
    slug: 'dax',
    name: 'DAX',
    keywords: ['dax', 'calculation group'],
    prerequisite: 'Power BI star-schema relationships, explicit measures, and basic filter context.',
    exercise: 'Write a ratio measure using DIVIDE and verify subtotals and grand totals against a 6-row hand-calculated table.',
    overview: [
      'Data Analysis Expressions (DAX) looks deceptively similar to Excel formulas, which is why new analysts often trip over row context, filter context, and context transition. In Excel you reference cells; in DAX you evaluate expressions over entire filtered columns and tables.',
      'Mastering DAX requires understanding three mechanics: how CALCULATE modifies filter context, when row-by-row iterators like SUMX trigger context transition, and why grand totals in Power BI are NOT the sum of visible rows—they are independent evaluations at the unfiltered grain.',
      'Modern enterprise models also rely on Calculation Groups and field parameters to eliminate hundreds of repetitive YoY, MoM, and YTD measures without bloating the model metadata.',
    ],
    coreConcepts: [
      {
        title: 'Filter Context vs Row Context',
        detail: 'Visuals, slicers, and CALCULATE create filter context; calculated columns and iterator functions (SUMX, AVERAGEX, FILTER) create row context. Calling a measure inside a row context triggers context transition.',
      },
      {
        title: 'CALCULATE & Filter Modifiers',
        detail: 'CALCULATE is the only function that alters filter context. Using KEEPFILTERS preserves outer slicer constraints, while REMOVEFILTERS clears specific dimensions for market-share or % of total ratios.',
      },
      {
        title: 'Weighted Ratios vs Averaged Percentages',
        detail: 'Computing margin or SLA completion with DIVIDE(SUM(Num), SUM(Den)) guarantees accurate portfolio totals, whereas averaging pre-computed percentages hides denominator size.',
      },
      {
        title: 'Variables (VAR / RETURN)',
        detail: 'Declaring intermediate calculations with VAR evaluates each expression once in its outer context, improving both readability and Formula Engine performance.',
      },
    ],
    productionPitfalls: [
      {
        symptom: 'A matrix row shows the right numbers, but the Grand Total row is wrong or blank.',
        cause: 'Business logic was written assuming totals sum visual rows, or IF/HASONEVALUE checks omitted the total scope.',
        fix: 'Use SUMX over VALUES(Dimension[Key]) when total must explicitly equal the sum of displayed grain rows.',
      },
      {
        symptom: 'Time intelligence (SAMEPERIODLASTYEAR) returns blank or shifted dates.',
        cause: 'The Date table has gaps, lacks contiguous dates for full years, or is not marked as the Date Table.',
        fix: 'Generate a complete contiguous calendar dimension covering min-to-max years and mark it as Date Table.',
      },
      {
        symptom: 'Memory spike or out-of-memory error during simple filter conditions.',
        cause: 'Filtering an entire table like FILTER(FactSales, ...) instead of filtering a single dimension column.',
        fix: 'Replace table-level FILTER calls with column predicates inside CALCULATE or VALUES(Column).',
      },
    ],
    checklist: [
      'Use explicit measures everywhere—never rely on implicit column drag-and-drop aggregations.',
      'Wrap all division operations in DIVIDE(numerator, denominator, 0) or BLANK() to prevent Infinity errors.',
      'Prefer VAR/RETURN blocks for multi-step KPIs and inspect intermediate values with DAX Studio.',
      'Avoid filtering entire fact tables inside FILTER(); filter dimension columns instead.',
      'Consolidate repetitive YTD/PY/YoY% patterns with Tabular Editor Calculation Groups where appropriate.',
    ],
    nextSteps: [
      { label: 'Try the Weighted KPI Lab', href: '/labs/weighted-kpi' },
      { label: 'Read Weighted KPI Research Study', href: '/research/weighted-kpi-aggregation' },
      { label: 'Power BI Modeling Foundations', href: '/knowledge/power-bi' },
      { label: 'Explore SQL Grain Foundations', href: '/knowledge/sql' },
    ],
  },
  {
    slug: 'sql',
    name: 'SQL',
    keywords: ['sql', 'warehouse'],
    prerequisite: 'Relational tables, primary/foreign keys, and basic SELECT, WHERE, and GROUP BY syntax.',
    exercise: 'Check join cardinality and verify row counts before and after every JOIN and aggregation step.',
    overview: [
      'SQL remains the backbone of trustworthy analytics engineering. Even in modern lakehouses and Python-driven pipelines, almost every metric discrepancy originates in a careless SQL join, an unguarded NULL comparison, or an implicit grain change during aggregation.',
      'Writing production SQL is less about memorizing obscure syntax and more about relational discipline: knowing the primary key of every CTE, asserting row-count invariants before and after joins, and separating filtering predicates (EXISTS / SEMI-JOIN) from detail-expanding joins.',
      'Whether you work in PostgreSQL, SQL Server (T-SQL), or Microsoft Fabric Warehouse, mastering window functions, CTE pipelines, and execution plans lets you diagnose bottlenecks in minutes instead of scaling hardware blindly.',
    ],
    coreConcepts: [
      {
        title: 'Join Cardinality & Fan-Out Prevention',
        detail: 'Joining a header table (Orders) to a detail table (OrderLines) multiplies header-level columns across every line. Summing header amounts after a detail join silently inflates totals—use EXISTS or pre-aggregate to header grain first.',
      },
      {
        title: 'Window Functions (OVER, PARTITION BY)',
        detail: 'Window functions compute running totals, period-over-period lags, and deduplication ranks (ROW_NUMBER) without collapsing row grain.',
      },
      {
        title: 'NULL Semantics & Safe Division',
        detail: 'In SQL, NULL = NULL evaluates to UNKNOWN, not TRUE, and NOT IN (...) fails completely if a subquery returns a single NULL. Prefer NOT EXISTS and NULLIF(denominator, 0) for safe calculations.',
      },
      {
        title: 'SARGable Predicates & Index Usage',
        detail: 'Wrapping indexed columns in functions like YEAR(order_date) = 2026 disables index seeks. Use half-open range predicates (order_date >= 2026-01-01 AND order_date < 2027-01-01) instead.',
      },
    ],
    productionPitfalls: [
      {
        symptom: 'Revenue totals double or triple after adding a customer or shipment join.',
        cause: 'The joined lookup table contains multiple active rows per key, creating a 1:N fan-out.',
        fix: 'Validate key uniqueness before joining, deduplicate lookups with ROW_NUMBER(), or filter via WHERE EXISTS.',
      },
      {
        symptom: 'NOT IN subquery unexpectedly returns zero rows.',
        cause: 'A single NULL value inside the subquery list forces the entire NOT IN predicate to UNKNOWN.',
        fix: 'Replace NOT IN with NOT EXISTS or explicitly filter WHERE col IS NOT NULL.',
      },
      {
        symptom: 'Warehouse merge job slows exponentially as tables grow.',
        cause: 'Full table scans caused by non-SARGable expressions or missing composite keys on join columns.',
        fix: 'Inspect EXPLAIN ANALYZE / query plans, align data types across join keys, and partition by event date.',
      },
    ],
    checklist: [
      'Assert row counts before and after every JOIN in staging CTEs.',
      'Use NULLIF(denominator, 0) in every ratio to prevent divide-by-zero failures.',
      'Prefer EXISTS / NOT EXISTS over IN / NOT IN when checking membership across tables.',
      'Write SARGable date range filters using >= start AND < next_period_start.',
      'Verify identical column collations and data types on foreign-key joins.',
    ],
    nextSteps: [
      { label: 'Executed SQL Join Aggregation Study', href: '/research/sql-join-aggregation' },
      { label: 'Explore Data Quality Validation', href: '/knowledge/data-quality' },
      { label: 'Learn Microsoft Fabric Warehousing', href: '/knowledge/microsoft-fabric' },
      { label: 'Database Optimization Services', href: '/services/database-optimization' },
    ],
  },
  {
    slug: 'python',
    name: 'Python',
    keywords: ['python', 'pyspark'],
    prerequisite: 'Variables, functions, virtual environments, and a local Python 3 interpreter.',
    exercise: 'Write a schema validation script that reads a CSV/JSON batch, rejects missing required fields, and emits a structured summary.',
    overview: [
      'Python bridges the gap between messy operational exports and reliable analytical warehouses. From automated API ingestion and Excel workbook normalization to PySpark transformations in Microsoft Fabric, Python lets engineers turn ad-hoc manual cleanup into repeatable, version-controlled pipelines.',
      'The difference between a fragile script and production data engineering code comes down to explicit contracts: validating schemas upfront, handling HTTP retries with backoff, streaming large files instead of loading gigabytes into memory blindly, and logging structured counts at every stage.',
      'Pairing Python with PostgreSQL, DuckDB, Polars, or PySpark gives independent builders and mid-sized teams enterprise-grade automation without heavyweight licensing overhead.',
    ],
    coreConcepts: [
      {
        title: 'Schema Validation & Fail-Fast Guards',
        detail: 'Check required columns, data types, and non-null keys before processing rows. Catching a renamed vendor column at ingestion prevents silent downstream NaN propagation.',
      },
      {
        title: 'Vectorized Processing & Memory Discipline',
        detail: 'Prefer vectorized pandas/Polars operations or PySpark DataFrames over Python row-by-row iterrows() loops, and chunk large CSV/JSON streams to keep memory predictable.',
      },
      {
        title: 'Idempotent Pipelines & Retries',
        detail: 'Design ingestion scripts so re-running a failed day produces the exact same database state (via staging + upsert/merge) rather than duplicating records.',
      },
      {
        title: 'Structured Logging & Observability',
        detail: 'Record rows read, rows quarantined, execution duration, and batch IDs in structured JSON logs so failures can be diagnosed without guessing.',
      },
    ],
    productionPitfalls: [
      {
        symptom: 'Pipeline crashes on Friday evening with MemoryError.',
        cause: 'Loading multi-gigabyte unchunked CSV or Excel files into pandas all at once with inefficient object dtypes.',
        fix: 'Specify explicit dtypes, use chunksize / Polars lazy frames / DuckDB, and drop unused columns during read.',
      },
      {
        symptom: 'Silent duplicate rows appear after an API timeout retry.',
        cause: 'Append-only inserts ran twice without a deterministic natural key or staging-table MERGE.',
        fix: 'Write batches to a staging table and execute an idempotent UPSERT / MERGE keyed on business IDs.',
      },
      {
        symptom: 'Leading zeros in account IDs or postal codes disappear.',
        cause: 'Automatic CSV type inference parsed string identifiers as integers.',
        fix: 'Pass explicit dtype=str for all IDs, codes, and phone fields at file-read time.',
      },
    ],
    checklist: [
      'Pin dependencies in requirements.txt or pyproject.toml and run inside isolated virtual environments.',
      'Force string dtype on all business keys, invoice numbers, and zip/postal codes.',
      'Separate pure transformation functions from I/O so unit tests can run without live APIs.',
      'Implement exponential backoff on external HTTP requests with explicit timeouts.',
      'Log input row count, valid output count, and rejected/quarantined row count per run.',
    ],
    nextSteps: [
      { label: 'Explore Automation Workflows', href: '/knowledge/automation' },
      { label: 'Read Exact vs Sampled Profiling Study', href: '/research/exact-versus-sampled-profiling' },
      { label: 'Explore Open-MIS Workbench', href: '/tools/open-mis' },
      { label: 'AI & Workflow Automation Services', href: '/services/automation' },
    ],
  },
  {
    slug: 'excel',
    name: 'Excel',
    keywords: ['excel', 'spreadsheet', 'mis'],
    prerequisite: 'Structured Excel Tables, cell references, and basic lookup/aggregation formulas.',
    exercise: 'Reconcile an operational transaction table against its executive summary and verify weighted denominator definitions.',
    overview: [
      'Excel runs the operational backbone of finance, MIS, HR, and supply-chain teams worldwide. Yet most enterprise spreadsheet pain comes from treating Excel simultaneously as a database, a transformation script, and a presentation dashboard on the same cluttered sheet.',
      'Clean spreadsheet engineering separates raw imported data (structured Excel Tables with Ctrl+T), transformation logic (Power Query), and presentation summaries (PivotTables or dynamic array KPI blocks using XLOOKUP, SUMIFS, and LET).',
      'When spreadsheets follow consistent tabular discipline, they remain auditable, refresh in one click, and transition smoothly into Power BI or SQL warehouses whenever data volume outgrows desktop memory.',
    ],
    coreConcepts: [
      {
        title: 'Structured Tables vs Raw Cell Ranges',
        detail: 'Converting raw ranges into named Excel Tables guarantees formulas, PivotTables, and Power Query steps expand automatically when new monthly rows arrive.',
      },
      {
        title: 'Reconciled Control Totals & Checksums',
        detail: 'Every MIS workbook should include a visible reconciliation block checking that Summary Revenue minus Detail Line Sum equals zero before distribution.',
      },
      {
        title: 'Modern Dynamic Arrays (XLOOKUP, FILTER, LET)',
        detail: 'Replacing volatile nested VLOOKUP/INDIRECT formulas with XLOOKUP, SUMIFS, and LET reduces recalculation lag and makes complex business rules readable.',
      },
      {
        title: 'Avoiding Merged Cells & Mixed Grains',
        detail: 'Merged cells and inline subtotal rows break sorting, PivotTables, and Power Query imports. Keep one atomic record per row in data tabs and reserve formatting for the final report sheet.',
      },
    ],
    productionPitfalls: [
      {
        symptom: 'Monthly MIS summary misses the last 40 rows added on Friday.',
        cause: 'SUMIFS and VLOOKUP formulas pointed to fixed ranges like A2:G500 instead of a structured Table column.',
        fix: 'Convert raw data ranges into named Excel Tables and reference Table1[Amount] columns.',
      },
      {
        symptom: 'Summary percentage shows 50% when actual weighted performance is 17.3%.',
        cause: 'Averaging pre-computed branch percentage cells instead of dividing total numerator by total denominator.',
        fix: 'Compute =SUM(Completed)/SUM(Eligible) in summary and total rows rather than =AVERAGE(RateColumn).',
      },
      {
        symptom: 'Workbook balloons to 80MB and takes 30 seconds to open or save.',
        cause: 'Formatting applied to entire 1,048,576-row columns or volatile functions like OFFSET/INDIRECT across thousands of cells.',
        fix: 'Trim unused excess rows/columns, eliminate volatile functions, and offload heavy joins to Power Query.',
      },
    ],
    checklist: [
      'Separate Raw Data, Power Query Staging, and Executive Summary into distinct tabs.',
      'Store all raw datasets as named Excel Tables with zero merged cells or blank subtotal rows.',
      'Add an explicit reconciliation check cell verifying Detail Total = Report Total.',
      'Use XLOOKUP with explicit not-found handling instead of legacy positional VLOOKUP.',
      'Avoid hardcoding numbers inside formulas; place rates and thresholds in a dedicated Assumptions block.',
    ],
    nextSteps: [
      { label: 'Master Power Query Automation', href: '/knowledge/power-query' },
      { label: 'Explore Excel Dashboard Studio', href: '/portfolio/excel-dashboard-generator' },
      { label: 'Estimate BI & MIS Automation ROI', href: '/tools/bi-roi-calculator' },
      { label: 'Try the Weighted KPI Lab', href: '/labs/weighted-kpi' },
    ],
  },
  {
    slug: 'power-query',
    name: 'Power Query',
    keywords: ['power query', 'dataflow'],
    prerequisite: 'Basic tabular data concepts, column data types, and familiarity with Excel or Power BI refresh.',
    exercise: 'Combine two monthly CSV tables, enforce explicit column types, and test how the query behaves when an optional column is missing.',
    overview: [
      'Power Query (the M language engine inside Excel, Power BI, and Microsoft Fabric Dataflows Gen2) is the single highest-leverage automation tool for business and MIS analysts. It replaces repetitive weekly copy-pasting, manual VLOOKUP stitching, and fragile text splitting with a documented, repeatable sequence of transformation steps.',
      'However, clicking through the Power Query UI without understanding query folding, schema drift, and step ordering creates slow refreshes that break the moment a vendor renames a column. Learning how M evaluates lazily—and when steps fold back to SQL databases versus running locally in mashup memory—separates hobbyists from production BI engineers.',
      'Used properly, a single Power Query pipeline can ingest a folder of 50 messy branch workbooks, unpivot cross-tabbed months into clean fact rows, validate data types, and feed a star schema in seconds.',
    ],
    coreConcepts: [
      {
        title: 'Query Folding & Native Query Pushdown',
        detail: 'When connecting to SQL Server, PostgreSQL, or Warehouse sources, Power Query translates filters, joins, and group-bys into a single native SQL query. Performing an unfolded step (like adding an Index column) too early forces all subsequent steps into slower local memory.',
      },
      {
        title: 'Unpivoting Wide Reports into Fact Grain',
        detail: 'Operational exports often arrive as wide matrices (Jan, Feb, Mar across columns). Using Unpivot Other Columns normalizes messy cross-tabs into tidy Date–Metric–Value rows ready for DAX and PivotTables.',
      },
      {
        title: 'Explicit Type Casting & Locale Safety',
        detail: 'Date strings like 04/06/2026 mean April 6 in US locale and June 4 in UK/India locale. Always apply Change Type with Locale explicitly rather than relying on auto-detected Changed Type steps.',
      },
      {
        title: 'Defensive Schema & Missing Column Handling',
        detail: 'Hardcoded Table.SelectColumns or Changed Type steps crash if a vendor omits a column. Use MissingField.UseNull or MissingField.Ignore in critical ingestion steps when optional columns vary.',
      },
    ],
    productionPitfalls: [
      {
        symptom: 'Scheduled refresh fails with "The column X of the table wasn’t found."',
        cause: 'An automatic Changed Type step hardcoded every source column name, and an upstream export renamed or dropped one column.',
        fix: 'Select only the required columns early, remove fragile auto-generated Changed Type steps, and use MissingField.Ignore where appropriate.',
      },
      {
        symptom: 'Refreshing 2 million SQL rows takes 25 minutes instead of 20 seconds.',
        cause: 'A custom M function or column-split step broke query folding before the date filter was applied.',
        fix: 'Filter rows and remove unneeded columns at the very top of Applied Steps, and verify "View Native Query" stays enabled.',
      },
      {
        symptom: 'Dates flip day and month silently after a workbook moves across machines.',
        cause: 'Implicit date parsing inherited the local OS regional format instead of explicit locale casting.',
        fix: 'Use "Using Locale" on every date/currency column so parsing is identical across Windows desktops and Power BI Service.',
      },
    ],
    checklist: [
      'Filter rows and drop unnecessary columns as early as possible to preserve SQL query folding.',
      'Rename Applied Steps clearly so another engineer can trace the transformation logic in 30 seconds.',
      'Use "Change Type Using Locale" for every text-to-date and text-to-decimal conversion.',
      'Never leave auto-generated steps referencing temporary file paths on C:\\Users\\...; parameterize folder paths.',
      'Disable "Include in report refresh" on static lookup tables and disable load on intermediate staging queries.',
    ],
    nextSteps: [
      { label: 'Explore Excel Foundations', href: '/knowledge/excel' },
      { label: 'Learn Power BI Star Schemas', href: '/knowledge/power-bi' },
      { label: 'Read Data Quality Validation Guide', href: '/knowledge/data-quality' },
      { label: 'Explore Open-MIS Workbench', href: '/tools/open-mis' },
    ],
  },
  {
    slug: 'data-quality',
    name: 'Data quality',
    keywords: ['quality', 'validation', 'reconciliation'],
    prerequisite: 'Primary keys, record counts, null semantics, and explicit business metric definitions.',
    exercise: 'Write automated rules checking required fields, key uniqueness, and valid ranges before profiling or summarizing data.',
    overview: [
      'Dashboards rarely fail because a chart library had a rendering bug—they fail because nobody verified the underlying rows before publishing. Data quality engineering is the practice of making bad inputs loud, visible, and quarantined before they corrupt executive metrics.',
      'Checking only the first 50 or 100 rows in a preview pane creates false confidence: a clean prefix can easily hide malformed records at row 901 or silent duplicates introduced by an upstream retry. Reliable pipelines run full-population assertions for null keys, referential integrity, range bounds, and financial control totals.',
      'In regulated or high-stakes MIS environments, pairing automated validation gates with a human-in-the-loop exception queue ensures edge cases are reviewed rather than silently dropped.',
    ],
    coreConcepts: [
      {
        title: 'Full-Population Scans vs Prefix Sampling',
        detail: 'Spot-checking the top 100 rows cannot certify completeness across 100,000 records. Completeness, uniqueness, and non-negative constraints must evaluate the entire ingested batch.',
      },
      {
        title: 'Uniqueness & Referential Integrity',
        detail: 'Every dimension key must be unique before a 1:N join, and every fact foreign key must resolve to a valid dimension row (or an explicit Unknown bucket) so inner joins never drop revenue silently.',
      },
      {
        title: 'Financial & Row-Count Reconciliation',
        detail: 'Compare source control totals (row count, sum of net amount, distinct orders) against target Gold tables after every run. Any non-zero variance triggers an alert.',
      },
      {
        title: 'Quarantine Tables & Exception Review',
        detail: 'Instead of either crashing the whole pipeline on one bad row or silently ignoring it, route invalid rows to a quarantine table with reason codes for rapid remediation.',
      },
    ],
    productionPitfalls: [
      {
        symptom: 'Dashboard passes manual spot-checks, then fails executive review weeks later.',
        cause: 'Validation only inspected sample rows or relied on visual inspection instead of automated full-table rules.',
        fix: 'Run deterministic SQL/Python assertions across 100% of ingested rows on every batch.',
      },
      {
        symptom: 'Revenue disappears quietly after switching a LEFT JOIN to an INNER JOIN.',
        cause: 'New product codes arrived in transactions before the master product table updated.',
        fix: 'Preserve all facts via LEFT JOIN, map missing keys to an "Unmapped" dimension member, and alert on unmapped counts > 0.',
      },
      {
        symptom: 'Negative quantities or future-dated timestamps skew monthly trend lines.',
        cause: 'Upstream operational systems allowed free-text entry or unvalidated date overrides.',
        fix: 'Enforce domain range checks (quantity >= 0 or explicit credit-note type, event_date <= CURRENT_DATE).',
      },
    ],
    checklist: [
      'Enforce NOT NULL and UNIQUE checks on every primary/natural key before joining.',
      'Verify control totals (SUM and COUNT) match source extracts within agreed rounding tolerance.',
      'Separate valid records from invalid exceptions using explicit quarantine rules.',
      'Test pipelines with deliberate boundary fixtures: empty strings, NULLs, duplicates, and out-of-range dates.',
      'Document every known data limitation visibly alongside published KPIs.',
    ],
    nextSteps: [
      { label: 'Read Exact vs Sampled Profiling Study', href: '/research/exact-versus-sampled-profiling' },
      { label: 'Explore SQL Grain & Joins', href: '/knowledge/sql' },
      { label: 'Try the Weighted KPI Lab', href: '/labs/weighted-kpi' },
      { label: 'Inspect Trust Center Boundaries', href: '/trust' },
    ],
  },
  {
    slug: 'automation',
    name: 'Automation',
    keywords: ['automation', 'workflow', 'pipeline'],
    prerequisite: 'A clearly documented manual workflow, its input sources, and its known exception cases.',
    exercise: 'Design one automated workflow with explicit input validation, idempotent retries, and a human review checkpoint.',
    overview: [
      'Good automation does not simply run a brittle macro faster—it eliminates manual repetition while making failures and edge cases easier to inspect. Whether orchestrating scheduled MIS pipelines in Python, connecting CRM and billing webhooks in n8n, or automating AI-assisted triage, reliability comes from explicit state handling.',
      'Every production workflow needs three safeguards: idempotency (running the same trigger twice never sends duplicate invoices or creates duplicate rows), bounded retries with dead-letter visibility, and a human-in-the-loop review step whenever confidence or financial thresholds are crossed.',
      'Starting with a clear map of the manual process ensures automation removes real friction rather than encoding legacy workarounds.',
    ],
    coreConcepts: [
      {
        title: 'Idempotency & Deduplication Keys',
        detail: 'Webhooks and scheduled jobs occasionally fire twice under network timeouts. Tracking a deterministic event ID or hash guarantees repeated execution never duplicates side effects.',
      },
      {
        title: 'Human-in-the-Loop Checkpoints',
        detail: 'High-impact actions—such as sending client alerts, approving financial adjustments, or publishing AI-drafted content—should pause at a review state when exceptions appear.',
      },
      {
        title: 'Explicit Retries & Dead-Letter Alerts',
        detail: 'Transient API 429/503 responses should retry with exponential backoff, while permanent 400 validation errors must alert an operator immediately instead of retrying endlessly.',
      },
      {
        title: 'Audit Trails & Execution Logs',
        detail: 'Persisting timestamps, input identifiers, and outcome status per run lets teams answer "did Tuesday’s report run cleanly?" in seconds.',
      },
    ],
    productionPitfalls: [
      {
        symptom: 'Clients receive duplicate notification emails after a brief webhook timeout.',
        cause: 'The automation lacked an idempotency check before triggering the outbound email step.',
        fix: 'Record a unique run/notification key in PostgreSQL before sending and skip already-processed keys.',
      },
      {
        symptom: 'Silent workflow failure goes unnoticed for two weeks.',
        cause: 'Errors were swallowed inside a try/catch or unmonitored cron without failure notifications.',
        fix: 'Send structured failure alerts (email/Slack/admin dashboard) with the failing step and payload ID.',
      },
      {
        symptom: 'AI-generated workflow outputs drift or hallucinate unsupported facts.',
        cause: 'Unconstrained prompts directly triggered external actions without schema validation or human approval.',
        fix: 'Enforce strict JSON schema outputs, ground prompts in verified inputs, and require approval before publishing.',
      },
    ],
    checklist: [
      'Document every trigger, external API dependency, and rate limit before building.',
      'Store a unique idempotency key for every side-effecting step (emails, DB inserts, payments).',
      'Separate transient network retries from permanent data-validation errors.',
      'Route exceptions and low-confidence records to a visible review queue.',
      'Keep secrets and API tokens in environment variables, never hardcoded in workflow JSON.',
    ],
    nextSteps: [
      { label: 'Explore Enterprise n8n Automation Case Study', href: '/portfolio/enterprise-n8n-intelligence-automation' },
      { label: 'Learn Python Ingestion Pipelines', href: '/knowledge/python' },
      { label: 'AI & Workflow Automation Services', href: '/services/automation' },
      { label: 'Estimate Automation ROI', href: '/tools/bi-roi-calculator' },
    ],
  },
  {
    slug: 'full-stack-engineering',
    name: 'Full-stack engineering',
    keywords: ['next.js', 'full-stack', 'api'],
    prerequisite: 'HTML, CSS, TypeScript/JavaScript, HTTP request/response lifecycles, and relational database basics.',
    exercise: 'Trace a validated form submission from client input through server authorization and schema validation to PostgreSQL persistence.',
    overview: [
      'Full-stack engineering turns analytical insights, internal calculators, and consulting workflows into durable web applications. Using Next.js App Router, TypeScript, Prisma, and PostgreSQL, one codebase can serve fast static documentation alongside authenticated dashboards, payment webhooks, and interactive client tools.',
      'Production reliability depends on strict boundaries: validating every request payload on the server regardless of client checks, enforcing authentication and role permissions inside API handlers and Server Actions, and protecting secrets and private assets from accidental client bundling.',
      'Clean architecture also prioritizes maintainability—modular CSS, accessible semantic HTML, deterministic regression tests, and reproducible builds that verify types and dependencies before deployment.',
    ],
    coreConcepts: [
      {
        title: 'Server vs Client Boundary Discipline',
        detail: 'Keep database queries, API secrets, and role authorization strictly in Server Components, Route Handlers, or Server Actions. Never trust client-supplied user IDs or pricing totals.',
      },
      {
        title: 'End-to-End Type Safety & Schema Validation',
        detail: 'Pairing TypeScript, Prisma schema types, and runtime validators (such as Zod) prevents malformed inputs from reaching the database and catches breaking API contract changes at compile time.',
      },
      {
        title: 'Performance, Caching & Core Web Vitals',
        detail: 'Streamline initial JavaScript payloads, defer heavy client visualizations until interaction, optimize image dimensions, and separate static marketing routes from dynamic authenticated flows.',
      },
      {
        title: 'Accessibility & Cross-Theme Craft',
        detail: 'Build keyboard-navigable menus, visible focus indicators, semantic landmarks, and high-contrast color tokens across both Light and Dark themes from day one.',
      },
    ],
    productionPitfalls: [
      {
        symptom: 'Protected admin action can still be invoked directly via curl or Postman.',
        cause: 'Authorization was checked only in UI navigation visibility, not inside the API route or Server Action.',
        fix: 'Verify session identity and explicit role permissions at the top of every mutating server handler.',
      },
      {
        symptom: 'Slow initial page load (LCP > 4s) on mobile connections.',
        cause: 'Heavy charting libraries, large unoptimized images, or synchronous client bundles loaded eagerly above the fold.',
        fix: 'Lazy-load heavy client widgets below the fold, serve appropriately sized WebP assets, and keep critical CSS lean.',
      },
      {
        symptom: 'Production build breaks on stale types or hidden private files.',
        cause: 'Missing CI verification of clean builds, lockfile dependencies, and bundle tracing.',
        fix: 'Run automated typecheck, lint, test, and build-trace audits in CI on every commit.',
      },
    ],
    checklist: [
      'Validate every API and Server Action input on the server with explicit error responses.',
      'Enforce session and role authorization inside every protected handler—never rely on client hiding.',
      'Parameterize all SQL/ORM queries and sanitize rendered user/CMS HTML.',
      'Verify keyboard navigation, semantic landmarks, and contrast ratios in both Light and Dark themes.',
      'Run typecheck, lint, unit tests, and production build checks before merging to main.',
    ],
    nextSteps: [
      { label: 'Inspect Open-Source Snapshots', href: '/open-source' },
      { label: 'Explore QuickWorld Logistics Case Study', href: '/portfolio/quick-world-logistics' },
      { label: 'Web Application Engineering Services', href: '/services/web-solutions' },
      { label: 'Review Security & Trust Boundaries', href: '/trust' },
    ],
  },
];
