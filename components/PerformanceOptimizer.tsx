'use client';
import { useEffect, useState, Suspense } from 'react';
import AnalyticsTracker from './AnalyticsTracker';
import GoogleAnalytics from './GoogleAnalytics';
import SmartAdSense from './SmartAdSense';
import WebVitals from './WebVitals';
import { CONSENT_EVENT, hasAnalyticsConsent } from '@/lib/analytics-consent';
import { usePathname } from 'next/navigation';
import { analyticsPath } from '@/lib/analytics-url';
import { applyAnalyticsChoice } from '@/lib/google-consent';

interface PerformanceOptimizerProps {
  gtmId?: string; googleAnalyticsId?: string; googleSignInClientId?: string; nonce?: string;
}
export default function PerformanceOptimizer({ googleAnalyticsId, nonce }: PerformanceOptimizerProps) {
  const pathname = usePathname();
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    const sync = () => {
      const next = hasAnalyticsConsent();
      applyAnalyticsChoice(next && Boolean(analyticsPath(pathname)), googleAnalyticsId);
      setAllowed(next);
    };
    sync(); window.addEventListener(CONSENT_EVENT, sync); window.addEventListener('storage', sync);
    return () => { window.removeEventListener(CONSENT_EVENT, sync); window.removeEventListener('storage', sync); };
  }, [googleAnalyticsId, pathname]);
  if (!allowed || !analyticsPath(pathname)) return null;
  return <>
    <WebVitals />
    <Suspense fallback={null}><AnalyticsTracker /></Suspense>
    {googleAnalyticsId ? <GoogleAnalytics id={googleAnalyticsId} nonce={nonce} /> : null}
    <SmartAdSense client="ca-pub-4242010382827250" />
  </>;
}
