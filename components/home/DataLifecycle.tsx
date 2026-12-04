'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowLeft, ArrowRight, BarChart3, CheckCheck, Database, Layers3, Pause, Play, RefreshCw, Workflow, Zap } from 'lucide-react';
import BusinessLink from './BusinessLink';
import styles from './DataLifecycle.module.css';

const stages = [
  { title: 'Start with your data', short: 'Data sources', icon: Database, eyebrow: '01 / UNDERSTAND', description: 'Start with the information your business already uses. Agree what matters before adding another tool.', input: 'Spreadsheets, applications & operational records', work: 'Identify owners, definitions and the decision to support.', output: 'A clear source inventory and a shared brief', example: 'For a logistics team: identify the shipment, hub and delivery-status records needed for a daily operations view.' },
  { title: 'Connect the moving parts', short: 'Connect & validate', icon: Workflow, eyebrow: '02 / CONNECT', description: 'Bring the right sources together through repeatable imports and integrations, with checks at the point of entry.', input: 'Agreed sources and business rules', work: 'Validate formats, reconcile keys and make exceptions visible.', output: 'A repeatable, traceable intake process', example: 'Preview an uploaded workbook, surface missing shipment IDs, and review the changes before they reach the reporting dataset.' },
  { title: 'Build a dependable foundation', short: 'Model & organize', icon: Layers3, eyebrow: '03 / STRUCTURE', description: 'Organize data around the way the business works, with consistent definitions and appropriate access.', input: 'Validated operational data', work: 'Define the grain, relationships, storage and access boundaries.', output: 'An organized model with documented definitions', example: 'Keep hub, date and shipment definitions consistent so different reports answer the same operational question.' },
  { title: 'Make the numbers useful', short: 'Insights & reporting', icon: BarChart3, eyebrow: '04 / MAKE VISIBLE', description: 'Turn the model into a focused view of performance. Show the context behind a number and the exceptions worth attention.', input: 'A trusted model and agreed metrics', work: 'Design dashboards, comparisons and useful drill-downs.', output: 'A clear reporting experience for the right audience', example: 'Compare delivery attempts and completions by hub, then inspect the records behind an unexpected conversion rate.' },
  { title: 'Put repeatable work on a system', short: 'Automate & assist', icon: Zap, eyebrow: '05 / ACT', description: 'Connect insight to action through practical automation. Use AI where it helps, with human review where the decision needs it.', input: 'Visible exceptions and repeatable tasks', work: 'Add workflows, alerts and assisted review with clear ownership.', output: 'A repeatable action, not another manual reminder', example: 'Prepare an exception summary for review instead of asking someone to rebuild the same report every morning.' },
  { title: 'Measure what changed', short: 'Outcomes & feedback', icon: CheckCheck, eyebrow: '06 / IMPROVE', description: 'Check whether the solution supports the intended decision. Feed what you learn back into the next iteration.', input: 'A working solution and a defined success measure', work: 'Review adoption, data quality and the agreed business outcome.', output: 'Evidence for what to improve next', example: 'Compare the reporting effort and exception follow-up against the starting point, using observed results rather than assumed savings.' },
];

