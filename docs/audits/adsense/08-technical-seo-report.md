# Technical SEO

Production snapshot, 13 December 2026: 353 URLs fetched; 317 returned 200, 29 returned 308 and seven returned 404. The live sitemap supplied 239 entries. No fetched sitemap entry returned non-200 or declared noindex. All successful pages with a canonical used the production origin and matched their requested canonical path. No broken incoming internal links were observed; six raw-HTML heading warnings require the browser distinction described in the IA report.

The 84 observed noindex responses are preserved. Blog metadata and sitemap still use a 550-word heuristic. No broad indexing change is justified by word count alone; all 124 successful `/blog/*` responses in the production crawl were potentially indexable, including the topic hub. No current noindex blog impact from this heuristic was observed. Dynamic templates, authenticated endpoints and arbitrary query/pagination variants remain unverified.

Implemented build correction: `app/layout.tsx` uses Next.js local font loading for the same Syne family/weights. Existing local weights are reused; the missing 500 weight and OFL license were obtained from `@fontsource/syne@5.2.6`. This removes the build-time Google Fonts dependency. Next.js 15.5.29 official font documentation was consulted because the bundled guide directory is absent.

Connected Windows server-output build passed: 282 generated pages, resume packaging guard passed. The final latest-source rebuild also passed at 286.1 seconds after one slow blog prerender retry. This is local verification, not a Linux standalone deployment or live post-change validation.
