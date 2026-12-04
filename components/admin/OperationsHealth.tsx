'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { getOperationsHealth } from '@/lib/admin/operations';
import styles from './OperationsHealth.module.css';

export default function OperationsHealth() {
  const [health, setHealth] = useState<Awaited<ReturnType<typeof getOperationsHealth>> | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    const refresh = async () => {
      if (document.hidden) return;
      try {
        const response = await fetch('/api/admin/operations', { signal: controller.signal, cache: 'no-store' });
        if (!response.ok) throw new Error('Unavailable');
        const data = await response.json();
        if (!controller.signal.aborted) { setHealth(data); setFailed(false); }
      } catch { if (!controller.signal.aborted) setFailed(true); }
    };
    void refresh();
    const interval = setInterval(refresh, 60000);
    return () => { controller.abort(); clearInterval(interval); };
  }, []);
  return <section className={styles.panel} aria-labelledby="operations-health-title"><div className={styles.heading}><div><span>FOLLOW-UP & DELIVERY</span><h2 id="operations-health-title">Operational health</h2></div><p>{failed ? 'Checks unavailable. Review source pages directly.' : health ? 'Read-only checks · refreshes every minute' : 'Loading operational checks…'}</p></div>
    {health && <div className={styles.grid}>{health.checks.map(check => <Link href={check.href} key={check.label} data-attention={check.count !== null && check.count > 0}><strong>{failed || check.count === null ? '—' : check.count}</strong><span>{check.label} ↗</span>{check.count === null && <small>Source unavailable</small>}</Link>)}</div>}
    <p className={styles.note}>Provider acceptance is not proof of inbox delivery. Review uncertain sends before retrying; these checks never send messages or reconcile payments.</p>
  </section>;
}
