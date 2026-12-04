'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { budgetChoices, isPlanningGoal, planningBrief, planningGoals, plannerContactUrl, systemChoices, timelineChoices, type PlanningGoal } from '@/lib/project-planning';
import { trackBusinessEvent } from '@/lib/conversion-events';
import styles from './Planning.module.css';

export default function ProjectPlanner() {
  const [goal, setGoal] = useState<PlanningGoal>('reporting');
  const [system, setSystem] = useState<string>(systemChoices[0]);
  const [timeline, setTimeline] = useState<string>(timelineChoices[0]);
  const [budget, setBudget] = useState<string>(budgetChoices[0]);
  const [downloaded, setDownloaded] = useState(false);
  useEffect(() => { const value = new URLSearchParams(window.location.search).get('goal') || ''; if (isPlanningGoal(value)) setGoal(value); }, []);
  const item = planningGoals[goal];
  function download() {
    const url = URL.createObjectURL(new Blob([planningBrief(goal, system, timeline, budget)], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a'); link.href = url; link.download = 'project-discovery-brief.txt'; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    setDownloaded(true); trackBusinessEvent('project_brief_download', 'project_planner', item.project);
  }
  return <div className={styles.grid}>
    <div className={styles.card}><fieldset><legend>1. What would you like to improve?</legend><div className={styles.options}>{Object.entries(planningGoals).map(([key, value]) => <label className={styles.option} key={key}><input type="radio" name="planning-goal" value={key} checked={goal === key} onChange={() => { setGoal(key as PlanningGoal); setDownloaded(false); trackBusinessEvent('planner_goal_select', 'project_planner', value.project); }} />{value.label}</label>)}</div></fieldset>
      <label htmlFor="planner-system">2. What do you work with today?</label><select id="planner-system" value={system} onChange={event => setSystem(event.target.value)}>{systemChoices.map(value => <option key={value}>{value}</option>)}</select>
      <label htmlFor="planner-timeline">3. When are you hoping to start?</label><select id="planner-timeline" value={timeline} onChange={event => setTimeline(event.target.value)}>{timelineChoices.map(value => <option key={value}>{value}</option>)}</select>
      <label htmlFor="planner-budget">4. What budget are you exploring?</label><select id="planner-budget" value={budget} onChange={event => setBudget(event.target.value)}>{budgetChoices.map(value => <option key={value}>{value}</option>)}</select>
    </div>
    <div className={styles.card}><span className={styles.eyebrow}>YOUR DISCOVERY STARTING POINT</span><h2>{item.label}</h2><p>{item.next}</p><h3>Bring to the first conversation</h3><ul className={styles.list}>{item.checklist.map(text => <li key={text}>{text}</li>)}</ul><p>Current systems: <strong>{system}</strong><br />Timing: <strong>{timeline}</strong><br />Budget: <strong>{budget}</strong></p>
      <div className={styles.actions}><Link href={plannerContactUrl(goal, system, timeline, budget)} onClick={() => trackBusinessEvent('project_cta_click', 'project_planner', item.project)}>Discuss this plan →</Link><button type="button" onClick={download}>Download your brief</button></div>{downloaded && <p role="status">Your editable text brief has been downloaded.</p>}
      <p><Link className={styles.link} href={`/services/${item.service}`}>Explore the relevant service</Link></p><p><Link className={styles.link} href={`/portfolio/${item.caseStudy}`}>Review a related engineering case study</Link></p><p className={styles.notice}>This is a planning aid, not an automated audit, quotation or promise of results. Your selections stay in this browser until you choose to open the contact form.</p>
    </div>
  </div>;
}
