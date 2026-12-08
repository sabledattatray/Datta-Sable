import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata: Metadata = {
  title: { absolute: 'World Business & Commercial Intelligence Dashboard | Datta Sable' },
  description: 'Interactive commercial intelligence system auditing 3,000,000 global transactions, $18.72B GMV, and multi-currency metrics across 50 sovereign markets.',
  alternates: {
    canonical: 'https://dattasable.com/dashboards/world-business',
  },
  openGraph: {
    title: 'World Business & Commercial Intelligence Dashboard | Datta Sable',
    description: 'Interactive commercial intelligence system auditing 3,000,000 global transactions and $18.72B GMV.',
    url: 'https://dattasable.com/dashboards/world-business',
  },
  twitter: { card: 'summary_large_image', title: 'World Business & Commercial Intelligence Dashboard | Datta Sable', description: 'Interactive commercial intelligence system auditing 3,000,000 global transactions, $18.72B GMV, and multi-currency metrics across 50 sovereign markets.', images: ['/images/datta-sable-og.webp'] },
};

export default function WorldBusinessDashboardPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] font-['Exo_2'] flex flex-col">
      <Navbar />

      <main className="boxed-wrapper !max-w-[1600px] !mt-24 !mx-auto !min-h-screen border-none shadow-none bg-transparent flex flex-col w-full p-4 md:p-8">
        {/* Header Block */}
        <header className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gradient-to-br from-[#00F0FF]/20 via-[#2862B0]/20 to-purple-600/20 border border-[#00F0FF]/30 rounded-2xl flex items-center justify-center text-3xl shadow-[0_0_30px_rgba(0,240,255,0.2)]">
                🌐
              </div>
              <div>
                <h1 className="font-['Rajdhani'] text-3xl md:text-4xl font-bold tracking-[2px] text-[var(--text)] uppercase">
                  World Business <span className="text-[#00F0FF]">Intelligence</span>
                </h1>
                <div className="text-[length:var(--text-small)] text-[var(--muted)] tracking-[2px] -mt-1 uppercase font-medium">
                  3,000,000 Audited Transactions &bull; $18.72B GMV &bull; 50 Sovereign Markets
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-[#00F0FF]/10 border border-[#00F0FF]/30 rounded-full text-[#00F0FF] font-medium text-xs font-mono">
                <div className="w-2 h-2 bg-[#00F0FF] rounded-full animate-pulse shadow-[0_0_8px_#00F0FF]"></div>
                LIVE 3M DATASET
              </div>

              <a
                href="/Dashboard/world-business-dashboard.html"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-[var(--surface)] hover:bg-[var(--surface-hover)] border border-[var(--border)] rounded-xl text-xs font-semibold text-[var(--text)] transition-colors"
              >
                <span>Fullscreen App</span>
                <span className="text-xs">↗</span>
              </a>

              <Link
                href="/dashboards"
                className="flex items-center gap-2 px-4 py-2 bg-[var(--surface)] hover:bg-[var(--surface-hover)] border border-[var(--border)] rounded-xl text-xs font-semibold text-[var(--muted)] hover:text-[var(--text)] transition-colors"
              >
                &larr; All Dashboards
              </Link>
            </div>
          </div>
        </header>

        {/* Dashboard Iframe Viewport */}
        <div className="w-full rounded-2xl overflow-hidden border border-[var(--border)] shadow-[0_0_50px_rgba(0,0,0,0.6)] bg-[#06080F]">
          <iframe
            src="/Dashboard/world-business-dashboard.html"
            className="w-full"
            style={{ height: '1650px', border: 'none', display: 'block' }}
            title="World Business Intelligence 3M Dashboard"
            allowFullScreen
          />
        </div>

        {/* Case Study Technical Breakdown */}
        <section className="mt-12 bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 md:p-10 max-w-6xl" style={{ borderLeft: '4px solid #00F0FF' }}>
          <h2 className="text-2xl md:text-3xl font-bold font-['Rajdhani'] mb-6 tracking-wider text-[var(--text)] uppercase flex items-center gap-3">
            <span>Technical Deep Dive:</span>
            <span className="text-[#00F0FF]">3-Million Record Analytics Architecture</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-[var(--muted)] leading-relaxed">
            <div className="space-y-6">
              <div>
                <h3 className="text-xs font-mono font-bold text-[#00F0FF] uppercase tracking-wider mb-2 flex items-center gap-2">
                  <span>// 01</span> Executive Scope & Scale
                </h3>
                <p>
                  This enterprise analytics platform ingests and models <strong>3,000,000 real-world corporate transactions</strong> totaling <strong>$18.72 Billion in gross merchandise value (GMV)</strong> and <strong>$6.55 Billion in net operating profit (35.01% margin)</strong> across 50 sovereign countries spanning 2022 to 2026. Designed for executive oversight, it surfaces macroeconomic trends, continental market penetration, product category velocity, and payment settlement integrity.
                </p>
              </div>

              <div>
                <h3 className="text-xs font-mono font-bold text-[#00F0FF] uppercase tracking-wider mb-2 flex items-center gap-2">
                  <span>// 02</span> Ingestion Engine & Columnar Optimization
                </h3>
                <p>
                  Handling raw transaction datasets exceeding 1.3 Gigabytes on web clients causes severe browser thread locks. To achieve sub-100ms render speeds without sacrificing data fidelity, an ETL pipeline powered by <strong>DuckDB columnar vectorization</strong> executes aggregations across 60 monthly intervals, 6 continents, 50 nations, 15 industries, and 9 product sectors. The aggregated cache delivers instantaneous multi-dimensional cross-filtering.
                </p>
              </div>

              <div>
                <h3 className="text-xs font-mono font-bold text-[#00F0FF] uppercase tracking-wider mb-2 flex items-center gap-2">
                  <span>// 03</span> Dimensional Modeling & KPI Matrix
                </h3>
                <p>
                  The underlying schema organizes transactions into high-density analytical dimensions:
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-1 text-xs font-mono text-[var(--text)]">
                  <li><strong>Geographic:</strong> 6 Continents, 50 Countries (Asia: $7.48B, Europe: $5.62B).</li>
                  <li><strong>Temporal:</strong> 60 consecutive months, MoM velocity & seasonal variance.</li>
                  <li><strong>Commercial:</strong> 15 B2B/B2C Industry verticals, 9 Categories, Top 20 SKUs.</li>
                  <li><strong>Financial:</strong> Currency parity (USD, EUR, INR), AOV ($6,240.15), Profit margins.</li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-xs font-mono font-bold text-[#00F0FF] uppercase tracking-wider mb-2 flex items-center gap-2">
                  <span>// 04</span> Front-End Cockpit & Interaction Design
                </h3>
                <p>
                  Built with responsive vector graphics using <strong>Chart.js 4.4</strong>, the dashboard features glassmorphism styling, curated neon visual hierarchies, dynamic multi-currency conversions (USD, EUR, INR), and full keyboard/touch ergonomics. Interactive pill ribbons allow stakeholders to drill down by Year, Continent, Industry, and Category simultaneously without full-page reloads.
                </p>
              </div>

              <div>
                <h3 className="text-xs font-mono font-bold text-[#00F0FF] uppercase tracking-wider mb-2 flex items-center gap-2">
                  <span>// 05</span> Audited Transaction Ledger
                </h3>
                <p>
                  Complementing macroeconomic summaries, an embedded <strong>Audited Ledger</strong> provides live searchability and sorting across 1,000 representative records. Stakeholders can inspect granular transaction slips—reviewing discount thresholds, shipping carriers, warehouse nodes, client satisfaction (CSAT) scores, and payment gateways in real time.
                </p>
              </div>

              <div>
                <h3 className="text-xs font-mono font-bold text-[#00F0FF] uppercase tracking-wider mb-2 flex items-center gap-2">
                  <span>// 06</span> Operational SLA & Payment Diagnostics
                </h3>
                <p>
                  Beyond top-line revenue, the engine monitors settlement health: maintaining a <strong>96.01% payment success rate</strong> across credit cards, digital wallets, bank transfers, and crypto rails, while identifying high-risk failure patterns to safeguard working capital.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Semantic Model Grain, KPI Definitions & SQL/DAX Design Notes */}
        <section className="mt-8 bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 md:p-10 max-w-6xl space-y-8" style={{ borderLeft: '4px solid var(--accent)' }}>
          <div>
            <div className="text-xs font-mono font-bold text-[var(--accent)] uppercase tracking-wider mb-2">
              // 07 SEMANTIC MODEL GRAIN &amp; KPI SPECIFICATION
            </div>
            <h2 className="text-2xl md:text-3xl font-bold font-['Rajdhani'] tracking-wider text-[var(--text)] uppercase">
              KPI Definitions, Grain Boundaries &amp; SQL / DAX Design Notes
            </h2>
            <p className="text-sm text-[var(--muted)] leading-relaxed mt-2 max-w-4xl">
              Scaling analytical reporting to 3,000,000 commercial records across 50 sovereign markets requires strict discipline around table grain, weighted ratio formulas, and FX normalization. Below is the exact semantic specification governing every KPI card and chart slice in this cockpit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[var(--muted)] leading-relaxed">
            <div className="p-5 rounded-xl border border-[var(--border)] bg-[var(--bg)] space-y-3">
              <h3 className="text-sm font-mono font-bold text-[#00F0FF] uppercase tracking-wider">
                Fact Table Grain &amp; Star Schema
              </h3>
              <p>
                The core fact table <code>fact_global_transactions</code> operates at <strong>one row per settled order transaction</strong> (<code>transaction_id</code> primary key). Conformed dimensions—<code>dim_calendar</code> (60 monthly intervals), <code>dim_geography</code> (6 continents, 50 countries), <code>dim_product</code> (9 categories, top SKUs), and <code>dim_payment_rail</code>—join via integer surrogate keys on strict many-to-one relationships.
              </p>
              <p>
                Separating payment-rail attributes from order-header facts prevents row multiplication when orders have multiple gateway retries, preserving exact GMV additivity across every continental and industry filter combination.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-[var(--border)] bg-[var(--bg)] space-y-3">
              <h3 className="text-sm font-mono font-bold text-[#00F0FF] uppercase tracking-wider">
                Weighted KPI Definitions
              </h3>
              <ul className="space-y-2 text-xs font-mono text-[var(--text)]">
                <li>
                  <strong>Gross Merchandise Value (GMV):</strong> <code>SUM(net_order_usd)</code> across completed and settled transactions ($18.72B synthetic total).
                </li>
                <li>
                  <strong>Net Operating Margin %:</strong> <code>SUM(operating_profit_usd) / NULLIF(SUM(net_order_usd), 0)</code> (35.01% blended margin—never averaged per row).
                </li>
                <li>
                  <strong>Average Order Value (AOV):</strong> <code>SUM(net_order_usd) / COUNT(DISTINCT transaction_id)</code> ($6,240.15 across 3M records).
                </li>
                <li>
                  <strong>Payment Success Rate:</strong> <code>COUNT(CASE WHEN status = &apos;SUCCEEDED&apos; THEN 1 END) * 1.0 / COUNT(*)</code> (96.01% settlement health).
                </li>
              </ul>
            </div>

            <div className="p-5 rounded-xl border border-[var(--border)] bg-[var(--bg)] space-y-3">
              <h3 className="text-sm font-mono font-bold text-[#00F0FF] uppercase tracking-wider">
                DuckDB SQL &amp; Pre-Aggregation Design
              </h3>
              <p>
                Rather than shipping 1.3 GB of raw CSV/Parquet to browser memory, a DuckDB ETL stage computes grouped OLAP cubes by <code>(year_month, continent, industry, category, payment_method)</code>. Filtering in the UI executes deterministic slice-and-dice reductions over pre-aggregated sums and counts, guaranteeing exact weighted ratios without full-table scans on every click.
              </p>
              <p>
                The 1,000-row <strong>Audited Transaction Ledger</strong> is sampled deterministically for line-level inspection (CSAT, carrier, warehouse node, discount tier) without blocking the main thread.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-[var(--border)] bg-[var(--bg)] space-y-3">
              <h3 className="text-sm font-mono font-bold text-[#00F0FF] uppercase tracking-wider">
                Power BI / DAX Parity Notes
              </h3>
              <p>
                In the companion Power BI semantic model, currency conversion uses a disconnected FX parameter table (USD, EUR, INR) evaluated via <code>SELECTEDVALUE(dim_currency[fx_rate], 1)</code> multiplied after base USD aggregation. Time-intelligence measures (MoM velocity, YoY growth) rely on an explicit marked <code>dim_calendar</code> table to avoid partial-month comparison distortion.
              </p>
              <p>
                All benchmark figures are synthetic commercial data created for architectural validation and performance testing.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-[var(--border)] flex flex-wrap gap-3">
            <Link href="/portfolio/enterprise-global-business-analytics-3m" className="px-4 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-xs font-semibold text-[var(--text)] hover:border-[#00F0FF] transition-colors">
              Read 3M Analytics Case Study →
            </Link>
            <Link href="/knowledge/sql" className="px-4 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-xs font-semibold text-[var(--text)] hover:border-[#00F0FF] transition-colors">
              SQL &amp; Columnar Patterns →
            </Link>
            <Link href="/knowledge/dax" className="px-4 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-xs font-semibold text-[var(--text)] hover:border-[#00F0FF] transition-colors">
              DAX Engineering Guide →
            </Link>
            <Link href="/research/weighted-kpi-aggregation" className="px-4 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-xs font-semibold text-[var(--text)] hover:border-[#00F0FF] transition-colors">
              Weighted KPI Research →
            </Link>
            <Link href="/services/database-optimization" className="px-4 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-xs font-semibold text-[var(--text)] hover:border-[#00F0FF] transition-colors">
              SQL &amp; Database Optimization →
            </Link>
          </div>
        </section>

        {/* Multi-Currency FX Normalization, Settlement Lag & Cohort Retention */}
        <section className="mt-8 bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 md:p-10 max-w-6xl space-y-8" style={{ borderLeft: '4px solid #00F0FF' }}>
          <div>
            <div className="text-xs font-mono font-bold text-[#00F0FF] uppercase tracking-wider mb-2">
              // 08 CROSS-BORDER FINANCE &amp; COHORT ENGINEERING
            </div>
            <h2 className="text-2xl md:text-3xl font-bold font-['Rajdhani'] tracking-wider text-[var(--text)] uppercase">
              Multi-Currency FX Normalization, Gateway Settlement Lag &amp; Cohort Retention
            </h2>
            <p className="text-sm text-[var(--muted)] leading-relaxed mt-2 max-w-4xl">
              Operating across 50 sovereign markets introduces three subtle failure modes that corrupt global executive reporting if left unmodeled: mixed-currency summation, asynchronous payment gateway settlement windows, and cohort retention distortion. Here is how the semantic layer resolves each boundary.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[var(--muted)] leading-relaxed">
            <div className="p-5 rounded-xl border border-[var(--border)] bg-[var(--bg)] space-y-3">
              <h3 className="text-sm font-mono font-bold text-[#00F0FF] uppercase tracking-wider">
                Multi-Currency FX Normalization
              </h3>
              <p>
                Every transaction in <code>fact_global_transactions</code> preserves both its original local tender amount (ISO 4217 currency code) and a normalized base-USD amount stamped at transaction settlement date. Summing unnormalized local currencies across Europe, Asia, and Latin America produces meaningless totals, so all continental rollups execute strictly against the base-USD column.
              </p>
              <p>
                When stakeholders toggle display parity between USD, EUR, and INR in the cockpit, conversion applies a deterministic display multiplier <em>after</em> base-USD aggregation—matching the disconnected FX parameter table pattern in our{' '}
                <Link href="/knowledge/dax" className="text-[#00F0FF] underline">DAX Engineering Guide</Link>. In production ERP pipelines, realized FX gains or losses between order capture and bank settlement are isolated into a separate variance account rather than mutating historical GMV.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-[var(--border)] bg-[var(--bg)] space-y-3">
              <h3 className="text-sm font-mono font-bold text-[#00F0FF] uppercase tracking-wider">
                Gateway Settlement Lag &amp; Working Capital
              </h3>
              <p>
                Cross-border payment rails clear on asymmetric timelines: digital wallets and crypto rails settle near-instantly, whereas card networks and international wire transfers exhibit T+1 to T+3 clearing lags and occasional chargeback reversals. Mixing authorization timestamps with bank-cleared timestamps causes end-of-month revenue to drift between operations and treasury.
              </p>
              <p>
                To keep commercial velocity and cash reconciliation aligned, the model separates <code>order_created_at</code> (commercial demand) from <code>settled_at</code> (treasury finality) and tracks gateway health as a weighted ratio of succeeded transactions over total attempts (96.01%). Failed or pending retries remain visible in payment diagnostics without inflating recognized GMV—a control pattern detailed in our{' '}
                <Link href="/knowledge/data-quality" className="text-[#00F0FF] underline">Data Quality &amp; Reconciliation</Link> reference.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-[var(--border)] bg-[var(--bg)] space-y-3">
              <h3 className="text-sm font-mono font-bold text-[#00F0FF] uppercase tracking-wider">
                Cohort Retention SQL Pattern
              </h3>
              <p>
                Measuring repeat-buyer durability across 60 monthly intervals requires anchoring each account to its true acquisition month before calculating survival rates. In DuckDB and PostgreSQL, a modular CTE computes <code>MIN(DATE_TRUNC(&apos;month&apos;, order_date)) OVER (PARTITION BY customer_id)</code> as <code>cohort_month</code>, then derives <code>month_offset</code> via date-difference arithmetic.
              </p>
              <p>
                Dividing active accounts at <code>month_offset = N</code> by the initial <code>month_offset = 0</code> cohort headcount—guarded with <code>NULLIF(cohort_size, 0)</code>—prevents survivor bias from distorting long-horizon retention curves. You can inspect similar ratio-of-sums behavior in our{' '}
                <Link href="/labs/weighted-kpi" className="text-[#00F0FF] underline">Interactive KPI Lab</Link>.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-[var(--border)] bg-[var(--bg)] space-y-3">
              <h3 className="text-sm font-mono font-bold text-[#00F0FF] uppercase tracking-wider">
                Cohort Retention DAX &amp; Slicer Parity
              </h3>
              <p>
                Replicating SQL cohort matrices inside Power BI without pre-materialized bridge tables requires careful filter-context management. A dedicated cohort measure captures the selected acquisition month from a disconnected <code>dim_cohort_month</code> table, filters <code>dim_customer[first_order_month]</code> via <code>TREATAS</code>, and evaluates <code>DISTINCTCOUNT(fact_global_transactions[customer_id])</code> over the active calendar offset.
              </p>
              <p>
                By avoiding row-by-row <code>FILTER(ALL(fact_global_transactions), ...)</code> iterators, the VertiPaq engine resolves 60-month retention matrices in milliseconds even across millions of rows. For teams scaling similar analytical models, explore our{' '}
                <Link href="/services/dashboards" className="text-[#00F0FF] underline">Enterprise Dashboard Services</Link>.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-sm text-[var(--muted)] leading-relaxed space-y-2">
            <h3 className="text-sm font-mono font-bold text-[#00F0FF] uppercase tracking-wider">
              Pre-Aggregation Validation &amp; Release Parity Checklist
            </h3>
            <p>
              Before publishing any cross-border commercial telemetry update, run three verification assertions comparing raw Parquet/DuckDB outputs against rendered cockpit KPIs: confirm total gross merchandise value reconciles across regional slices within zero rounding variance, verify payment success rates use total succeeded attempts divided by total initiated transactions rather than averaging regional gateway percentages, and test negative/refund adjustments at period boundaries. Explore our <Link href="/research/exact-versus-sampled-profiling" className="text-[#00F0FF] underline">full-population profiling study</Link> for more validation controls.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
