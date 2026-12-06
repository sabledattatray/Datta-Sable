'use client';

import Link from 'next/link';
import {
  ArrowUpRight,
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  Compass,
  Cpu,
  FileText,
  FlaskConical,
  Globe,
  Layers,
  Mail,
  MessageSquare,
  Send,
  ShieldCheck,
  Sparkles,
  Table2,
  Users,
  Zap,
} from 'lucide-react';
import type { LinkHubItemData } from '@/lib/link-hub/defaults';
import styles from '@/app/links/LinksHub.module.css';

function renderIcon(iconName: string) {
  const props = { size: 18, strokeWidth: 1.9, 'aria-hidden': true as const };
  switch (iconName) {
    case 'cpu':
      return <Cpu {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'briefcase':
      return <Briefcase {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'file-text':
      return <FileText {...props} />;
    case 'shield-check':
      return <ShieldCheck {...props} />;
    case 'table':
      return <Table2 {...props} />;
    case 'zap':
      return <Zap {...props} />;
    case 'users':
      return <Users {...props} />;
    case 'bar-chart':
      return <BarChart3 {...props} />;
    case 'book-open':
      return <BookOpen {...props} />;
    case 'flask':
      return <FlaskConical {...props} />;
    case 'award':
      return <Award {...props} />;
    case 'compass':
      return <Compass {...props} />;
    case 'linkedin':
      return (
        <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.97V9.2h2.96v9.55ZM6.45 7.9a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.3 10.85h-2.96v-4.64c0-1.1-.02-2.52-1.54-2.52-1.55 0-1.79 1.2-1.79 2.44v4.72H9.5V9.2h2.84v1.3h.04c.4-.76 1.37-1.55 2.81-1.55 3 0 3.56 1.98 3.56 4.55v5.25Z" />
        </svg>
      );
    case 'github':
      return (
        <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.4.7-4.1-1.4-4.1-1.4-.5-1.4-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z" />
        </svg>
      );
    case 'youtube':
    case 'video':
      return (
        <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
        </svg>
      );
    case 'x':
      return (
        <svg width={17} height={17} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'message-square':
      return <MessageSquare {...props} />;
    case 'send':
      return <Send {...props} />;
    case 'mail':
      return <Mail {...props} />;
    default:
      return <Globe {...props} />;
  }
}

function isExternalUrl(url: string): boolean {
  return url.startsWith('http://') || url.startsWith('https://') || url.startsWith('mailto:');
}

function getDestinationLabel(url: string): string {
  if (url.toLowerCase().endsWith('.pdf')) return 'PDF document';
  if (url.startsWith('mailto:')) return 'Direct email';
  if (url.startsWith('/')) return 'dattasable.com';
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return 'Resource';
  }
}

function getPrimaryActionLabel(item: LinkHubItemData): string {
  const url = item.url.toLowerCase();
  if (url.endsWith('.pdf')) return 'Download PDF';
  if (url.startsWith('mailto:')) return 'Send Email';
  if (url === '/contact') return 'Start Inquiry';
  if (url === '/services') return 'View Services';
  if (url === '/portfolio' || url.includes('dattasable.com/portfolio')) return 'View Portfolio';
  if (url === '/blog') return 'Read Articles';
  if (url === '/research') return 'View Research';
  if (url === '/knowledge') return 'Browse Paths';
  if (url.includes('fabric.dattasable.com')) return 'Launch Workbench';
  if (url.includes('dataverity.dattasable.com')) return 'Explore Platform';
  if (url.includes('community.fabric.microsoft.com/blog')) return 'Read Article';
  if (url.includes('community.fabric.microsoft.com/users')) return 'View Profile';
  if (url.includes('github.com')) return 'View GitHub';
  if (url.includes('linkedin.com')) return 'View LinkedIn';
  if (url.includes('dev.to')) return 'Read on DEV';
  if (url.includes('medium.com')) return 'Read on Medium';
  if (url.includes('reddit.com')) return 'View Reddit';
  if (url.includes('youtube.com')) return 'Watch on YouTube';
  if (url.includes('x.com')) return 'Follow on X';
  if (url.includes('dattasable.com')) return 'Visit Website';
  return 'Explore';
}

export default function LinkCard({
  item,
  categorySlug,
  featured = false,
  onTrack,
}: {
  item: LinkHubItemData;
  categorySlug: string;
  featured?: boolean;
  onTrack: (eventType: 'LINK_CLICK' | 'FEATURED_CLICK' | 'RESUME_DOWNLOAD', itemId: string, categorySlug: string) => void;
}) {
  const external = isExternalUrl(item.url);
  const isResume = item.url.toLowerCase().endsWith('.pdf');
  const actionLabel = getPrimaryActionLabel(item);

  const handlePrimaryClick = () => {
    const type = isResume ? 'RESUME_DOWNLOAD' : featured ? 'FEATURED_CLICK' : 'LINK_CLICK';
    onTrack(type, item.id, categorySlug);
  };

  return (
    <article className={`${styles.linkCard} ${featured ? styles.linkCardFeatured : ''}`}>
      <div>
        {featured && item.thumbnail && (
          <div className={styles.cardThumb}>
            <img src={item.thumbnail} alt={`${item.title} preview`} loading="lazy" />
          </div>
        )}
        <div className={styles.cardTop}>
          <div className={styles.iconBox}>{renderIcon(item.icon)}</div>
          <div className={styles.cardBody}>
            {external ? (
              <a
                href={item.url}
                target={item.url.startsWith('mailto:') ? undefined : '_blank'}
                rel={item.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                onClick={handlePrimaryClick}
                className={styles.cardTitleLink}
              >
                <span>{item.title}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ) : (
              <Link href={item.url} onClick={handlePrimaryClick} className={styles.cardTitleLink}>
                <span>{item.title}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            )}
            <p className={styles.cardDesc}>{item.description}</p>
          </div>
        </div>
      </div>

      <div className={styles.cardFooter}>
        {item.secondaryUrl && (
          <a
            href={item.secondaryUrl}
            target={isExternalUrl(item.secondaryUrl) ? '_blank' : undefined}
            rel={isExternalUrl(item.secondaryUrl) ? 'noopener noreferrer' : undefined}
            className={styles.secondaryLink}
          >
            <span>{item.secondaryLabel || 'Repository'}</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        )}
        {!item.secondaryUrl && <span className={styles.cardDestination}>{getDestinationLabel(item.url)}</span>}
        {external ? (
          <a
            href={item.url}
            target={item.url.startsWith('mailto:') ? undefined : '_blank'}
            rel={item.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
            onClick={handlePrimaryClick}
            className={styles.primaryCta}
          >
            <span>{actionLabel}</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        ) : (
          <Link href={item.url} onClick={handlePrimaryClick} className={styles.primaryCta}>
            <span>{actionLabel}</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  );
}
