'use client';

import { useId, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import styles from './BusinessVisibility.module.css';

const lenses = [
  { name: 'Business', question: 'Where does growth turn into profit?', description: 'Connect commercial activity to the decisions that matter: revenue quality, costs and margin.', examples: ['Revenue and margin by branch or product', 'Actual performance against an agreed plan'], sources: 'Finance exports · CRM · Sales orders', deliverable: 'An executive reporting view with agreed KPI definitions.' },
  { name: 'Data', question: 'Can we trust the numbers we use?', description: 'Make the quality, ownership and meaning of your data visible before building more reports.', examples: ['Missing records and duplicate customers', 'Reconciliation between source and report'], sources: 'Source databases · Spreadsheets · Data dictionaries', deliverable: 'A data quality checklist and a prioritised remediation plan.' },
  { name: 'Process', question: 'Where does work slow down?', description: 'Follow a task from request to completion to understand handoffs, delays and rework.', examples: ['Order-to-delivery cycle time', 'Approval queues and repeated manual steps'], sources: 'Workflow logs · Order events · Approval records', deliverable: 'A process map with measurable improvement opportunities.' },
  { name: 'Systems', question: 'Which tools need to work together?', description: 'Understand where applications overlap and where disconnected tools interrupt everyday work.', examples: ['CRM and accounting integration gaps', 'Duplicate entry across business applications'], sources: 'Application inventory · API documentation · Access records', deliverable: 'An integration blueprint shaped around your current tools.' },
  { name: 'Data flow', question: 'How fresh is the information we see?', description: 'Trace information from its source to its destination, including refreshes and failures.', examples: ['Delayed report refreshes', 'Failed imports and transformation dependencies'], sources: 'ETL logs · Gateway history · Scheduled jobs', deliverable: 'A documented pipeline with refresh checks and failure alerts.' },
  { name: 'Governance', question: 'Who should see and own this data?', description: 'Bring clarity to access, accountability and the rules behind shared business information.', examples: ['Role-based reporting access', 'Ownership of shared metrics and datasets'], sources: 'Access groups · Dataset permissions · Policy documents', deliverable: 'An ownership and access matrix for the agreed scope.' },
  { name: 'People', question: 'Can the team act on the information?', description: 'Design around the people using the solution, their responsibilities and their working context.', examples: ['Reporting needs by team or role', 'Handover and training gaps'], sources: 'Stakeholder interviews · Role definitions · Usage feedback', deliverable: 'Role-specific views, documentation and a practical handover.' },
  { name: 'Operations', question: 'What needs attention today?', description: 'Turn operational activity into a focused view of priorities, exceptions and next actions.', examples: ['Pending dispatches and service exceptions', 'Workload and turnaround by team'], sources: 'Order systems · Tracking events · Service records', deliverable: 'An operational dashboard with clear exception definitions.' },
  { name: 'Risks', question: 'Where could a small issue become costly?', description: 'Surface agreed warning signals so the right person can investigate before an issue grows.', examples: ['Overdue receivables and concentration', 'Missing controls and repeated failures'], sources: 'Ageing reports · Incident logs · Control checklists', deliverable: 'An exception register with thresholds and accountable owners.' },
  { name: 'Outcomes', question: 'Did the change make work better?', description: 'Compare results with a documented baseline and use feedback to decide what to improve next.', examples: ['Time spent preparing recurring reports', 'Adoption and resolution of recurring issues'], sources: 'Baseline measurements · Usage records · Team feedback', deliverable: 'A review of agreed measures, limitations and next steps.' },
];

const colors = ['#2563eb', '#0099bd', '#8247ff', '#00a66a', '#e88400', '#00a66a', '#8247ff', '#0099bd', '#ff205a', '#e88400'];
const point = (index: number, radius: number) => {
  const angle = (index * 36 - 90) * Math.PI / 180;
  return { x: 300 + Math.cos(angle) * radius, y: 240 + Math.sin(angle) * radius };
};

export default function BusinessVisibility() {
  const [selected, setSelected] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const lens = lenses[selected];
  return <section id="business-visibility" className={styles.section} aria-labelledby={`${id}-heading`} data-typography-reference>
    <div className={styles.heading}><span className={styles.eyebrow}>THE BUSINESS VISIBILITY EXPLORER</span><h2 id={`${id}-heading`}>See the business.<br /><span>Find the right next move.</span></h2><p>Ten perspectives on one connected business. Choose a lens to explore the questions, information and practical work behind it.</p></div>
    <div className={styles.board}>
      <div className={styles.navigator}>
        <svg className={styles.orbit} viewBox="0 0 600 480" role="group" aria-label="360 degree business visibility diagram">
          <defs><linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#49c69d" /><stop offset=".5" stopColor="#9b88ff" /><stop offset="1" stopColor="#f6bd55" /></linearGradient></defs>
          <circle className={styles.rotatingRing} cx="300" cy="240" r="160" fill="none" stroke={`url(#${id}-ring)`} strokeWidth="2" strokeDasharray="6 7" />
          <circle className={styles.innerDisc} cx="300" cy="240" r="107" />
          {lenses.map((item, index) => { const p = point(index, 160); return <line key={item.name} x1="300" y1="240" x2={p.x} y2={p.y} stroke={colors[index]} strokeWidth={selected === index ? 2.5 : 1} opacity={selected === index ? 1 : .35} />; })}
          <circle className={styles.core} cx="300" cy="240" r="62" />
          <text x="300" y="226" className={styles.coreKicker}>360° CORE</text><text x="300" y="247" className={styles.coreTitle}>Visibility</text><text x="300" y="266" className={styles.coreCount}>Layer {String(selected + 1).padStart(2, '0')} / 10</text>
          {lenses.map((item, index) => { const p = point(index, 160); const label = point(index, 195); return <g key={item.name} role="button" tabIndex={0} aria-label={`Explore ${item.name}`} aria-pressed={selected === index} className={styles.node} onClick={() => setSelected(index)} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setSelected(index); } }}>
            {selected === index && <circle cx={p.x} cy={p.y} r="30" fill={colors[index]} fillOpacity=".15" stroke={colors[index]} strokeOpacity=".6" />}
            <circle className={styles.nodeCircle} cx={p.x} cy={p.y} r={selected === index ? 24 : 20} fill={selected === index ? colors[index] : 'var(--bg)'} stroke={colors[index]} strokeWidth="1.7" />
            <circle cx={p.x} cy={p.y} r="23" fill="transparent" />
            <text x={p.x} y={p.y + 4} className={styles.nodeNumber} fill={selected === index ? '#fff' : 'var(--text)'}>{String(index + 1).padStart(2, '0')}</text>
            <text x={label.x} y={label.y + 4} className={styles.nodeLabel} fill={selected === index ? '#2563eb' : 'var(--text)'}>{item.name}</text>
          </g>; })}
        </svg>
        <div role="tablist" aria-label="Business visibility perspectives" className={styles.tabs}>
          {lenses.map((item, index) => <button key={item.name} ref={element => { tabs.current[index] = element; }} type="button" role="tab" id={`${id}-tab-${index}`} aria-controls={`${id}-panel`} aria-selected={selected === index} tabIndex={selected === index ? 0 : -1} onClick={() => setSelected(index)} onKeyDown={event => {
            let next = index;
            if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % lenses.length;
            else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index + lenses.length - 1) % lenses.length;
            else if (event.key === 'Home') next = 0;
            else if (event.key === 'End') next = lenses.length - 1;
            else return;
            event.preventDefault(); setSelected(next); tabs.current[next]?.focus();
          }}><span>{String(index + 1).padStart(2, '0')}</span><strong>{item.name}</strong><ArrowRight size={15} aria-hidden="true" /></button>)}
        </div><p className={styles.note}>Start with a question, then choose the technology. These are illustrative planning areas, not a scored assessment.</p>
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${selected}`} tabIndex={0} className={styles.panel}>
        <div className={styles.panelTop}><span className={styles.eyebrow}>PERSPECTIVE {String(selected + 1).padStart(2, '0')} / 10</span><span className={styles.badge}>{lens.name}</span></div>
        <h3>{lens.question}</h3><p className={styles.description}>{lens.description}</p>
        <div className={styles.details}><div><h4>WHAT WE COULD EXAMINE</h4><ul>{lens.examples.map(example => <li key={example}>{example}</li>)}</ul></div><div><h4>INFORMATION TO CONNECT</h4><p>{lens.sources}</p></div></div>
        <div className={styles.deliverable}><span className={styles.eyebrow}>POSSIBLE DELIVERABLE</span><p>{lens.deliverable}</p></div>
        <Link href="/project-planner" className={styles.action}>Not sure where to start? Build a project brief →</Link>
        <Link className={styles.action} href={`/contact?project=${encodeURIComponent(`Business visibility — ${lens.name}`)}`}>Discuss this perspective<ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </div>
  </section>;
}
