'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error('Page rendering failed', { digest: error.digest }); }, [error]);
  return <section className="site-recovery" role="alert" aria-labelledby="recovery-title">
    <span>LET’S GET YOU BACK ON TRACK</span>
    <h1 id="recovery-title">This page couldn’t load.</h1>
    <p>Please try again. If the problem continues, you can still contact me directly.</p>
    <div><button className="site-action" onClick={reset}>Try again</button><Link className="site-action site-action-secondary" href="/">Go to homepage</Link></div>
    <a href="mailto:info@dattasable.com">info@dattasable.com</a>
    {error.digest && <small>Reference: {error.digest}</small>}
  </section>;
}
