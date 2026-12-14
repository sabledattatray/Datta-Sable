'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

import { BarChart3, ExternalLink, FileSpreadsheet, PieChart, Terminal } from 'lucide-react';

interface SampleDataset {
  id: string;
  name: string;
  category: string;
  rowCount: string;
  kpis: {
    label: string;
    value: string;
    sub: string;
    trend: string;
    positive: boolean;
  }[];
  breakdown: {
    category: string;
    share: number;
    amount: string;
  }[];
  formulaAudit: string;
  formulaDesc: string;
}

const SAMPLE_DATASETS: SampleDataset[] = [
  {
    id: 'sales',
    name: 'Sales Revenue & Pipeline MIS',
    category: 'Commercial Operations',
    rowCount: '1,420 rows',
    kpis: [
      { label: 'Total Revenue', value: '$482,910', sub: 'SUM(sale_amount)', trend: '+14.2% MoM', positive: true },
      { label: 'Total Orders', value: '1,420', sub: 'COUNT(order_id)', trend: '100% Fulfilled', positive: true },
      { label: 'Avg Order Value', value: '$340.08', sub: 'AVERAGE(sale_amount)', trend: '+$24 vs Base', positive: true },
      { label: 'Top Cohort', value: 'Enterprise', sub: '42.8% of Gross', trend: 'Key Growth Vector', positive: true },
    ],
    breakdown: [
      { category: 'Enterprise Tier', share: 42.8, amount: '$206,685' },
      { category: 'Mid-Market SMB', share: 31.4, amount: '$151,634' },
      { category: 'Self-Serve SaaS', share: 18.2, amount: '$87,890' },
      { category: 'Custom Solutions', share: 7.6, amount: '$36,701' },
    ],
    formulaAudit: '=SUMIFS(Sales_Amount, Order_Date, ">=2026-01-01", Status, "Completed")',
    formulaDesc: 'Deterministic sum of settled enterprise invoices matching active accounting fiscal year.'
  },
  {
    id: 'rider-ops',
    name: 'Hyperlocal Fleet & Rider Ops MIS',
    category: 'Logistics & Quick-Commerce',
    rowCount: '4,140 rows',
    kpis: [
      { label: 'Net Payout Reconciled', value: '₹4,89,900', sub: 'SUM(Net_Payout)', trend: '100% Reconciled', positive: true },
      { label: 'Completed Deliveries', value: '4,140', sub: 'COUNT(trip_id)', trend: '103.5% vs SLA', positive: true },
      { label: 'Trips / Active Day', value: '11.5', sub: 'Trips / Days_Present', trend: 'Target: 10+', positive: true },
      { label: 'Fleet Attendance', value: '89.7%', sub: 'Present / Scheduled', trend: '268 / 300 shifts', positive: true },
    ],
    breakdown: [
      { category: 'South Mumbai Central', share: 32.5, amount: '₹1,59,200' },
      { category: 'Andheri East Hub', share: 28.0, amount: '₹1,37,172' },
      { category: 'Powai Tech Corridor', share: 22.5, amount: '₹1,10,227' },
      { category: 'Bandra West Terminal', share: 17.0, amount: '₹83,301' },
    ],
    formulaAudit: '=SUMPRODUCT((Attendance="Present")*(Trips>=11)*Bonus_Rate)+Gross_Pay-Deductions',
    formulaDesc: 'Multi-criteria conditional payout matrix evaluating trip targets, shift presence, and penalty deductions.'
  },
  {
    id: 'hr-headcount',
    name: 'HR Headcount & Payroll MIS',
    category: 'People Operations',
    rowCount: '320 rows',
    kpis: [
      { label: 'Active Workforce', value: '320', sub: 'COUNTIFS(Status="Active")', trend: '+12 Net Hires', positive: true },
      { label: 'Monthly Payroll', value: '₹1.42 Cr', sub: 'SUM(Gross_Salary)', trend: 'Within 98% Budget', positive: true },
      { label: 'Retention Rate', value: '94.2%', sub: '1 - (Exits / Total)', trend: '+2.1% YoY', positive: true },
      { label: 'Avg Tenure', value: '2.8 yrs', sub: 'AVERAGE(Tenure_Days)', trend: 'Stable cohort', positive: true },
    ],
    breakdown: [
      { category: 'Data & Engineering', share: 44.0, amount: '₹62.48 L' },
      { category: 'Operations & Logistics', share: 26.5, amount: '₹37.63 L' },
      { category: 'Sales & Growth', share: 18.5, amount: '₹26.27 L' },
      { category: 'Finance & Legal', share: 11.0, amount: '₹15.62 L' },
    ],
    formulaAudit: '=COUNTIFS(Department, "Engineering", Status, "Active", Salary, ">1500000")',
    formulaDesc: 'Exact count of core senior technical headcount meeting high-compensation band criteria.'
  },
  {
    id: 'inventory',
    name: 'Inventory Stock Aging & Turnover MIS',
    category: 'Supply Chain & Warehousing',
    rowCount: '890 SKUs',
    kpis: [
      { label: 'Total Valuation', value: '₹84.6 L', sub: 'SUMPRODUCT(Qty, Unit_Cost)', trend: '890 Active SKUs', positive: true },
      { label: 'Stock Turn Ratio', value: '6.4x', sub: 'COGS / Avg_Inventory', trend: 'High Velocity', positive: true },
      { label: 'Obsolete (>90d)', value: '4.8%', sub: 'Aging > 90d / Total', trend: '-1.4% vs Q1', positive: true },
      { label: 'Fulfillment Rate', value: '99.1%', sub: 'Dispatched / Ordered', trend: 'Exceeds SLA', positive: true },
    ],
    breakdown: [
      { category: 'Fresh Stock (< 30d)', share: 58.0, amount: '₹49.07 L' },
      { category: 'Standard Turn (30-60d)', share: 26.0, amount: '₹21.99 L' },
      { category: 'Slow Moving (60-90d)', share: 11.2, amount: '₹9.48 L' },
      { category: 'Critical Obsolete (>90d)', share: 4.8, amount: '₹4.06 L' },
    ],
    formulaAudit: '=IF(Days_In_Stock>90, "Critical Obsolete", IF(Days_In_Stock>60, "Slow Moving", "Healthy"))',
    formulaDesc: 'Nested condition classifying SKU inventory aging into liquidity danger zones.'
  }
];

