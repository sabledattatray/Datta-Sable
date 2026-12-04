# Consulting redesign — local implementation

## Repository audit and plan

- Next.js 15.5.29, React 19, App Router; existing CSS Modules, Tailwind 4, Lucide, Framer Motion, Prisma/PostgreSQL and NextAuth. No migration or new dependency is needed.
- Homepage currently leads with technical learning paths, categories and publication content. Reorder it around services, genuine work, delivery and inquiries; retain educational destinations.
- Reuse the interactive Clarity dashboard, real portfolio screenshots and provenance, CMS publication query, campaign API, contact endpoint/admin inbox, theme and consent systems.
- Existing typography uses self-hosted Syne, Inter and JetBrains Mono plus CMS overrides. Retain these assets; scope commercial display/body sizes to avoid changing article layouts. The existing global 10–13px type overrides need explicit isolation for the new homepage.
- Existing header already supports keyboard navigation, Escape, mobile focus containment and scroll locking. Simplify its content instead of replacing its interaction model.
- Existing announcement is an animated, duplicated affiliate ticker. Replace with one dismissible announcement sourced from the campaign API and its expiry/capacity controls.
- No locale routing, translation dictionaries or language switcher were found in the repository. Preserve native text and font fallbacks; do not claim translations exist or generate unverified translations.
- Preserve all route files, canonical URLs, article data, authentication, payments, legal pages, sitemap and robots. Use accurate homepage metadata/schema without hard-coded prices.
- Contact messages already persist to the admin inbox, with rate limiting and validation. Extend this flow with optional project context; no parallel CRM, unsafe attachments or schema migration.
- Existing analytics has explicit consent controls. New business events must honor consent and send only allowlisted category/location values, never inquiry content or URL query strings.

## Baseline

- Production build: application compiled; restricted-network baseline failed on the existing blog database fallback during static parameter collection. With network access and Node 22, all 253 pages generated. Windows standalone packaging requires directory junctions instead of privileged symlinks; a local-only helper completed the build and resume packaging guard.
- Dependency repair was isolated and pushed as `b84257e`: unused tar removed; pnpm 11 verified 896 lock entries against release-age policy; audit found no known vulnerabilities.
- Baseline type check passed. Baseline lint/test logs are retained in `output/consulting-redesign`; report final results separately rather than claiming all checks passed.

## Implementation sequence

1. Commercial content model, semantic styles, consultant hero, compact credibility strip.
2. Six services, real featured projects, reporting workflow, industries, process, About and engagements.
3. Concise CMS insights/resources, campaign integration, business FAQ, final contact CTA.
4. Shared navigation/footer simplification; extend existing inquiry and consent-aware tracking.
5. Type/lint/tests, production build, browser/theme/responsive checks and final limitations.

All redesign work stays local and unpushed. Never overwrite environment files or production data.

## Delivered locally

- Server-rendered commercial homepage: consultant positioning, two main CTAs, configurable availability, compact dynamic publication metrics, six service cards, actual project screenshots and existing case studies.
- Clarity dashboard starts paused, remains interactive and server-renders an initial visual. Advanced controls remain in the existing expandable area; simulated data is explicitly labeled.
- Reporting workflow, solution areas, five-stage delivery process, genuine portrait/About, three engagement models, technology list, latest CMS articles, resource links, newsletter, engineering principles, business FAQ and final inquiry CTA.
- Five primary navigation categories with existing destinations retained in dropdowns; account/sign-in, theme switching, mobile keyboard behavior and legal/privacy controls remain available.
- A single dismissible, capacity-aware campaign announcement; existing CMS activation, CTA, start and expiry dates are honored. Future, expired and paused campaigns are hidden. Short deliberate CMS banner edits can be used when both offers remain available.
- The previous knowledge index, collections, reference shelf and implementation notebook now render on `/knowledge`; existing learning routes and all original component files remain available.
- Existing contact endpoint and admin inbox extended with project type, optional business/contact/website/budget/timeline information and UTM attribution. New project inquiries validate project type on both client and server; legacy contact clients remain compatible. Context is stored with the existing message, with no database migration.
- Consent-aware conversion events contain fixed UI locations/categories only. Requirements, names, emails, phone numbers and UTM query strings are not sent through the new analytics helper.
- Smaller WhatsApp button with no pulse element and safe-area positioning. Existing newsletter and campaign application/payment backends are retained.

