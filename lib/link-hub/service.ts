import { prisma } from '@/lib/prisma';
import {
  DEFAULT_LINK_HUB_CATEGORIES,
  DEFAULT_LINK_HUB_PROFILE,
  type LinkHubCategoryData,
  type LinkHubItemData,
  type LinkHubProfileData,
} from './defaults';
import {
  isItemActiveNow,
  isSafeHealthCheckTarget,
  type LinkHubHealthStatus,
} from './validation';

function mapProfile(p: {
  id: string;
  displayName: string;
  headline: string;
  biography: string;
  profileImage: string;
  location: string;
  expertise: string;
  tagline: string;
  availability: string | null;
  seoTitle: string;
  seoDescription: string;
}): LinkHubProfileData {
  return {
    id: p.id,
    displayName: p.displayName,
    headline: p.headline,
    biography: p.biography,
    profileImage: p.profileImage,
    location: p.location,
    expertise: p.expertise,
    tagline: p.tagline,
    availability: p.availability,
    seoTitle: p.seoTitle,
    seoDescription: p.seoDescription,
  };
}

function mapItem(item: {
  id: string;
  categoryId: string;
  title: string;
  description: string;
  url: string;
  secondaryUrl: string | null;
  secondaryLabel: string | null;
  icon: string;
  thumbnail: string | null;
  sortOrder: number;
  isFeatured: boolean;
  isPublished: boolean;
  publishAt: Date | null;
  expiresAt: Date | null;
  healthStatus: string;
  lastCheckedAt: Date | null;
}): LinkHubItemData {
  return {
    id: item.id,
    categoryId: item.categoryId,
    title: item.title,
    description: item.description,
    url: item.url,
    secondaryUrl: item.secondaryUrl,
    secondaryLabel: item.secondaryLabel,
    icon: item.icon,
    thumbnail: item.thumbnail,
    sortOrder: item.sortOrder,
    isFeatured: item.isFeatured,
    isPublished: item.isPublished,
    publishAt: item.publishAt ? item.publishAt.toISOString() : null,
    expiresAt: item.expiresAt ? item.expiresAt.toISOString() : null,
    healthStatus: (item.healthStatus as LinkHubHealthStatus) || 'VERIFIED',
    lastCheckedAt: item.lastCheckedAt ? item.lastCheckedAt.toISOString() : null,
  };
}

export async function getPublicLinkHubData(): Promise<{
  profile: LinkHubProfileData;
  categories: LinkHubCategoryData[];
  featuredItems: LinkHubItemData[];
  source: 'database' | 'fallback';
}> {
  const now = new Date();
  try {
    const [dbProfile, dbCategories] = await Promise.all([
      prisma.linkHubProfile.findUnique({ where: { id: 'default' } }),
      prisma.linkHubCategory.findMany({
        where: { isVisible: true },
        orderBy: { sortOrder: 'asc' },
        include: {
          items: {
            where: { isPublished: true },
            orderBy: { sortOrder: 'asc' },
          },
        },
      }),
    ]);

    if (dbProfile && dbCategories.length > 0) {
      const categories: LinkHubCategoryData[] = dbCategories
        .map((cat) => ({
          id: cat.id,
          name: cat.name,
          slug: cat.slug,
          description: cat.description,
          sortOrder: cat.sortOrder,
          isVisible: cat.isVisible,
          items: cat.items
            .map(mapItem)
            .filter((item) => isItemActiveNow(item, now)),
        }))
        .filter((cat) => cat.items.length > 0);

      const featuredItems = categories
        .flatMap((c) => c.items)
        .filter((item) => item.isFeatured);

      return {
        profile: mapProfile(dbProfile),
        categories,
        featuredItems,
        source: 'database',
      };
    }
  } catch {
    // Graceful fallback when migration is pending or database is unreachable
  }

  const categories = DEFAULT_LINK_HUB_CATEGORIES
    .filter((cat) => cat.isVisible)
    .map((cat) => ({
      ...cat,
      items: cat.items.filter((item) => isItemActiveNow(item, now)),
    }))
    .filter((cat) => cat.items.length > 0);

  const featuredItems = categories
    .flatMap((c) => c.items)
    .filter((item) => item.isFeatured);

  return {
    profile: DEFAULT_LINK_HUB_PROFILE,
    categories,
    featuredItems,
    source: 'fallback',
  };
}

