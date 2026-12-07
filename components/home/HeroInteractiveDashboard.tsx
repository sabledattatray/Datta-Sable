'use client';

import { useMemo, useState } from 'react';
import { BarChart3, RotateCcw } from 'lucide-react';
import styles from './HeroInteractiveDashboard.module.css';

type PageKey = 'executive' | 'margin' | 'delivery';
type RegionKey = 'ALL' | 'NA' | 'EU' | 'APAC';
type QuarterKey = 'FY26' | 'Q1' | 'Q2' | 'Q3' | 'Q4';
type SegmentKey = 'ALL' | 'Enterprise' | 'Mid-Market';

interface ServiceStream {
  id: string;
  name: string;
  short: string;
  colorLight: string;
  colorDark: string;
  share: number;
  revenueK: number;
  marginPct: number;
  slaPct: number;
}

const REGIONS: { key: RegionKey; label: string; factor: number; marginAdj: number }[] = [
  { key: 'ALL', label: 'All Regions', factor: 1, marginAdj: 0 },
  { key: 'NA', label: 'N. America', factor: 0.46, marginAdj: 2.4 },
  { key: 'EU', label: 'Europe', factor: 0.32, marginAdj: 1.1 },
  { key: 'APAC', label: 'APAC', factor: 0.22, marginAdj: -1.3 },
];