## Verification results

| Check | Result |
| --- | --- |
| Node 22 production build | Passed; all 253 pages generated; resume packaging guard passed |
| TypeScript | Passed (`tsc --noEmit`) |
| Changed application/test files ESLint | Passed |
| Full-project ESLint | 3 pre-existing errors, also present in baseline; 358 warnings |
| Focused contact/conversion/campaign tests | 17 passed |
| Full suite | 229 passed / 18 failed; same 18 failures as baseline (baseline: 221 passed / 18 failed) |
| Route smoke checks | All 17 sampled routes returned HTTP 200; see `output/consulting-redesign/route-checks.json` |
| Homepage SEO | One H1, expected canonical and server-rendered hero verified |
| Project destinations | Fabric Master rendered publicly; Excel and Quick World URLs returned HTTP 200 |
| Git | Only dependency repair `b84257e` was pushed. Redesign remains uncommitted and unpushed |

Full-suite baseline failures are in existing admin route selection, campaign test fixtures, ebook import expectations and portfolio count/filter expectations. No redesign regression was added to that list. Full lint errors are in `scripts/seed-pages-1200.ts`, `tests/blog-availability.test.mjs` and `tests/development-cache.test.mjs`.

### Responsive and accessibility review

- Checked 320, 375, 390, 414, 768, 1024, 1280, 1440 and 1920px. Final document widths stayed within the viewport at all nine widths.
- Desktop and mobile screenshots were captured in the browser review, including light/dark themes, inquiry fields and selected-work content. Browser captures are displayed in this chat; standalone screenshot files were not exported.
- Confirmed light/dark rendering, meaningful project image alternatives, visible demo-data labels, one H1, readable homepage body type, mobile required fields and optional-field expansion.
- Mobile menu opens with focus on its close button, locks body scroll, expands categories, closes with Escape and restores trigger focus. Dashboard controls remain interactive; automatic cycling starts disabled. Reduced-motion styling is retained.
- Verified service link preselection of `Excel Automation`, native selected-work hash navigation and the built app's primary CTA navigation to `/contact`.
- Existing persistent form error, successful-save confirmation and duplicate-submit behavior are covered by the focused tests. No live test inquiry or newsletter signup was sent into production storage.
- This is an implementation review, not an independent WCAG certification or a complete assistive-technology audit.

### Performance comparison

Next.js production build output, with unchanged Node 22 / pnpm setup:

| Route | Before: first-load JS | After: first-load JS |
| --- | --- | --- |
| Homepage | 189 kB | 187 kB |
| Contact | 184 kB | 181 kB |

Homepage route-specific size changed from 10.8 kB to 8.91 kB. Articles use the existing summaries query rather than loading full article bodies. New static sections are Server Components; no animation-dependent content or new animation/dependency stack was added. These are bundle measurements, not Lighthouse or real-user Core Web Vitals results. LCP/CLS/INP percentile targets remain unverified until production measurements are available.

### SEO and system preservation

Existing article URLs, route files, canonicals outside the requested homepage/contact metadata, redirects, sitemap, robots, author schema, authentication, payment integration and legal destinations were preserved. The homepage now describes consulting and uses an accurate WebPage/Service schema without fixed prices, reviews or ratings. Sitemap and robots returned 200. Search Console/search-performance data was not available to validate ranking effects. No hreflang or locale system existed in the audited project; none was removed.

## Configuration

The existing `SystemSetting` table can store JSON under `consulting_homepage_v1` with `available`, `availability`, `heading`, `introduction` and `description`. The server validates values and caches them for five minutes; omitted values use the content defaults. `CONSULTING_AVAILABLE=false` can disable the default open-availability message. No environment file was changed. No separate CMS editing screen was added for this optional setting.

Campaign content, CTA, activation, capacity, start and expiry use the existing development-initiative CMS/API. The homepage uses the existing campaign record. New primary services and business FAQ content are typed in `lib/consulting-content.ts`.

## Known limits and release procedure

