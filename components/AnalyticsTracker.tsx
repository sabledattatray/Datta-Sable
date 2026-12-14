'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { analyticsPath, referrerOrigin } from '@/lib/analytics-url';
import { hasAnalyticsConsent } from '@/lib/analytics-consent';

export default function AnalyticsTracker() {
  const pathname = usePathname();

  useEffect(() => {
    // Don't track local dev visits in the database to keep logs clean
    if (process.env.NODE_ENV === 'development') {
      return;
    }

    let cancelled = false;
    const trackView = async () => {
      if (cancelled || !hasAnalyticsConsent()) return;
      try {
        const url = analyticsPath(pathname);
        
        // Don't track admin pages or API routes to keep data clean
        if (!url) {
          return;
        }

        await fetch('/api/track', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            url,
            referrer: referrerOrigin(document.referrer) || null,
          }),
        });
      } catch (err) {
        // Silently fail to not disrupt user experience
        console.error('Analytics failed:', err);
      }
    };

    // Use requestIdleCallback to ensure tracking doesn't block critical rendering
    if ('requestIdleCallback' in window) {
      const idle = window.requestIdleCallback(() => trackView());
      return () => { cancelled = true; window.cancelIdleCallback?.(idle); };
    } else {
      const timer = setTimeout(trackView, 1000);
      return () => { cancelled = true; clearTimeout(timer); };
    }
  }, [pathname]);

  return null;
}
