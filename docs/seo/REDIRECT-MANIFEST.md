# Redirect manifest

No new redirects or URL removals. Work remains /portfolio rather than introducing a duplicate /work. Purchasable products retain /products/[slug]; the static /products/engineering route adds the external application directory.

The executable legacy mapping remains next.config.ts async redirects(). Existing tests cover retired article mappings. Validate all production legacy mappings with HTTP requests before release; this increment does not certify the full existing mapping. Search is noindex and excluded from the sitemap.