export default function OpenMisToolPage() {
  const [activeDataset, setActiveDataset] = useState<SampleDataset>(SAMPLE_DATASETS[0]);
  return <>
    <Navbar />
    <div>
      <section className="section" style={{ paddingTop: '8rem', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="label-tech"><BarChart3 size={18} aria-hidden="true" /> OPEN MIS / SAMPLE REPORTING</div>
          <h1 style={{ fontFamily: 'var(--font-syne)', fontSize: 'clamp(2rem, 6vw, 44px)', margin: '1rem 0' }}>Open MIS — Interactive Reporting Demo</h1>
          <p style={{ maxWidth: '780px', color: 'var(--muted)', lineHeight: 1.75 }}>Compare how sales, logistics, payroll and inventory reports present their key measures. Select a scenario to explore preset KPI cards, category shares and illustrative Excel formulas.</p>
          <p style={{ maxWidth: '780px', lineHeight: 1.75 }}><strong>Synthetic examples:</strong> all values, trends and scenario sizes below are authored demonstration values. No underlying transaction rows are loaded, and the displayed formulas are examples rather than a calculation engine. This page does not accept files, upload spreadsheets, export reports or provide an offline PWA.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', margin: '1.5rem 0' }}>
            <a href="https://excel.dattasable.com/" target="_blank" rel="noopener noreferrer" className="btn-primary">Visit the separate Excel application <ExternalLink size={14} aria-hidden="true" /></a>
            <a href="https://github.com/sabledattatray/nexusbi-excel-dashboard-generator" target="_blank" rel="noopener noreferrer" className="btn-outline">Inspect the project repository <ExternalLink size={14} aria-hidden="true" /></a>
          </div>
          <p style={{ color: 'var(--muted)', fontSize: 'var(--text-small)' }}>The external application has its own implementation. Check its current features, license and data handling before using real business data. Website analytics choices are explained in our <Link href="/cookies">cookie policy</Link>.</p>
        </div>
      </section>
      <section className="section" aria-labelledby="scenario-heading">
        <div className="container">
          <h2 id="scenario-heading">Explore a reporting scenario</h2>
          <div role="group" aria-label="Reporting scenario" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', margin: '1.5rem 0' }}>
            {SAMPLE_DATASETS.map(dataset => <button key={dataset.id} type="button" aria-pressed={activeDataset.id === dataset.id} onClick={() => setActiveDataset(dataset)} className={activeDataset.id === dataset.id ? 'btn-primary' : 'btn-outline'}>{dataset.name}</button>)}
          </div>
          <div aria-live="polite" aria-atomic="true" style={{ marginBottom: '1rem' }}>
            <h3>{activeDataset.name}</h3>
            <p style={{ color: 'var(--muted)' }}>Illustrative scenario size: {activeDataset.rowCount}. Domain: {activeDataset.category}. These are preset values, not a loaded dataset or live customer results.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '1rem' }}>
            {activeDataset.kpis.map(kpi => <article key={kpi.label} className="card" style={{ padding: '1.25rem' }}>
              <h4 style={{ color: 'var(--muted)' }}>{kpi.label}</h4>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '1.75rem', margin: '0.75rem 0' }}>{kpi.value}</p>
              <p>Example trend: {kpi.trend}</p>
              <p style={{ color: 'var(--muted)', fontSize: 'var(--text-small)' }}>Measure idea: <code>{kpi.sub}</code></p>
            </article>)}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '1.25rem', marginTop: '1.5rem' }}>
            <section className="card" style={{ padding: '1.5rem' }} aria-labelledby="distribution-heading">
              <h3 id="distribution-heading"><PieChart size={16} aria-hidden="true" /> Example category distribution</h3>
              {activeDataset.breakdown.map(item => <div key={item.category} style={{ marginTop: '1rem' }}>
                <p>{item.category}: {item.amount} ({item.share}%)</p>
                <div aria-hidden="true" style={{ height: '8px', background: 'var(--surface2)', borderRadius: '8px', overflow: 'hidden' }}><div style={{ height: '100%', width: item.share + '%', background: 'var(--accent)' }} /></div>
              </div>)}
            </section>
            <section className="card" style={{ padding: '1.5rem', minWidth: 0 }} aria-labelledby="formula-heading">
              <h3 id="formula-heading"><Terminal size={16} aria-hidden="true" /> Illustrative Excel formula</h3>
              <p style={{ lineHeight: 1.75 }}>{activeDataset.formulaDesc}</p>
              <pre style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', padding: '1rem', background: 'var(--surface2)' }}><code>{activeDataset.formulaAudit}</code></pre>
              <p style={{ color: 'var(--muted)', lineHeight: 1.75 }}>Define the named ranges and validate the formula against your workbook. The formula is not executed here and does not substantiate the preset cards above.</p>
            </section>
          </div>
        </div>
      </section>
      <section className="section" style={{ borderTop: '1px solid var(--border)' }} aria-labelledby="reporting-method">
        <div className="container">
          <h2 id="reporting-method"><FileSpreadsheet size={20} aria-hidden="true" /> Turn the example into a reliable report</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '1.25rem', marginTop: '1.5rem' }}>
            {[
              ['Define the grain', 'Choose what one row represents: an order, delivery, employee or stock item. Check duplicate keys before aggregating.'],
              ['Define the measure', 'State the denominator and date window. Distinguish amounts, counts and ratios; avoid adding percentages across unequal groups.'],
              ['Reconcile totals', 'Build a small known-answer fixture. Compare category totals with the overall result and explain rounding differences.'],
              ['Record limitations', 'Identify missing values, synthetic inputs and assumptions. Validate file handling and export safety in the actual application before using confidential data.'],
            ].map(([title, text]) => <article className="card" style={{ padding: '1.5rem' }} key={title}><h3>{title}</h3><p style={{ color: 'var(--muted)', lineHeight: 1.75 }}>{text}</p></article>)}
          </div>
          <p style={{ marginTop: '1.5rem', lineHeight: 1.75 }}>For example, 960 on-time deliveries out of 1,000 plus 60 out of 100 gives an aggregate rate of 1,020 / 1,100 = 92.7%. Averaging the two group percentages gives 78%, which answers a different question. Explore the <Link href="/labs/weighted-kpi">Weighted KPI Lab</Link> and <Link href="/research/weighted-kpi-aggregation">reproducible weighted KPI study</Link>.</p>
          <p style={{ lineHeight: 1.75 }}>For larger transformations, review <Link href="/knowledge/power-query">Power Query</Link> and <Link href="/knowledge/sql">SQL</Link>. For spreadsheet formulas, consult <a href="https://support.microsoft.com/en-us/office/sumifs-function-c9e748f5-7ea7-455d-9406-611cebce642b" target="_blank" rel="noopener noreferrer">Microsoft SUMIFS documentation</a>.</p>
        </div>
      </section>
    </div>
    <Footer />
  </>;
}
