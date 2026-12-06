'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { ArrowUpRight, BarChart3, ChevronDown, Database, Layers, Pause, Play } from 'lucide-react';
import styles from './HeroDashboard.module.css';

const views = [
  { name: 'Revenue', label: 'Revenue overview', metric: 'Total revenue', value: '$284,620', change: '+18.6%', unit: '$', suffix: 'k', data: [28, 43, 38, 61, 55, 74, 69, 92], secondary: ['1,842', 'Orders'], third: ['$154.5', 'Avg. order'], insight: 'Direct sales leads the mix', detail: 'Explore each channel below to compare its contribution.' },
  { name: 'Operations', label: 'Operations overview', metric: 'Completed workflows', value: '12,486', change: '+24.2%', unit: '', suffix: '', data: [34, 39, 56, 45, 68, 63, 83, 96], secondary: ['98.4%', 'Success rate'], third: ['1.2s', 'Avg. runtime'], insight: 'A clearer view of execution', detail: 'See how automated, scheduled, and assisted work compares.' },
  { name: 'Pipeline', label: 'Pipeline overview', metric: 'Active pipeline', value: '$426,800', change: '+12.8%', unit: '$', suffix: 'k', data: [42, 35, 52, 49, 68, 61, 77, 88], secondary: ['64', 'Opportunities'], third: ['32.6%', 'Win rate'], insight: 'Turn signals into next steps', detail: 'Compare inbound, partner, and outbound opportunities.' },
];
const channels = [['Direct', 'Partner', 'Online'], ['Automated', 'Scheduled', 'Assisted'], ['Inbound', 'Partner', 'Outbound']];
const periods = ['7D', '30D', '90D'];
const labels = [['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Today'], ['01', '05', '09', '13', '17', '21', '25', '30'], ['W1', 'W2', 'W4', 'W6', 'W8', 'W10', 'W11', 'W12']];