export default function DataLifecycle() {
  const id = useId();
  const root = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const signal = useRef<SVGCircleElement>(null);
  const phase = useRef(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [ready, setReady] = useState(false);
  const stage = stages[active];
  const Icon = stage.icon;

  useEffect(() => {
    setReady(true);
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => { setReducedMotion(media.matches); setPlaying(!media.matches); };
    sync();
    media.addEventListener('change', sync);
    const observer = new IntersectionObserver(entries => setVisible(entries[0]?.isIntersecting ?? false), { threshold: 0.25 });
    if (root.current) observer.observe(root.current);
    return () => { media.removeEventListener('change', sync); observer.disconnect(); };
  }, []);

  useEffect(() => {
    if (reducedMotion || !visible) return;
    let frame = 0;
    let last = 0;
    let highlighted = -1;
    function tick(now: number) {
      const delta = last ? Math.min(now - last, 100) : 0;
      last = now;
      if (!document.hidden && visible) {
        phase.current = (phase.current + delta / 420) % 100;
        if (signal.current) signal.current.style.strokeDashoffset = String(14 - phase.current);
        const next = Math.round(phase.current * stages.length / 100) % stages.length;
        if (playing && next !== highlighted) { highlighted = next; setActive(next); }
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, visible, reducedMotion]);

  function select(index: number, focus = false) {
    phase.current = ((index + stages.length) % stages.length) * 100 / stages.length;
    setActive((index + stages.length) % stages.length);
    if (focus) tabs.current[(index + stages.length) % stages.length]?.focus();
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? index + 1 : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? index - 1 : event.key === 'Home' ? 0 : event.key === 'End' ? stages.length - 1 : null;
    if (next !== null) { event.preventDefault(); select(next, true); }
  }

  return <section ref={root} id="data-lifecycle" data-ready={ready} className={styles.section} aria-labelledby={`${id}-heading`}>
    <header className={styles.heading}><div><span className={styles.eyebrow}>THE CONNECTED BUSINESS / AN INTERACTIVE WALKTHROUGH</span><h2 id={`${id}-heading`}>From scattered data<br />to a <span>clear next move.</span></h2></div><p>A good solution connects the whole journey. Explore how data, reporting and automation work together—and how each outcome informs the next step.</p></header>
    <div className={styles.workspace}>
      <div className={styles.mapSide}>
        <div className={styles.toolbar}><span><Layers3 size={15} aria-hidden="true" /> One connected system</span>{!reducedMotion && <button type="button" aria-label={playing ? 'Pause lifecycle tour' : 'Play lifecycle tour'} aria-pressed={playing} onClick={() => setPlaying(value => !value)}>{playing ? <Pause size={13} /> : <Play size={13} />}{playing ? 'Pause tour' : 'Play tour'}</button>}</div>
        <div className={styles.board}>
          <svg className={styles.wires} viewBox="0 0 600 600" fill="none" aria-hidden="true"><circle className={styles.track} cx="300" cy="300" r="210" /><circle className={styles.progress} cx="300" cy="300" r="210" pathLength="100" strokeDasharray={`${((active + 1) / stages.length) * 100} 100`} transform="rotate(-90 300 300)" /><circle ref={signal} className={styles.signal} cx="300" cy="300" r="210" pathLength="100" strokeDasharray="28 72" transform="rotate(-90 300 300)" /><circle className={styles.innerOrbit} cx="300" cy="300" r="138" /></svg>
          <div className={styles.stations} role="tablist" aria-label="Explore the six stages of the data lifecycle">{stages.map((item, index) => {
            const StageIcon = item.icon;
            return <button key={item.short} ref={element => { tabs.current[index] = element; }} type="button" role="tab" id={`${id}-tab-${index}`} aria-selected={active === index} aria-controls={`${id}-panel`} tabIndex={active === index ? 0 : -1} className={styles.station} data-stage={index + 1} onClick={() => select(index)} onKeyDown={event => navigate(event, index)}><span className={styles.stationTop}><span>0{index + 1}</span><StageIcon size={20} strokeWidth={1.6} aria-hidden="true" /></span><strong>{item.short}</strong></button>;
          })}</div>
          <div className={styles.feedback}><RefreshCw size={20} strokeWidth={1.5} aria-hidden="true" /><small>CONNECTED DATA</small><span>Learn.<br />Refine. Repeat.</span><small>0{active + 1} / 06</small></div>
        </div>
        <div className={styles.mapFooter}><span className={styles.indicator} aria-hidden="true" /><p>Select a stage to explore the work behind it.</p><span>0{active + 1} <span>/ 06</span></span></div>
      </div>
      <div className={styles.detail} role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} tabIndex={0}>
        <div className={styles.detailTop}><span className={styles.detailIcon}><Icon size={25} strokeWidth={1.5} aria-hidden="true" /></span><span className={styles.eyebrow}>{stage.eyebrow}</span><div className={styles.arrows}><button type="button" aria-label="Previous lifecycle stage" onClick={() => select(active - 1)}><ArrowLeft size={16} /></button><button type="button" aria-label="Next lifecycle stage" onClick={() => select(active + 1)}><ArrowRight size={16} /></button></div></div>
        <h3>{stage.title}</h3><p className={styles.description}>{stage.description}</p>
        <dl className={styles.handoff}><div><dt>START WITH</dt><dd>{stage.input}</dd></div><div><dt>THE WORK</dt><dd>{stage.work}</dd></div><div><dt>MOVE FORWARD WITH</dt><dd>{stage.output}</dd></div></dl>
        <div className={styles.example}><span>A PRACTICAL EXAMPLE</span><p>{stage.example}</p></div>
        <BusinessLink href="/contact?project=Technical%20Consulting" event="project_cta_click" location="home_lifecycle" className={styles.cta}>Connect the dots in your business <ArrowRight size={15} aria-hidden="true" /></BusinessLink>
      </div>
    </div>
    <p className={styles.footnote}>An illustrative workflow. The right architecture and success measures depend on your business, systems and data.</p>
  </section>;
}
