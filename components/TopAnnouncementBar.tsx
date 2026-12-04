'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Pause, Play, X } from 'lucide-react';
import { trackBusinessEvent } from '@/lib/conversion-events';
import styles from './TopAnnouncementBar.module.css';

type Campaign = { isActive: boolean; bannerEnabled: boolean; bannerText: string; bannerCta: string; freeRemaining: number; discoveryRemaining: number; waitlistEnabled: boolean; expiresAt: string | null };
export default function TopAnnouncementBar() {
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const [now, setNow] = useState(0);
  const [paused, setPaused] = useState(false);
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
  const showCampaign = campaign?.isActive && campaign.bannerEnabled && (!campaign.expiresAt || Date.parse(campaign.expiresAt) > now) && (hasCapacity || campaign.waitlistEnabled);
  if (dismissed) return null;
  const customCopy = campaign?.bannerText?.trim();
  const headline = campaign && campaign.freeRemaining > 0 && campaign.discoveryRemaining > 0 && customCopy && customCopy.length <= 180 && !customCopy.startsWith("Launching My Founder's Development Initiative")
    ? customCopy : 'Founder’s Development Initiative 2026';
  const messages = (duplicate = false) => <>
    {showCampaign && <Link tabIndex={duplicate ? -1 : undefined} className={styles.message} href="/blog/free-website-development-launch-offer" onClick={() => trackBusinessEvent('initiative_view', 'announcement')}><span>{headline} — {hasCapacity ? 'Applications open.' : 'Waitlist open.'}</span><strong>{campaign?.bannerCta || 'Explore the initiative'} ↗</strong></Link>}
    <a tabIndex={duplicate ? -1 : undefined} className={styles.message} href="https://www.hostinger.com/in?REFERRALCODE=GFOSABLEDYIO" target="_blank" rel="sponsored noopener noreferrer"><span>Build your next website with Hostinger.</span><strong>Get 20% off ↗</strong><small>Referral link</small></a>
  </>;
  return <div className={styles.wrap} data-announcement-bar data-paused={paused} role="region" aria-label="Announcements">
    <div className={styles.viewport}><div className={styles.track}><div className={styles.group}>{messages()}</div><div className={styles.group} aria-hidden="true" inert>{messages(true)}</div></div></div>
    <div className={styles.controls}><button type="button" aria-label={paused ? 'Play announcements' : 'Pause announcements'} aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? <Play size={13} /> : <Pause size={13} />}</button><button type="button" aria-label="Dismiss announcements" onClick={() => { setDismissed(true); try { sessionStorage.setItem('initiative-announcement-dismissed', '1'); } catch { /* Optional storage. */ } }}><X size={15} /></button></div>
  </div>;
}
