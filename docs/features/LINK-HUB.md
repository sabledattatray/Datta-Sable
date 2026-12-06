# Link Hub Platform (`dattasable.com/links`)

## Overview
The Link Hub provides a flagship professional gateway, digital business card, QR code, and categorized portfolio directory at `/links`, backed by PostgreSQL/Prisma CMS management under `/admin/links`.

## Architecture
- **Public Route:** [app/links/page.tsx](file:///d:/Datta%20Sable/dattasable/app/links/page.tsx) (Server Component, `revalidate = 300`, canonical metadata + `ProfilePage` JSON-LD referencing `#person`).
- **UI Components:** [LinksHubClient.tsx](file:///d:/Datta%20Sable/dattasable/components/links/LinksHubClient.tsx), [LinkCard.tsx](file:///d:/Datta%20Sable/dattasable/components/links/LinkCard.tsx), [ShareModal.tsx](file:///d:/Datta%20Sable/dattasable/components/links/ShareModal.tsx), styled via [LinksHub.module.css](file:///d:/Datta%20Sable/dattasable/app/links/LinksHub.module.css).
- **Social Preview Image:** [app/links/opengraph-image.tsx](file:///d:/Datta%20Sable/dattasable/app/links/opengraph-image.tsx) (`1200×630` PNG).
- **Digital Card & QR Endpoints:**
  - `GET /api/links/vcard` — RFC 6350/3.0 `.vcf` download (`text/vcard`).
  - `GET /api/links/qr` — Scannable QR code (`?format=png|svg`, `?download=1`) pointing to `https://dattasable.com/links`.
- **Analytics:** `POST /api/links/events` — rate-limited, origin-checked, consent-respecting event ingestion into `LinkHubEvent`.
- **CMS Administration:** [app/admin/links/page.tsx](file:///d:/Datta%20Sable/dattasable/app/admin/links/page.tsx) and [app/api/admin/links/route.ts](file:///d:/Datta%20Sable/dattasable/app/api/admin/links/route.ts) (`customer(true)` admin auth + `sameOrigin`).

## Database Changes
Additive migration [migration.sql](file:///d:/Datta%20Sable/dattasable/prisma/migrations/20261207020000_link_hub_platform/migration.sql) adds:
- `LinkHubProfile`
- `LinkHubCategory`
- `LinkHubItem` (with `publishAt`, `expiresAt`, `healthStatus`, `secondaryUrl`)
- `LinkHubEvent`

If the migration has not yet been applied, `getPublicLinkHubData()` automatically falls back to verified repository defaults in [defaults.ts](file:///d:/Datta%20Sable/dattasable/lib/link-hub/defaults.ts).

## Security & Privacy
- `isSafeLinkUrl()` restricts destinations to `https://`, `http://`, `mailto:`, and root-relative `/` paths (`javascript:`, `data:`, `//` rejected).
- `isSafeHealthCheckTarget()` blocks SSRF to `localhost`, `127.0.0.1`, `169.254.169.254`, and private IPv4/IPv6 ranges.
- vCard includes only approved public professional info (`info@dattasable.com`, Mumbai, Maharashtra, India; no private phone numbers).
