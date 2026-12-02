'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, X } from 'lucide-react';
import styles from './TopAnnouncementBar.module.css';

interface NewsItem {
  badge: string;
  text: string;
  ctaLabel: string;
  href: string;
  external?: boolean;
}

const NEWS_ITEMS: NewsItem[] = [
  {
    badge: '2026 INITIATIVE',
    text: "Launching My Founder's Development Initiative — Apply for a FREE Business Website or ₹199 Project Discovery.",
    ctaLabel: 'Explore the Initiative',
    href: '/blog/free-website-development-launch-offer',
  },
  {
    badge: 'HOSTINGER 20% OFF',
    text: 'Get an instant 20% discount on Hostinger Web & Cloud Hosting using referral code GFOSABLEDYIO.',
    ctaLabel: 'Claim 20% Discount',
    href: 'https://www.hostinger.com/in?REFERRALCODE=GFOSABLEDYIO',
    external: true,
  },
];

function NewsGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className={styles.group} aria-hidden={hidden || undefined}>
      {NEWS_ITEMS.map((item, idx) => (
        <span key={`${item.badge}-${idx}`} className={styles.item}>
          <span className={styles.badge}>{item.badge}</span>
          <span className={styles.text}>{item.text}</span>
          {item.external ? (
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cta}
              tabIndex={hidden ? -1 : undefined}
            >
              {item.ctaLabel} <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          ) : (
            <Link
              href={item.href}
              className={styles.cta}
              tabIndex={hidden ? -1 : undefined}
            >
              {item.ctaLabel} <ArrowUpRight size={12} aria-hidden="true" />
            </Link>
          )}
          <span className={styles.separator} aria-hidden="true">•</span>
        </span>
      ))}
    </div>
  );
}

export default function TopAnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className={styles.wrap} data-announcement-bar role="region" aria-label="Announcements">
      <span className={styles.liveDot} aria-hidden="true" />
      <div className={styles.viewport}>
        <div className={styles.track}>
          <NewsGroup />
          <NewsGroup hidden />
        </div>
      </div>
      <button
        type="button"
        className={styles.dismiss}
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement bar"
        title="Dismiss"
      >
        <X size={13} />
      </button>
    </div>
  );
}
