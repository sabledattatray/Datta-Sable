# Information architecture

The production crawl checked 353 public destinations, including sitemap URLs, source routes and same-origin links. No incoming links to HTTP 4xx destinations were observed in that crawl. This does not cover authenticated navigation, query-only destinations, unvisited pagination or external subdomains.

Primary navigation/footer source provides links to portfolio, products, research, knowledge, blog, services, About, contact and legal/trust resources. Existing architecture and route slugs were preserved. No full redesign or category removal was performed.

The raw HTML crawl reported two portfolio H1s because streamed fallback and resolved content coexist in the response. Local browser verification found exactly one H1 at both viewport sizes; no portfolio heading change was justified. Five other raw-HTML heading warnings are on noindex/client-rendered utility dashboards and remain browser-review tasks, not proven missing content.

Seven source-discovered destinations return 404: three retired design previews, careers, hiring and two collection-career detail paths. None had incoming links in the crawl; preserve proper 404 behavior unless an owner establishes a useful replacement. Do not redirect all missing URLs to the homepage.
