'use client';
import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { calculateRoi, type RoiInputs } from '@/lib/project-planning';
import { trackBusinessEvent } from '@/lib/conversion-events';
import styles from '@/components/planning/Planning.module.css';
const fields: { key: keyof RoiInputs; label: string; max: number; step?: number }[] = [
  { key: 'teamSize', label: 'People doing this work', max: 10000 },
  { key: 'annualSalary', label: 'Annual salary per person (INR)', max: 100000000 },
  { key: 'hoursPerWeek', label: 'Manual hours per person each week (0–40)', max: 40, step: .5 },
  { key: 'reduction', label: 'Expected reduction in that work (0–100%)', max: 100 },
  { key: 'implementation', label: 'One-time implementation cost (INR)', max: 100000000 },
  { key: 'annualRunning', label: 'Annual licences, support and running costs (INR)', max: 100000000 },
];
export default function BiRoiCalculator() {
  const [input, setInput] = useState<RoiInputs>({ teamSize: 5, annualSalary: 600000, hoursPerWeek: 5, reduction: 50, implementation: 150000, annualRunning: 30000 });
  const result = calculateRoi(input);
  const money = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
  return <div data-typography-reference><Navbar /><main id="main-content" className={styles.page}><header className={styles.intro}><span className={styles.eyebrow}>TRANSPARENT ASSUMPTIONS / YOUR INPUTS</span><h1>Reporting capacity & ROI calculator</h1><p>Explore the possible value of reducing manual reporting work. Enter implementation and ongoing costs to see a first-year comparison. Defaults are an illustrative scenario, not measured client results or a quotation.</p></header><div className={styles.grid}><form className={styles.card} onSubmit={event => event.preventDefault()}><h2>Your assumptions</h2>{fields.map(field => <div key={field.key}><label htmlFor={'roi-' + field.key}>{field.label}</label><input id={'roi-' + field.key} type="number" min={field.key === 'teamSize' ? 1 : 0} max={field.max} step={field.step || 1} value={Number.isNaN(input[field.key]) ? '' : input[field.key]} onChange={event => setInput(current => ({ ...current, [field.key]: event.target.value === '' ? NaN : Number(event.target.value) }))} onBlur={() => trackBusinessEvent('calculator_use', 'bi_roi_calculator')} /></div>)}</form><section className={styles.card} aria-labelledby="roi-results"><h2 id="roi-results">Illustrative annual comparison</h2>{result ? <><dl className={styles.results}><div><dt>Hours of capacity reclaimed</dt><dd>{result.hoursReclaimed.toLocaleString('en-IN', { maximumFractionDigits: 1 })}</dd></div><div><dt>Gross capacity value</dt><dd>{money(result.capacityValue)}</dd></div><div><dt>First-year net value</dt><dd>{money(result.firstYearNet)}</dd></div><div><dt>First-year ROI</dt><dd>{result.roi === null ? 'Not defined' : result.roi.toFixed(1) + '%'}</dd></div><div><dt>Simple payback</dt><dd>{result.paybackMonths === null ? 'Not applicable' : result.paybackMonths.toFixed(1) + ' months'}</dd></div><div><dt>Annual net after running costs</dt><dd>{money(result.annualNet)}</dd></div></dl><p className={styles.notice}>Capacity value is not cash saved. Salary costs usually remain unless staffing or expenditure actually changes. Negative results are shown rather than hidden.</p></> : <p role="alert">Enter valid, non-negative numbers. Team size must be 1–10,000, weekly hours no more than 40, and reduction no more than 100%.</p>}<div className={styles.actions}><Link href="/project-planner?goal=automation">Plan a reporting improvement →</Link><button type="button" onClick={() => window.print()}>Print assumptions & results</button></div></section></div><section className={styles.section}><h2>How the calculation works</h2><ol className={styles.list}><li>Annual manual hours = people × hours per week × 52.</li><li>Reclaimed hours = annual manual hours × expected reduction.</li><li>Gross capacity value = reclaimed hours × annual salary ÷ 2,080 working hours.</li><li>First-year net value = capacity value − implementation cost − annual running cost.</li><li>First-year ROI = first-year net value ÷ total first-year costs × 100. With no costs entered, ROI is undefined.</li><li>Simple payback = implementation cost ÷ annual net capacity value × 12. It is unavailable when annual net value is not positive or implementation cost is zero.</li></ol><h2>Use estimates responsibly</h2><p>The model assumes 52 weeks and 40 working hours a week. It excludes tax, financing, time-to-launch, seasonality, adoption effort and non-salary overheads. It assumes a full year of benefit; a phased rollout will change the first-year result. It does not assign an invented financial value to errors prevented.</p><p>Test a conservative and an optimistic reduction assumption, use measured preparation hours and include licence renewals, maintenance and review effort in running costs. Compare the estimate with a documented baseline after implementation. No inputs are uploaded or saved by this calculator.</p><p>For implementation evidence, explore the <Link className={styles.link} href="/portfolio/excel-dashboard-generator">Excel Dashboard Generator case study</Link> or review the <Link className={styles.link} href="/services/automation">automation service</Link>.</p>
<h2>Worked Scenarios Using These Exact Formulas</h2>
<p>To stress-test your own assumptions before requesting budget, compare them against three realistic operational scenarios calculated with the exact equations above.</p>
<h3>Scenario A: 5-Person MIS Team Automating Weekly Excel Consolidation</h3>
<p>Suppose 5 analysts (₹6,00,000 average annual salary each) spend 5 hours per week pulling CSV exports, reconciling lookup tables, and emailing PDF packs. An automated Power Query + Power BI pipeline with scheduled refresh reduces manual effort by 50%, costs ₹1,50,000 to implement, and carries ₹30,000 in annual licensing and maintenance.</p>
<ul className={styles.list}>
  <li><strong>Annual manual hours:</strong> 5 × 5 × 52 = 1,300 hours/year.</li>
  <li><strong>Hours reclaimed (50% reduction):</strong> 1,300 × 0.50 = 650 hours/year.</li>
  <li><strong>Gross capacity value:</strong> 650 × (₹6,00,000 ÷ 2,080) = 650 × ₹288.46 = ₹1,87,500/year.</li>
  <li><strong>First-year net value:</strong> ₹1,87,500 − ₹1,50,000 − ₹30,000 = ₹7,500.</li>
  <li><strong>First-year ROI:</strong> ₹7,500 ÷ ₹1,80,000 × 100 = 4.2%.</li>
  <li><strong>Annual net after year one:</strong> ₹1,87,500 − ₹30,000 = ₹1,57,500/year; simple payback = ₹1,50,000 ÷ ₹1,57,500 × 12 = 11.4 months.</li>
</ul>
<p>Notice how modest the first-year ROI (4.2%) looks even though the team saves 650 hours annually. Real payback happens in Year 2 once the one-time engineering cost is behind you—provided the pipeline stays stable and does not require constant manual patching.</p>
<h3>Scenario B: 12-Person Regional Operations Team (Higher Scale, Phased Rollout)</h3>
<p>Now consider 12 branch coordinators (₹4,80,000 average salary) spending 4 hours per week compiling daily dispatch and collections trackers. Automating ingestion into a central semantic model reduces manual prep by 65%, with ₹2,40,000 implementation and ₹60,000 annual running costs:</p>
<ul className={styles.list}>
  <li><strong>Annual manual hours:</strong> 12 × 4 × 52 = 2,496 hours/year.</li>
  <li><strong>Hours reclaimed (65% reduction):</strong> 2,496 × 0.65 = 1,622.4 hours/year.</li>
  <li><strong>Gross capacity value:</strong> 1,622.4 × (₹4,80,000 ÷ 2,080) = ₹3,74,400/year.</li>
  <li><strong>First-year net value:</strong> ₹3,74,400 − ₹2,40,000 − ₹60,000 = ₹74,400 (24.8% first-year ROI; 9.2-month simple payback).</li>
</ul>
<p>If rollout takes 3 months (meaning only 9 months of benefit in Year 1), multiply gross capacity value by 0.75 (₹2,80,800) before subtracting full Year 1 costs. Always model go-live lag explicitly rather than assuming Day-1 savings.</p>
<h3>Scenario C: When Automation Does Not Pay Back (Negative First-Year ROI)</h3>
<p>Suppose 2 analysts (₹5,00,000 salary) spend 2 hours per week on a monthly board deck (208 hours/year), and a vendor quotes ₹2,50,000 plus ₹48,000/year in SaaS seats for a 60% reduction. Reclaimed capacity is 124.8 hours (₹30,000 gross value), yielding a first-year net of <strong>−₹2,68,000</strong> and negative annual net (−₹18,000/year), so payback never occurs. In that situation, a lightweight local-first tool like <Link className={styles.link} href="/tools/open-mis">Nexdial OpenMIS</Link> or standardized Excel templates beats custom cloud infrastructure.</p>
<h2>Costs Teams Commonly Forget to Enter</h2>
<p>Overly optimistic ROI models almost always understate implementation and ongoing operating effort. Before finalizing your inputs, audit these five line items:</p>
<ol className={styles.list}>
  <li><strong>Licensing &amp; Capacity Tiers:</strong> Include Power BI Pro/PPU viewer seats, Fabric Capacity Units (CUs), or n8n/orchestration hosting fees—not just developer hours.</li>
  <li><strong>Upstream Data Hygiene:</strong> If source ERPs or spreadsheets lack primary keys or consistent date formats, budget 20–30% of implementation time for validation rules (<Link className={styles.link} href="/knowledge/data-quality">data quality standards</Link>).</li>
  <li><strong>Gateway &amp; Schema Maintenance:</strong> On-premises SQL gateways, API token rotations, and column renames require recurring monthly stewardship.</li>
  <li><strong>Adoption &amp; Parallel Run Effort:</strong> Teams typically run old Excel packs alongside new dashboards for 2–4 weeks during reconciliation; factor that temporary overlap into your first-year timeline.</li>
  <li><strong>Metric Definition Alignment:</strong> Confirm whether ratio KPIs use weighted or unweighted aggregation before automating, using our <Link className={styles.link} href="/labs/weighted-kpi">Weighted KPI Lab</Link> and <Link className={styles.link} href="/research/weighted-kpi-aggregation">aggregation research</Link>.</li>
</ol>
<h2>Sensitivity Analysis &amp; Post-Implementation Audit</h2>
<p>A single-point ROI number rarely survives contact with real operations. Before presenting a business case to finance or leadership, run a three-band sensitivity check across your reduction percentage and implementation cost:</p>
<ul className={styles.list}>
  <li><strong>Conservative Case (Half Expected Reduction, +25% Cost):</strong> If an automation project still clears break-even when manual time savings are cut in half and implementation runs 25% over budget, the underlying operational bottleneck is strong enough to justify engineering work.</li>
  <li><strong>Base Case (Measured Time Logs):</strong> Populate weekly manual hours from a two-week time log rather than memory. Analysts consistently underestimate ad-hoc Slack/email follow-ups and spreadsheet reconciliation delays, or overestimate clean-run preparation time.</li>
  <li><strong>Post-Launch 60-Day Verification:</strong> After go-live, measure actual refresh duration, manual exception-handling minutes, and stakeholder support requests for four consecutive weekly cycles. Compare those real numbers against your saved assumptions—if exceptions consume more than 30% of reclaimed hours, fix the upstream <Link className={styles.link} href="/knowledge/data-quality">data quality contract</Link> before adding new dashboards.</li>
</ul>
<p>Remember also that capacity reclaimed is only valuable if the team reallocates those hours to higher-leverage work such as margin analysis, inventory forecasting, or exception resolution. If reclaimed hours simply sit fragmented across 15-minute gaps, formal staffing savings will not materialize even when report delivery speed improves dramatically. Use <Link className={styles.link} href="/tools/mermaid-forge">Mermaid Forge</Link> to map the before-and-after workflow so stakeholders can see exactly which manual handoffs are eliminated.</p>
<h2>Next Steps: Turning Capacity Estimates Into a Scoped Plan</h2>
<p>Once your conservative scenario shows positive annual net value, document the current baseline (hours per week, error rework, refresh latency) and convert it into a structured brief in the <Link className={styles.link} href="/project-planner?goal=automation">Project Planner</Link>. You can also compare <Link className={styles.link} href="/services/dashboards">dashboard engineering</Link>, <Link className={styles.link} href="/knowledge/automation">automation architecture guides</Link>, <Link className={styles.link} href="/knowledge/standards">engineering standards</Link>, or <Link className={styles.link} href="/pricing">fixed-scope audit pricing</Link> before scheduling a <Link className={styles.link} href="/contact">discovery conversation</Link>.</p>
</section></main><Footer /></div>;
}