const QUARTERS: { key: QuarterKey; months: string[]; indices: number[] }[] = [
  { key: 'FY26', months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'], indices: [0, 1, 2, 3, 4, 5, 6, 7] },
  { key: 'Q1', months: ['Jan', 'Feb', 'Mar'], indices: [0, 1, 2] },
  { key: 'Q2', months: ['Apr', 'May', 'Jun'], indices: [3, 4, 5] },
  { key: 'Q3', months: ['Jul', 'Aug', 'Sep'], indices: [6, 7, 8] },
  { key: 'Q4', months: ['Oct', 'Nov', 'Dec'], indices: [9, 10, 11] },
];

const BASE_MONTHLY = [
  { month: 'Jan', rev: 510, cost: 368, sla: 98.4 },
  { month: 'Feb', rev: 545, cost: 384, sla: 98.9 },
  { month: 'Mar', rev: 590, cost: 401, sla: 99.1 },
  { month: 'Apr', rev: 565, cost: 392, sla: 98.7 },
  { month: 'May', rev: 630, cost: 418, sla: 99.4 },
  { month: 'Jun', rev: 675, cost: 438, sla: 99.5 },
  { month: 'Jul', rev: 650, cost: 432, sla: 99.0 },
  { month: 'Aug', rev: 720, cost: 462, sla: 99.6 },
  { month: 'Sep', rev: 745, cost: 472, sla: 99.5 },
  { month: 'Oct', rev: 780, cost: 488, sla: 99.7 },
  { month: 'Nov', rev: 810, cost: 502, sla: 99.8 },
  { month: 'Dec', rev: 860, cost: 525, sla: 99.9 },
];

const STREAMS: ServiceStream[] = [
  { id: 'fabric', name: 'Fabric Lakehouse', short: 'Fabric', colorLight: '#087f78', colorDark: '#5ed9cb', share: 0.38, revenueK: 1832, marginPct: 34.2, slaPct: 99.6 },
  { id: 'powerbi', name: 'Power BI & DAX', short: 'Power BI', colorLight: '#2563eb', colorDark: '#60a5fa', share: 0.29, revenueK: 1398, marginPct: 31.8, slaPct: 99.4 },
  { id: 'sql', name: 'SQL & ETL', short: 'SQL/ETL', colorLight: '#059669', colorDark: '#34d399', share: 0.2, revenueK: 964, marginPct: 27.5, slaPct: 99.1 },
  { id: 'auto', name: 'Automation', short: 'Auto', colorLight: '#d97706', colorDark: '#fbbf24', share: 0.13, revenueK: 626, marginPct: 24.4, slaPct: 98.6 },
];

function buildSparkPath(values: number[]): string {
  if (values.length === 0) return '';
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(1, max - min);
  return values
    .map((v, i) => {
      const x = values.length === 1 ? 22 : (i / (values.length - 1)) * 42 + 1;
      const y = 16 - ((v - min) / span) * 12;
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');
}

export default function HeroInteractiveDashboard() {
  const [page, setPage] = useState<PageKey>('executive');
  const [region, setRegion] = useState<RegionKey>('ALL');
  const [quarter, setQuarter] = useState<QuarterKey>('FY26');
  const [segment, setSegment] = useState<SegmentKey>('ALL');
  const [selectedStream, setSelectedStream] = useState<string | null>(null);
  const [selectedMonthIdx, setSelectedMonthIdx] = useState<number | null>(null);
  const [hoveredMonthIdx, setHoveredMonthIdx] = useState<number | null>(null);
  const [marginTarget, setMarginTarget] = useState<number>(28);

  const hasFilters =
    region !== 'ALL' ||
    quarter !== 'FY26' ||
    segment !== 'ALL' ||
    selectedStream !== null ||
    selectedMonthIdx !== null ||
    marginTarget !== 28;

  const resetAll = () => {
    setRegion('ALL');
    setQuarter('FY26');
    setSegment('ALL');
    setSelectedStream(null);
    setSelectedMonthIdx(null);
    setMarginTarget(28);
  };

  const regionMeta = REGIONS.find((r) => r.key === region) ?? REGIONS[0];
  const quarterMeta = QUARTERS.find((q) => q.key === quarter) ?? QUARTERS[0];
  const segmentFactor = segment === 'ALL' ? 1 : segment === 'Enterprise' ? 0.64 : 0.36;
  const segmentMarginAdj = segment === 'ALL' ? 0 : segment === 'Enterprise' ? 1.8 : -2.1;
  const streamMeta = selectedStream ? STREAMS.find((s) => s.id === selectedStream) ?? null : null;
  const streamFactor = streamMeta ? streamMeta.share : 1;

  const series = useMemo(() => {
    return quarterMeta.indices.map((idx) => {
      const row = BASE_MONTHLY[idx];
      const rev = Math.round(row.rev * regionMeta.factor * segmentFactor * streamFactor);
      const baseMargin = ((row.rev - row.cost) / row.rev) * 100;
      const margin = Number(
        Math.max(14, Math.min(44, baseMargin + regionMeta.marginAdj + segmentMarginAdj + (streamMeta ? streamMeta.marginPct - 30 : 0))).toFixed(1)
      );
      const cost = Math.round(rev * (1 - margin / 100));
      const sla = Number(Math.min(99.9, Math.max(96.5, row.sla + (segment === 'Enterprise' ? 0.2 : -0.3))).toFixed(1));
      return { month: row.month, rev, cost, margin, sla };
    });
  }, [quarterMeta, regionMeta, segmentFactor, segmentMarginAdj, streamFactor, streamMeta, segment]);

  const focusedIdx = hoveredMonthIdx ?? selectedMonthIdx ?? series.length - 1;
  const activeBar = series[Math.min(focusedIdx, series.length - 1)];

  const totals = useMemo(() => {
    const revSum = series.reduce((s, r) => s + r.rev, 0);
    const costSum = series.reduce((s, r) => s + r.cost, 0);
    const avgMargin = revSum > 0 ? ((revSum - costSum) / revSum) * 100 : 0;
    const avgSla = series.reduce((s, r) => s + r.sla, 0) / Math.max(1, series.length);
    const accounts = Math.max(12, Math.round(148 * regionMeta.factor * segmentFactor * (streamMeta ? streamMeta.share * 1.6 : 1)));
    return { revSum, costSum, avgMargin, avgSla, accounts };
  }, [series, regionMeta.factor, segmentFactor, streamMeta]);

  const streamRows = useMemo(() => {
    return STREAMS.map((s) => {
      const rev = Math.round(s.revenueK * regionMeta.factor * segmentFactor * (quarter === 'FY26' ? 1 : 0.34));
      const margin = Number(Math.max(15, Math.min(44, s.marginPct + regionMeta.marginAdj + segmentMarginAdj)).toFixed(1));
      return { ...s, rev, margin };
    });
  }, [regionMeta, segmentFactor, segmentMarginAdj, quarter]);

  const totalStreamRev = streamRows.reduce((s, r) => s + r.rev, 0);

  // Chart scaling
  const chartW = 320;
  const chartH = 122;
  const padL = 28;
  const padR = 8;
  const padT = 10;
  const plotW = chartW - padL - padR;

  const metricValues = series.map((r) => (page === 'margin' ? r.margin : page === 'delivery' ? r.sla : r.rev));
  const yMax = page === 'margin' ? 45 : page === 'delivery' ? 100 : Math.max(100, Math.ceil(Math.max(...metricValues) * 1.18));
  const yMin = page === 'delivery' ? 95 : 0;
  const ySpan = Math.max(1, yMax - yMin);

  const targetVal =
    page === 'margin'
      ? marginTarget
      : page === 'delivery'
      ? 98.5
      : Math.round((yMax * 0.72) * (marginTarget / 28));
  const targetY = padT + (1 - Math.min(1, Math.max(0, (targetVal - yMin) / ySpan))) * (chartH - padT - 18);

  const circumference = 2 * Math.PI * 38;
  let cumulativeShare = 0;

  return (
    <div className={styles.shell} data-typography="dashboard" aria-label="Interactive Enterprise BI Dashboard">
      {/* Top Workbook Bar */}
      <div className={styles.chrome}>
        <div className={styles.chromeLeft}>
          <span className={styles.fileBadge}>
            <BarChart3 size={15} aria-hidden="true" />
            <span>Enterprise BI Model</span>
          </span>
          <span className={styles.modelTag}>DirectLake · Sample</span>
        </div>

        <div className={styles.chromeRight}>
          <div className={styles.pageTabs} role="tablist" aria-label="Report pages">
            {([
              ['executive', 'Executive'],
              ['margin', 'Margin'],
              ['delivery', 'SLA'],
            ] as [PageKey, string][]).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={page === key}
                onClick={() => setPage(key)}
                className={`${styles.pageTab} ${page === key ? styles.pageTabActive : ''}`}
              >
                {label}
              </button>
            ))}
          </div>
          {hasFilters && (
            <button
              type="button"
              onClick={resetAll}
              className={styles.resetBtn}
              aria-label="Reset all dashboard slicers"
              title="Reset slicers"
            >
              <RotateCcw size={11} aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Interactive Slicers */}
      <div className={styles.slicerBar} role="group" aria-label="Dashboard slicers">
        <div className={styles.slicerGroup}>
          <span className={styles.slicerLabel}>Region</span>
          {REGIONS.map((r) => (
            <button
              key={r.key}
              type="button"
              aria-pressed={region === r.key}
              onClick={() => setRegion(r.key)}
              className={`${styles.slicerPill} ${region === r.key ? styles.slicerPillActive : ''}`}
            >
              {r.label}
            </button>
          ))}
        </div>

        <div className={styles.slicerGroup}>
          <label htmlFor="hero-quarter-slicer" className={styles.slicerLabel}>
            Period
          </label>
          <select
            id="hero-quarter-slicer"
            value={quarter}
            onChange={(e) => {
              setQuarter(e.target.value as QuarterKey);
              setSelectedMonthIdx(null);
            }}
            className={styles.slicerSelect}
          >
            {QUARTERS.map((q) => (
              <option key={q.key} value={q.key}>
                {q.key}
              </option>
            ))}
          </select>

          <label htmlFor="hero-segment-slicer" className={styles.slicerLabel}>
            Segment
          </label>
          <select
            id="hero-segment-slicer"
            value={segment}
            onChange={(e) => setSegment(e.target.value as SegmentKey)}
            className={styles.slicerSelect}
          >
            <option value="ALL">All</option>
            <option value="Enterprise">Enterprise</option>
            <option value="Mid-Market">Mid-Market</option>
          </select>

          <label htmlFor="hero-target-slicer" className={styles.targetControl}>
            <span>Target</span>
            <input
              id="hero-target-slicer"
              type="range"
              min={22}
              max={36}
              step={1}
              value={marginTarget}
              onChange={(e) => setMarginTarget(Number(e.target.value))}
              className={styles.targetRange}
            />
            <strong>{marginTarget}%</strong>
          </label>
        </div>
      </div>

      {/* Main Canvas */}
      <div className={styles.canvas}>
        {/* KPI Strip */}
        <div className={styles.kpiGrid}>
          <button
            type="button"
            onClick={() => setPage('executive')}
            className={`${styles.kpiCard} ${page === 'executive' ? styles.kpiCardActive : ''}`}
            aria-pressed={page === 'executive'}
          >
            <div className={styles.kpiTop}>
              <span className={styles.kpiLabel}>Net Revenue</span>
              <span className={styles.kpiDeltaUp}>+14.2%</span>
            </div>
            <div className={styles.kpiBottom}>
              <strong className={styles.kpiValue}>
                ${totals.revSum >= 1000 ? `${(totals.revSum / 1000).toFixed(2)}M` : `${totals.revSum}k`}
              </strong>
              <svg className={styles.sparkline} viewBox="0 0 44 18" aria-hidden="true">
                <path d={buildSparkPath(series.map((r) => r.rev))} fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setPage('margin')}
            className={`${styles.kpiCard} ${page === 'margin' ? styles.kpiCardActive : ''}`}
            aria-pressed={page === 'margin'}
          >
            <div className={styles.kpiTop}>
              <span className={styles.kpiLabel}>Gross Margin</span>
              <span className={totals.avgMargin >= marginTarget ? styles.kpiDeltaUp : styles.kpiDeltaWarn}>
                {totals.avgMargin >= marginTarget ? `+${(totals.avgMargin - marginTarget).toFixed(1)}pt` : `${(totals.avgMargin - marginTarget).toFixed(1)}pt`}
              </span>
            </div>
            <div className={styles.kpiBottom}>
              <strong className={styles.kpiValue}>{totals.avgMargin.toFixed(1)}%</strong>
              <svg className={styles.sparkline} viewBox="0 0 44 18" aria-hidden="true">
                <path d={buildSparkPath(series.map((r) => r.margin))} fill="none" stroke="#2563eb" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSegment(segment === 'Enterprise' ? 'ALL' : 'Enterprise')}
            className={`${styles.kpiCard} ${segment === 'Enterprise' ? styles.kpiCardActive : ''}`}
            aria-pressed={segment === 'Enterprise'}
            title="Click to toggle Enterprise segment filter"
          >
            <div className={styles.kpiTop}>
              <span className={styles.kpiLabel}>Accounts</span>
              <span className={styles.kpiDeltaUp}>+9 QoQ</span>
            </div>
            <div className={styles.kpiBottom}>
              <strong className={styles.kpiValue}>{totals.accounts}</strong>
              <svg className={styles.sparkline} viewBox="0 0 44 18" aria-hidden="true">
                <path d="M 1 14 L 11 12 L 22 9 L 33 7 L 43 4" fill="none" stroke="#059669" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setPage('delivery')}
            className={`${styles.kpiCard} ${page === 'delivery' ? styles.kpiCardActive : ''}`}
            aria-pressed={page === 'delivery'}
          >
            <div className={styles.kpiTop}>
              <span className={styles.kpiLabel}>SLA Uptime</span>
              <span className={totals.avgSla >= 98.5 ? styles.kpiDeltaUp : styles.kpiDeltaWarn}>
                {totals.avgSla >= 98.5 ? 'On Target' : 'Watch'}
              </span>
            </div>
            <div className={styles.kpiBottom}>
              <strong className={styles.kpiValue}>{totals.avgSla.toFixed(1)}%</strong>
              <svg className={styles.sparkline} viewBox="0 0 44 18" aria-hidden="true">
                <path d={buildSparkPath(series.map((r) => r.sla))} fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </div>
          </button>
        </div>

        {/* Visuals Row: Combo Bar+Target Chart + Donut Service Mix */}
        <div className={styles.visualsGrid}>
          {/* Left Chart */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div>
                <h3 className={styles.cardTitle}>
                  {page === 'margin' ? 'Monthly Margin % vs Target' : page === 'delivery' ? 'Monthly SLA Compliance' : 'Monthly Revenue vs Target'}
                </h3>
                <span className={styles.cardSub}>
                  {activeBar.month}:{' '}
                  {page === 'margin'
                    ? `${activeBar.margin}%`
                    : page === 'delivery'
                    ? `${activeBar.sla}%`
                    : `$${activeBar.rev}k (${activeBar.margin}% margin)`}
                </span>
              </div>
              <div className={styles.legendRow}>
                <span className={styles.legendItem}>
                  <i className={styles.swatchActual} /> Actual
                </span>
                <span className={styles.legendItem}>
                  <i className={styles.swatchTarget} /> Target
                </span>
              </div>
            </div>

            <svg className={styles.chartSvg} viewBox={`0 0 ${chartW} ${chartH}`} role="group" aria-label="Monthly performance bar chart with target line">
              {[0, 0.5, 1].map((ratio, i) => {
                const y = padT + ratio * (chartH - padT - 18);
                const labelVal = Math.round(yMax - ratio * ySpan);
                return (
                  <g key={i}>
                    <line x1={padL} x2={chartW - padR} y1={y} y2={y} className={styles.gridLine} />
                    <text x={padL - 4} y={y + 3} textAnchor="end" className={styles.axisText}>
                      {page === 'executive' ? `${labelVal}` : `${labelVal}%`}
                    </text>
                  </g>
                );
              })}

              {series.map((row, idx) => {
                const val = page === 'margin' ? row.margin : page === 'delivery' ? row.sla : row.rev;
                const slotW = plotW / series.length;
                const barW = Math.min(26, slotW * 0.56);
                const x = padL + idx * slotW + (slotW - barW) / 2;
                const h = Math.max(4, ((val - yMin) / ySpan) * (chartH - padT - 18));
                const y = chartH - 18 - h;
                const meetsTarget = page === 'margin' ? row.margin >= marginTarget : page === 'delivery' ? row.sla >= 98.5 : row.rev >= targetVal;
                const isSelected = selectedMonthIdx === idx;
                const isFocused = focusedIdx === idx;
                const fill = meetsTarget ? 'var(--accent)' : '#d97706';
                const badgeLabel = page === 'executive' ? `$${row.rev}k` : `${val}%`;
                const badgeW = Math.max(32, badgeLabel.length * 6.2 + 8);
                const badgeX = Math.min(chartW - padR - badgeW, Math.max(padL, x + barW / 2 - badgeW / 2));
                const badgeY = Math.max(2, y - 16);

                return (
                  <g
                    key={row.month}
                    className={styles.barGroup}
                    tabIndex={0}
                    role="button"
                    aria-pressed={isSelected}
                    aria-label={`${row.month}: ${badgeLabel}`}
                    onPointerEnter={() => setHoveredMonthIdx(idx)}
                    onPointerLeave={() => setHoveredMonthIdx(null)}
                    onFocus={() => setHoveredMonthIdx(idx)}
                    onBlur={() => setHoveredMonthIdx(null)}
                    onClick={() => setSelectedMonthIdx(isSelected ? null : idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedMonthIdx(isSelected ? null : idx);
                      }
                    }}
                  >
                    <rect
                      x={x}
                      y={y}
                      width={barW}
                      height={h}
                      rx={3}
                      fill={fill}
                      opacity={selectedMonthIdx === null || isSelected ? 0.94 : 0.35}
                      className={styles.barRect}
                    />
                    {isFocused && (
                      <g pointerEvents="none">
                        <rect x={badgeX} y={badgeY} width={badgeW} height={13} rx={3} className={styles.barTooltipBg} />
                        <text x={badgeX + badgeW / 2} y={badgeY + 9.5} textAnchor="middle" className={styles.barTooltipText}>
                          {badgeLabel}
                        </text>
                      </g>
                    )}
                    <text x={x + barW / 2} y={chartH - 4} textAnchor="middle" className={styles.axisText}>
                      {row.month}
                    </text>
                  </g>
                );
              })}

              <line x1={padL} x2={chartW - padR} y1={targetY} y2={targetY} className={styles.targetLine} />
            </svg>
          </div>

          {/* Right Donut Visual */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h3 className={styles.cardTitle}>Service Line Mix</h3>
              <span className={styles.cardSub}>{streamMeta ? streamMeta.short : 'Click to filter'}</span>
            </div>

            <div className={styles.donutWrap}>
              <div className={styles.donutBox}>
                <svg className={styles.donutSvg} viewBox="0 0 100 100" role="group" aria-label="Service line revenue breakdown">
                  <circle cx="50" cy="50" r="38" fill="none" stroke="var(--surface2)" strokeWidth="14" />
                  {streamRows.map((s) => {
                    const share = totalStreamRev > 0 ? s.rev / totalStreamRev : s.share;
                    const dash = Math.max(0, share * circumference - 2);
                    const offset = -cumulativeShare * circumference;
                    cumulativeShare += share;
                    const active = selectedStream === s.id;
                    return (
                      <circle
                        key={s.id}
                        cx="50"
                        cy="50"
                        r="38"
                        fill="none"
                        stroke={s.colorLight}
                        strokeWidth={active ? 16 : 13}
                        strokeDasharray={`${dash} ${circumference}`}
                        strokeDashoffset={offset}
                        transform="rotate(-90 50 50)"
                        opacity={selectedStream === null || active ? 1 : 0.35}
                        style={{ cursor: 'pointer' }}
                        onClick={() => setSelectedStream(active ? null : s.id)}
                      />
                    );
                  })}
                </svg>
                <div className={styles.donutCenter}>
                  <strong>{streamMeta ? `${Math.round(streamMeta.share * 100)}%` : '100%'}</strong>
                  <span>{streamMeta ? streamMeta.short : 'Mix'}</span>
                </div>
              </div>

              <div className={styles.mixList}>
                {streamRows.map((s) => {
                  const active = selectedStream === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedStream(active ? null : s.id)}
                      className={`${styles.mixBtn} ${active ? styles.mixBtnActive : ''}`}
                    >
                      <span className={styles.mixLeft}>
                        <i className={styles.mixDot} style={{ background: s.colorLight }} />
                        <span>{s.name}</span>
                      </span>
                      <span className={styles.mixVal}>${s.rev}k</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Breakdown Matrix */}
        <div className={styles.matrixWrap}>
          <table className={styles.matrixTable} aria-label="Service line breakdown matrix">
            <thead>
              <tr>
                <th>Practice Stream</th>
                <th>Revenue</th>
                <th>Contribution</th>
                <th>Margin vs {marginTarget}%</th>
              </tr>
            </thead>
            <tbody>
              {streamRows.map((s) => {
                const active = selectedStream === s.id;
                const ok = s.margin >= marginTarget;
                const pct = totalStreamRev > 0 ? Math.round((s.rev / totalStreamRev) * 100) : 0;
                return (
                  <tr
                    key={s.id}
                    onClick={() => setSelectedStream(active ? null : s.id)}
                    className={`${styles.matrixRow} ${active ? styles.matrixRowActive : ''}`}
                  >
                    <td>{s.name}</td>
                    <td>${s.rev}k</td>
                    <td>
                      <span className={styles.barTrack} aria-hidden="true">
                        <span className={styles.barFill} style={{ width: `${pct}%`, background: s.colorLight }} />
                      </span>{' '}
                      {pct}%
                    </td>
                    <td>
                      <span className={ok ? styles.statusPillOk : styles.statusPillWarn}>{s.margin}%</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className={styles.footerNote}>
          <span>Interactive sample model · Click any slicer, bar, slice, or row to cross-filter</span>
          <span>
            {regionMeta.label} · {quarter} · {segment}
          </span>
        </div>
      </div>
    </div>
  );
}
