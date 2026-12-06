'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Briefcase,
  Contact,
  Mail,
  MapPin,
  MessageSquare,
  QrCode,
  Send,
  Share2,
} from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';
import BrandLockup from '@/components/BrandLockup';
import type { LinkHubCategoryData, LinkHubItemData, LinkHubProfileData } from '@/lib/link-hub/defaults';
import LinkCard from './LinkCard';
import ShareModal from './ShareModal';
import styles from '@/app/links/LinksHub.module.css';

const categoryLabels: Record<string, string> = {
  professional: 'Professional',
  'open-source-projects': 'Projects',
  'knowledge-publications': 'Knowledge',
  'community-social': 'Community',
  'contact-collaboration': 'Contact',
};

function sendLinkHubEvent(
  eventType: string,
  itemId?: string | null,
  categorySlug?: string | null
) {
  try {
    const payload = JSON.stringify({ eventType, itemId: itemId || null, categorySlug: categorySlug || null });
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([payload], { type: 'application/json' });
      navigator.sendBeacon('/api/links/events', blob);
      return;
    }
    void fetch('/api/links/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Non-blocking analytics
  }
}

export default function LinksHubClient({
  profile,
  categories,
  featuredItems,
}: {
  profile: LinkHubProfileData;
  categories: LinkHubCategoryData[];
  featuredItems: LinkHubItemData[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => {
    sendLinkHubEvent('PAGE_VIEW');
  }, []);

  const handleTrackItem = useCallback(
    (eventType: 'LINK_CLICK' | 'FEATURED_CLICK' | 'RESUME_DOWNLOAD', itemId: string, categorySlug: string) => {
      sendLinkHubEvent(eventType, itemId, categorySlug);
    },
    []
  );

  const handleTrackShare = useCallback(
    (eventType: 'QR_VIEW' | 'QR_DOWNLOAD' | 'PROFILE_SHARE' | 'VCARD_DOWNLOAD') => {
      sendLinkHubEvent(eventType);
    },
    []
  );

  const nonFeaturedCategories = categories.filter((c) => c.slug !== 'featured');
  const visibleCategories =
    selectedCategory === 'all'
      ? nonFeaturedCategories
      : nonFeaturedCategories.filter((c) => c.slug === selectedCategory);

  return (
    <div className={styles.pageShell} data-link-hub="true">
      <header className={styles.header} data-site-header>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.brandLink}>
            <BrandLockup />
          </Link>

          <div className={styles.headerActions}>
            <Link href="/" className={styles.siteBackLink} aria-label="Main Site — back to homepage">
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Main Site</span>
            </Link>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setShareOpen(true)}
              className={styles.shareTrigger}
              aria-label="Share link hub profile"
            >
              <Share2 size={15} aria-hidden="true" />
              <span>Share</span>
            </button>
          </div>
        </div>
      </header>

      <div className={styles.mainContainer} id="links-directory" tabIndex={-1} data-site-content-start>
        <div className={styles.hubGrid}>
          {/* Left Sticky Profile Column */}
          <aside className={styles.profileColumn} aria-label="Professional profile">
            <div className={styles.profileEyebrow}><span aria-hidden="true" /> INDEPENDENT / CONNECTED</div>
            <div className={styles.profileHeader}>
              <div className={styles.avatarWrap}>
                <img
                  src={profile.profileImage || '/images/author.webp'}
                  alt={`${profile.displayName} portrait`}
                  width={76}
                  height={76}
                  className={styles.avatarImg}
                />
              </div>
              <div>
                <h1 className={styles.profileName}>{profile.displayName}</h1>
                <p className={styles.profileTagline}>{profile.tagline}</p>
              </div>
            </div>

            <p className={styles.profileHeadline}>{profile.headline}</p>
            <p className={styles.profileBio}>{profile.biography}</p>

            {profile.availability && (
              <div className={styles.availabilityPill}>
                <span className={styles.availabilityDot} aria-hidden="true" />
                <span>{profile.availability}</span>
              </div>
            )}

            <div className={styles.metaList}>
              <div className={styles.metaItem}>
                <MapPin size={15} aria-hidden="true" />
                <span>{profile.location}</span>
              </div>
              <div className={styles.metaItem}>
                <Briefcase size={15} aria-hidden="true" />
                <span>{profile.expertise}</span>
              </div>
            </div>

            <nav className={styles.socialRow} aria-label="Social profiles">
              <a
                href="https://www.linkedin.com/in/dattasable/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialIconBtn}
                aria-label="Datta Sable on LinkedIn"
                onClick={() => sendLinkHubEvent('LINK_CLICK', 'item-linkedin', 'community-social')}
              >
                <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.97V9.2h2.96v9.55ZM6.45 7.9a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.3 10.85h-2.96v-4.64c0-1.1-.02-2.52-1.54-2.52-1.55 0-1.79 1.2-1.79 2.44v4.72H9.5V9.2h2.84v1.3h.04c.4-.76 1.37-1.55 2.81-1.55 3 0 3.56 1.98 3.56 4.55v5.25Z" />
                </svg>
              </a>
              <a
                href="https://github.com/sabledattatray"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialIconBtn}
                aria-label="Datta Sable on GitHub"
                onClick={() => sendLinkHubEvent('LINK_CLICK', 'item-github', 'community-social')}
              >
                <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.4.7-4.1-1.4-4.1-1.4-.5-1.4-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z" />
                </svg>
              </a>
              <a
                href="https://community.fabric.microsoft.com/users/sabledattatray/1594798"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialIconBtn}
                aria-label="Datta Sable on Microsoft Fabric Community"
                onClick={() => sendLinkHubEvent('LINK_CLICK', 'item-fabric-community', 'community-social')}
              >
                <MessageSquare size={18} aria-hidden="true" />
              </a>
              <a
                href="mailto:info@dattasable.com"
                className={styles.socialIconBtn}
                aria-label="Email Datta Sable at info@dattasable.com"
                onClick={() => sendLinkHubEvent('LINK_CLICK', 'item-email', 'contact-collaboration')}
              >
                <Mail size={18} aria-hidden="true" />
              </a>
            </nav>

            <div className={styles.profileActions}>
              <Link
                href="/contact"
                className={styles.primaryAction}
                onClick={() => sendLinkHubEvent('LINK_CLICK', 'item-contact-form', 'contact-collaboration')}
              >
                <Send size={15} aria-hidden="true" />
                <span>Contact</span>
              </Link>
              <a
                href="/api/links/vcard"
                download="Datta_Sable.vcf"
                className={styles.secondaryAction}
                onClick={() => sendLinkHubEvent('VCARD_DOWNLOAD')}
              >
                <Contact size={15} aria-hidden="true" />
                <span>Save vCard</span>
              </a>
            </div>

            <button
              type="button"
              onClick={() => setShareOpen(true)}
              className={styles.qrQuickBtn}
            >
              <QrCode size={15} aria-hidden="true" />
              <span>QR Code &amp; Share Profile</span>
            </button>
          </aside>

          {/* Right Link Directory Column */}
          <div className={styles.linksColumn}>
            <div className={styles.directoryIntro}>
              <p className={styles.eyebrow}>THE LINK COLLECTION</p>
              <h2>Good work. Useful ideas.<br /><span>All connected.</span></h2>
              <p>Explore my projects, find a useful resource, or start a conversation.</p>
            </div>
            <div className={styles.filterBar} role="group" aria-label="Filter links by category">
              <button
                type="button"
                aria-pressed={selectedCategory === 'all'}
                onClick={() => {
                  setSelectedCategory('all');
                  sendLinkHubEvent('CATEGORY_FILTER', null, 'all');
                }}
                className={`${styles.filterBtn} ${selectedCategory === 'all' ? styles.filterBtnActive : ''}`}
              >
                All Links
              </button>
              {nonFeaturedCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={selectedCategory === cat.slug}
                  aria-label={cat.name}
                  onClick={() => {
                    setSelectedCategory(cat.slug);
                    sendLinkHubEvent('CATEGORY_FILTER', null, cat.slug);
                  }}
                  className={`${styles.filterBtn} ${selectedCategory === cat.slug ? styles.filterBtnActive : ''}`}
                >
                  {categoryLabels[cat.slug] || cat.name}
                </button>
              ))}
            </div>

            {selectedCategory === 'all' && featuredItems.length > 0 && (
              <section className={styles.categorySection} aria-labelledby="cat-heading-featured">
                <div className={styles.categoryHeader}>
                  <h2 id="cat-heading-featured" className={styles.categoryTitle}>
                    Featured
                  </h2>
                  <span className={styles.categoryCount}>{featuredItems.length} highlighted</span>
                </div>
                <div className={styles.featuredGrid}>
                  {featuredItems.map((item) => (
                    <LinkCard
                      key={item.id}
                      item={item}
                      categorySlug="featured"
                      featured
                      onTrack={handleTrackItem}
                    />
                  ))}
                </div>
              </section>
            )}

            {visibleCategories.map((cat, index) => (
              <section
                key={cat.id}
                className={styles.categorySection}
                aria-labelledby={`cat-heading-${cat.slug}`}
              >
                <div className={styles.categoryHeader}>
                  <h2 id={`cat-heading-${cat.slug}`} className={styles.categoryTitle}>
                    <span className={styles.categoryIndex} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    {cat.name}
                  </h2>
                  <span className={styles.categoryCount}>{cat.items.length} {cat.items.length === 1 ? 'link' : 'links'}</span>
                </div>
                {cat.description && <p className={styles.categoryDescription}>{cat.description}</p>}
                <div className={styles.cardGrid}>
                  {cat.items.map((item) => (
                    <LinkCard
                      key={item.id}
                      item={item}
                      categorySlug={cat.slug}
                      onTrack={handleTrackItem}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>

      <footer className={styles.footer}>
        <span>
          &copy; {new Date().getFullYear()} {profile.displayName} &middot; {profile.tagline} &middot;{' '}
          <Link href="/privacy" style={{ color: 'var(--text)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
            Privacy
          </Link>
        </span>
      </footer>

      <ShareModal open={shareOpen} onClose={() => setShareOpen(false)} onTrack={handleTrackShare} />
    </div>
  );
}