export async function ensureLinkHubSeeded(): Promise<void> {
  const count = await prisma.linkHubCategory.count();
  if (count > 0) return;

  await prisma.$transaction(async (tx) => {
    await tx.linkHubProfile.upsert({
      where: { id: 'default' },
      create: { ...DEFAULT_LINK_HUB_PROFILE },
      update: {},
    });

    for (const cat of DEFAULT_LINK_HUB_CATEGORIES) {
      await tx.linkHubCategory.create({
        data: {
          id: cat.id,
          name: cat.name,
          slug: cat.slug,
          description: cat.description,
          sortOrder: cat.sortOrder,
          isVisible: cat.isVisible,
          items: {
            create: cat.items.map((item) => ({
              id: item.id,
              title: item.title,
              description: item.description,
              url: item.url,
              secondaryUrl: item.secondaryUrl,
              secondaryLabel: item.secondaryLabel,
              icon: item.icon,
              thumbnail: item.thumbnail,
              sortOrder: item.sortOrder,
              isFeatured: item.isFeatured,
              isPublished: item.isPublished,
              publishAt: item.publishAt ? new Date(item.publishAt) : null,
              expiresAt: item.expiresAt ? new Date(item.expiresAt) : null,
              healthStatus: item.healthStatus,
              lastCheckedAt: item.lastCheckedAt ? new Date(item.lastCheckedAt) : null,
            })),
          },
        },
      });
    }
  });
}

export interface LinkHubAnalyticsSummary {
  totalViews: number;
  totalClicks: number;
  ctrPercent: number;
  resumeDownloads: number;
  qrActions: number;
  vcardDownloads: number;
  profileShares: number;
  topLinks: Array<{ itemId: string; title: string; clicks: number }>;
  topCategories: Array<{ slug: string; count: number }>;
  referrers: Array<{ origin: string; count: number }>;
  dailySeries: Array<{ date: string; views: number; clicks: number }>;
}

