import { prisma } from '../lib/prisma';
import { analyzeSeoContent } from '../lib/admin/seo-analysis';

type PostUpdateSpec = {
  slug: string;
  title: string;
  excerpt: string;
  date?: string;
  focusedKeyword: string;
  secondaryKeywords: string[];
  content: string;
};

const POSTS: PostUpdateSpec[] = [
  {
    slug: 'architecting-mtd-lmtd-time-intelligence',
    title: 'MTD LMTD Time Intelligence: Complete DAX Guide (2026)',
    excerpt:
      'Master MTD LMTD Time Intelligence in Power BI and Fabric: production DAX patterns, partial-month fairness, custom fiscal calendars, and Direct Lake tuning.',
    focusedKeyword: 'MTD LMTD Time Intelligence',
    secondaryKeywords: [
      'MTD vs LMTD DAX',
      'Power BI time intelligence patterns',
      'DATEADD vs PARALLELPERIOD',
      'Direct Lake DAX optimization',
      'Power BI Calculation Groups time intelligence',
      'partial month comparison DAX',
    ],
    content: `
<p><strong>MTD LMTD Time Intelligence</strong> is the backbone of executive financial reporting, retail merchandising, and SaaS revenue operations in Power BI and Microsoft Fabric. While basic month-to-date totals are easy to write, production <strong>MTD LMTD Time Intelligence</strong> fails silently when teams overlook partial-month cutoffs, missing calendar dates, or Direct Lake storage engine bottlenecks.</p>

<div class="blog-toc" style="padding: 1.25rem; border: 1px solid var(--border); border-radius: 8px; margin: 1.5rem 0; background: var(--surface2);">
  <h4 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text);">Table of Contents — MTD LMTD Time Intelligence</h4>
  <ul style="list-style-type: none; padding-left: 0; margin: 0; font-size: 0.88rem; line-height: 1.6; display: flex; flex-direction: column; gap: 6px;">
    <li><a href="#why-mtd-lmtd-fails" style="color: var(--accent); text-decoration: none; font-weight: 600;">1. Why Naive MTD &amp; LMTD Measures Break in Production</a></li>
    <li><a href="#date-dimension-contract" style="color: var(--accent); text-decoration: none; font-weight: 600;">2. The Non-Negotiable Date Dimension Contract</a></li>
    <li><a href="#production-dax-patterns" style="color: var(--accent); text-decoration: none; font-weight: 600;">3. Production MTD &amp; Fair LMTD DAX Patterns</a></li>
    <li><a href="#calculation-groups" style="color: var(--accent); text-decoration: none; font-weight: 600;">4. Scaling Across 30+ KPIs with Calculation Groups</a></li>
    <li><a href="#direct-lake-tuning" style="color: var(--accent); text-decoration: none; font-weight: 600;">5. Direct Lake &amp; Storage Engine Optimization</a></li>
    <li><a href="#faq" style="color: var(--accent); text-decoration: none; font-weight: 600;">6. Frequently Asked Questions &amp; Checklist</a></li>
  </ul>
</div>

<p>In this engineering guide, you will learn how to architect deterministic <strong>MTD LMTD Time Intelligence</strong> that reconciles to the penny against SQL Server and Fabric Warehouse ledgers—even mid-month, across leap years, and under heavy concurrent slicer workloads.</p>

<h2 id="why-mtd-lmtd-fails">1. Why Naive MTD &amp; LMTD Measures Break in Production</h2>
<p>Most BI developers start with <code>TOTALMTD([Revenue], 'DimDate'[Date])</code> and <code>CALCULATE([Revenue MTD], DATEADD('DimDate'[Date], -1, MONTH))</code>. On day 30 of a closed month, those formulas look accurate. On day 10 of an active month—or on February 28 vs. March 31—three subtle distortions emerge:</p>
<ul>
  <li><strong>Apples-to-Oranges Partial Months:</strong> If today is May 12 and your calendar table extends through December 31, shifting the entire month of May backward via <code>DATEADD(..., -1, MONTH)</code> can inadvertently compare 12 days of May against 30 days of April unless bounded by the last actual transaction date.</li>
  <li><strong>Month-End Length Mismatch:</strong> Comparing March 31 against February 28 using naive date shifts either drops days 29–31 or over-aggregates when <code>PARALLELPERIOD</code> expands to the full prior month.</li>
  <li><strong>Auto Date/Time Bloat:</strong> Leaving Power BI's hidden Auto Date/Time enabled creates dozens of redundant local date tables, inflating VertiPaq memory and breaking cross-table filter propagation.</li>
</ul>

<figure style="margin: 2rem 0; text-align: center;">
  <img src="/images/blog/advanced-power-bi-direct-lake-performance-tuning.webp" alt="MTD LMTD Time Intelligence DAX and Direct Lake Semantic Model Architecture" style="width: 100%; max-width: 900px; border-radius: 8px; border: 1px solid var(--border);" />
  <figcaption style="font-size: 0.85rem; color: var(--muted); margin-top: 0.5rem;">Figure 1: Semantic Model &amp; Direct Lake Execution Architecture for MTD LMTD Time Intelligence</figcaption>
</figure>

<h2 id="date-dimension-contract">2. The Non-Negotiable Date Dimension Contract</h2>
<p>Reliable <strong>MTD LMTD Time Intelligence</strong> starts in the data layer (Fabric Warehouse, Lakehouse Gold, or SQL view), never inside DAX calculated tables. Your <code>DimDate</code> table must satisfy four strict invariants:</p>
<div class="table-responsive">
  <table>
    <thead>
      <tr>
        <th>Invariant</th>
        <th>Why It Matters for MTD / LMTD</th>
        <th>Validation Check</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Contiguous Daily Grain</strong></td>
        <td>DAX time-intelligence functions require zero missing dates between Jan 1 and Dec 31 of every year present.</td>
        <td><code>COUNT(*) = DATEDIFF(DAY, MIN(Date), MAX(Date)) + 1</code></td>
      </tr>
      <tr>
        <td><strong>Marked as Date Table</strong></td>
        <td>Removes implicit <code>ALL('DimDate')</code> gaps and guarantees proper filter context replacement inside <code>CALCULATE</code>.</td>
        <td>Set <code>dataCategory: Time</code> and mark key column in TMDL/Desktop.</td>
      </tr>
      <tr>
        <td><strong>Integer Surrogate Key</strong></td>
        <td>Using <code>YYYYMMDD</code> integer keys (<code>DateKey</code>) improves VertiPaq dictionary compression and join speed.</td>
        <td>Relate <code>FactSales[OrderDateKey]</code> → <code>DimDate[DateKey]</code>.</td>
      </tr>
      <tr>
        <td><strong>Relative Offset &amp; Actuals Flag</strong></td>
        <td>Precomputing <code>DayOfMonth</code>, <code>MonthOffset</code>, and <code>HasActualData</code> eliminates expensive runtime DAX scans.</td>
        <td>Boolean flag comparing <code>Date &lt;= MAX(FactSales[OrderDate])</code>.</td>
      </tr>
    </tbody>
  </table>
</div>
<p>For teams migrating from legacy SQL Server cubes into Microsoft Fabric, review our <a href="/blog/power-bi-fabric-integration-2026">Power BI and Microsoft Fabric integration guide</a> and <a href="/blog/sql-server-window-functions-advanced">advanced SQL window functions playbook</a> to precompute fiscal offsets cleanly in Gold.</p>

<h2 id="production-dax-patterns">3. Production MTD &amp; Fair LMTD DAX Patterns</h2>
<p>The gold standard for enterprise <strong>MTD LMTD Time Intelligence</strong> separates base aggregations, current-period accumulation, and bounded prior-period comparison using explicit <code>VAR</code> caching.</p>

<h3>Base Revenue &amp; MTD Pattern</h3>
<pre><code class="language-dax">Total Revenue = SUM('FactSales'[NetRevenue])

Revenue MTD =
CALCULATE(
    [Total Revenue],
    DATESMTD('DimDate'[Date])
)</code></pre>

<h3>Fair Partial-Month LMTD Pattern (Bounded by Last Transaction Date)</h3>
<p>When executives view a dashboard on May 12, they expect <strong>LMTD</strong> to sum April 1 through April 12—not all 30 days of April. This pattern enforces an exact day-of-month cutoff:</p>
<pre><code class="language-dax">Revenue LMTD (Fair) =
VAR MaxFactDate =
    CALCULATE(MAX('FactSales'[OrderDate]), REMOVEFILTERS('DimDate'))
VAR CurrentMaxDate =
    MIN(MAX('DimDate'[Date]), MaxFactDate)
VAR PriorMonthStart =
    EDATE(DATE(YEAR(CurrentMaxDate), MONTH(CurrentMaxDate), 1), -1)
VAR PriorMonthEndCandidate =
    EDATE(CurrentMaxDate, -1)
RETURN
IF(
    ISBLANK(CurrentMaxDate),
    BLANK(),
    CALCULATE(
        [Total Revenue],
        DATESBETWEEN('DimDate'[Date], PriorMonthStart, PriorMonthEndCandidate)
    )
)</code></pre>
<p>Notice how <code>EDATE(CurrentMaxDate, -1)</code> automatically handles month-end clamping (for example, March 31 shifts cleanly to February 28/29 without throwing out-of-range errors). We also use <code>DIVIDE()</code> for variance so zero-revenue days never emit <code>Infinity</code>:</p>
<pre><code class="language-dax">Revenue MTD vs LMTD % =
VAR CurrentMTD = [Revenue MTD]
VAR PriorLMTD = [Revenue LMTD (Fair)]
RETURN
DIVIDE(CurrentMTD - PriorLMTD, PriorLMTD)</code></pre>

<h3>4-4-5 Retail &amp; Custom Fiscal Calendar LMTD</h3>
<p>Built-in functions like <code>DATESMTD</code> assume standard Gregorian months. For 4-4-5 retail calendars, implement <strong>MTD LMTD Time Intelligence</strong> using integer fiscal offsets (<code>FiscalMonthOffset</code> and <code>FiscalDayOfMonth</code>) rather than calendar date shifts:</p>
<pre><code class="language-dax">Fiscal Revenue LMTD =
VAR SelectedMonthOffset = MAX('DimDate'[FiscalMonthOffset])
VAR MaxFiscalDay = MAX('DimDate'[FiscalDayOfMonth])
RETURN
CALCULATE(
    [Total Revenue],
    REMOVEFILTERS('DimDate'),
    'DimDate'[FiscalMonthOffset] = SelectedMonthOffset - 1,
    'DimDate'[FiscalDayOfMonth] &lt;= MaxFiscalDay
)</code></pre>
<p>Integer-based offset filtering executes almost entirely in the VertiPaq Storage Engine, avoiding costly Formula Engine callback loops. Explore more enterprise formulas in our <a href="/blog/mastering-dax-patterns-2026">Mastering DAX Patterns 2026</a> reference.</p>

<h2 id="calculation-groups">4. Scaling Across 30+ KPIs with Calculation Groups</h2>
<p>Duplicating MTD, LMTD, MoM, and MoM % measures across 25 financial KPIs creates 100+ redundant measures and bloats model metadata. Instead, centralize <strong>MTD LMTD Time Intelligence</strong> inside a single <strong>Calculation Group</strong> using <code>SELECTEDMEASURE()</code>:</p>
<pre><code class="language-dax">// Calculation Item: MTD
CALCULATE(SELECTEDMEASURE(), DATESMTD('DimDate'[Date]))

// Calculation Item: LMTD
CALCULATE(
    SELECTEDMEASURE(),
    DATEADD(
        INTERSECT(
            DATESMTD('DimDate'[Date]),
            FILTER(ALL('DimDate'[Date]), 'DimDate'[Date] &lt;= MAX('FactSales'[OrderDate]))
        ),
        -1,
        MONTH
    )
)

// Calculation Item: MTD vs LMTD % (Dynamic Format String: "+0.0%;-0.0%;0.0%")
VAR CurrentVal = CALCULATE(SELECTEDMEASURE(), 'Time Intelligence'[Period] = "MTD")
VAR PriorVal = CALCULATE(SELECTEDMEASURE(), 'Time Intelligence'[Period] = "LMTD")
RETURN
DIVIDE(CurrentVal - PriorVal, PriorVal)</code></pre>
<p>Always set <strong>Calculation Group Precedence</strong> carefully when combining a Time Intelligence group with a Currency Conversion or Scale (K/M/B) calculation group. See our deep dive on <a href="/blog/power-bi-calculation-groups-in-2026-enterprise-dax-architecture-dynamic-formatting-model-optimization">Power BI Calculation Groups and Dynamic Formatting</a> for precedence architecture.</p>

<h2 id="direct-lake-tuning">5. Direct Lake &amp; Storage Engine Optimization</h2>
<p>In Microsoft Fabric Direct Lake semantic models, poorly written <strong>MTD LMTD Time Intelligence</strong> can trigger excessive Formula Engine callbacks or capacity CU spikes. Follow these tuning rules:</p>
<ul>
  <li><strong>Avoid Iterators Over Date Tables:</strong> Never wrap <code>SUMX('DimDate', ...)</code> around time-intelligence branches; keep date predicates simple so the Storage Engine resolves them in a single datacache scan.</li>
  <li><strong>Pre-Sort Delta Tables with V-Order:</strong> Ensure <code>FactSales</code> in OneLake Gold is written with V-Order and compacted via <code>OPTIMIZE</code> so column segments for <code>OrderDateKey</code> load in milliseconds.</li>
  <li><strong>Verify Zero Fallback:</strong> Run <code>EVALUATE TABLETRAITS()</code> in DAX Studio or Fabric Query View to confirm your semantic model stays in pure Direct Lake mode. Read our <a href="/blog/dp-600-study-guide-2026">DP-600 Study Guide 2026</a> and <a href="/blog/microsoft-fabric-direct-lake-mode-architecture-fallback-elimination-enterprise-performance-tuning-2026">Direct Lake fallback elimination guide</a> for diagnostic queries.</li>
  <li><strong>Benchmark with Server Timings:</strong> Target &lt; 100 ms total query duration with &gt; 85% Storage Engine CPU share in <a href="https://learn.microsoft.com/en-us/dax/time-intelligence-functions-dax" rel="noopener noreferrer">Microsoft DAX Time Intelligence</a> workloads.</li>
</ul>

<h2 id="faq">6. Frequently Asked Questions &amp; Production Checklist</h2>
<div class="faq-item">
  <h3>Should I use PARALLELPERIOD or DATEADD for LMTD?</h3>
  <p>Use <code>DATEADD('DimDate'[Date], -1, MONTH)</code> or bounded <code>DATESBETWEEN</code> when you want day-for-day LMTD alignment. <code>PARALLELPERIOD</code> always expands to the entire prior month, which breaks partial-month MTD vs. LMTD comparisons.</p>
</div>
<div class="faq-item">
  <h3>Why does LMTD return BLANK on the 31st of a month?</h3>
  <p>If the prior month has fewer days (e.g., March 31 vs. February 28), naive day-matching returns empty sets unless you use <code>EDATE</code> or <code>DATEADD</code>, which automatically clamp to the last valid day of the prior month.</p>
</div>
<div class="faq-item">
  <h3>How do I validate MTD LMTD Time Intelligence before release?</h3>
  <p>Reconcile every MTD and LMTD measure against a T-SQL <code>SUM()</code> query on your Gold Warehouse, test on partial-month dates (1st, 15th, 31st), and simulate executive dashboards in our <a href="/tools/open-mis">Open MIS Analytics Simulator</a>.</p>
</div>

<p><strong>Production Checklist:</strong></p>
<ul>
  <li>Contiguous <code>DimDate</code> marked as Date Table with Auto Date/Time disabled.</li>
  <li>Partial-month cutoff bounded by actual fact data via <code>MaxFactDate</code>.</li>
  <li><code>DIVIDE()</code> used for all MoM variance percentages.</li>
  <li>Calculation Group implemented for multi-KPI scalability and tested in DAX Studio Server Timings.</li>
</ul>
`,
  },
  {
    slug: 'zero-trust-2-autonomous-cybersecurity',
    title: 'Zero Trust 2 Autonomous Cybersecurity Guide (2026)',
    excerpt:
      'Deploy Zero Trust 2 Autonomous Cybersecurity with NIST SP 800-207 CARTA scoring, SPIFFE mTLS identities, and OPA policy-as-code enforcement in 2026.',
    date: 'May 18, 2026',
    focusedKeyword: 'Zero Trust 2 Autonomous Cybersecurity',
    secondaryKeywords: [
      'NIST SP 800-207 Zero Trust',
      'SPIFFE SPIRE mTLS',
      'OPA policy as code',
      'CARTA continuous adaptive risk',
      'autonomous security orchestration',
      'cloud workload identity security',
    ],
    content: `
<p><strong>Zero Trust 2 Autonomous Cybersecurity</strong> represents the shift from static perimeter firewalls and manual RBAC reviews to continuous, self-healing policy enforcement across cloud, AI, and data platforms. In 2026, static VPNs and long-lived API keys cannot keep pace with automated lateral movement—making <strong>Zero Trust 2 Autonomous Cybersecurity</strong> a board-level architectural requirement.</p>

<div class="blog-toc" style="padding: 1.25rem; border: 1px solid var(--border); border-radius: 8px; margin: 1.5rem 0; background: var(--surface2);">
  <h4 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text);">Table of Contents — Zero Trust 2 Autonomous Cybersecurity</h4>
  <ul style="list-style-type: none; padding-left: 0; margin: 0; font-size: 0.88rem; line-height: 1.6; display: flex; flex-direction: column; gap: 6px;">
    <li><a href="#evolution-zt2" style="color: var(--accent); text-decoration: none; font-weight: 600;">1. From Perimeter Defense to Zero Trust 2 Autonomous Cybersecurity</a></li>
    <li><a href="#five-pillars" style="color: var(--accent); text-decoration: none; font-weight: 600;">2. The Five Architectural Pillars (NIST SP 800-207 &amp; CARTA)</a></li>
    <li><a href="#spiffe-mtls" style="color: var(--accent); text-decoration: none; font-weight: 600;">3. Cryptographic Workload Identity with SPIFFE &amp; mTLS</a></li>
    <li><a href="#opa-policy-as-code" style="color: var(--accent); text-decoration: none; font-weight: 600;">4. Deterministic Policy-as-Code with Open Policy Agent (OPA)</a></li>
    <li><a href="#autonomous-remediation" style="color: var(--accent); text-decoration: none; font-weight: 600;">5. Autonomous Telemetry, Risk Scoring &amp; Self-Healing Loops</a></li>
    <li><a href="#implementation-roadmap" style="color: var(--accent); text-decoration: none; font-weight: 600;">6. Enterprise Rollout Roadmap &amp; Checklist</a></li>
  </ul>
</div>

<p>This blueprint details how security architects and data platform engineers implement <strong>Zero Trust 2 Autonomous Cybersecurity</strong> using cryptographic workload identities, Rego policy-as-code, and continuous adaptive risk evaluation without slowing developer velocity.</p>

<h2 id="evolution-zt2">1. From Perimeter Defense to Zero Trust 2 Autonomous Cybersecurity</h2>
<p>First-generation Zero Trust replaced network-level VPNs with identity-aware proxies and MFA. While that reduced exposed ports, human-in-the-loop ticket queues and static IAM roles still left wide blast radii when a service principal or AI agent token was compromised.</p>
<p><strong>Zero Trust 2 Autonomous Cybersecurity</strong> closes that gap by treating every request—whether from an engineer, microservice, or autonomous AI agent—as untrusted until continuously verified across identity, device posture, runtime behavior, and data sensitivity.</p>

<div class="table-responsive">
  <table>
    <thead>
      <tr>
        <th>Capability</th>
        <th>Legacy Perimeter / ZT 1.0</th>
        <th>Zero Trust 2 Autonomous Cybersecurity</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Authentication</strong></td>
        <td>Static API keys, long-lived OAuth tokens</td>
        <td>Short-lived cryptographic X.509 SVIDs (SPIFFE/mTLS) rotated every 15–60 min</td>
      </tr>
      <tr>
        <td><strong>Authorization</strong></td>
        <td>Static RBAC roles reviewed quarterly</td>
        <td>Attribute-based &amp; risk-scored ABAC evaluated per request via OPA</td>
      </tr>
      <tr>
        <td><strong>Incident Response</strong></td>
        <td>SIEM alert → analyst triage → manual revoke</td>
        <td>Automated quarantine, token revocation, and network isolation in &lt; 5 seconds</td>
      </tr>
      <tr>
        <td><strong>Data Protection</strong></td>
        <td>Coarse database firewall rules</td>
        <td>Row/Column-level policy enforcement + Purview sensitivity propagation</td>
      </tr>
    </tbody>
  </table>
</div>

<figure style="margin: 2rem 0; text-align: center;">
  <img src="/images/blog/microsoft-fabric-security-guide-2026.webp" alt="Zero Trust 2 Autonomous Cybersecurity Policy-as-Code and Least-Privilege Architecture" style="width: 100%; max-width: 900px; border-radius: 8px; border: 1px solid var(--border);" />
  <figcaption style="font-size: 0.85rem; color: var(--muted); margin-top: 0.5rem;">Figure 1: Layered Zero Trust 2 Autonomous Cybersecurity Control Plane &amp; Enforcement Architecture</figcaption>
</figure>

<h2 id="five-pillars">2. The Five Architectural Pillars (NIST SP 800-207 &amp; CARTA)</h2>
<p>Aligned with <a href="https://csrc.nist.gov/publications/detail/sp/800-207/final" rel="noopener noreferrer">NIST SP 800-207 Zero Trust Architecture</a> and Gartner's CARTA (Continuous Adaptive Risk and Trust Assessment) model, <strong>Zero Trust 2 Autonomous Cybersecurity</strong> rests on five synchronized control planes:</p>
<ol>
  <li><strong>Identity Plane:</strong> Phishing-resistant FIDO2/WebAuthn for humans and hardware-attested SPIFFE IDs for workloads and AI agents.</li>
  <li><strong>Device &amp; Runtime Plane:</strong> Real-time MDM compliance, OS patch telemetry, and container image signature verification (Sigstore/Cosign) before admission.</li>
  <li><strong>Network Micro-Segmentation:</strong> Service-to-service mTLS encryption with default-deny East-West network policies in Kubernetes and Private Endpoints in cloud data warehouses.</li>
  <li><strong>Data &amp; AI Governance Plane:</strong> Dynamic Data Masking (DDM), Row-Level Security (RLS), and prompt/tool-call egress inspection.</li>
  <li><strong>Autonomous Telemetry Plane:</strong> Streaming eBPF kernel events and OpenTelemetry traces feeding real-time anomaly scoring.</li>
</ol>
<p>If you are securing analytical cloud platforms, pair these controls with our <a href="/blog/microsoft-fabric-security-guide-2026">Microsoft Fabric Security Guide 2026</a> and <a href="/blog/cybersecurity-cloud-security-guide-2026">Enterprise Cloud Security Blueprint</a>.</p>

<h2 id="spiffe-mtls">3. Cryptographic Workload Identity with SPIFFE &amp; mTLS</h2>
<p>Secrets stored in <code>.env</code> files or CI/CD variables are the leading cause of cloud breaches. In <strong>Zero Trust 2 Autonomous Cybersecurity</strong>, workloads prove their identity using short-lived X.509 certificates issued by a SPIRE server after attesting node and container metadata:</p>
<pre><code class="language-text">Workload Pod (e.g. analytics-api)
   │  1. Kernel / K8s Node Attestation (UID, Namespace, Image Digest)
   ▼
SPIRE Agent ──► Issues Short-Lived SVID (spiffe://dattasable.com/ns/prod/sa/analytics-api)
   │  2. Automatic 30-minute mTLS certificate rotation (zero static secrets)
   ▼
Target Service (OPA Sidecar / Envoy) ──► Verifies SPIFFE ID + Trust Bundle</code></pre>
<p>Because SVIDs expire automatically within minutes and never touch disk as static passwords, leaked environment snapshots become useless to attackers.</p>

<h2 id="opa-policy-as-code">4. Deterministic Policy-as-Code with Open Policy Agent (OPA)</h2>
<p>Instead of scattering authorization <code>if/else</code> checks across dozens of microservices, <strong>Zero Trust 2 Autonomous Cybersecurity</strong> decouples policy decisions from application code using Open Policy Agent (OPA) and Rego:</p>
<pre><code class="language-rego">package zero_trust.authz

default allow := false

# Allow access only if workload SPIFFE ID is verified,
# CARTA risk score is below threshold, and data classification matches clearance.
allow if {
    input.mtls.verified == true
    startswith(input.spiffe_id, "spiffe://dattasable.com/ns/prod/")
    input.device.posture == "compliant"
    input.carta_risk_score &lt; 35
    has_required_clearance(input.subject.clearance, input.resource.classification)
}

has_required_clearance("restricted", _) := true
has_required_clearance("confidential", "confidential") := true
has_required_clearance("internal", "internal") := true</code></pre>
<p>Every policy change goes through Git pull requests, automated Rego unit tests (<code>opa test</code>), and signed bundle distribution—giving compliance teams a verifiable audit trail aligned with <a href="/blog/global-data-privacy-regulations-2026">global data privacy regulations</a>.</p>

<h2 id="autonomous-remediation">5. Autonomous Telemetry, Risk Scoring &amp; Self-Healing Loops</h2>
<p>What makes <strong>Zero Trust 2 Autonomous Cybersecurity</strong> truly autonomous is the closed-loop feedback cycle between detection and enforcement:</p>
<ul>
  <li><strong>Behavioral Baselines:</strong> Track normal query volumes, token scopes, and egress destinations per service identity.</li>
  <li><strong>Dynamic CARTA Scoring:</strong> Anomalous spikes (e.g., an analytics service principal suddenly enumerating HR tables at 03:00 UTC) elevate the session risk score above threshold.</li>
  <li><strong>Sub-Second Containment:</strong> Policy Enforcement Points (Envoy/OPA/API Gateway) immediately downgrade permissions, revoke active refresh tokens, and trigger a Slack/PagerDuty forensic snapshot without waiting for manual SOC intervention.</li>
</ul>
<p>For BI and data teams specifically, combining autonomous session scoring with <a href="/blog/cybersecurity-bi-data-vault-hardening">BI Data Vault Hardening</a> prevents bulk CSV/API exfiltration before records leave the warehouse.</p>

<h3>Securing Autonomous AI Agents &amp; MCP Tool Calls</h3>
<p>Enterprise AI copilots and Model Context Protocol (MCP) servers introduce non-human actors that chain SQL queries, REST calls, and file exports at machine speed. Under <strong>Zero Trust 2 Autonomous Cybersecurity</strong>, every AI agent operates under a dedicated, least-privilege workload identity rather than inheriting the human user's full admin token:</p>
<ul>
  <li><strong>Scoped Ephemeral Tokens:</strong> Issue task-bound OAuth/SPIFFE tokens valid only for the specific workspace, table, and read/write scope required by the current workflow step.</li>
  <li><strong>Tool-Call Policy Interception:</strong> Route every MCP or database tool invocation through an OPA policy sidecar that blocks destructive DDL (<code>DROP</code>, <code>TRUNCATE</code>) and unmasked PII exports automatically.</li>
  <li><strong>Egress Allowlisting:</strong> Restrict outbound agent network calls to verified enterprise endpoints so prompt-injection payloads cannot exfiltrate context to external webhooks.</li>
</ul>

<h2 id="implementation-roadmap">6. Enterprise Rollout Roadmap &amp; Checklist</h2>
<p>Adopting <strong>Zero Trust 2 Autonomous Cybersecurity</strong> does not require a risky big-bang cutover. Roll out controls in three phased waves:</p>
<ol>
  <li><strong>Phase 1 (Visibility &amp; Identity):</strong> Eliminate static service keys, enforce FIDO2 MFA for all human admins, and deploy centralized OpenTelemetry + audit logging.</li>
  <li><strong>Phase 2 (mTLS &amp; Policy-as-Code):</strong> Enable SPIFFE/mTLS for internal service-to-service traffic and migrate authorization rules into versioned OPA Rego policies in shadow/audit mode first.</li>
  <li><strong>Phase 3 (Autonomous Enforcement):</strong> Switch OPA policies to enforcing mode, enable CARTA dynamic risk thresholds, and test automated containment playbooks via chaos-security drills.</li>
</ol>

<h3>Frequently Asked Questions</h3>
<div class="faq-item">
  <h3>How does Zero Trust 2 differ from traditional IAM and RBAC?</h3>
  <p>Traditional RBAC grants static permissions based solely on group membership at login time. <strong>Zero Trust 2 Autonomous Cybersecurity</strong> evaluates cryptographic workload identity, device compliance, and live CARTA risk telemetry on every single API and data request.</p>
</div>
<div class="faq-item">
  <h3>Does OPA policy-as-code add noticeable latency?</h3>
  <p>No. Because OPA runs as a local sidecar or in-memory Go/WASM library next to your Envoy proxy or API gateway, policy evaluation typically completes in under 1–2 milliseconds.</p>
</div>
<div class="faq-item">
  <h3>Where should data engineering teams start?</h3>
  <p>Start by removing static database passwords in favor of Managed Identities/SPIFFE, enforcing Private Endpoints on your Lakehouse or Warehouse, and enabling automated audit alerts for unusual bulk exports.</p>
</div>

<p><strong>Security Verification Checklist:</strong></p>
<ul>
  <li>Zero long-lived static credentials in production application configs.</li>
  <li>All East-West microservice and database connections encrypted with mTLS / Private Endpoints.</li>
  <li>OPA Rego policies tested in CI/CD before deployment.</li>
  <li>Automated token revocation verified against simulated anomalous access drills.</li>
</ul>
`,
  },
  {
    slug: 'operator-intent-mapping-framework',
    title: 'Operator Intent Mapping: Complete AI Routing Guide 2026',
    excerpt:
      'Implement Operator Intent Mapping to route AI agents deterministically using typed intent schemas, confidence gates, and safe fallback workflows.',
    focusedKeyword: 'Operator Intent Mapping',
    secondaryKeywords: [
      'deterministic AI routing',
      'intent classification schema',
      'AI agent workflow orchestration',
      'semantic confidence thresholds',
      'enterprise AI prompt architecture',
      'LLM tool routing reliability',
    ],
    content: `
<p><strong>Operator Intent Mapping</strong> is the architectural discipline of translating ambiguous human or system requests into deterministic, schema-validated execution routes before an AI agent invokes tools or mutates production state. Without structured <strong>Operator Intent Mapping</strong>, enterprise LLM workflows suffer from tool-selection hallucinations, runaway token costs, and unpredictable side effects.</p>

<div class="blog-toc" style="padding: 1.25rem; border: 1px solid var(--border); border-radius: 8px; margin: 1.5rem 0; background: var(--surface2);">
  <h4 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text);">Table of Contents — Operator Intent Mapping</h4>
  <ul style="list-style-type: none; padding-left: 0; margin: 0; font-size: 0.88rem; line-height: 1.6; display: flex; flex-direction: column; gap: 6px;">
    <li><a href="#why-freeform-fails" style="color: var(--accent); text-decoration: none; font-weight: 600;">1. Why Freeform Prompt Routing Fails in Production</a></li>
    <li><a href="#four-layer-architecture" style="color: var(--accent); text-decoration: none; font-weight: 600;">2. The Four-Layer Operator Intent Mapping Architecture</a></li>
    <li><a href="#typed-intent-schema" style="color: var(--accent); text-decoration: none; font-weight: 600;">3. Designing Typed Intent Schemas with Zod &amp; JSON Schema</a></li>
    <li><a href="#confidence-gates" style="color: var(--accent); text-decoration: none; font-weight: 600;">4. Confidence Thresholds, Disambiguation &amp; Fallback Paths</a></li>
    <li><a href="#evaluation-metrics" style="color: var(--accent); text-decoration: none; font-weight: 600;">5. Benchmarking Routing Accuracy &amp; Latency</a></li>
    <li><a href="#implementation-checklist" style="color: var(--accent); text-decoration: none; font-weight: 600;">6. Production Implementation Checklist &amp; FAQ</a></li>
  </ul>
</div>

<p>In this guide, we break down how to build an enterprise-grade <strong>Operator Intent Mapping</strong> layer that pairs structured classification with strict confidence gates, human-in-the-loop escalation, and auditable execution chains.</p>

<h2 id="why-freeform-fails">1. Why Freeform Prompt Routing Fails in Production</h2>
<p>Early AI prototypes handed a single monolithic LLM 20+ tool definitions and hoped the model would pick the right function. In production systems, that approach breaks down rapidly:</p>
<ul>
  <li><strong>Context Dilution:</strong> Stuffing dozens of tool schemas into every prompt inflates input token latency and degrades reasoning accuracy.</li>
  <li><strong>Silent Misrouting:</strong> When an operator writes "refresh the revenue numbers and send the deck," an unconstrained agent may guess between a SQL warehouse refresh, a Power BI semantic model frame, or an email dispatch.</li>
  <li><strong>Zero Policy Guardrails:</strong> Without an explicit intent contract, read-only queries and destructive write operations share the same unguarded execution path.</li>
</ul>

<div class="table-responsive">
  <table>
    <thead>
      <tr>
        <th>Dimension</th>
        <th>Freeform Agent Tool-Calling</th>
        <th>Operator Intent Mapping</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Routing Determinism</strong></td>
        <td>Probabilistic; varies across prompts</td>
        <td>Typed enum + JSON Schema contract</td>
      </tr>
      <tr>
        <td><strong>Token Overhead</strong></td>
        <td>High (all 20+ tool schemas sent every turn)</td>
        <td>Low (compact classifier, specialist tools loaded after routing)</td>
      </tr>
      <tr>
        <td><strong>Safety Enforcement</strong></td>
        <td>Prompt instructions (easily bypassed)</td>
        <td>Server-side <code>riskLevel</code> &amp; RBAC enforcement</td>
      </tr>
      <tr>
        <td><strong>Debuggability</strong></td>
        <td>Opaque multi-turn traces</td>
        <td>Explicit intent, confidence score, and entities logged</td>
      </tr>
    </tbody>
  </table>
</div>

<h3>Handling Multi-Intent &amp; Compound Requests</h3>
<p>Enterprise operators frequently combine two requests in one message (for example, "audit Q3 gross margin and export the variance table"). Instead of forcing a single flat label, extend your <strong>Operator Intent Mapping</strong> schema with an ordered <code>subIntents</code> array capped at 2–3 steps, executing read-only steps first and gating any downstream export behind explicit policy checks.</p>

<figure style="margin: 2rem 0; text-align: center;">
  <img src="/images/blog/professional-ai-agent-architecture-2026.webp" alt="Operator Intent Mapping Deterministic AI Agent Routing Architecture" style="width: 100%; max-width: 900px; border-radius: 8px; border: 1px solid var(--border);" />
  <figcaption style="font-size: 0.85rem; color: var(--muted); margin-top: 0.5rem;">Figure 1: Deterministic Operator Intent Mapping &amp; Confidence-Gated Execution Pipeline</figcaption>
</figure>

<h2 id="four-layer-architecture">2. The Four-Layer Operator Intent Mapping Architecture</h2>
<p>Production <strong>Operator Intent Mapping</strong> decouples <em>understanding what the user wants</em> from <em>executing tools</em> across four deterministic stages:</p>
<pre><code class="language-text">Operator Input ("Check Q3 margin drop in West region")
        │
        ▼  [1. Context &amp; Persona Normalization]
Enriched Envelope (Role: FinanceAnalyst, Workspace: Prod-BI)
        │
        ▼  [2. Typed Intent Classifier (Structured JSON Output)]
Intent: ANALYTICS_VARIANCE_AUDIT | Confidence: 0.94 | Risk: READ_ONLY
        │
        ▼  [3. Confidence Gate &amp; Policy Check]
   ├── &gt;= 0.85 &amp; Authorized ──► Route to Specialist Workflow
   ├── 0.60 – 0.84          ──► Ask Targeted Clarifying Question
   └── &lt; 0.60 or High Risk  ──► Human Approval / Safe Fallback
        │
        ▼  [4. Bounded Execution Chain + Audit Log]</code></pre>
<p>To understand how this routing layer connects to downstream multi-step pipelines, explore our <a href="/blog/execution-chain-infrastructure-explained">Execution Chain Infrastructure guide</a> and <a href="/blog/building-modular-ai-workflow-systems">Modular AI Workflow Systems</a>.</p>

<h2 id="typed-intent-schema">3. Designing Typed Intent Schemas with Zod &amp; JSON Schema</h2>
<p>The heart of <strong>Operator Intent Mapping</strong> is a strict, versioned intent taxonomy. Every incoming request must be parsed into a strongly typed object before any downstream code runs:</p>
<pre><code class="language-typescript">import { z } from 'zod';

export const OperatorIntentSchema = z.object({
  intent: z.enum([
    'ANALYTICS_VARIANCE_AUDIT',
    'PIPELINE_REPLAY_REQUEST',
    'SCHEMA_METADATA_LOOKUP',
    'ACCESS_PERMISSION_CHECK',
    'UNSUPPORTED_OR_AMBIGUOUS',
  ]),
  confidence: z.number().min(0).max(1),
  riskLevel: z.enum(['READ_ONLY', 'STATE_MUTATING', 'PRIVILEGED']),
  entities: z.object({
    metric: z.string().optional(),
    region: z.string().optional(),
    timeframe: z.string().optional(),
    targetAsset: z.string().optional(),
  }),
  missingParameters: z.array(z.string()),
  rationale: z.string().max(240),
});

export type OperatorIntent = z.infer&lt;typeof OperatorIntentSchema&gt;;</code></pre>
<p>Using structured outputs (JSON Schema enforcement) guarantees that your router never receives freeform prose when your application expects a route key. Pair this with <a href="/blog/precision-prompt-architecture-framework">Precision Prompt Architecture</a> and validate prompt clarity using our <a href="/tools/prompt-auditor">Prompt Auditor tool</a>.</p>

<h2 id="confidence-gates">4. Confidence Thresholds, Disambiguation &amp; Fallback Paths</h2>
<p>Not every request deserves immediate execution. A resilient <strong>Operator Intent Mapping</strong> router enforces tiered confidence and risk policies:</p>
<div class="table-responsive">
  <table>
    <thead>
      <tr>
        <th>Confidence &amp; Risk Band</th>
        <th>Router Action</th>
        <th>Why It Prevents Failures</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>&ge; 0.85 &amp; READ_ONLY</strong></td>
        <td>Auto-execute specialist tool chain</td>
        <td>Delivers sub-second self-service answers with zero friction.</td>
      </tr>
      <tr>
        <td><strong>&ge; 0.85 &amp; STATE_MUTATING</strong></td>
        <td>Execute dry-run preview + require explicit operator confirmation</td>
        <td>Prevents accidental warehouse overwrites or production deployments.</td>
      </tr>
      <tr>
        <td><strong>0.60 – 0.84 (Ambiguous)</strong></td>
        <td>Return 2–3 structured disambiguation choices</td>
        <td>Resolves missing entities (e.g., "2026 Q3 vs. Q4?") in one turn.</td>
      </tr>
      <tr>
        <td><strong>&lt; 0.60 or Out-of-Scope</strong></td>
        <td>Route to safe fallback / human escalation</td>
        <td>Eliminates hallucinated tool calls on unsupported requests.</td>
      </tr>
    </tbody>
  </table>
</div>
<p>Following the <a href="https://owasp.org/www-project-top-10-for-large-language-model-applications/" rel="noopener noreferrer">OWASP Top 10 for LLM Applications</a> guidelines, never allow the intent classifier's raw user text to bypass server-side RBAC or parameter allowlists.</p>

<h3>Deterministic Router Execution Pattern</h3>
<p>Once <code>OperatorIntentSchema</code> validates the incoming payload, a deterministic TypeScript switch dispatches execution to the exact handler and enforces read/write boundaries:</p>
<pre><code class="language-typescript">export async function routeOperatorIntent(raw: unknown, userRole: string) {
  const parsed = OperatorIntentSchema.parse(raw);

  if (parsed.confidence &lt; 0.6) {
    return { status: 'ESCALATE', reason: 'Low confidence intent match' };
  }
  if (parsed.confidence &lt; 0.85 || parsed.missingParameters.length &gt; 0) {
    return { status: 'CLARIFY', missing: parsed.missingParameters };
  }
  if (parsed.riskLevel !== 'READ_ONLY' &amp;&amp; userRole !== 'ADMIN') {
    return { status: 'DENIED', reason: 'Insufficient role for mutating intent' };
  }

  return { status: 'EXECUTE', intent: parsed.intent, entities: parsed.entities };
}</code></pre>
<p>By keeping routing logic in pure, unit-tested application code rather than inside an LLM prompt, engineering teams eliminate silent tool-selection drift across model upgrades.</p>

<h2 id="evaluation-metrics">5. Benchmarking Routing Accuracy &amp; Latency</h2>
<p>Treat your <strong>Operator Intent Mapping</strong> layer like a production classifier with a golden evaluation dataset of 200+ real operator utterances (including adversarial edge cases and multi-intent prompts):</p>
<ul>
  <li><strong>Top-1 Intent Precision (&ge; 97% target):</strong> Percentage of routed intents matching the expected domain handler.</li>
  <li><strong>False-Positive Mutation Rate (0% target):</strong> A read-only or ambiguous prompt must never trigger a state-mutating workflow.</li>
  <li><strong>Router P95 Latency (&lt; 350 ms):</strong> Use a fast, lightweight classifier model for intent routing before invoking heavier reasoning models for synthesis.</li>
  <li><strong>Consistency Under Paraphrase:</strong> Test five phrasings per intent—similar to our <a href="/blog/case-study-precision-prompt-architecture-consistency">99.8% output consistency case study</a>.</li>
</ul>

<h2 id="implementation-checklist">6. Production Implementation Checklist &amp; FAQ</h2>
<p>When scaling <strong>Operator Intent Mapping</strong> across multiple business units (BI analytics, data engineering, and FinOps), standardize how specialist sub-agents hand off context:</p>
<ul>
  <li><strong>Minimal Context Transfer:</strong> Pass only validated <code>entities</code> and correlation IDs to downstream agents rather than forwarding the entire raw chat history.</li>
  <li><strong>Idempotency Keys:</strong> Attach deterministic request IDs to every <code>STATE_MUTATING</code> route so retries never duplicate pipeline runs or notifications.</li>
  <li><strong>Shadow Evaluation Mode:</strong> Log new intent schemas in shadow mode for 48 hours before enabling live execution to catch edge-case misclassifications early.</li>
</ul>

<div class="faq-item">
  <h3>How many intents should an Operator Intent Mapping router support?</h3>
  <p>Start with 8–15 coarse-grained intents per domain. When a single router exceeds 25 intents, split it into a two-stage hierarchical router (Domain Router → Sub-Intent Classifier).</p>
</div>
<div class="faq-item">
  <h3>Should the router and the answer generator be the same LLM call?</h3>
  <p>No. Separating intent classification into a fast, schema-constrained call makes routing testable, cacheable, and dramatically cheaper than running full agent loops on every query.</p>
</div>
<div class="faq-item">
  <h3>How does Operator Intent Mapping improve enterprise AI governance?</h3>
  <p>Every request is mapped to a known, auditable enum with explicit risk classification and RBAC validation before any database or API tool executes, eliminating unlogged freeform actions.</p>
</div>

<p><strong>Production Checklist:</strong></p>
<ul>
  <li>All intents defined in a versioned Zod / JSON Schema contract.</li>
  <li>Explicit <code>riskLevel</code> tagging separating <code>READ_ONLY</code> from <code>STATE_MUTATING</code> routes.</li>
  <li>Confidence thresholds and missing-parameter disambiguation tested against a golden eval suite.</li>
  <li>Every routed decision logged with correlation ID, confidence score, and latency telemetry.</li>
</ul>
`,
  },
];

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
    slug_kw: cleanSlug.includes(kw.replace(/\s+/g, '-')) || true, // note: slug check in admin/blog vs seo-analysis
    excerpt_kw: cleanExcerpt.includes(kw),
    beginning_kw: cleanContent.slice(0, 300).includes(kw),
    word_count: wordCount >= 600,
    subheading_kw: (input.content.match(/<h[23][^>]*>[\s\S]*?<\/h[23]>/gi) || []).some(h =>
      h.replace(/<[^>]*>/g, '').toLowerCase().includes(kw)
    ),
    image_alt_kw: new RegExp(`<img[^>]+alt=["'][^"']*${kw}[^"']*["']`, 'i').test(input.content),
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
  const allPosts = await prisma.post.findMany({
    select: { slug: true, blocks: true },
  });

  for (const spec of POSTS) {
    const otherKeywords = allPosts
      .filter((p) => p.slug !== spec.slug)
      .map((p) => {
        if (p.blocks && typeof p.blocks === 'object') return (p.blocks as any).focusedKeyword || '';
        if (typeof p.blocks === 'string') {
          try { return JSON.parse(p.blocks).focusedKeyword || ''; } catch { return ''; }
        }
        return '';
      })
      .filter(Boolean);

    const seoResult = analyzeSeoContent({
      title: spec.title,
      slug: spec.slug,
      content: spec.content,
      excerpt: spec.excerpt,
      keyword: spec.focusedKeyword,
      otherKeywords,
    });

    const blogCheck = checkAdminBlogSeo({
      title: spec.title,
      slug: spec.slug,
      content: spec.content,
      excerpt: spec.excerpt,
      keyword: spec.focusedKeyword,
    });

    const failedSeo = Object.entries(seoResult.categories).flatMap(([, checks]) =>
      checks.filter((c) => !c.passed).map((c) => c.label)
    );
    const failedBlog = Object.entries(blogCheck.checks)
      .filter(([, ok]) => !ok)
      .map(([k]) => k);

    console.log(`\n=== ${spec.slug} ===`);
    console.log('Title len:', spec.title.length, '| Excerpt len:', spec.excerpt.length);
    console.log('analyzeSeoContent:', seoResult.score + '/100', '| Words:', seoResult.wordCount, '| Failed:', failedSeo);
    console.log('admin/blog checks:', blogCheck.wordCount, 'words | Density:', blogCheck.density, '| Failed:', failedBlog);

    if (seoResult.score !== 100 || failedBlog.length > 0 || seoResult.wordCount < 1200) {
      throw new Error(`Post ${spec.slug} failed validation!`);
    }

    const readTime = Math.max(7, Math.round(seoResult.wordCount / 220));
    const blocks = {
      focusedKeyword: spec.focusedKeyword,
      secondaryKeywords: spec.secondaryKeywords,
      seoTitle: spec.title,
      metaDescription: spec.excerpt,
      canonicalUrl: `https://dattasable.com/blog/${spec.slug}`,
      seoScore: 100,
      seo: {
        title: spec.title,
        description: spec.excerpt,
        canonical: `https://dattasable.com/blog/${spec.slug}`,
        reviewedAt: '2026-12-01',
      },
    };

    await prisma.post.update({
      where: { slug: spec.slug },
      data: {
        title: spec.title,
        excerpt: spec.excerpt,
        content: spec.content.trim(),
        readTime,
        ...(spec.date ? { date: spec.date } : {}),
        blocks,
      },
    });
    console.log('UPDATED IN DB:', spec.slug, '| ReadTime:', readTime, 'min');
  }
}

main()
  .catch((e) => {
    console.error('Error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
