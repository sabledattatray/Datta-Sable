export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
export const MARKETS = ['North America', 'Europe', 'Asia Pacific', 'Middle East'];
export const CHANNELS = ['Enterprise direct', 'Strategic partners', 'Cloud marketplace'];
export type Measure = 'revenue' | 'profit' | 'orders';
export const VIEWS: { name: string; title: string; measure: Measure }[] = [
  { name: 'Revenue', title: 'Commercial overview', measure: 'revenue' },
  { name: 'Profitability', title: 'Profitability overview', measure: 'profit' },
  { name: 'Operations', title: 'Operations overview', measure: 'orders' },
];
const monthly = [3.15, 3.48, 3.36, 4.12, 4.01, 4.83, 4.66, 5.31, 5.35, 5.35, 5.72];
export const RECORDS = MONTHS.flatMap((month, m) => MARKETS.flatMap((market, r) => CHANNELS.map((channel, c) => {
  const revenue = monthly[m] * 1_000_000 * [0.4 - (m-5)*.004, 0.28 - (m-5)*.001, 0.21 + (m-5)*.003, 0.11 + (m-5)*.002][r] * [0.48 - (m-5)*.008, 0.32 + (m-5)*.003, 0.2 + (m-5)*.005][c];
  const margin = [0.37, 0.34, 0.33, 0.31][r] + [0.02, -0.01, -0.03][c] + (m - 4) * 0.001;
  const growth = 1 + [0.16, 0.12, 0.21, 0.09][r] + (c - 1) * 0.015 + m * .002;
  return { month, m, market, channel, revenue, profit: revenue * margin, orders: Math.round(revenue / [1950, 2150, 1730, 1820][r]), priorRevenue: revenue / growth, priorProfit: revenue / growth * (margin - 0.018), budgetRevenue: revenue / ([1.06, 0.98, 1.12, 0.96][r] + (m-4)*.003), budgetProfit: revenue / ([1.06, 0.98, 1.12, 0.96][r] + (m-4)*.003) * 0.34 };
})));
export type RecordRow = typeof RECORDS[number];
export function summarize(rows: RecordRow[]) {
  return rows.reduce((s, row) => ({ revenue: s.revenue + row.revenue, profit: s.profit + row.profit, orders: s.orders + row.orders, priorRevenue: s.priorRevenue + row.priorRevenue, priorProfit: s.priorProfit + row.priorProfit, budgetRevenue: s.budgetRevenue + row.budgetRevenue, budgetProfit: s.budgetProfit + row.budgetProfit }), { revenue: 0, profit: 0, orders: 0, priorRevenue: 0, priorProfit: 0, budgetRevenue: 0, budgetProfit: 0 });
}
export function filterRecords(period: number, market: string, channel: string) {
  // Latest complete sample month: November 2026. Q4 includes October and November.
  return RECORDS.filter(row => (period === 0 || (period === 1 ? row.m >= 9 : row.m === 10)) && (market === 'All markets' || row.market === market) && (channel === 'All channels' || row.channel === channel));
}
export function metricValue(row: ReturnType<typeof summarize>, measure: Measure, kind: 'actual' | 'prior' | 'budget' = 'actual') {
  if (measure === 'revenue') return kind === 'prior' ? row.priorRevenue : kind === 'budget' ? row.budgetRevenue : row.revenue;
  if (measure === 'profit') return kind === 'prior' ? row.priorProfit : kind === 'budget' ? row.budgetProfit : row.profit;
  return kind === 'prior' ? row.orders / 1.124 : kind === 'budget' ? row.orders / 1.035 : row.orders;
}
export function formatValue(value: number, measure: Measure = 'revenue') {
  if (measure === "orders") return value < 1000 ? Math.round(value).toLocaleString("en-US") : `${(value / 1000).toFixed(1)}K`;
  return Math.abs(value) < 1_000_000 ? `$${(value / 1000).toFixed(1)}K` : `$${(value / 1_000_000).toFixed(2)}M`;
}

type Summary = ReturnType<typeof summarize>;
function combine(summaries: Summary[]) {
  return summaries.reduce((sum,total) => {
    for (const key of Object.keys(sum) as (keyof Summary)[]) sum[key] += total[key];
    return sum;
  },summarize([]));
}
function dailySeries(rows: RecordRow[]) {
  return [...new Set(rows.map(row => row.m))].sort((a,b)=>a-b).flatMap(m => {
    const days = new Date(Date.UTC(2026,m+1,0)).getUTCDate();
    const weights = Array.from({length:days},(_,d) => {
      const weekday = new Date(Date.UTC(2026,m,d+1)).getUTCDay();
      return (weekday === 0 || weekday === 6 ? .68 : 1.12) * (.9 + d*.007 + Math.sin(d*1.7+m)*.09);
    });
    const weightTotal = weights.reduce((a,b)=>a+b,0);
    let cumulative=0;
    return weights.map((weight,d) => {
      const before=cumulative/weightTotal;
      cumulative+=weight;
      const after=cumulative/weightTotal;
      const daily=rows.filter(row=>row.m===m).map(row=>{
        const result={...row,orders:Math.round(row.orders*after)-Math.round(row.orders*before)};
        for(const key of ['revenue','profit','priorRevenue','priorProfit','budgetRevenue','budgetProfit'] as const) result[key]=row[key]*weight/weightTotal;
        return result;
      });
      const label=String(d+1).padStart(2,'0');
      return {name:label+' '+MONTHS[m],label,total:summarize(daily)};
    });
  });
}
export function periodSeries(rows: RecordRow[], period: number) {
  if(period===0) return MONTHS.map((name,m)=>({name,label:name,total:summarize(rows.filter(row=>row.m===m))}));
  const daily=dailySeries(rows);
  if(period===2) return daily;
  return Array.from({length:Math.ceil(daily.length/7)},(_,i)=>{
    const week=daily.slice(i*7,i*7+7);
    return {name:week[0].name+'–'+week.at(-1)!.name,label:week[0].name,total:combine(week.map(day=>day.total))};
  });
}
export function budgetSeries(rows: RecordRow[], period: number) {
  if(period===1) return [9,10].map(m=>({name:MONTHS[m],total:summarize(rows.filter(row=>row.m===m))}));
  if(period===0) return [[0,3,'Q1'],[3,6,'Q2'],[6,9,'Q3'],[9,11,'Q4*']].map(([start,end,name])=>({name:String(name),total:summarize(rows.filter(row=>row.m>=Number(start)&&row.m<Number(end)))}));
  const daily=dailySeries(rows);
  return Array.from({length:Math.ceil(daily.length/7)},(_,i)=>{
    const week=daily.slice(i*7,i*7+7);
    return {name:week[0].label+'–'+week.at(-1)!.label,total:combine(week.map(day=>day.total))};
  });
}
export function chartCeiling(value: number) {
  const step = 10 ** Math.floor(Math.log10(value));
  return Math.ceil(value / step * 1.1) * step;
}