export async function getAdminLinkHubData(): Promise<{
  profile: LinkHubProfileData;
  categories: LinkHubCategoryData[];
  analytics: LinkHubAnalyticsSummary;
}> {
  await ensureLinkHubSeeded();

  const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const [dbProfile, dbCategories, events] = await Promise.all([
    prisma.linkHubProfile.findUnique({ where: { id: 'default' } }),
    prisma.linkHubCategory.findMany({
      orderBy: { sortOrder: 'asc' },
      include: { items: { orderBy: { sortOrder: 'asc' } } },
    }),
    prisma.linkHubEvent.findMany({
      where: { createdAt: { gte: since } },
      select: { itemId: true, eventType: true, categorySlug: true, referrerOrigin: true, createdAt: true },
      orderBy: { createdAt: 'asc' },
    }),
  ]);

  const categories = dbCategories.map((cat) => ({
    id: cat.id,
    name: cat.name,
    slug: cat.slug,
    description: cat.description,
    sortOrder: cat.sortOrder,
    isVisible: cat.isVisible,
    items: cat.items.map(mapItem),
  }));

  const itemTitleMap = new Map<string, string>();
  for (const cat of categories) {
    for (const item of cat.items) {
      itemTitleMap.set(item.id, item.title);
    }
  }

  let totalViews = 0;
  let totalClicks = 0;
  let resumeDownloads = 0;
  let qrActions = 0;
  let vcardDownloads = 0;
  let profileShares = 0;

  const linkCounts = new Map<string, number>();
  const categoryCounts = new Map<string, number>();
  const referrerCounts = new Map<string, number>();
  const dailyMap = new Map<string, { views: number; clicks: number }>();

  for (const ev of events) {
    const day = ev.createdAt.toISOString().slice(0, 10);
    const dayBucket = dailyMap.get(day) || { views: 0, clicks: 0 };

    if (ev.eventType === 'PAGE_VIEW') {
      totalViews++;
      dayBucket.views++;
    } else if (ev.eventType === 'LINK_CLICK' || ev.eventType === 'FEATURED_CLICK') {
      totalClicks++;
      dayBucket.clicks++;
      if (ev.itemId) {
        linkCounts.set(ev.itemId, (linkCounts.get(ev.itemId) || 0) + 1);
      }
    } else if (ev.eventType === 'RESUME_DOWNLOAD') {
      resumeDownloads++;
    } else if (ev.eventType === 'QR_VIEW' || ev.eventType === 'QR_DOWNLOAD') {
      qrActions++;
    } else if (ev.eventType === 'VCARD_DOWNLOAD') {
      vcardDownloads++;
    } else if (ev.eventType === 'PROFILE_SHARE') {
      profileShares++;
    }

    if (ev.categorySlug) {
      categoryCounts.set(ev.categorySlug, (categoryCounts.get(ev.categorySlug) || 0) + 1);
    }
    if (ev.referrerOrigin) {
      referrerCounts.set(ev.referrerOrigin, (referrerCounts.get(ev.referrerOrigin) || 0) + 1);
    }
    dailyMap.set(day, dayBucket);
  }

  const ctrPercent = totalViews > 0 ? Number(((totalClicks / totalViews) * 100).toFixed(1)) : 0;

  return {
    profile: dbProfile ? mapProfile(dbProfile) : DEFAULT_LINK_HUB_PROFILE,
    categories,
    analytics: {
      totalViews,
      totalClicks,
      ctrPercent,
      resumeDownloads,
      qrActions,
      vcardDownloads,
      profileShares,
      topLinks: Array.from(linkCounts.entries())
        .map(([itemId, clicks]) => ({ itemId, title: itemTitleMap.get(itemId) || itemId, clicks }))
        .sort((a, b) => b.clicks - a.clicks)
        .slice(0, 10),
      topCategories: Array.from(categoryCounts.entries())
        .map(([slug, count]) => ({ slug, count }))
        .sort((a, b) => b.count - a.count),
      referrers: Array.from(referrerCounts.entries())
        .map(([origin, count]) => ({ origin, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 10),
      dailySeries: Array.from(dailyMap.entries()).map(([date, val]) => ({
        date,
        views: val.views,
        clicks: val.clicks,
      })),
    },
  };
}

export async function checkLinkHealth(rawUrl: string): Promise<{
  status: LinkHubHealthStatus;
  httpStatus: number | null;
  detail: string;
}> {
  if (rawUrl.trim().toLowerCase().startsWith('mailto:')) {
    return { status: 'VERIFIED', httpStatus: null, detail: 'Approved mailto destination' };
  }

  const target = isSafeHealthCheckTarget(rawUrl);
  if (!target.ok) {
    return { status: 'UNREACHABLE', httpStatus: null, detail: target.reason };
  }

  try {
    const res = await fetch(target.url.toString(), {
      method: 'HEAD',
      redirect: 'manual',
      signal: AbortSignal.timeout(5000),
      headers: { 'User-Agent': 'DattaSableLinkChecker/1.0' },
    });

    if (res.status >= 200 && res.status < 300) {
      return { status: 'VERIFIED', httpStatus: res.status, detail: `HTTP ${res.status}` };
    }
    if (res.status >= 300 && res.status < 400) {
      return { status: 'REDIRECTED', httpStatus: res.status, detail: `HTTP ${res.status} redirect` };
    }
    if (res.status === 403 || res.status === 405 || res.status === 429 || res.status === 999) {
      return { status: 'MANUAL_CHECK', httpStatus: res.status, detail: `HTTP ${res.status} (automated check blocked)` };
    }
    return { status: 'UNREACHABLE', httpStatus: res.status, detail: `HTTP ${res.status}` };
  } catch {
    return { status: 'UNREACHABLE', httpStatus: null, detail: 'Request timed out or failed' };
  }
}
