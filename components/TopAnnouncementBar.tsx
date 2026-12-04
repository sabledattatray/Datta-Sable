'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { trackBusinessEvent } from '@/lib/conversion-events';
import styles from './TopAnnouncementBar.module.css';

type Campaign = { isActive: boolean; bannerEnabled: boolean; bannerText: string; bannerCta: string; freeRemaining: number; discoveryRemaining: number; waitlistEnabled: boolean; expiresAt: string | null };
export default function TopAnnouncementBar() {
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const [now, setNow] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    try { setDismissed(sessionStorage.getItem('initiative-announcement-dismissed') === '1'); } catch { /* Optional storage. */ }
    const refresh = () => {
      setNow(Date.now());
      fetch('/api/development-initiative', { signal: controller.signal, cache: 'no-store' })
        .then(response => response.ok ? response.json() : null)
        .then(value => { if (!controller.signal.aborted) setCampaign(value); })
        .catch(() => { if (!controller.signal.aborted) setCampaign(null); });
    };
    refresh();
    const timer = setInterval(refresh, 60000);
    return () => { controller.abort(); clearInterval(timer); };
  }, []);
  const hasCapacity = campaign && (campaign.freeRemaining > 0 || campaign.discoveryRemaining > 0);
  if (dismissed || !campaign?.isActive || !campaign.bannerEnabled || (campaign.expiresAt && Date.parse(campaign.expiresAt) <= now) || (!hasCapacity && !campaign.waitlistEnabled)) return null;
  // Legacy launch copy made specific slot promises. Show neutral status copy
  // instead; deliberate, short CMS edits can replace it while both offers exist.
  const customCopy = campaign.bannerText?.trim();
  const headline = campaign.freeRemaining > 0 && campaign.discoveryRemaining > 0 && customCopy && customCopy.length <= 180 && !customCopy.startsWith("Launching My Founder's Development Initiative")
    ? customCopy : 'Founder’s Development Initiative 2026';
  return <div className={styles.wrap} data-announcement-bar role="region" aria-label="Development initiative announcement">
    <p>{headline} <span>— {hasCapacity ? 'Applications open.' : 'Waitlist open.'}</span></p>
    <Link href="/blog/free-website-development-launch-offer" onClick={() => trackBusinessEvent('initiative_view', 'announcement')}>{campaign.bannerCta || 'Explore the initiative'}</Link>
    <button type="button" className={styles.dismiss} aria-label="Dismiss announcement" onClick={() => { setDismissed(true); try { sessionStorage.setItem('initiative-announcement-dismissed', '1'); } catch { /* Optional storage. */ } }}><X size={15} /></button>
  </div>;
}