export default function HeroDashboard() {
  const [viewIndex, setViewIndex] = useState(0);
  const [period, setPeriod] = useState(1);
  const [channel, setChannel] = useState<number | null>(null);
  const [point, setPoint] = useState(7);
  const [playing, setPlaying] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const [tone, setTone] = useState('signature');
  const plotRef = useRef<HTMLDivElement>(null);
  const [plotWidth, setPlotWidth] = useState(500);
  useEffect(() => {
    const element = plotRef.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setPlotWidth(Math.max(180, entry.contentRect.width)));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const gradient = useId().replace(/:/g, '');
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => { if (motion.matches) setPlaying(false); };
    sync(); motion.addEventListener('change', sync);
    return () => motion.removeEventListener('change', sync);
  }, []);
  useEffect(() => {
    if (!playing || engaged) return;
    const timer = window.setInterval(() => { setViewIndex(value => (value + 1) % views.length); setChannel(null); setPoint(7); }, 6500);
    return () => window.clearInterval(timer);
  }, [playing, engaged]);
  const view = views[viewIndex];
  const periodFactor = [.28, 1, 2.68][period];
  const factor = channel === null ? 1 : [.52, .3, .18][channel];
  const data = view.data.map((value, i) => Math.round((value + (period - 1) * (i % 2 ? 7 : -5)) * factor));
  const planned = data.map((value,index) => Math.round(value * [1.08,.94,1.05,.92,1.07,.96,1.04,.95][index]));
  const max = Math.max(...data, ...(viewIndex === 1 ? planned : [])) * 1.12;
  const step = (plotWidth - 66) / 7;
  const points = data.map((value, i) => [34 + i * step, 130 - value / max * 105]);
  const line = points.map(([x,y],i) => i === 0 ? `M ${x} ${y}` : `C ${x-step/2} ${points[i-1][1]}, ${x-step/2} ${y}, ${x} ${y}`).join(' ');
  const stages = ['Discovery', 'Qualified', 'Proposal', 'Closing'];
  const stageWeights = [.36, .28, .22, .14];
  const ringColors = ['var(--accent)', 'var(--accent2)', 'var(--muted)', 'color-mix(in srgb,var(--text) 75%,var(--border))'];
  const circumference = 2 * Math.PI * 61;
  const stageIndex = Math.min(point, 3);
  const opportunityCount = Math.max(1, Math.round(64 * factor * periodFactor));
  const stageCounts = stageWeights.map(weight => Math.floor(weight * opportunityCount));
  const remainder = opportunityCount - stageCounts.reduce((sum, count) => sum + count, 0);
  stageWeights.map((weight, index) => ({ index, fraction: weight * opportunityCount - stageCounts[index] })).sort((a,b) => b.fraction - a.fraction).slice(0, remainder).forEach(item => stageCounts[item.index]++);
  const stageRates = stageCounts.map(count => count / opportunityCount);
  const seriesTotal = data.reduce((sum, value) => sum + value, 0);
  const formatValue = (value: number) => viewIndex === 0 ? '$' + (value * 1000).toLocaleString('en-US', { maximumFractionDigits: 0 }) : value.toLocaleString('en-US', { maximumFractionDigits: 1 });
  const chooseView = (index: number) => { setViewIndex(index); setChannel(null); setPoint(7); setPlaying(false); };
  return (
    <div className={styles.scene} data-tone={tone} onPointerEnter={() => setEngaged(true)} onPointerLeave={() => setEngaged(false)} onFocusCapture={() => setEngaged(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setEngaged(false); }}>
      <div className={styles.panel} data-typography="dashboard">
        <div className={styles.topbar}>
          <div className={styles.brand}><span className={styles.brandIcon}><BarChart3 size={19} /></span><strong>Clarity<span>Analytics, thoughtfully designed.</span></strong></div>
          <span className={styles.demo}><i /> Interactive demo</span>
        </div>
        <div className={styles.workspace}>
          <div className={styles.heading}><div><span className={styles.kicker}>YOUR BUSINESS, IN FOCUS</span><h2>{view.label}</h2></div><button className={styles.play} onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause dashboard tour' : 'Play dashboard tour'} title={playing ? 'Pause tour' : 'Play tour'}>{playing ? <Pause size={13} /> : <Play size={13} />}</button></div>
          <div className={styles.toolbar}>
            <div className={styles.tabs} role="group" aria-label="Dashboard view">{views.map((item,index) => <button key={item.name} aria-pressed={viewIndex === index} className={viewIndex === index ? styles.selected : ''} onClick={() => chooseView(index)}>{item.name}</button>)}</div>
            <div className={styles.periods} role="group" aria-label="Reporting period">{periods.map((item,index) => <button key={item} aria-pressed={period === index} className={period === index ? styles.periodSelected : ''} onClick={() => { setPeriod(index); setPlaying(false); }}>{item}</button>)}</div>
          </div>
          <div className={styles.metrics}>
            <div className={styles.primaryMetric}><span>{view.metric}</span><div><strong>{viewIndex === 2 ? opportunityCount + ' opportunities' : formatValue(seriesTotal)}</strong><em>Synthetic data</em></div><small>{channel === null ? 'All channels' : channels[viewIndex][channel]} · {periods[period]} sample</small></div>
            <div className={styles.miniMetric}><span>{viewIndex === 2 ? 'Pipeline stages' : 'Displayed points'}</span><strong>{viewIndex === 2 ? stages.length : data.length}</strong><small>Disclosed below</small></div>
            <div className={styles.miniMetric}><span>{viewIndex === 2 ? 'Qualified share' : 'Mean per point'}</span><strong>{viewIndex === 2 ? (stageRates[1]*100).toFixed(1)+'%' : formatValue(seriesTotal/data.length)}</strong><small>Calculated from this view</small></div>
          </div>
          <div className={styles.chartSurface}>
          <div className={styles.chartHeader}>
            <span><i />{viewIndex === 0 ? 'Revenue performance' : viewIndex === 1 ? 'Workflow throughput' : 'Opportunity mix'}</span>
            <strong>{viewIndex === 2 ? stages[stageIndex] : labels[period][point]} <span>{viewIndex === 2 ? stageCounts[stageIndex] + ' deals' : view.unit + data[point] + view.suffix + (viewIndex === 1 ? ' / ' + planned[point] + ' planned' : '')}</span></strong>
          </div>
          <div className={styles.plotStage} ref={plotRef}>
          {viewIndex === 2 ? (
            <div className={styles.pipelineVisual}>
              <div className={styles.ringVisual}>
              <svg className={styles.ring} viewBox="0 0 180 180" role="group" aria-label="Pipeline opportunity distribution">
                <circle cx="90" cy="90" r="61" className={styles.ringTrack} />
                {stages.map((stage,index) => <circle key={stage} cx="90" cy="90" r="61" className={styles.ringSegment} stroke={ringColors[index]} strokeWidth={stageIndex === index ? 22 : 17} strokeDasharray={`${stageRates[index]*circumference-5} ${circumference}`} strokeDashoffset={-stageRates.slice(0,index).reduce((sum,share)=>sum+share,0)*circumference} transform="rotate(-90 90 90)" tabIndex={0} role="button" aria-label={`${stage}: ${Math.round(stageRates[index]*100)} percent`} onPointerEnter={() => setPoint(index)} onFocus={() => setPoint(index)} onClick={() => {setPoint(index);setPlaying(false);}} onKeyDown={event => {if(event.key === 'Enter' || event.key === ' '){event.preventDefault();setPoint(index);setPlaying(false);}}} />)}
              </svg>
              <div className={styles.ringCenter} aria-live="polite"><span>{stages[stageIndex]}</span><strong>{stageCounts[stageIndex]}</strong><small>deals</small></div>
              </div>
              <div className={styles.stageList} role="group" aria-label="Pipeline stages">
                {stages.map((stage,index) => <button key={stage} className={stageIndex === index ? styles.mixSelected : ''} aria-pressed={stageIndex === index} onPointerEnter={() => setPoint(index)} onFocus={() => setPoint(index)} onClick={() => {setPoint(index);setPlaying(false);}}><i style={{background:ringColors[index]}} /><span>{stage}</span><strong>{Math.round(stageRates[index]*100)}<small>%</small></strong></button>)}
              </div>
            </div>
          ) : (
            <svg className={styles.chart} viewBox={`0 0 ${plotWidth} 164`} role="group" aria-label={`${view.name} sample ${viewIndex === 0 ? 'area' : 'bar'} chart. Focus a data point or use the arrow keys to explore.`} onPointerMove={event => { const box = event.currentTarget.getBoundingClientRect(); setPoint(Math.max(0,Math.min(7,Math.round(((event.clientX-box.left)/box.width*plotWidth-34)/step)))); }}>
              <defs><linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--accent)" stopOpacity={viewIndex === 0 ? '.34' : '.95'} /><stop offset="100%" stopColor="var(--accent)" stopOpacity={viewIndex === 0 ? '.015' : '.25'} /></linearGradient></defs>
              {[25,60,95,130].map((y,index) => <g key={y}><line x1="34" x2={plotWidth-12} y1={y} y2={y} className={styles.grid} /><text x="0" y={y+3} className={styles.axis}>{Math.round(max*(1-index/3))}</text></g>)}
              {viewIndex === 0 && <><path d={`${line} L ${plotWidth-32} 135 L 34 135 Z`} fill={`url(#${gradient})`} /><path d={line} className={styles.trendGlow} /><path d={line} pathLength="1" className={styles.trend} /><line x1={points[point][0]} x2={points[point][0]} y1="18" y2="135" className={styles.crosshair} /><circle cx={points[point][0]} cy={points[point][1]} r="12" className={styles.pointHalo} /></>}
              {points.map(([x,y],index) => {
                const events = {
                  tabIndex: 0, role: 'button', 'aria-label': `${labels[period][index]}: ${view.unit}${data[index]}${view.suffix}`,
                  onFocus: () => setPoint(index), onClick: () => setPoint(index),
                  onKeyDown: (event: React.KeyboardEvent<SVGElement>) => { if (event.key === 'Enter' || event.key === ' ') {event.preventDefault();setPoint(index);} else if (['ArrowRight','ArrowLeft'].includes(event.key)) {event.preventDefault();setPoint(value => Math.max(0,Math.min(7,value+(event.key === 'ArrowRight' ? 1 : -1))));} },
                };
                return <g key={index}>
                  <text x={x} y="158" textAnchor="middle" className={`${styles.axis} ${index % 2 === 1 && index !== 7 ? styles.secondaryTick : ''}`}>{labels[period][index]}</text>
                  {viewIndex === 0 ? <circle {...events} cx={x} cy={y} r={point === index ? 5 : 3} className={point === index ? styles.activePoint : styles.point} /> : <>
                    <rect x={x-step*.34} y="15" width={step*.68} height="115" rx="8" className={styles.barLane} data-active={point === index} />
                    <rect {...events} aria-label={`${labels[period][index]}: ${data[index]} completed, ${planned[index]} planned workflows`} x={x-step*.2} y={y} width={step*.4} height={130-y} rx="4" fill={`url(#${gradient})`} className={styles.completedBar} data-active={point === index} />
                    <line x1={x-step*.28} x2={x+step*.28} y1={130-planned[index]/max*105} y2={130-planned[index]/max*105} className={styles.targetMarker} />
                  </>}
                </g>;
              })}
            </svg>
          )}
          </div>
          <div className={styles.chartNote}>{viewIndex === 1 ? <><span><i className={styles.actualKey} />Completed</span><span><i className={styles.targetKey} />Planned target</span><em>Daily workflow comparison</em></> : <span>{viewIndex === 2 ? 'Select a segment to explore the opportunity mix' : 'Hover or focus a point to inspect performance'}</span>}</div>
          </div>
        </div>
        <details className={styles.exploreDetails}>
          <summary><span><Layers size={15}/> Explore &amp; personalize</span><ChevronDown size={16}/></summary>
        <div className={styles.dataTable}><details><summary>View the displayed sample data</summary><table><caption>{viewIndex === 2 ? 'Synthetic opportunity allocation; whole counts sum to the displayed total' : 'Synthetic series used for the headline total and chart'}</caption><thead><tr><th scope="col">{viewIndex === 2 ? 'Stage' : 'Point'}</th><th scope="col">{viewIndex === 2 ? 'Count' : 'Value'}</th><th scope="col">{viewIndex === 2 ? 'Share' : 'Synthetic target'}</th></tr></thead><tbody>{(viewIndex === 2 ? stages : labels[period]).map((label,index)=><tr key={label}><th scope="row">{label}</th><td>{viewIndex === 2 ? stageCounts[index] : formatValue(data[index])}</td><td>{viewIndex === 2 ? (stageRates[index]*100).toFixed(1)+'%' : formatValue(planned[index])}</td></tr>)}</tbody></table></details><button type="button" onClick={()=>{chooseView(0);setPeriod(1);setTone('signature');}}>Reset demonstration</button></div>
        <div className={styles.appearance}>
          <span><Layers size={15}/> Make it yours</span>
          <div className={styles.swatches} role="group" aria-label="Preview accent color">
            {[['signature','Signature'],['ocean','Ocean'],['iris','Iris'],['emerald','Emerald'],['amber','Amber'],['rose','Rose']].map(([value,label]) => <button key={value} type="button" data-swatch={value} aria-label={`${label} accent`} aria-pressed={tone === value} onClick={() => {setTone(value);setPlaying(false);}}><i/><span>{label}</span></button>)}
          </div>
        </div>
          <div className={styles.channelControls}>
            <div className={styles.channelHeader}><span>Channel contribution</span><button onClick={() => { setChannel(null); setPlaying(false); }} disabled={channel === null}>Reset filter</button></div>
            <div className={styles.channels}>{channels[viewIndex].map((name,index) => <button key={name} aria-pressed={channel === index} className={channel === index ? styles.channelSelected : ''} onClick={() => {setChannel(channel === index ? null : index);setPlaying(false);}}><span>{name}<ArrowUpRight size={11} /></span><div><i style={{width: `${[52,30,18][index]}%`,opacity:[1,.65,.35][index]}} /></div><strong>{[52,30,18][index]}<small>%</small></strong></button>)}</div>
          </div>
        </details>
        <div className={styles.status}><span><Database size={13} /> Simulated data · No account needed</span><span>Built to explore <ArrowUpRight size={14}/></span></div>
      </div>
    </div>
  );
}
