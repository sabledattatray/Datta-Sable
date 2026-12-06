'use client';
import { lazy, Suspense, useState } from 'react';
const Dashboard = lazy(() => import('./HeroDashboard'));
export default function DeferredAnalytics() {
  const [loaded, setLoaded] = useState(false);
  return <div><p>Interactive interface demonstration using synthetic series. No client records are displayed.</p>{loaded ? <Suspense fallback={<p role="status">Loading analytics demonstration…</p>}><Dashboard /></Suspense> : <button type="button" className="btn-primary" onClick={() => setLoaded(true)}>Load interactive analytics</button>}</div>;
}
