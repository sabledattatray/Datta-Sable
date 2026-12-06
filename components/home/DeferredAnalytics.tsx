'use client';
import { lazy, Suspense, useState } from 'react';
import { BarChart3, Play, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import styles from './DeferredAnalytics.module.css';

const Dashboard = lazy(() => import('./HeroDashboard'));

export default function DeferredAnalytics() {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <div className={styles.dashboardFrame}>
        <Suspense fallback={<p className={styles.loading} role="status">Loading analytics demonstration…</p>}>
          <Dashboard />
        </Suspense>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <div className={styles.info}>
        <span className={styles.badge}>
          <span className={styles.badgeDot} aria-hidden="true" />
          SYNTHETIC SANDBOX · CLIENT-SAFE
        </span>
        <p className={styles.description}>
          Interactive interface demonstration using synthetic series. No client records are displayed.
        </p>
        <ul className={styles.features}>
          <li><BarChart3 size={14} aria-hidden="true" /> Cross-filtered KPI series</li>
          <li><SlidersHorizontal size={14} aria-hidden="true" /> Dynamic scenario slicing</li>
          <li><ShieldCheck size={14} aria-hidden="true" /> Zero live client data</li>
        </ul>
      </div>
      <div className={styles.actionWrap}>
        <button type="button" className={styles.launchBtn} onClick={() => setLoaded(true)}>
          <Play size={15} aria-hidden="true" />
          <span>Load interactive analytics</span>
        </button>
        <span className={styles.metaNote}>On-demand · Runs locally in browser</span>
      </div>
    </div>
  );
}