- Existing repository-wide test/lint failures remain documented above. Genuine translations, new testimonials, unverified products and unsupported price commitments were not invented. Secure attachments were not added because the existing contact flow does not support them.
- Existing campaign-application analytics remain in their established flow; the new conversion helper covers homepage/header/services/work/pricing/inquiry and contact initiation.
- Existing email delivery was not changed; standard project inquiries continue to persist in the existing admin inbox. A successful inbox save is the submission success boundary.
- Windows standalone packaging lacks privileged symlink access here. Verification used the local `output/consulting-redesign/windows-build-links.cjs` helper, which falls back to directory junctions. It is not part of the production source change. Linux/Hostinger uses the ordinary `pnpm run build`.
- Development preview cache was replaced with a fresh isolated directory after repeated builds. Keep development and production output directories separate.
- Hostinger's post-push deployment status was not inspected through the account. The dependency-fix push to remote `main` was verified independently.

Before publishing the redesign, review `git diff` plus new files, confirm availability/commercial copy, run Node 22 `pnpm install --frozen-lockfile`, `pnpm run build` and the relevant checks. Commit/push the redesign only with the user's explicit instruction. Use the existing Hostinger Git deployment; do not alter environment variables or database records as part of this release.

For rollback, first preserve a patch/archive of local work. The current production baseline is `b84257e`; restore only the reviewed redesign source paths from that revision and remove only the reviewed new redesign files if needed. Do not reset unrelated work or revert the dependency fix. If a redesign commit is published later, revert that specific commit and redeploy; no database rollback is needed because this redesign introduces no migration.

## Modified and added source files

- `app/api/contact/route.ts`
- `app/contact/Contact.module.css`
- `app/contact/ContactPageClient.tsx`
- `app/contact/page.tsx`
- `app/globals.css`
- `app/knowledge/page.tsx`
- `app/page.tsx`
- `components/Footer.module.css`
- `components/Footer.tsx`
- `components/Navbar.module.css`
- `components/Navbar.tsx`
- `components/TopAnnouncementBar.module.css`
- `components/TopAnnouncementBar.tsx`
- `components/WhatsAppButton.tsx`
- `components/home/BusinessLink.tsx`
- `components/home/ConsultingHome.module.css`
- `components/home/ConsultingHome.tsx`
- `components/home/Hero.module.css`
- `components/home/Hero.tsx`
- `components/home/HeroDashboard.tsx`
- `components/home/ProjectPreview.tsx`
- `components/navigationData.tsx`
- `docs/consulting-redesign.md`
- `lib/consulting-content.ts`
- `lib/consulting-profile.ts`
- `lib/conversion-events.ts`
- `lib/development-initiative/service.ts`
- `tests/contact-delivery.test.mjs`
- `tests/contact-page.test.mjs`
- `tests/conversion-events.test.mjs`
- `tests/initiative-status.test.mjs`
- `tsconfig.json`

`tsconfig.json` includes the isolated dev-server types path added automatically by Next.js. Local logs/helpers in `output/consulting-redesign` are verification artifacts, not release source.

## Final handoff

Final build after the native-anchor correction passed with 253/253 generated pages. The development server is left running at `http://127.0.0.1:3000` using `.next-consulting-preview`. Its output is written to the temporary folder (`dattasable-consulting-dev.log`) to prevent Tailwind/source scanning from creating a log-triggered rebuild loop. The primary project CTA was verified again in this fresh dev server and navigates to `/contact`; the homepage preview is left open.

No redesign changes were committed, staged or pushed. Remote `main` received only the dependency repair `b84257e`.

## Editorial imagery and FAQ refinement

Added deterministic WebP compositions from existing portfolio screenshots, an original vector reporting diagram rasterized with Sharp, and an optimized crop of the existing author portrait. No new generated photographs or fabricated application screens were introduced. Asset dimensions and byte sizes are recorded in `public/images/home/manifest.json`; regenerate with `node scripts/build-homepage-assets.mjs`.

The homepage now includes project previews near the hero, three illustrated service columns with expandable capabilities, less prominent case-study detail, restrained engagement layouts, and a project-brief panel beside the FAQ. The panel provides useful preparation prompts and a tracked contact link. Light theme retains #0059B3; dark theme retains #C9F31D.

TypeScript and scoped ESLint checks passed. Desktop light/dark and 390px mobile imagery were visually reviewed; no broken images or horizontal overflow were found in the mobile DOM check.

Dark-theme follow-up: added charcoal WebP variants for all screenshot compositions and the reporting diagram. `HomeGraphic` selects visible artwork through theme CSS, retaining original application colors. Browser review confirmed matching dark frames and the FAQ preparation panel. All changes remain local and unpushed.
