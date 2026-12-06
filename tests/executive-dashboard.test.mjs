import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import ts from 'typescript';
const source = fs.readFileSync(new URL('../components/dashboards/executive-model.ts', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const { RECORDS, MARKETS, CHANNELS, filterRecords, summarize, metricValue, periodSeries, budgetSeries, chartCeiling, formatValue } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`);
const near = (a,b) => assert.ok(Math.abs(a-b) < 0.001, `${a} should equal ${b}`);
test('all visuals reconcile to the same filtered totals across every slicer combination', () => {
  for (const period of [0,1,2]) for (const market of ['All markets', ...MARKETS]) for (const channel of ['All channels', ...CHANNELS]) {
    const rows = filterRecords(period,market,channel), total = summarize(rows);
    assert.ok(rows.length > 0);
    assert.ok(rows.every(row => (market === 'All markets' || row.market === market) && (channel === 'All channels' || row.channel === channel) && (period === 0 || (period === 1 ? row.m >= 9 : row.m === 10))));
    for (const measure of ['revenue','profit','orders']) for (const kind of ['actual','prior','budget']) {
      const amount = metricValue(total,measure,kind);
      assert.ok(Number.isFinite(amount) && amount > 0);
      near(amount, MARKETS.reduce((sum,name) => sum + metricValue(summarize(rows.filter(row => row.market === name)),measure,kind),0));
      near(amount, CHANNELS.reduce((sum,name) => sum + metricValue(summarize(rows.filter(row => row.channel === name)),measure,kind),0));
    }
    const monthlyRevenue = Array.from({length:11},(_,m) => summarize(rows.filter(row => row.m === m)).revenue).reduce((a,b)=>a+b,0);
    near(monthlyRevenue,total.revenue);
    assert.ok(total.profit > 0 && total.profit < total.revenue);
  }
});
test('YTD, QTD and MTD select distinct calendar periods and totals', () => {
  const ytd=filterRecords(0,'All markets','All channels');
  const qtd=filterRecords(1,'All markets','All channels');
  const mtd=filterRecords(2,'All markets','All channels');
  assert.equal(RECORDS.length,132);
  assert.equal(qtd.length,24);
  assert.equal(mtd.length,12);
  assert.deepEqual([...new Set(qtd.map(row=>row.m))],[9,10]);
  assert.deepEqual([...new Set(mtd.map(row=>row.m))],[10]);
  near(summarize(ytd).revenue,49_340_000);
  near(summarize(qtd).revenue,11_070_000);
  near(summarize(mtd).revenue,5_720_000);
  const quarter=periodSeries(qtd,1),month=periodSeries(mtd,2);
  assert.equal(quarter.length,9);
  assert.equal(month.length,30);
  assert.notEqual(quarter[0].label,month[0].label);
  assert.deepEqual(budgetSeries(qtd,1).map(item=>item.name),['Oct','Nov']);
});
test('budget variance preserves both above-plan and below-plan markets', () => {
  const europe=summarize(filterRecords(0,'Europe','All channels'));
  const asia=summarize(filterRecords(0,'Asia Pacific','All channels'));
  assert.ok(europe.revenue < europe.budgetRevenue);
  assert.ok(asia.revenue > asia.budgetRevenue);
});

test('daily trends and quarterly or weekly columns reconcile for all reporting horizons and filters', () => {
  for (const period of [0,1,2]) for (const market of ['All markets', ...MARKETS]) for (const channel of ['All channels', ...CHANNELS]) {
    const rows=filterRecords(period,market,channel), total=summarize(rows);
    const trend=periodSeries(rows,period), columns=budgetSeries(rows,period);
    assert.equal(trend.length,period === 0 ? 11 : period === 1 ? 9 : 30);
    assert.equal(columns.length,period === 0 ? 4 : period === 1 ? 2 : 5);
    for(const measure of ['revenue','profit','orders']) for(const kind of ['actual','prior','budget']) {
      const expected=metricValue(total,measure,kind);
      near(trend.reduce((sum,item)=>sum+metricValue(item.total,measure,kind),0),expected);
      near(columns.reduce((sum,item)=>sum+metricValue(item.total,measure,kind),0),expected);
      for(const item of trend) assert.ok(metricValue(item.total,measure,kind)>0);
    }
    if(period !== 0) for(const day of trend) assert.equal(day.total.orders,Math.round(day.total.orders));
  }
});
test('daily axes use readable thousands and finite rounded ceilings', () => {
  assert.equal(formatValue(172500),'$172.5K');
  assert.equal(formatValue(84,'orders'),'84');
  for(const peak of [84,172500,5_350_000,15_000_000]) assert.ok(chartCeiling(peak)>peak);
});
