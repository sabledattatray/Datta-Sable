'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowDownRight, ArrowUpRight, BarChart3, ChevronRight, RotateCcw, SlidersHorizontal, Maximize2, Minimize2 } from 'lucide-react';
import { CHANNELS, MARKETS, VIEWS, filterRecords, formatValue, metricValue, summarize, periodSeries, budgetSeries, chartCeiling } from './executive-model';
import styles from './ExecutiveDashboard.module.css';

const periods = ['YTD', 'QTD', 'MTD'];
export default function ExecutiveDashboard() {
  const [expanded, setExpanded] = useState(false);
  const reportRoot = useRef<HTMLDivElement>(null);
  const wasExpanded = useRef(false);
  useEffect(() => {
    if (!expanded) {
      if (wasExpanded.current) reportRoot.current?.querySelector<HTMLButtonElement>('button[aria-expanded]')?.focus();
      wasExpanded.current = false;
      return;
    }
    wasExpanded.current = true;
    const report = reportRoot.current;
    const background = document.getElementById('main-content');
    const wasInert = background?.inert ?? false;
    if (background) background.inert = true;
    report?.querySelector<HTMLButtonElement>('button[aria-expanded]')?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); setExpanded(false); return; }
      if (event.key !== 'Tab' || !report) return;
      const controls = [...report.querySelectorAll<HTMLElement>('button:not(:disabled), select, a[href], [tabindex="0"]')].filter(element => element.getClientRects().length > 0);
      const first = controls[0], last = controls.at(-1);
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", close);
    return () => { document.body.style.overflow = previous; if (background) background.inert = wasInert; window.removeEventListener("keydown", close); };
  }, [expanded]);
  const [view, setView] = useState(0);
  const [period, setPeriod] = useState(0);
  const [market, setMarket] = useState('All markets');
  const [channel, setChannel] = useState('All channels');
  const [selected, setSelected] = useState<number | null>(null);
  const id = useId().replace(/:/g, '');
  const report = VIEWS[view];
  const rows = filterRecords(period, market, channel);
  const totals = summarize(rows);
  const periodCaption = period === 0 ? "YTD · Jan–Nov 2026" : period === 1 ? "QTD · Q4 · Oct–Nov 2026" : "MTD · 01–30 Nov 2026";
  const actual = metricValue(totals, report.measure);
  const budget = metricValue(totals, report.measure, 'budget');
  const prior = metricValue(totals, report.measure, 'prior');
  const growth = (actual / prior - 1) * 100;
  const margin = totals.profit / totals.revenue * 100;
  const trend = periodSeries(rows, period);
  const columns = budgetSeries(rows, period);
  const columnMax = chartCeiling(Math.max(...columns.flatMap(item => [metricValue(item.total, report.measure), metricValue(item.total, report.measure, "budget")])));
  const max = chartCeiling(Math.max(...trend.map(item => metricValue(item.total, report.measure)), ...trend.map(item => metricValue(item.total, report.measure, 'prior'))));
  const points = trend.map((item, i) => [60 + i * 576 / (trend.length - 1), 170 - metricValue(item.total, report.measure) / max * 140]);
  const path = points.map(([x,y],i) => `${i ? 'L' : 'M'} ${x} ${y}`).join(' ');
  const focus = selected !== null && selected < trend.length ? selected : trend.length - 1;
  const markets = MARKETS.map(name => ({ name, total: summarize(rows.filter(row => row.market === name)) })).filter(item => item.total.revenue > 0).sort((a,b) => metricValue(b.total, report.measure) - metricValue(a.total, report.measure));
  const channels = CHANNELS.map((name,index) => ({ name, index, value: metricValue(summarize(rows.filter(row => row.channel === name)), report.measure) }));
  const delta = (value: number) => `${value >= 0 ? '+' : ''}${value.toFixed(1)}%`;
  function reset() { setMarket('All markets'); setChannel('All channels'); setPeriod(0); setSelected(null); }
  const filtered = market !== 'All markets' || channel !== 'All channels' || period !== 0;
  const cards = [
    { label: 'Gross revenue', value: formatValue(totals.revenue), change: (totals.revenue / totals.priorRevenue - 1) * 100, note: 'vs. prior year', data: trend.map(t => t.total.revenue) },
    { label: 'Operating profit', value: formatValue(totals.profit), change: (totals.profit / totals.priorProfit - 1) * 100, note: 'vs. prior year', data: trend.map(t => t.total.profit) },
    { label: 'Operating margin', value: `${margin.toFixed(1)}%`, change: margin - totals.priorProfit / totals.priorRevenue * 100, note: 'vs. prior year', data: trend.map(t => t.total.profit / t.total.revenue) },
    { label: 'Orders fulfilled', value: totals.orders.toLocaleString('en-US'), change: 12.4, note: 'vs. prior year', data: trend.map(t => t.total.orders) },
  ];
  const dashboard = <div ref={reportRoot} className={styles.panel} data-expanded={expanded} role={expanded ? "dialog" : "region"} aria-modal={expanded || undefined} aria-label="Executive performance report">
    <header className={styles.topbar}><div className={styles.brand}><span className={styles.brandMark}><BarChart3 size={19} /></span><strong>clarity<span> / performance intelligence</span></strong></div><div className={styles.headerActions}><span className={styles.demo}>A study by <span>Datta Sable</span></span><button className={styles.expandButton} aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? <Minimize2 size={12} /> : <Maximize2 size={12} />}{expanded ? "Exit focus" : "Focus view"}</button></div></header>
    <div className={styles.workspace}>
      <div className={styles.heading}><div><span className={styles.eyebrow}>THE EXECUTIVE BRIEF / FY 2026</span><h2>{report.title}</h2><p>Growth, profitability and business performance.</p></div><div className={styles.horizon}><span>REPORTING HORIZON</span><div className={styles.periods} role="group" aria-label="Reporting horizon">{periods.map((name,i) => <button key={name} aria-pressed={period === i} onClick={() => {setPeriod(i);setSelected(null);}}>{name}</button>)}</div></div></div>
      <div className={styles.viewbar}><div className={styles.tabs} role="group" aria-label="Performance view">{VIEWS.map((item,i) => <button key={item.name} aria-pressed={view === i} onClick={() => {setView(i);setSelected(null);}}><span className={styles.tabNumber}>0{i+1}</span>{item.name}</button>)}</div><span className={styles.asOf}>Reporting through <b>30 Nov 2026</b></span></div>
      <div className={styles.slicers}><span><SlidersHorizontal size={13} /> Report filters</span><label>Market<select value={market} onChange={e => setMarket(e.target.value)}><option>All markets</option>{MARKETS.map(name => <option key={name}>{name}</option>)}</select></label><label>Channel<select value={channel} onChange={e => setChannel(e.target.value)}><option>All channels</option>{CHANNELS.map(name => <option key={name}>{name}</option>)}</select></label><button onClick={reset} disabled={!filtered}><RotateCcw size={12} /> Reset</button><small role="status">{periodCaption} · {market} · {channel}</small></div>
      <div className={styles.scorecards}><div className={styles.railTitle}><strong>2026</strong><span>{period === 0 ? "YEAR TO DATE" : period === 1 ? "QUARTER TO DATE" : "MONTH TO DATE"}</span></div>{cards.map((card,i) => <section className={styles.scorecard} key={card.label} aria-label={card.label}><span>{card.label}<small>0{i+1}</small></span><div><strong>{card.value}</strong><svg viewBox="0 0 90 28" aria-hidden="true"><path d={card.data.length === 1 ? 'M2 18 H88' : card.data.map((v,j) => `${j ? 'L' : 'M'} ${2+j*86/(card.data.length-1)} ${25-(v/Math.max(...card.data))*21}`).join(' ')} /></svg></div><small><ArrowUpRight size={11} /><b>{i === 2 ? `${card.change >= 0 ? "+" : ""}${card.change.toFixed(1)} pp` : delta(card.change)}</b> {card.note}</small></section>)}<div className={styles.railBrief}><span>THE EXECUTIVE READ</span><strong>{growth.toFixed(1)}% growth</strong><small>{actual >= budget ? "Ahead of plan" : "Below plan"} · {((actual / budget - 1) * 100).toFixed(1)}% vs. budget</small></div></div>
      <div className={styles.visualGrid}>
        <section className={`${styles.visual} ${styles.trendVisual}`} aria-label="Performance trend"><div className={styles.visualHeading}><div><span className={styles.eyebrow}>01 / PERFORMANCE OVER TIME</span><h3>{report.name} · {period === 0 ? "monthly trend" : period === 1 ? "weekly trend" : "daily trend"}</h3></div><span className={styles.visualUnit}>{report.measure === 'orders' ? 'Orders' : period === 0 ? 'USD · monthly' : period === 1 ? 'USD · weekly' : 'USD · daily'}</span></div>
          <div className={styles.chartLegend}><span><i /> Actual</span><span><i /> Prior year</span><strong>{trend[focus].name} <b>{formatValue(metricValue(trend[focus].total,report.measure),report.measure)}</b></strong></div>
          <svg className={styles.chart} viewBox="0 0 680 205" role="group" aria-label={`${report.name} ${period === 0 ? "monthly" : period === 1 ? "weekly" : "daily"} actual and prior year comparison`}><defs><linearGradient id={`${id}-area`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--studio-accent)" stopOpacity=".15" /><stop offset="1" stopColor="var(--studio-accent)" stopOpacity="0" /></linearGradient></defs>{[0,.5,1].map(f => <g key={f}><line x1="55" x2="655" y1={170-f*140} y2={170-f*140} className={styles.grid} /><text x="43" y={174-f*140} textAnchor="end" className={styles.axis}>{formatValue(max*f, report.measure)}</text></g>)}{points.length > 1 && <path d={`${path} L ${points.at(-1)![0]} 170 L 60 170 Z`} fill={`url(#${id}-area)`} />}<path d={trend.map((item,i) => `${i ? 'L' : 'M'} ${points[i][0]} ${170-metricValue(item.total,report.measure,'prior')/max*140}`).join(' ')} className={styles.comparison} /><path d={path} className={styles.trend} /><line x1={points[focus][0]} x2={points[focus][0]} y1="20" y2="170" className={styles.crosshair} />{points.map(([x,y],i) => <g key={trend[i].name}>{(period !== 2 || i === 0 || i === trend.length-1 || ((i+1) % 5 === 0 && i < trend.length-3)) && <text x={x} y="194" textAnchor="middle" className={styles.axis}>{period !== 2 ? trend[i].label : trend[i].label}</text>}<circle cx={x} cy={y} r={i === focus ? 4 : period === 0 ? 2.3 : 0} fill="var(--studio-accent)" />{trend.length === 1 && <circle cx={x} cy={170-metricValue(trend[i].total,report.measure,'prior')/max*140} r="4" fill="var(--muted)" />}<rect x={x-(period === 2 ? 9 : 25)} y="15" width={period === 2 ? 18 : 50} height="160" fill="transparent" tabIndex={0} role="button" aria-label={`Inspect ${trend[i].name}`} aria-pressed={focus === i} onPointerEnter={() => setSelected(i)} onFocus={() => setSelected(i)} onClick={() => setSelected(i)} onKeyDown={e => {if(e.key === 'Enter' || e.key === ' '){e.preventDefault();setSelected(i);}}} /></g>)}</svg>
          <div className={styles.chartFoot}><span>{period === 0 ? 'Monthly totals · Jan–Nov 2026' : period === 1 ? 'Q4 · Oct–Nov · modeled weekly totals' : 'November MTD · modeled daily values'}</span><span>{delta(growth)} YoY <ArrowUpRight size={11} /></span></div>
        </section>
        <section className={styles.visual} aria-label="Market contribution"><div className={styles.visualHeading}><div><span className={styles.eyebrow}>02 / GEOGRAPHY</span><h3>{report.name} by market</h3></div></div><div className={styles.marketBars}>{markets.map(item => {const value=metricValue(item.total,report.measure);return <button key={item.name} aria-pressed={market === item.name} onClick={() => setMarket(market === item.name ? 'All markets' : item.name)}><span>{item.name}<strong>{formatValue(value,report.measure)}</strong></span><span className={styles.barTrack}><i style={{width:`${value/actual*100}%`}} /></span><small>{(value/actual*100).toFixed(0)}% of selected total</small></button>;})}</div></section>
        <section className={styles.visual} aria-label="Channel mix"><div className={styles.visualHeading}><div><span className={styles.eyebrow}>03 / ROUTE TO MARKET</span><h3>Channel contribution</h3></div></div><div className={styles.donutLayout}><svg viewBox="0 0 150 150" className={styles.donut} role="img" aria-label={`Channel share of ${report.name.toLowerCase()}`}><circle cx="75" cy="75" r="55" className={styles.donutBase} />{channels.map((item,i) => <circle key={item.name} cx="75" cy="75" r="55" pathLength="100" strokeDasharray={`${Math.max(0,item.value/actual*100 - (item.value > 0 && item.value < actual ? .7 : 0))} ${100-item.value/actual*100 + (item.value > 0 && item.value < actual ? .7 : 0)}`} strokeDashoffset={-channels.slice(0,i).reduce((s,c)=>s+c.value/actual*100,0)} className={styles.donutSegment} data-index={item.index} transform="rotate(-90 75 75)" />)}<text x="75" y="72" textAnchor="middle" className={styles.donutValue}>{formatValue(actual,report.measure)}</text><text x="75" y="90" textAnchor="middle" className={styles.donutLabel}>{report.name.toUpperCase()}</text></svg><div className={styles.channelLegend}>{channels.map(item => <button key={item.name} onClick={() => setChannel(channel === item.name ? 'All channels' : item.name)} aria-pressed={channel === item.name}><i data-index={item.index} /><span>{item.name}</span><strong>{(item.value/actual*100).toFixed(0)}%</strong></button>)}</div></div></section>
        <section className={styles.visual} aria-label="Budget attainment"><div className={styles.visualHeading}><div><span className={styles.eyebrow}>04 / PLAN & ACTUAL</span><h3>{period === 0 ? "Quarterly actual vs. plan" : period === 1 ? "Monthly actual vs. plan" : "Weekly actual vs. plan"}</h3></div><strong className={styles.attainment}>{(actual/budget*100).toFixed(1)}%</strong></div><div className={styles.columnLegend}><span><i /> Actual</span><span><i /> Budget</span></div><svg className={styles.columns} viewBox="0 0 280 115" role="img" aria-label={`${report.name} actual versus budget by ${period === 0 ? "quarter" : period === 1 ? "month" : "week"}`}>{[0,.5,1].map(f => <g key={f}><line x1="35" x2="274" y1={90-f*75} y2={90-f*75} className={styles.grid} /><text x="29" y={93-f*75} textAnchor="end" className={styles.columnAxis}>{formatValue(columnMax*f,report.measure)}</text></g>)}{columns.map((item,i) => {const x=45+(i+.5)*220/columns.length;const actualHeight=metricValue(item.total,report.measure)/columnMax*75;const budgetHeight=metricValue(item.total,report.measure,"budget")/columnMax*75;return <g key={item.name}><title>{`${item.name}: actual ${formatValue(metricValue(item.total,report.measure),report.measure)}, budget ${formatValue(metricValue(item.total,report.measure,"budget"),report.measure)}`}</title><rect x={x-14} y={90-actualHeight} width="12" height={actualHeight} fill="var(--studio-accent)" /><rect x={x+2} y={90-budgetHeight} width="12" height={budgetHeight} fill="var(--studio-secondary)" /><text x={x} y="108" textAnchor="middle" className={styles.columnAxis}>{item.name}</text></g>;})}</svg><div className={styles.variance}><span>{period === 0 ? "Q4* = Oct–Nov" : period === 1 ? "Q4 to date · October + November" : "November day ranges"}</span><strong data-negative={actual < budget}>{actual >= budget ? <ArrowUpRight size={15} /> : <ArrowDownRight size={15} />}{actual < budget ? '−' : '+'}{formatValue(Math.abs(actual-budget),report.measure)}</strong></div></section>
        <section className={`${styles.visual} ${styles.matrixVisual}`} aria-label="Market performance matrix"><div className={styles.visualHeading}><div><span className={styles.eyebrow}>05 / THE DETAIL</span><h3>Market scorecard</h3></div><span className={styles.visualUnit}>Filtered context</span></div><div className={styles.tableWrap}><table><thead><tr><th scope="col">Market</th><th scope="col">{report.measure === "revenue" ? "Revenue" : report.measure === "profit" ? "Profit" : "Orders"}</th><th scope="col">Margin</th><th scope="col">vs. plan</th></tr></thead><tbody>{markets.map(item => <tr key={item.name}><th scope="row">{item.name}</th><td>{formatValue(metricValue(item.total,report.measure),report.measure)}</td><td><span className={styles.marginCell} style={{background:`color-mix(in srgb,var(--studio-accent) ${item.total.profit/item.total.revenue*50}%,transparent)`}}>{(item.total.profit/item.total.revenue*100).toFixed(1)}%</span></td><td data-negative={metricValue(item.total,report.measure) < metricValue(item.total,report.measure,"budget")}>{delta((metricValue(item.total,report.measure)/metricValue(item.total,report.measure,"budget")-1)*100)}</td></tr>)}</tbody><tfoot><tr><th scope="row">Total</th><td>{formatValue(actual,report.measure)}</td><td>{margin.toFixed(1)}%</td><td data-negative={actual < budget}>{delta((actual/budget-1)*100)}</td></tr></tfoot></table></div></section>
      </div>
      <div className={styles.reportFoot}><span><i /> {rows.length} model rows · Select a market or channel to cross-filter</span><span>{expanded ? "Esc to exit focus view" : "All visuals connected"}<ChevronRight size={11} /></span></div>
    </div><footer className={styles.footer}><span>Interactive portfolio · Illustrative data</span><span>Designed & built by Datta Sable <ArrowUpRight size={12} /></span></footer>
  </div>;
  return expanded ? createPortal(dashboard, document.body) : dashboard;
}
