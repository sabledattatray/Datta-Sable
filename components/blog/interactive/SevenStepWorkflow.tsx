'use client';

import { useEffect, useId, useRef, useState } from 'react';
import styles from './SevenStepWorkflow.module.css';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Check,
  FileCheck2,
  Code2,
  Compass,
  LifeBuoy,
  Map,
  Pause,
  PenTool,
  Play,
  Rocket,
  ShieldCheck,
} from 'lucide-react';

const WORKFLOW_STEPS = [
  {
    num: '01',
    title: 'Discover',
    icon: Compass,
    summary: 'Understand your business goals, bottlenecks, and audience.',
    deliverable: 'Workflow & requirements brief',
    detail:
      'We align on your business model, customer journey, operational bottlenecks, and what success looks like for your website or application.',
  },
  {
    num: '02',
    title: 'Plan',
    icon: Map,
    summary: 'Define clear scope, recommended stack, milestones, and pricing.',
    deliverable: 'Written scope & cost estimate',
    detail:
      'You receive a clear breakdown of pages, integrations, architecture recommendations, delivery milestones, and transparent pricing before any build starts.',
  },
  {
    num: '03',
    title: 'Design',
    icon: PenTool,
    summary: 'Structure clean, accessible layouts focused on customer clarity.',
    deliverable: 'Responsive UI & content flow',
    detail:
      'Information hierarchy, mobile-first layouts, and conversion paths are structured so visitors immediately understand your offer and take action.',
  },
  {
    num: '04',
    title: 'Develop',
    icon: Code2,
    summary: 'Build fast, maintainable frontend, API, and database layers.',
    deliverable: 'Production codebase & integrations',
    detail:
      'Iterative engineering with Next.js, React, TypeScript, PostgreSQL, and automated workflows—built cleanly so future features scale without friction.',
  },
  {
    num: '05',
    title: 'Test',
    icon: ShieldCheck,
    summary: 'Verify mobile responsiveness, form flows, and performance.',
    deliverable: 'Cross-device QA checklist',
    detail:
      'Every form, navigation state, metadata tag, and viewport from 320px mobile to desktop is verified before production release.',
  },
  {
    num: '06',
    title: 'Launch',
    icon: Rocket,
    summary: 'Deploy cleanly on your domain with HTTPS and SEO metadata.',
    deliverable: 'Live production deployment',
    detail:
      'Smooth production launch on your hosting environment with SSL, structured metadata, sitemap configuration, and analytics readiness.',
  },
  {
    num: '07',
    title: 'Support',
    icon: LifeBuoy,
    summary: 'Walkthrough handover, documentation, and optional maintenance.',
    deliverable: 'Handover guide & ongoing care',
    detail:
      'Complete walkthrough of your platform and admin tools, documentation for your team, and optional ongoing maintenance or feature expansion.',
  },
];

const STAGE_DURATION = 6500;

export default function SevenStepWorkflow() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(true);
  const [inView, setInView] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const running = playing && visible && inView && !prefersReducedMotion;

  useEffect(() => {
    const onVisibility = () => setVisible(!document.hidden);
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 });
    if (rootRef.current) observer.observe(rootRef.current);
    return () => { document.removeEventListener('visibilitychange', onVisibility); observer.disconnect(); };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setActive(prev => (prev + 1) % WORKFLOW_STEPS.length), STAGE_DURATION);
    return () => clearTimeout(timer);
  }, [active, running]);

  function selectStage(index: number, focus = false) {
    setPlaying(false);
    setActive(index);
    if (focus) tabs.current[index]?.focus();
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    const keys: Record<string, number> = { ArrowRight: (index + 1) % 7, ArrowDown: (index + 1) % 7, ArrowLeft: (index + 6) % 7, ArrowUp: (index + 6) % 7, Home: 0, End: 6 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    selectStage(keys[e.key], true);
  }

  const current = WORKFLOW_STEPS[active];
  const CurrentIcon = current.icon;
  const next = WORKFLOW_STEPS[(active + 1) % WORKFLOW_STEPS.length];

  return (
    <div ref={rootRef} className={styles.workflow} role="region" aria-label="Seven-Step Development Process">
      <div className={styles.header}>
        <div>
          <span className={styles.eyebrow}>FROM FIRST CONVERSATION TO LAUNCH</span>
          <h3 className={styles.title}>A clear path. A considered build.</h3>
          <p className={styles.subtitle}>Explore the process behind your next website or application.</p>
        </div>
        <button type="button" className={styles.playButton} aria-pressed={playing && !prefersReducedMotion}
          disabled={!!prefersReducedMotion}
          title={prefersReducedMotion ? 'Automatic playback is off because you prefer reduced motion.' : undefined}
          onClick={() => setPlaying(value => !value)}>
          {playing && !prefersReducedMotion ? <Pause size={15} /> : <Play size={15} />}
          {playing && !prefersReducedMotion ? 'Pause flow' : 'Auto-play'}
        </button>
      </div>

      <div className={styles.pipeline}>
        <div className={styles.track} aria-hidden="true"><motion.div animate={{ width: ((active / 6) * 100) + '%' }} transition={{ duration: prefersReducedMotion ? 0 : 0.4 }} /></div>
        <div className={styles.tabs} role="tablist" aria-label="Development workflow stages">
          {WORKFLOW_STEPS.map((stage, index) => {
            const Icon = stage.icon;
            const selected = active === index;
            return (
              <button key={stage.num} ref={element => { tabs.current[index] = element; }} type="button"
                id={id + '-stage-' + index} role="tab" aria-selected={selected} aria-controls={id + '-panel'}
                tabIndex={selected ? 0 : -1} data-active={selected} data-past={index < active}
                className={styles.tab} onClick={() => selectStage(index)} onKeyDown={e => handleKeyDown(e, index)}>
                <span className={styles.node}><Icon size={20} strokeWidth={1.6} /></span>
                <span className={styles.stageNumber}>{stage.num}</span>
                <span className={styles.stageName}>{stage.title}</span>
                {selected && <span className={styles.selectionMark} aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </div>

      <div id={id + '-panel'} role="tabpanel" aria-labelledby={id + '-stage-' + active} tabIndex={0} className={styles.panel}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={current.num} className={styles.panelInner}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: prefersReducedMotion ? 1 : 0 }} transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}>
            <div className={styles.stageBody} aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
              <span className={styles.stageLabel}>THE PROCESS · STAGE {current.num} / 07</span>
              <div className={styles.panelHeading}><CurrentIcon size={27} strokeWidth={1.5} /><h4>{current.title}</h4></div>
              <p className={styles.summary}>{current.summary}</p>
              <p className={styles.detail}>{current.detail}</p>
            </div>
            <aside className={styles.deliverable} aria-label="Stage deliverable">
              <span className={styles.fileIcon}><FileCheck2 size={25} strokeWidth={1.5} /></span>
              <span className={styles.deliverableLabel}>WHAT YOU WALK AWAY WITH</span>
              <strong>{current.deliverable}</strong>
              <span className={styles.deliverableNote}><Check size={15} /> A clear output at every stage</span>
            </aside>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className={styles.footer}>
        <span><strong>{current.num}</strong> / 07 <span className={styles.footerDivider}>·</span> {playing ? 'Playing your project journey' : 'Your project, one step at a time'}</span>
        <span className={styles.nextStage}>{active === 6 ? 'Back to' : 'Up next'} <strong>{next.title}</strong></span>
      </div>
      {running && <div key={active} className={styles.timer} aria-hidden="true"><span style={{ animationDuration: STAGE_DURATION + 'ms' }} /></div>}
    </div>
  );
}
