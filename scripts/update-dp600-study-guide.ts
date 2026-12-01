import { prisma } from '../lib/prisma';
import { analyzeSeoContent } from '../lib/admin/seo-analysis';

const FOCUS_KEYWORD = 'DP-600 Study Guide 2026';
const TITLE = 'DP-600 Study Guide 2026: Complete Fabric Analytics Blueprint';
const EXCERPT =
  'Complete DP-600 Study Guide 2026 for Microsoft Fabric Analytics Engineer: exam domains, OneLake, Direct Lake, DAX, SQL, KQL, and practice questions.';

const CONTENT = `
<p><strong>DP-600 Study Guide 2026</strong> is your complete, production-tested roadmap to passing the Microsoft Certified: Fabric Analytics Engineer Associate exam. Designed for BI developers, analytics engineers, and data architects, this <strong>DP-600 Study Guide 2026</strong> covers every skill measured across OneLake, Lakehouse vs. Warehouse, SQL, KQL, DAX, Direct Lake, governance, and CI/CD lifecycle management.</p>

<div class="blog-toc" style="padding: 1.25rem; border: 1px solid var(--border); border-radius: 8px; margin: 1.5rem 0; background: var(--surface2);">
  <h4 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text);">Table of Contents — DP-600 Study Guide 2026</h4>
  <ul style="list-style-type: none; padding-left: 0; margin: 0; font-size: 0.88rem; line-height: 1.6; display: flex; flex-direction: column; gap: 6px;">
    <li><a href="#understanding-certification" style="color: var(--accent); text-decoration: none; font-weight: 600;">1. Understanding the DP-600 Certification &amp; Role Scope</a></li>
    <li><a href="#exam-domains" style="color: var(--accent); text-decoration: none; font-weight: 600;">2. Official DP-600 Exam Domains &amp; Skill Weightings</a></li>
    <li><a href="#fabric-architecture" style="color: var(--accent); text-decoration: none; font-weight: 600;">3. Microsoft Fabric Architecture &amp; OneLake Fundamentals</a></li>
    <li><a href="#lakehouse-vs-warehouse" style="color: var(--accent); text-decoration: none; font-weight: 600;">4. Fabric Lakehouse vs. Warehouse Decision Matrix</a></li>
    <li><a href="#security-governance" style="color: var(--accent); text-decoration: none; font-weight: 600;">5. Security, Governance &amp; Capacity Management</a></li>
    <li><a href="#lifecycle-management" style="color: var(--accent); text-decoration: none; font-weight: 600;">6. Version Control, PBIP, TMDL &amp; Deployment Pipelines</a></li>
    <li><a href="#data-discovery" style="color: var(--accent); text-decoration: none; font-weight: 600;">7. Data Discovery, Ingestion &amp; Connection Management</a></li>
    <li><a href="#preparing-with-sql" style="color: var(--accent); text-decoration: none; font-weight: 600;">8. Preparing Data with SQL, Window Functions &amp; SCDs</a></li>
    <li><a href="#data-quality" style="color: var(--accent); text-decoration: none; font-weight: 600;">9. Data Quality Validation, Deduplication &amp; Type Safety</a></li>
    <li><a href="#star-schema" style="color: var(--accent); text-decoration: none; font-weight: 600;">10. Implementing an Optimized Star Schema</a></li>
    <li><a href="#querying-kql" style="color: var(--accent); text-decoration: none; font-weight: 600;">11. Querying Real-Time Telemetry with KQL</a></li>
    <li><a href="#semantic-models" style="color: var(--accent); text-decoration: none; font-weight: 600;">12. Enterprise Power BI Semantic Models</a></li>
    <li><a href="#storage-modes" style="color: var(--accent); text-decoration: none; font-weight: 600;">13. Storage Modes: Import, DirectQuery, Direct Lake &amp; Dual</a></li>
    <li><a href="#direct-lake-variants" style="color: var(--accent); text-decoration: none; font-weight: 600;">14. Direct Lake on OneLake vs. SQL Analytics Endpoints</a></li>
    <li><a href="#diagnosing-fallback" style="color: var(--accent); text-decoration: none; font-weight: 600;">15. Diagnosing Direct Lake Fallback &amp; DMV Monitoring</a></li>
    <li><a href="#dax-measures" style="color: var(--accent); text-decoration: none; font-weight: 600;">16. DAX Measures, Calculation Groups &amp; Dynamic Formatting</a></li>
    <li><a href="#relationships-modeling" style="color: var(--accent); text-decoration: none; font-weight: 600;">17. Relationships, Bridge Tables &amp; Composite Models</a></li>
    <li><a href="#optimizing-performance" style="color: var(--accent); text-decoration: none; font-weight: 600;">18. Optimizing Semantic Model &amp; Report Performance</a></li>
    <li><a href="#hands-on-lab" style="color: var(--accent); text-decoration: none; font-weight: 600;">19. Hands-On End-to-End DP-600 Practice Lab</a></li>
    <li><a href="#practice-questions" style="color: var(--accent); text-decoration: none; font-weight: 600;">20. DP-600 Scenario Practice Questions &amp; Study Plan</a></li>
  </ul>
</div>

<aside>
  <strong>Blueprint Alignment:</strong> This <strong>DP-600 Study Guide 2026</strong> is aligned with the current official Microsoft Fabric Analytics Engineer (DP-600) skills measured, covering Direct Lake on OneLake vs. SQL analytics endpoints, <code>TABLETRAITS()</code> diagnostics, Calculation Groups, T-SQL window functions, and KQL real-time analytics.
</aside>

<p class="lead">
  Microsoft Fabric unifies data engineering, data warehousing, real-time intelligence, data integration, and Power BI into a single SaaS analytics platform. For professionals working with Power BI, SQL, and enterprise reporting, the <strong>Microsoft DP-600 exam — Implementing Analytics Solutions Using Microsoft Fabric</strong> validates your ability to design, secure, optimize, and maintain end-to-end analytical solutions.
</p>

<p>
  Passing the exam requires more than memorizing Fabric UI menus. You must know how to choose the right storage engine, transform data cleanly in SQL or Dataflows Gen2, enforce star schema discipline, write performant DAX with Calculation Groups, prevent Direct Lake fallback, and automate CI/CD with Git and TMDL. Every section in this <strong>DP-600 Study Guide 2026</strong> pairs exam theory with production-grade code and architectural decision rules.
</p>

<h2 id="understanding-certification">1. Understanding the DP-600 Certification: DP-600 Study Guide 2026 Overview</h2>
<p>
  The DP-600 credential targets analytics engineers who bridge raw data engineering and executive business intelligence. Unlike report-only roles, an analytics engineer owns the governed data layer and semantic models that power organization-wide decision-making.
</p>
<p>Core responsibilities validated in this <strong>DP-600 Study Guide 2026</strong> include:</p>
<ul>
  <li>Designing analytical data architectures using Fabric Lakehouses, Warehouses, and Eventhouses.</li>
  <li>Discovering, ingesting, cleansing, and transforming data with T-SQL, KQL, Dataflows Gen2, and Spark.</li>
  <li>Building dimensional star schemas and governed enterprise Power BI semantic models.</li>
  <li>Implementing advanced DAX measures, Calculation Groups, and dynamic format strings.</li>
  <li>Configuring Import, DirectQuery, Dual, and Direct Lake storage modes without unintended fallback.</li>
  <li>Enforcing workspace roles, OneLake security, RLS, OLS, CLS, and Microsoft Purview sensitivity labels.</li>
  <li>Managing version control and CI/CD using PBIP, TMDL, Git, Deployment Pipelines, and XMLA endpoints.</li>
</ul>

<h3>Who Should Take DP-600?</h3>
<p>This certification is built for:</p>
<ul>
  <li>Power BI Developers advancing into enterprise Fabric semantic modeling and Lakehouse architecture.</li>
  <li>Analytics Engineers building Medallion Gold layers and reusable KPI definitions.</li>
  <li>SQL and Data Warehouse Developers transitioning from on-premises SQL Server or Synapse into Fabric.</li>
  <li>BI Leads and Solutions Architects standardizing governance, security, and CI/CD across workspaces.</li>
</ul>
<p>
  Before starting this <strong>DP-600 Study Guide 2026</strong>, candidates should have foundational familiarity with relational databases, T-SQL, dimensional modeling, and Power BI Desktop.
</p>

<h3>DP-600 vs. PL-300 vs. DP-700</h3>
<p>
  Understanding how Microsoft separates its data certifications prevents wasted study time on out-of-scope topics:
</p>
<div class="table-responsive">
  <table>
    <thead>
      <tr>
        <th>Certification</th>
        <th>Primary Focus</th>
        <th>Core Tools &amp; Languages</th>
        <th>Target Audience</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>PL-300</strong></td>
        <td>Self-service BI, report design, UX, and dashboard distribution</td>
        <td>Power Query, DAX, Power BI Desktop</td>
        <td>BI Analysts &amp; Report Creators</td>
      </tr>
      <tr>
        <td><strong>DP-600</strong></td>
        <td>Enterprise analytical solutions, Gold layer prep, and governed semantic models</td>
        <td>SQL, DAX, KQL, Direct Lake, TMDL, Git</td>
        <td>Fabric Analytics Engineers</td>
      </tr>
      <tr>
        <td><strong>DP-700</strong></td>
        <td>Large-scale ingestion, distributed Spark engineering, and streaming pipelines</td>
        <td>PySpark, Data Factory, Eventstreams, KQL</td>
        <td>Fabric Data Engineers</td>
      </tr>
    </tbody>
  </table>
</div>
<p>
  For a deeper side-by-side career comparison, read our <a href="/blog/dp-600-vs-dp-700-vs-dp-800-microsoft-fabric-certification-comparison">DP-600 vs DP-700 vs DP-800 certification comparison</a>.
</p>

<h2 id="exam-domains">2. Official DP-600 Exam Domains &amp; Skill Weightings</h2>
<p>
  The current DP-600 exam blueprint organizes all skills measured into three core domains. Use the weightings below to allocate your study hours proportionally throughout this <strong>DP-600 Study Guide 2026</strong>:
</p>
<div class="table-responsive">
  <table>
    <thead>
      <tr>
        <th>Exam Domain</th>
        <th>Exam Weight</th>
        <th>Key Technical Areas</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>1. Maintain a data analytics solution</strong></td>
        <td>25–30%</td>
        <td>Security (RLS/OLS/CLS), Purview governance, capacity CU management, Git, PBIP, TMDL, Deployment Pipelines, XMLA</td>
      </tr>
      <tr>
        <td><strong>2. Prepare data</strong></td>
        <td>45–50%</td>
        <td>OneLake catalog, Real-Time hub, Lakehouse vs. Warehouse, Dataflows Gen2, T-SQL transformations, Data quality, Star schema, KQL</td>
      </tr>
      <tr>
        <td><strong>3. Implement and manage semantic models</strong></td>
        <td>25–30%</td>
        <td>Direct Lake on OneLake vs. SQL endpoint, <code>TABLETRAITS()</code>, DAX, Calculation Groups, Incremental Refresh, Performance tuning</td>
      </tr>
    </tbody>
  </table>
</div>
<p>
  <em>Note: Weightings represent Microsoft's published exam blueprint ranges.</em> Notice that <strong>Prepare data</strong> accounts for nearly half the exam, while <strong>SQL</strong>, <strong>KQL</strong>, and <strong>DAX</strong> are tested across both conceptual and code-completion questions.
</p>

<hr />

<h2>Part I — Maintain a Data Analytics Solution (25–30%)</h2>

<h2 id="fabric-architecture">3. Microsoft Fabric Architecture &amp; OneLake Fundamentals</h2>
<p>
  Microsoft Fabric is built on a single, unified SaaS storage layer called <strong>OneLake</strong>, which stores analytical tables in open <strong>Delta-Parquet</strong> format. Every compute engine—Spark, T-SQL Warehouse, KQL Eventhouse (via OneLake availability), and Power BI Direct Lake—reads from the same underlying storage without duplicating data.
</p>

<figure style="margin: 2rem 0; text-align: center;">
  <img src="/images/blog/fabric_medallion_architecture.webp" alt="DP-600 Study Guide 2026 Microsoft Fabric Medallion Lakehouse and OneLake Architecture" style="width: 100%; max-width: 900px; border-radius: 8px; border: 1px solid var(--border);" />
  <figcaption style="font-size: 0.85rem; color: var(--muted); margin-top: 0.5rem;">Figure 1: Medallion Lakehouse &amp; OneLake Architecture covered in this DP-600 Study Guide 2026</figcaption>
</figure>

<ul>
  <li><strong>OneLake:</strong> Tenant-wide logical data lake built on ADLS Gen2, supporting cross-cloud <strong>Shortcuts</strong> (ADLS Gen2, AWS S3, Google Cloud Storage, Dataverse) and <strong>Database Mirroring</strong> (Azure SQL, Snowflake, Cosmos DB).</li>
  <li><strong>Lakehouse:</strong> Combines Spark engineering, unstructured file storage (<code>Files/</code>), and managed Delta tables (<code>Tables/</code>) with an auto-generated read-only SQL analytics endpoint.</li>
  <li><strong>Warehouse:</strong> Full distributed T-SQL engine supporting multi-table ACID transactions, stored procedures, DDL/DML, and Delta-Parquet storage under the hood.</li>
  <li><strong>Data Factory:</strong> Orchestration pipelines (Copy Activity, Notebook/Stored Proc activities) and low-code Dataflows Gen2 (Power Query M).</li>
  <li><strong>Real-Time Intelligence:</strong> Eventstreams for ingestion and Eventhouse KQL databases for sub-second streaming telemetry.</li>
  <li><strong>Power BI Semantic Models:</strong> Governed business logic, relationships, DAX measures, and Direct Lake high-speed analytics.</li>
</ul>

<p>A standard Medallion data flow in Fabric follows this progression:</p>
<pre><code class="language-text">Enterprise Sources (ERP, CRM, Azure SQL, S3, Eventstreams)
        │
        ▼  [Data Pipelines / Shortcuts / Mirroring / Eventstreams]
OneLake (Delta-Parquet Storage)
   ├── Bronze: Raw Append-Only Landing Zone
   ├── Silver: Cleansed, Deduplicated, Conformed Entities
   └── Gold:   Star Schema Fact &amp; Dimension Tables (V-Order Optimized)
        │
        ▼  [Direct Lake on OneLake / SQL Endpoint]
Governed Power BI Semantic Model (DAX, RLS, Calculation Groups)
        │
        ▼
Enterprise Power BI Reports &amp; Self-Service Analytics</code></pre>

<h3>V-Order, OPTIMIZE, and VACUUM Maintenance</h3>
<p>
  Exam scenarios frequently test Delta table maintenance for Direct Lake performance. <strong>V-Order</strong> is a write-time optimization applied to Parquet files that sorts, encodes, and compresses columns specifically for VertiPaq in-memory reading—dramatically accelerating Direct Lake cold-cache loads.
</p>
<ul>
  <li><strong><code>OPTIMIZE</code>:</strong> Compacts many small Parquet files into larger, well-sized files (eliminating the small-files problem that degrades Direct Lake and SQL performance).</li>
  <li><strong><code>VACUUM</code>:</strong> Removes obsolete, unreferenced Parquet files older than the retention threshold (default 7 days / 168 hours) to control OneLake storage costs.</li>
</ul>
<p>
  <em>Shortcut Caveat:</em> Shortcuts avoid copying data into OneLake, but they do not eliminate cross-region egress fees or bypass source authentication—always configure appropriate cloud connection credentials and evaluate network latency.
</p>

<h2 id="lakehouse-vs-warehouse">4. Fabric Lakehouse vs. Warehouse: Choosing the Right Architecture</h2>
<p>
  One of the highest-yield topics in this <strong>DP-600 Study Guide 2026</strong> is selecting between a Fabric Lakehouse and a Fabric Warehouse based on team skillset, ingestion format, and transaction needs.
</p>
<div class="table-responsive">
  <table>
    <thead>
      <tr>
        <th>Architectural Criterion</th>
        <th>Fabric Lakehouse</th>
        <th>Fabric Warehouse</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Primary Languages</strong></td>
        <td>PySpark, Spark SQL, Scala, R (plus read-only T-SQL endpoint)</td>
        <td>Full T-SQL (DDL, DML, Stored Procedures, Views, Functions)</td>
      </tr>
      <tr>
        <td><strong>Supported Data Types</strong></td>
        <td>Structured Delta tables + unstructured/semi-structured files (JSON, CSV, Parquet, images)</td>
        <td>Structured relational tables only</td>
      </tr>
      <tr>
        <td><strong>Multi-Table Transactions</strong></td>
        <td>Single-table Delta ACID guarantees</td>
        <td>Full multi-table ACID transactions</td>
      </tr>
      <tr>
        <td><strong>Cross-Database Querying</strong></td>
        <td>Via SQL analytics endpoint or Spark</td>
        <td>Native three-part naming (<code>[Lakehouse].[dbo].[Table]</code>)</td>
      </tr>
      <tr>
        <td><strong>Direct Lake Support</strong></td>
        <td>Direct Lake on OneLake &amp; Direct Lake on SQL endpoint</td>
        <td>Direct Lake on SQL endpoint (and OneLake integration)</td>
      </tr>
    </tbody>
  </table>
</div>
<p>
  <strong>Exam Rule of Thumb:</strong> Choose a <strong>Lakehouse</strong> when ingesting semi-structured JSON/files or using Spark notebooks. Choose a <strong>Warehouse</strong> when your team develops primarily in T-SQL, needs multi-table transactions, or manages a traditional relational Gold layer. Many enterprises combine both: Bronze/Silver in a Lakehouse, Gold served from a Warehouse.
</p>

<h2 id="security-governance">5. Security, Governance &amp; Capacity Management</h2>
<p>
  Enterprise security in Microsoft Fabric spans four distinct layers. A core takeaway of this <strong>DP-600 Study Guide 2026</strong> is that <em>semantic model security, SQL endpoint security, and OneLake storage security operate independently</em>.
</p>

<h3>1. Workspace Roles (Coarse-Grained Access)</h3>
<ul>
  <li><strong>Admin:</strong> Full control—manage capacity assignment, delete workspace, manage all roles and Git connections.</li>
  <li><strong>Member:</strong> Publish/share items, add Members/Contributors/Viewers, certify? (No—certification requires tenant admin approval).</li>
  <li><strong>Contributor:</strong> Create, edit, and run items; cannot manage workspace permissions or publish Power BI apps without permission.</li>
  <li><strong>Viewer:</strong> Read-only access to reports and items; cannot edit or execute underlying notebooks.</li>
</ul>
<p>Always grant the <strong>minimum workspace role</strong> required, and prefer <strong>Item-Level Permissions</strong> (e.g., <em>Read</em> + <em>Build</em> on a semantic model) when sharing with downstream report creators.</p>

<h3>2. Granular Data Security (RLS, OLS, CLS, DDM)</h3>
<ul>
  <li><strong>Row-Level Security (RLS):</strong> Filters rows dynamically based on user identity. Use a bridge/security mapping table with <code>USERPRINCIPALNAME()</code> in DAX (or <code>SESSION_USER</code> / <code>SUSER_SNAME()</code> in SQL Warehouse):
    <pre><code class="language-dax">'DimSecurityMap'[UserEmail] = USERPRINCIPALNAME()</code></pre>
  </li>
  <li><strong>Object-Level Security (OLS):</strong> Hides entire sensitive tables or columns (e.g., <code>EmployeeSalary</code>) in a semantic model so unauthorized users cannot see them in field lists or metadata. Configured via Tabular Editor or TMSL/TMDL.</li>
  <li><strong>Column-Level Security (CLS):</strong> Restricts <code>SELECT</code> access to specific columns in a Fabric Warehouse or SQL analytics endpoint using <code>GRANT SELECT ON dbo.Employees(Name, Dept) TO [AnalystRole]</code>.</li>
  <li><strong>Dynamic Data Masking (DDM):</strong> Masks sensitive values at query time in SQL Warehouse/SQL endpoint (e.g., showing <code>XXXX-1234</code> for credit cards) without altering stored data.</li>
  <li><strong>OneLake Data Access Roles:</strong> Folder- and table-level RBAC enforced directly on OneLake storage for users accessing Spark or OneLake APIs.</li>
</ul>

<h3>3. Governance, Endorsement &amp; Capacity Management</h3>
<ul>
  <li><strong>Microsoft Purview Sensitivity Labels:</strong> Classify items (e.g., <em>Confidential</em>, <em>Highly Confidential</em>) with labels that propagate downstream from Lakehouses to Power BI reports and Excel exports.</li>
  <li><strong>Endorsement:</strong> <strong>Promoted</strong> items can be marked by any item owner/contributor to signal readiness. <strong>Certified</strong> items require authorization from tenant-designated reviewers and represent the single source of truth.</li>
  <li><strong>Fabric Capacity (F-SKUs) &amp; CU Management:</strong> Monitor Capacity Units (CUs) with the <em>Microsoft Fabric Capacity Metrics</em> app. Understand <strong>Smoothing</strong> (spreading interactive/background spikes over time), <strong>Bursting</strong> (temporarily exceeding base CUs), and <strong>Throttling</strong> (delaying interactive queries or rejecting background jobs when overage persists).</li>
</ul>
<p>
  For a full capacity planning breakdown, see our <a href="/blog/microsoft-fabric-capacity-sizing-guide-2026">Microsoft Fabric Capacity Sizing 2026 F-SKU Guide</a> and <a href="/blog/microsoft-fabric-governance-purview-guide-2026">Fabric Governance &amp; Purview Guide</a>.
</p>

<h2 id="lifecycle-management">6. Version Control, PBIP, TMDL &amp; Deployment Pipelines</h2>
<p>
  Modern analytics engineering requires source-controlled, peer-reviewed deployments rather than manual <code>.pbix</code> uploads. This <strong>DP-600 Study Guide 2026</strong> highlights the end-to-end Git and CI/CD workflow expected on the exam:
</p>
<pre><code class="language-text">Feature Branch (Developer Workspace)
        │  [Save as PBIP / TMDL]
        ▼
Pull Request (Azure DevOps / GitHub) ──► Code Review &amp; BPA Validation
        │
        ▼  [Merge to main]
Dev Workspace ──► Test Workspace ──► Prod Workspace (Deployment Pipelines)</code></pre>
<ul>
  <li><strong>Power BI Project (<code>.pbip</code>):</strong> Splits reports and semantic models into structured folders of JSON and text files, enabling true Git diffing and multi-developer collaboration.</li>
  <li><strong>Tabular Model Definition Language (TMDL):</strong> Human-readable YAML-like text format for semantic model metadata (tables, relationships, DAX measures, roles). Expect exam questions on reviewing TMDL diffs in pull requests.</li>
  <li><strong>Fabric Git Integration:</strong> Connects workspaces directly to Azure DevOps or GitHub branches. Note that Git syncs item definitions (notebooks, semantic models, reports, warehouse schemas) but does <em>not</em> sync stored OneLake data.</li>
  <li><strong>Deployment Pipelines:</strong> Automate promotion across Dev → Test → Prod. Use <strong>Deployment Rules</strong> (data source rules and parameter rules) to automatically rebind Test/Prod semantic models to Test/Prod Lakehouses or Warehouses.</li>
  <li><strong>XMLA Endpoint:</strong> Enables external tools—<strong>Tabular Editor</strong> (TMDL editing, Best Practice Analyzer), <strong>DAX Studio</strong> (query profiling, Server Timings), and <strong>ALM Toolkit</strong> (schema comparison and partial deployment)—to connect directly to Premium/Fabric workspaces.</li>
</ul>

<hr />

<h2>Part II — Prepare Data for Analytics (45–50%)</h2>

<h2 id="data-discovery">7. Data Discovery, Ingestion &amp; Connection Management</h2>
<p>
  Because <strong>Prepare data</strong> is the heaviest domain in this <strong>DP-600 Study Guide 2026</strong>, you must know both how to discover existing assets and which ingestion tool fits each scenario.
</p>
<ul>
  <li><strong>OneLake Catalog:</strong> Central hub to discover, filter, and inspect endorsed (Promoted/Certified) Lakehouses, Warehouses, and semantic models across the tenant—preventing duplicate data silos.</li>
  <li><strong>Real-Time Hub:</strong> Unified discovery experience for streaming events, Eventstreams, Azure Event Hubs, and CDC feeds.</li>
  <li><strong>Choosing the Right Ingestion Tool:</strong>
    <ul>
      <li><strong>OneLake Shortcuts:</strong> Zero-copy virtual pointers to ADLS Gen2, S3, GCS, or internal workspaces. Best when data is already in Delta/Parquet and duplication is undesirable.</li>
      <li><strong>Database Mirroring:</strong> Near real-time continuous replication from Azure SQL DB, Snowflake, or Cosmos DB into OneLake Delta tables without building pipelines.</li>
      <li><strong>Dataflows Gen2:</strong> Power Query M visual transformations with staging support; best for citizen/analytics engineers doing low-code cleansing. Watch out for <strong>Query Folding</strong>—pushing filters and joins back to the source database improves performance.</li>
      <li><strong>Data Pipelines (Copy Activity):</strong> High-throughput batch ingestion across 100+ connectors, parameterized loops, and orchestration.</li>
      <li><strong>T-SQL <code>COPY INTO</code>:</strong> Fastest way to bulk-load Parquet or CSV files from Azure storage directly into a Fabric Warehouse.</li>
    </ul>
  </li>
</ul>

<h2 id="preparing-with-sql">8. Preparing Data with SQL, Window Functions &amp; SCDs</h2>
<p>
  DP-600 tests T-SQL proficiency in Fabric Warehouses and SQL analytics endpoints, especially aggregations, joins, <code>CTAS</code> (Create Table As Select), and <strong>window functions</strong>.
</p>
<p><em>Example 1: Deduplicating &amp; Ranking Latest Records with <code>ROW_NUMBER()</code></em></p>
<pre><code class="language-sql">WITH RankedOrders AS (
    SELECT
        OrderID,
        CustomerKey,
        OrderDate,
        SalesAmount,
        ROW_NUMBER() OVER (
            PARTITION BY OrderID
            ORDER BY ModifiedDate DESC
        ) AS RowNum
    FROM dbo.StagingOrders
)
SELECT OrderID, CustomerKey, OrderDate, SalesAmount
FROM RankedOrders
WHERE RowNum = 1;</code></pre>
<p>
  Know the difference between <code>ROW_NUMBER()</code> (unique sequential integers), <code>RANK()</code> (gaps after ties: 1, 1, 3), and <code>DENSE_RANK()</code> (no gaps after ties: 1, 1, 2), as well as <code>LAG()</code> / <code>LEAD()</code> for period-over-period comparisons. For a full deep dive, see our <a href="/blog/sql-window-functions-explained-the-ultimate-guide-2026-rownumber-rank-denserank-over-deep-dive">SQL Window Functions Explained guide</a>.
</p>

<h3>Slowly Changing Dimensions (SCD Type 1 vs. Type 2)</h3>
<ul>
  <li><strong>SCD Type 1:</strong> Overwrites old attribute values (e.g., fixing a typo in a customer email). No history is preserved.</li>
  <li><strong>SCD Type 2:</strong> Preserves historical accuracy by expiring the old row (<code>EffectiveEndDate</code>, <code>IsCurrent = 0</code>) and inserting a new row with a new <strong>surrogate key</strong> (<code>CustomerKey</code>) while keeping the natural/business key (<code>CustomerID</code>). Essential when historical sales must stay attributed to a customer's region at the time of purchase.</li>
</ul>

<h2 id="data-quality">9. Data Quality Validation, Deduplication &amp; Type Safety</h2>
<p>
  Before promoting tables to Gold, analytics engineers must profile and validate data quality. As emphasized throughout this <strong>DP-600 Study Guide 2026</strong>, common exam tasks include detecting orphan foreign keys, handling <code>NULL</code> values with <code>COALESCE()</code>, and converting types safely using <code>TRY_CAST()</code> or <code>TRY_CONVERT()</code> so malformed rows return <code>NULL</code> instead of failing the entire pipeline.
</p>
<pre><code class="language-sql">-- Detect orphan foreign keys in FactSales before Gold release
SELECT f.OrderID, f.ProductKey
FROM dbo.FactSales f
LEFT JOIN dbo.DimProduct p
    ON f.ProductKey = p.ProductKey
WHERE p.ProductKey IS NULL;</code></pre>
<div class="table-responsive">
  <table>
    <thead>
      <tr>
        <th>Quality Dimension</th>
        <th>Engineering Check</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Uniqueness</strong></td>
        <td>Verify primary/surrogate keys have <code>COUNT(*) = 1</code> in dimension tables</td>
      </tr>
      <tr>
        <td><strong>Completeness</strong></td>
        <td>Check required business columns and foreign keys for unexpected <code>NULL</code>s</td>
      </tr>
      <tr>
        <td><strong>Referential Integrity</strong></td>
        <td>Confirm every fact foreign key maps to a valid dimension row (use Unknown/-1 member if needed)</td>
      </tr>
      <tr>
        <td><strong>Reconciliation</strong></td>
        <td>Match Gold aggregate totals (revenue, row count) against Bronze/source systems</td>
      </tr>
    </tbody>
  </table>
</div>

<h2 id="star-schema">10. Implementing an Optimized Star Schema</h2>
<p>
  Every section of this <strong>DP-600 Study Guide 2026</strong> reinforces dimensional modeling: organize Gold analytical data into narrow, numeric <strong>Fact tables</strong> surrounded by descriptive <strong>Dimension tables</strong>.
</p>
<pre><code class="language-text">            ┌─────────────┐
            │   DimDate   │
            └──────┬──────┘
                   │ 1..*
┌─────────────┐    │    ┌──────────────┐
│ DimCustomer ├────┼────┤  DimProduct  │
└─────────────┘    │    └──────────────┘
                   ▼
            ┌─────────────┐
            │  FactSales  │
            └──────▲──────┘
                   │ 1..*
            ┌──────┴──────┐
            │  DimRegion  │
            └─────────────┘</code></pre>
<ul>
  <li><strong>Fact Tables:</strong> Store measurable events (<code>Quantity</code>, <code>Revenue</code>, <code>Cost</code>) and integer surrogate foreign keys (<code>DateKey</code>, <code>CustomerKey</code>). Keep facts narrow and avoid storing long text descriptions.</li>
  <li><strong>Dimension Tables:</strong> Store descriptive attributes for slicing, filtering, and grouping (<code>Category</code>, <code>Region</code>, <code>FiscalQuarter</code>).</li>
  <li><strong>Date Dimension (<code>DimDate</code>):</strong> Always build a dedicated, contiguous Date table marked as a Date Table in the semantic model—never rely on Power BI's auto date/time hidden tables.</li>
</ul>

<h2 id="querying-kql">11. Querying Real-Time Telemetry with KQL</h2>
<p>
  Kusto Query Language (KQL) is used in Fabric Eventhouses for high-velocity streaming and log analytics. In this <strong>DP-600 Study Guide 2026</strong>, focus on reading and completing piped KQL expressions:
</p>
<pre><code class="language-kql">WebEvents
| where Timestamp &gt;= ago(24h) and StatusCode &gt;= 400
| extend HourBucket = bin(Timestamp, 1h)
| summarize ErrorCount = count(), DistinctUsers = dcount(UserId) by HourBucket, EventType
| order by HourBucket desc, ErrorCount desc</code></pre>
<p>
  <strong>Key KQL Operators to Memorize:</strong> <code>where</code> (filter), <code>project</code> (select/rename columns), <code>extend</code> (create calculated column), <code>summarize</code> (group &amp; aggregate with <code>count()</code>, <code>sum()</code>, <code>dcount()</code>), <code>bin()</code> (time bucketing), <code>ago()</code> (relative time), and <code>join</code> / <code>lookup</code>.
</p>

<hr />

<h2>Part III — Implement and Manage Semantic Models (25–30%)</h2>

<h2 id="semantic-models">12. Enterprise Power BI Semantic Models</h2>
<p>
  An enterprise semantic model acts as the single governed calculation layer for Power BI, Excel Analyze in Excel, and paginated reports. Standardizing business logic inside the semantic model ensures that metrics like <code>Gross Margin %</code> produce identical numbers across every department.
</p>

<h2 id="storage-modes">13. Storage Modes: Import vs. DirectQuery vs. Direct Lake vs. Dual</h2>
<p>
  Choosing the right storage mode—and knowing when to mix modes in a <strong>Composite Model</strong>—is tested heavily in this <strong>DP-600 Study Guide 2026</strong>:
</p>
<div class="table-responsive">
  <table>
    <thead>
      <tr>
        <th>Feature</th>
        <th>Import Mode</th>
        <th>DirectQuery Mode</th>
        <th>Direct Lake Mode</th>
        <th>Dual Mode</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Data Storage</strong></td>
        <td>Copied &amp; compressed into VertiPaq RAM</td>
        <td>Remains in source; SQL pushed on demand</td>
        <td>Reads OneLake Delta-Parquet directly into RAM on demand</td>
        <td>Acts as Import or DirectQuery depending on query</td>
      </tr>
      <tr>
        <td><strong>Freshness</strong></td>
        <td>Scheduled/triggered refresh</td>
        <td>Real-time</td>
        <td>Near real-time (via Framing)</td>
        <td>Synced with Import schedule</td>
      </tr>
      <tr>
        <td><strong>Query Speed</strong></td>
        <td>Fastest</td>
        <td>Slowest (source-bound)</td>
        <td>Near-Import speed, zero copy</td>
        <td>Fast for dimension slicers</td>
      </tr>
      <tr>
        <td><strong>Best Use Case</strong></td>
        <td>Complex calculated tables, small/medium models</td>
        <td>Strict real-time or non-Fabric sources</td>
        <td>Large Fabric Lakehouse/Warehouse Gold tables</td>
        <td>Shared dimensions in Composite models</td>
      </tr>
    </tbody>
  </table>
</div>

<h2 id="direct-lake-variants">14. Direct Lake on OneLake vs. Direct Lake on SQL Analytics Endpoints</h2>
<p>
  <strong>CRITICAL EXAM BLUEPRINT DISTINCTION:</strong> You must know the behavioral differences between the two Direct Lake connection patterns:
</p>

<figure style="margin: 2rem 0; text-align: center;">
  <img src="/images/blog/advanced-power-bi-direct-lake-performance-tuning.webp" alt="DP-600 Study Guide 2026 Direct Lake Performance and Fallback Architecture" style="width: 100%; max-width: 900px; border-radius: 8px; border: 1px solid var(--border);" />
  <figcaption style="font-size: 0.85rem; color: var(--muted); margin-top: 0.5rem;">Figure 2: Direct Lake Memory Framing &amp; Fallback Architecture in DP-600 Study Guide 2026</figcaption>
</figure>

<div class="table-responsive">
  <table>
    <thead>
      <tr>
        <th>Capability</th>
        <th>Direct Lake on OneLake</th>
        <th>Direct Lake on SQL Analytics Endpoint</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>DirectQuery Fallback</strong></td>
        <td><strong>NO</strong> (Queries fail with an error if unsupported)</td>
        <td><strong>YES</strong> (Falls back to DirectQuery via SQL endpoint)</td>
      </tr>
      <tr>
        <td><strong>SQL Endpoint Dependency</strong></td>
        <td>None (reads OneLake Delta files directly)</td>
        <td>Depends on SQL analytics endpoint</td>
      </tr>
      <tr>
        <td><strong>SQL Views</strong></td>
        <td>Not supported (Delta tables only)</td>
        <td>Supported, but triggers DirectQuery fallback</td>
      </tr>
      <tr>
        <td><strong>Composite Modeling</strong></td>
        <td>Supported (can combine with Import tables)</td>
        <td>More restricted</td>
      </tr>
      <tr>
        <td><strong>Security Path</strong></td>
        <td>OneLake &amp; Semantic Model RLS/OLS</td>
        <td>SQL endpoint security (triggers fallback) &amp; Semantic Model RLS/OLS</td>
      </tr>
    </tbody>
  </table>
</div>
<p>
  When configuring Direct Lake on SQL endpoints, the <code>DirectLakeBehavior</code> property controls fallback: <code>Automatic</code> (falls back silently), <code>DirectLakeOnly</code> (errors instead of falling back—ideal for testing), and <code>DirectQueryOnly</code> (forces SQL queries for benchmarking).
</p>
<p>
  <strong>Framing &amp; Refresh:</strong> Direct Lake does not "import" data during a refresh; it performs <strong>Framing</strong>, updating metadata pointers to the latest Delta table snapshot. You can enable automatic framing ("Keep your Direct Lake data up to date") or trigger deterministic framing via REST API or Python <strong>Semantic Link (<code>sempy</code>)</strong> after Gold pipelines finish.
</p>

<h2 id="diagnosing-fallback">15. Diagnosing Direct Lake Fallback &amp; DMV Monitoring</h2>
<p>
  A critical troubleshooting skill in this <strong>DP-600 Study Guide 2026</strong> is identifying why a Direct Lake on SQL endpoint model falls back to DirectQuery. Common causes include: SQL endpoint RLS, Dynamic Data Masking (DDM), SQL views in the model, exceeding capacity memory/row-group guardrails, or unframed Delta tables.
</p>
<p>Execute this diagnostic DAX query in DAX Studio or Fabric Query View to inspect fallback status per table:</p>
<pre><code class="language-dax">EVALUATE TABLETRAITS()</code></pre>
<p>
  <em>Troubleshooting Workflow:</em> Run <code>TABLETRAITS()</code> → locate tables flagged for fallback → check for SQL views, SQL RLS, or DDM → verify capacity F-SKU memory limits → re-frame the semantic model → re-test. You can also inspect model metadata using DAX Info functions such as <code>EVALUATE INFO.VIEW.TABLES()</code> and <code>EVALUATE INFO.VIEW.MEASURES()</code>.
</p>

<h2 id="dax-measures">16. DAX Measures, Calculation Groups &amp; Dynamic Formatting</h2>
<p>
  Writing clean, context-aware DAX is essential for the final third of this <strong>DP-600 Study Guide 2026</strong>.
</p>

<h3>Core Financial &amp; Filter Context Measures</h3>
<pre><code class="language-dax">Total Revenue = SUM('FactSales'[Revenue])
Gross Profit = [Total Revenue] - SUM('FactSales'[Cost])
Gross Margin % = DIVIDE([Gross Profit], [Total Revenue], 0)

// Preserve existing slicers while adding a filter
Electronics Revenue =
CALCULATE(
    [Total Revenue],
    KEEPFILTERS('DimProduct'[Category] = "Electronics")
)

// Safe YoY Growth using VAR
Revenue YoY % =
VAR CurrentRev = [Total Revenue]
VAR PrevRev = CALCULATE([Total Revenue], SAMEPERIODLASTYEAR('DimDate'[Date]))
RETURN
DIVIDE(CurrentRev - PrevRev, PrevRev)</code></pre>

<h3>Calculation Groups &amp; Dynamic Format Strings</h3>
<p>
  <strong>Calculation Groups</strong> eliminate measure explosion (e.g., creating YTD, PY, and YoY% variants for 20 base measures). A single Calculation Group uses <code>SELECTEDMEASURE()</code> to apply time intelligence dynamically across any measure placed in a visual:
</p>
<pre><code class="language-dax">// Calculation Item: YTD
CALCULATE(SELECTEDMEASURE(), DATESYTD('DimDate'[Date]))

// Calculation Item: YoY % (with Dynamic Format String: "0.0%")
VAR CurrentVal = SELECTEDMEASURE()
VAR PriorVal = CALCULATE(SELECTEDMEASURE(), SAMEPERIODLASTYEAR('DimDate'[Date]))
RETURN
DIVIDE(CurrentVal - PriorVal, PriorVal)</code></pre>
<p>
  Also know <strong>Field Parameters</strong> (letting report users dynamically switch axes or measures in a visual without bookmarks) and <strong>Dynamic Format Strings for Measures</strong> (changing currency symbols or scaling between K/M/B per row context). Read more in our <a href="/blog/power-bi-calculation-groups-in-2026-enterprise-dax-architecture-dynamic-formatting-model-optimization">Power BI Calculation Groups 2026 guide</a>.
</p>

<h2 id="relationships-modeling">17. Relationships, Bridge Tables &amp; Composite Models</h2>
<p>
  When modeling many-to-many relationships (e.g., customers assigned to multiple sales territories), introduce a <strong>Bridge Table</strong> with one-to-many single-direction relationships rather than enabling bidirectional cross-filtering everywhere, which causes ambiguous filter paths and severe performance degradation.
</p>
<pre><code class="language-text">┌─────────────┐        ┌───────────────────────┐        ┌────────────┐
│ DimCustomer │ 1 ──*  │ CustomerSegmentBridge │  *── 1 │ DimSegment │
└─────────────┘        └───────────────────────┘        └────────────┘</code></pre>
<p>
  In <strong>Composite Models</strong> (e.g., mixing an Import summary table with a DirectQuery detail table), set shared dimension tables to <strong>Dual</strong> storage mode so slicer queries run from VertiPaq memory while detail queries push joins cleanly to the source.
</p>

<h2 id="optimizing-performance">18. Optimizing Semantic Model &amp; Report Performance</h2>
<p>
  Performance tuning is the final pillar of semantic model mastery in this <strong>DP-600 Study Guide 2026</strong>:
</p>
<ul>
  <li><strong>Model Optimization:</strong> Remove unused columns, avoid high-cardinality GUIDs/timestamps in fact tables (split date and time into separate columns), disable Auto Date/Time, and run Tabular Editor's <strong>Best Practice Analyzer (BPA)</strong>.</li>
  <li><strong>Incremental Refresh:</strong> Configure <code>RangeStart</code> and <code>RangeEnd</code> Power Query parameters on large Import/Hybrid tables to partition historical data and refresh only recent windows (optionally enabling <em>Detect data changes</em> and <em>Only refresh complete periods</em>).</li>
  <li><strong>DAX &amp; Query Tuning:</strong> Cache repeated expressions in <code>VAR</code>, avoid <code>FILTER(ALL(Table))</code> when filtering single columns, use <code>DIVIDE()</code> instead of <code>/</code>, and profile slow visuals using <strong>Performance Analyzer</strong> and <strong>DAX Studio Server Timings</strong> (checking Storage Engine vs. Formula Engine duration).</li>
</ul>

<hr />

<h2 id="hands-on-lab">19. Hands-On End-to-End DP-600 Practice Lab</h2>
<p>
  Before sitting for the exam, complete this end-to-end lab using the architecture in this <strong>DP-600 Study Guide 2026</strong>:
</p>
<ol>
  <li><strong>Lab 1 — Lakehouse &amp; Gold Star Schema:</strong> Ingest raw sales CSV/JSON into Bronze, deduplicate with T-SQL <code>ROW_NUMBER()</code> or PySpark into Silver, and write V-Order optimized <code>FactSales</code>, <code>DimDate</code>, <code>DimCustomer</code>, and <code>DimProduct</code> Delta tables in Gold.</li>
  <li><strong>Lab 2 — Direct Lake &amp; Diagnostics:</strong> Build a Direct Lake semantic model, add a Time Intelligence Calculation Group, and run <code>EVALUATE TABLETRAITS()</code> to confirm zero DirectQuery fallback.</li>
  <li><strong>Lab 3 — Security &amp; Governance:</strong> Implement dynamic RLS using <code>USERPRINCIPALNAME()</code>, apply a Purview sensitivity label, and promote the semantic model.</li>
  <li><strong>Lab 4 — CI/CD Lifecycle:</strong> Save as <code>.pbip</code>, inspect TMDL files in Git, and promote Dev → Test → Prod using a Deployment Pipeline with parameter/data source rules.</li>
</ol>

<hr />

<h2 id="practice-questions">20. DP-600 Scenario Practice Questions &amp; Four-Week Study Plan</h2>

<div class="faq-item">
  <h3>Question 1: Lakehouse vs. Warehouse</h3>
  <p><strong>Scenario:</strong> Your team receives nested JSON telemetry and CSV files, needs PySpark transformations, and wants to expose curated Delta tables for Direct Lake reporting. Which Fabric item should you choose?</p>
  <p><strong>Answer: Fabric Lakehouse.</strong> A Lakehouse natively supports unstructured/semi-structured files, PySpark notebooks, and Delta tables.</p>
</div>

<div class="faq-item">
  <h3>Question 2: Direct Lake on OneLake Fallback</h3>
  <p><strong>Scenario:</strong> A semantic model configured with Direct Lake on OneLake encounters an unsupported feature during a visual query. What happens?</p>
  <p><strong>Answer: The query returns an error.</strong> Direct Lake on OneLake does not support DirectQuery fallback (unlike Direct Lake on SQL analytics endpoints).</p>
</div>

<div class="faq-item">
  <h3>Question 3: Calculation Groups</h3>
  <p><strong>Scenario:</strong> Stakeholders request YTD, QTD, and YoY% variations for 15 financial measures without bloating the semantic model with 45 new measures. What should you implement?</p>
  <p><strong>Answer: A Calculation Group using <code>SELECTEDMEASURE()</code>.</strong> Calculation groups apply reusable time-intelligence logic dynamically across any selected measure.</p>
</div>

<div class="faq-item">
  <h3>Question 4: Diagnosing Fallback</h3>
  <p><strong>Scenario:</strong> A Direct Lake on SQL endpoint model is unexpectedly slow and generating SQL queries. Which DAX function identifies which tables are falling back?</p>
  <p><strong>Answer: <code>EVALUATE TABLETRAITS()</code>.</strong> It inspects Direct Lake compatibility and fallback status per table.</p>
</div>

<div class="faq-item">
  <h3>Question 5: Lifecycle Management</h3>
  <p><strong>Scenario:</strong> Developers need line-by-line Git code reviews for DAX measures and relationship edits before deploying to Production. Which format enables this?</p>
  <p><strong>Answer: Power BI Project (<code>.pbip</code>) with TMDL.</strong> TMDL stores semantic model metadata as human-readable text files.</p>
</div>

<h3>Four-Week DP-600 Study Plan</h3>
<div class="table-responsive">
  <table>
    <thead>
      <tr>
        <th>Week</th>
        <th>Focus Areas in This DP-600 Study Guide 2026</th>
        <th>Hands-On Milestone</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Week 1</strong></td>
        <td>OneLake, Lakehouse vs. Warehouse, Workspace Roles, RLS/OLS/CLS, Git, PBIP, TMDL, Deployment Pipelines</td>
        <td>Configure a Git-connected workspace with dynamic RLS and a Dev → Test → Prod pipeline.</td>
      </tr>
      <tr>
        <td><strong>Week 2</strong></td>
        <td>OneLake Catalog, Shortcuts, Mirroring, Dataflows Gen2, T-SQL Window Functions, SCD Type 2, Star Schema, KQL</td>
        <td>Build a Gold Star Schema and run KQL <code>summarize</code> queries in an Eventhouse.</td>
      </tr>
      <tr>
        <td><strong>Week 3</strong></td>
        <td>Import vs. DirectQuery vs. Direct Lake vs. Dual, Direct Lake on OneLake vs. SQL, DAX, Calculation Groups</td>
        <td>Create a Direct Lake semantic model with a Time Intelligence Calculation Group.</td>
      </tr>
      <tr>
        <td><strong>Week 4</strong></td>
        <td><code>TABLETRAITS()</code>, VertiPaq Analyzer, Performance Analyzer, Incremental Refresh, Full Mock Exams</td>
        <td>Eliminate fallback, tune slow DAX with <code>VAR</code>, and score 85%+ on practice assessments.</td>
      </tr>
    </tbody>
  </table>
</div>

<h3>Common DP-600 Mistakes to Avoid</h3>
<ul>
  <li><strong>Treating DP-600 like a visual formatting exam:</strong> DP-600 tests data architecture, SQL/KQL preparation, semantic modeling, and governance—not chart colors.</li>
  <li><strong>Assuming all Direct Lake models fall back to DirectQuery:</strong> Only Direct Lake on SQL endpoints falls back; Direct Lake on OneLake throws an error.</li>
  <li><strong>Ignoring KQL and Real-Time Intelligence:</strong> Expect KQL piping questions (<code>where</code>, <code>summarize</code>, <code>bin()</code>, <code>ago()</code>).</li>
  <li><strong>Skipping TMDL and Git workflows:</strong> Understand what Git syncs (definitions, not data) and how Deployment Rules rebind connections.</li>
</ul>

<h3>Frequently Asked Questions</h3>
<div class="faq-item">
  <h3>Is PL-300 required before DP-600?</h3>
  <p>No, PL-300 is not a prerequisite, though Power BI modeling and DAX experience make DP-600 preparation significantly faster.</p>
</div>
<div class="faq-item">
  <h3>What is the passing score for DP-600?</h3>
  <p>Microsoft requires a scaled passing score of <strong>700</strong> out of 1000, and the certification is valid for one year with free online renewal.</p>
</div>
<div class="faq-item">
  <h3>How should I use this DP-600 Study Guide 2026?</h3>
  <p>Follow the four-week roadmap above, build the hands-on Lakehouse and Direct Lake labs in a Fabric trial capacity, and verify every SQL, KQL, and DAX snippet yourself.</p>
</div>

<h2 id="references">Primary References &amp; Next Steps</h2>
<ul>
  <li><a href="https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-600" rel="noopener noreferrer">Official Microsoft DP-600 Exam Study Guide</a></li>
  <li><a href="https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview" rel="noopener noreferrer">Microsoft Fabric Direct Lake Overview</a></li>
  <li><a href="/blog/microsoft-fabric-onelake-architecture-guide">Microsoft Fabric OneLake Architecture Guide</a></li>
  <li><a href="/blog/microsoft-fabric-direct-lake-mode-architecture-fallback-elimination-enterprise-performance-tuning-2026">Direct Lake Performance &amp; Fallback Elimination</a></li>
  <li><a href="/blog/microsoft-fabric-architecture-explained-2026">Microsoft Fabric Architecture Explained</a></li>
  <li><a href="/portfolio">Datta Sable Analytics Portfolio</a></li>
</ul>

<p><em>Bookmark this <strong>DP-600 Study Guide 2026</strong> as your engineering reference while preparing for the Microsoft Fabric Analytics Engineer Associate certification.</em></p>
`;

