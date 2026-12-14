'use client';

import { useEffect, useState } from 'react';
import { advertisingEnabled } from '@/lib/advertising';


export default function SmartAdSense({ client }: { client: string }) {
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (!advertisingEnabled) return;
    // Wait for the page to be fully interactive + a small buffer to prioritize LCP
    const timer = setTimeout(() => {
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(() => setShouldLoad(true));
      } else {
        setShouldLoad(true);
      }
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  if (!advertisingEnabled || !shouldLoad) return null;

  return (
    <script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`}
      crossOrigin="anonymous"
    />
  );
}
