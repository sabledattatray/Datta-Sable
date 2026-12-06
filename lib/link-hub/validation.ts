import { z } from 'zod';

export const LINK_HUB_EVENT_TYPES = [
  'PAGE_VIEW',
  'LINK_CLICK',
  'CATEGORY_FILTER',
  'FEATURED_CLICK',
  'RESUME_DOWNLOAD',
  'QR_VIEW',
  'QR_DOWNLOAD',
  'VCARD_DOWNLOAD',
  'PROFILE_SHARE',
] as const;

export type LinkHubEventType = (typeof LINK_HUB_EVENT_TYPES)[number];

export const LINK_HUB_HEALTH_STATUSES = [
  'VERIFIED',
  'REDIRECTED',
  'UNREACHABLE',
  'MANUAL_CHECK',
  'DRAFT',
  'DISABLED',
] as const;

export type LinkHubHealthStatus = (typeof LINK_HUB_HEALTH_STATUSES)[number];

/**
 * Validates that a link destination uses an approved public scheme (https, http, mailto, or root-relative path)
 * and blocks unsafe schemes such as javascript:, data:, vbscript:, or protocol-relative //.
 */
export function isSafeLinkUrl(raw: string): boolean {
  const value = raw.trim();
  if (!value || value.length > 2048) return false;
  if (value.startsWith('/')) {
    return !value.startsWith('//') && !/[\r\n]/.test(value);
  }
  try {
    const parsed = new URL(value);
    return ['https:', 'http:', 'mailto:'].includes(parsed.protocol);
  } catch {
    return false;
  }
}

/**
 * Checks whether an external URL is safe for server-side health checks (blocks localhost, private IPv4/IPv6, and cloud metadata).
 */
export function isSafeHealthCheckTarget(raw: string): { ok: true; url: URL } | { ok: false; reason: string } {
  const value = raw.trim();
  let targetUrl: URL;
  try {
    targetUrl = value.startsWith('/') && !value.startsWith('//')
      ? new URL(value, 'https://dattasable.com')
      : new URL(value);
  } catch {
    return { ok: false, reason: 'Invalid URL syntax' };
  }

  if (!['https:', 'http:'].includes(targetUrl.protocol)) {
    return { ok: false, reason: 'Only HTTP/HTTPS URLs can be health-checked' };
  }

  const host = targetUrl.hostname.toLowerCase();
  if (
    host === 'localhost' ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    host === '::1' ||
    host.startsWith('fc') ||
    host.startsWith('fd') ||
    host.startsWith('fe80')
  ) {
    return { ok: false, reason: 'Private or loopback host blocked' };
  }

  // Block private IPv4 ranges & link-local cloud metadata (169.254.169.254)
  const ipv4Match = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const [, a, b] = ipv4Match.map(Number);
    if (
      a === 127 ||
      a === 10 ||
      a === 0 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168)
    ) {
      return { ok: false, reason: 'Private IPv4 destination blocked' };
    }
  }

  return { ok: true, url: targetUrl };
}

export const SafeUrlSchema = z
  .string()
  .trim()
  .min(1)
  .max(2048)
  .refine(isSafeLinkUrl, 'URL must be a valid https://, http://, mailto:, or root-relative / path.');

export const OptionalSafeUrlSchema = z
  .string()
  .trim()
  .max(2048)
  .optional()
  .nullable()
  .transform((v) => (v && v.length > 0 ? v : null))
  .refine((v) => v === null || isSafeLinkUrl(v), 'Invalid URL scheme.');

export const LinkHubProfileSchema = z.object({
  displayName: z.string().trim().min(2).max(120),
  headline: z.string().trim().min(4).max(240),
  biography: z.string().trim().min(10).max(1000),
  profileImage: SafeUrlSchema,
  location: z.string().trim().min(2).max(120),
  expertise: z.string().trim().min(4).max(300),
  tagline: z.string().trim().min(2).max(120),
  availability: z.string().trim().max(160).optional().nullable(),
  seoTitle: z.string().trim().min(4).max(160),
  seoDescription: z.string().trim().min(10).max(320),
});

export const LinkHubCategorySchema = z.object({
  name: z.string().trim().min(2).max(80),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(60)
    .regex(/^[a-z0-9-]+$/, 'Slug must contain lowercase letters, numbers, and hyphens only.'),
  description: z.string().trim().max(300).optional().nullable(),
  sortOrder: z.number().int().min(0).max(1000).default(0),
  isVisible: z.boolean().default(true),
});

export const LinkHubItemSchema = z.object({
  categoryId: z.string().trim().min(1),
  title: z.string().trim().min(2).max(140),
  description: z.string().trim().min(4).max(320),
  url: SafeUrlSchema,
  secondaryUrl: OptionalSafeUrlSchema,
  secondaryLabel: z.string().trim().max(60).optional().nullable(),
  icon: z.string().trim().min(1).max(40).default('globe'),
  thumbnail: OptionalSafeUrlSchema,
  sortOrder: z.number().int().min(0).max(1000).default(0),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(true),
  publishAt: z.string().datetime({ offset: true }).optional().nullable(),
  expiresAt: z.string().datetime({ offset: true }).optional().nullable(),
  healthStatus: z.enum(LINK_HUB_HEALTH_STATUSES).default('VERIFIED'),
});

export const LinkHubEventSchema = z.object({
  eventType: z.enum(LINK_HUB_EVENT_TYPES),
  itemId: z.string().trim().max(120).optional().nullable(),
  categorySlug: z.string().trim().max(80).optional().nullable(),
});

/**
 * Evaluates whether a link item is currently active (published, past publishAt, before expiresAt).
 */
export function isItemActiveNow(
  item: { isPublished: boolean; publishAt?: Date | string | null; expiresAt?: Date | string | null },
  now = new Date()
): boolean {
  if (!item.isPublished) return false;
  if (item.publishAt) {
    const start = new Date(item.publishAt);
    if (!Number.isNaN(start.getTime()) && start > now) return false;
  }
  if (item.expiresAt) {
    const end = new Date(item.expiresAt);
    if (!Number.isNaN(end.getTime()) && end <= now) return false;
  }
  return true;
}

function escapeVCardText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

/**
 * Generates an RFC 6350 / 3.0 compatible vCard (.vcf) using only approved public professional details.
 */
export function generateVCard(profile: {
  displayName: string;
  headline: string;
  location: string;
  biography: string;
}): string {
  const parts = profile.displayName.trim().split(/\s+/);
  const firstName = parts[0] || 'Datta';
  const lastName = parts.slice(1).join(' ') || 'Sable';
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${escapeVCardText(lastName)};${escapeVCardText(firstName)};;;`,
    `FN:${escapeVCardText(profile.displayName)}`,
    'ORG:Datta Sable Consulting',
    `TITLE:${escapeVCardText(profile.headline)}`,
    'EMAIL;TYPE=INTERNET,WORK:info@dattasable.com',
    'URL:https://dattasable.com/links',
    'URL;TYPE=Website:https://dattasable.com/',
    `ADR;TYPE=WORK:;;Mumbai;Maharashtra;;India`,
    'X-SOCIALPROFILE;TYPE=linkedin:https://www.linkedin.com/in/dattasable/',
    'X-SOCIALPROFILE;TYPE=github:https://github.com/sabledattatray',
    `NOTE:${escapeVCardText(profile.biography)}`,
    `REV:${new Date().toISOString()}`,
    'END:VCARD',
  ];
  return lines.join('\r\n') + '\r\n';
}