function checkAdminBlogSeo(input: {
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  keyword: string;
}) {
  const kw = input.keyword.toLowerCase();
  const cleanTitle = input.title.toLowerCase();
  const cleanSlug = input.slug.toLowerCase();
  const cleanExcerpt = input.excerpt.toLowerCase();
  const textContent = input.content.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  const cleanContent = textContent.toLowerCase();
  const wordCount = textContent.split(/\s+/).filter(Boolean).length;

  const densityMatches = cleanContent.split(kw).length - 1;
  const density = wordCount > 0 ? (densityMatches / wordCount) * 100 : 0;

  const sentimentWords = [
    'best', 'great', 'easy', 'simple', 'ultimate', 'perfect', 'top', 'amazing', 'awesome', 'guide',
    'master', 'successful', 'build', 'high', 'performance', 'smart', 'clean', 'power', 'premium',
    'worst', 'bad', 'fix', 'avoid', 'mistake', 'error', 'warning', 'problem', 'fail', 'critical',
    'failure', 'issue', 'bottleneck', 'threat', 'risky', 'hard', 'difficult', 'troubleshooting',
    'tuning', 'comparison', 'choose', 'opportunities', 'career', 'roadmap', 'pass', 'exam', 'certification',
    'how',
  ];
  const powerWords = [
    'proven', 'guaranteed', 'powerful', 'secret', 'hack', 'ultimate', 'expert', 'advanced',
    'breakthrough', 'shocking', 'magic', 'instant', 'free', 'today', 'now', 'masterclass',
    'professional', 'enterprise', 'production-grade', 'architecting', 'reliability', 'troubleshooting',
    'tuning', 'complete', 'pass', 'preparation', 'questions', 'scenarios', 'certified', 'optimization',
    'guide', 'roadmap', 'mastery', 'manifesto',
  ];

  const checks = {
    title_kw: cleanTitle.includes(kw),
    slug_kw: cleanSlug.includes(kw.replace(/\s+/g, '-')),
    excerpt_kw: cleanExcerpt.includes(kw),
    beginning_kw: cleanContent.slice(0, 300).includes(kw),
    word_count: wordCount >= 600,
    subheading_kw: /<h[23][^>]*>[\s\S]*?<\/h[23]>/i.test(input.content) &&
      (input.content.match(/<h[23][^>]*>[\s\S]*?<\/h[23]>/gi) || []).some(h =>
        h.replace(/<[^>]*>/g, '').toLowerCase().includes(kw)
      ),
    image_alt_kw: /<img[^>]+alt=["'][^"']*dp-600 study guide 2026[^"']*["']/i.test(input.content),
    density: density >= 0.5 && density <= 2.5,
    internal_link: /href=["'](\/|https:\/\/dattasable\.com)/i.test(input.content),
    external_link: /href=["']https:\/\/(?!dattasable\.com)/i.test(input.content),
    title_start: cleanTitle.startsWith(kw) || cleanTitle.indexOf(kw) < 15,
    title_sentiment: sentimentWords.some(w => cleanTitle.includes(w)),
    title_power_word: powerWords.some(w => cleanTitle.includes(w)),
    title_number: /\d+/.test(input.title),
    content_toc: cleanContent.includes('table of contents'),
    content_media: input.content.includes('<img'),
  };

  return { wordCount, densityMatches, density: density.toFixed(2) + '%', checks };
}

async function main() {
  const blocksData = {
    focusedKeyword: FOCUS_KEYWORD,
    secondaryKeywords: [
      'DP-600 exam preparation',
      'Microsoft Fabric Analytics Engineer',
      'Direct Lake on OneLake vs SQL endpoint',
      'Fabric Lakehouse vs Warehouse',
      'DP-600 DAX and SQL',
      'Fabric KQL Real-Time Intelligence',
      'DP-600 practice questions',
      'PBIP and TMDL lifecycle management',
    ],
    seoTitle: TITLE,
    metaDescription: EXCERPT,
    canonicalUrl: 'https://dattasable.com/blog/dp-600-study-guide-2026',
  };

  const allPosts = await prisma.post.findMany({
    where: { slug: { not: 'dp-600-study-guide-2026' } },
    select: { blocks: true },
  });

  const otherKeywords = allPosts
    .map((p) => {
      if (p.blocks && typeof p.blocks === 'object') return (p.blocks as any).focusedKeyword || '';
      if (typeof p.blocks === 'string') {
        try {
          return JSON.parse(p.blocks).focusedKeyword || '';
        } catch {
          return '';
        }
      }
      return '';
    })
    .filter(Boolean);

  const seoResult = analyzeSeoContent({
    title: TITLE,
    slug: 'dp-600-study-guide-2026',
    content: CONTENT,
    excerpt: EXCERPT,
    keyword: FOCUS_KEYWORD,
    otherKeywords,
  });

  const blogSeoCheck = checkAdminBlogSeo({
    title: TITLE,
    slug: 'dp-600-study-guide-2026',
    content: CONTENT,
    excerpt: EXCERPT,
    keyword: FOCUS_KEYWORD,
  });

  console.log('analyzeSeoContent Score:', seoResult.score + '/100', 'Words:', seoResult.wordCount);
  const failedSeo = Object.entries(seoResult.categories).flatMap(([, checks]) =>
    checks.filter((c) => !c.passed).map((c) => c.label)
  );
  console.log('Failed analyzeSeoContent checks:', failedSeo);
  console.log('Admin Blog SEO check:', blogSeoCheck);

  if (seoResult.score !== 100 || Object.values(blogSeoCheck.checks).some((v) => !v)) {
    throw new Error('SEO score is not 100/100! Aborting DB update.');
  }

  const readTime = Math.max(10, Math.round(seoResult.wordCount / 220));

  const updated = await prisma.post.update({
    where: { slug: 'dp-600-study-guide-2026' },
    data: {
      title: TITLE,
      excerpt: EXCERPT,
      content: CONTENT.trim(),
      readTime,
      image: '/images/blog/dp-600-study-guide-2026.webp',
      blocks: blocksData,
    },
  });

  console.log('Successfully updated post:', updated.slug, 'ID:', updated.id, 'ReadTime:', updated.readTime);
}

main()
  .catch((err) => {
    console.error('Failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
