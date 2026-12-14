<aside>Reviewed 13 December 2026 against Next.js 15 documentation. The timing model is an illustrative calculation, not a measured deployment benchmark. The header-validation snippet is checked by repository tests; no production edge deployment was executed.</aside>

## Locate the data before moving the compute

Running code near a visitor can reduce one network leg while increasing another. A page that immediately queries a distant database still has to reach that database. Before choosing an edge runtime, draw the complete request path: browser, cache, application, database and any authentication or third-party service. Mark which requests can be answered from cache and which require fresh private data.

Use this deliberately simplified model to make the trade-off explicit. A fictional visitor is 100 milliseconds from a regional application, which is five milliseconds from its database. An edge function is ten milliseconds from the visitor but 120 milliseconds from that same database. Treat the values as whole request-leg estimates for the exercise, not one-way packet measurements. Assume one sequential database operation and ten milliseconds of application work.

The regional estimate is 100 + 5 + 10 = 115 milliseconds. The edge estimate is 10 + 120 + 10 = 140 milliseconds. The nearer application location loses in this example because its database leg is longer. These sums omit connection setup, queueing, payload size, cache effects and browser rendering. They are a decision aid, not a prediction of Time to First Byte or Largest Contentful Paint.

## Separate three kinds of requests

For public, cacheable documents, delivery from a nearby cache may avoid an application/database round trip entirely. Decide which content can be shared safely, how it becomes stale and how an update invalidates it. Do not cache account-specific responses publicly just to obtain an attractive timing result.

For lightweight request processing, a near-user runtime can be useful for URL normalization, supported header inspection or selecting a public variant. Keep the operation narrow and understand the provider's supported APIs. A runtime named “edge” does not imply that every Node.js package or native dependency can execute there.

For database-heavy private workflows, a regional Node.js service near the database can be a simpler starting point. Confirm the driver, connection method, transaction support and provider limits for the actual runtime. A pooler is not automatically reachable from every edge environment: TCP support, HTTP interfaces and deployment topology still matter. Estimate concurrent connections instead of assuming a fixed number of locations always exhausts the database.

## Avoid an obsolete NextRequest example

Next.js 15 removed the geo and ip properties from NextRequest. Do not copy an older middleware example that reads request.geo.country and assume it works in this repository's version. If a hosting provider supplies a country header, read it using the documented header API and validate its shape. The provider and trust boundary are deployment-specific.

```typescript
function countryCode(value: string | null): string | null {
  return value && /^[A-Z]{2}$/.test(value) ? value : null;
}

// Illustrative adapter: the actual header depends on your host.
const country = countryCode(request.headers.get('x-provider-country'));
```

The adapter intentionally returns null when no valid value is available. Do not invent a visitor country by defaulting to a real country. A two-letter shape check also does not prove that the header came from a trusted proxy or that it is a recognized country code. Unless the hosting platform strips and replaces client-supplied values, an attacker may provide the header. It must not become an authorization, tax or consent-law decision by itself.

## Design a comparison you can reproduce

Choose one public cached page and one authenticated data path, with a safe test account and non-sensitive fixtures. Record application region, database region, runtime, driver, connection reuse, cache status, response size and concurrency. Compare cold and warm requests separately. Measure equivalent responses and verify that neither variant omits work or exposes private data.

Inspect distributions rather than only the fastest result. A median can hide expensive connection setup or a slow tail. Browser performance also includes transfer, JavaScript, fonts, layout and interactions; a server response improvement is not automatically a Core Web Vitals improvement. Keep server timings and browser measurements in separate tables.

## Choose the smallest useful change

If most requests serve public articles, investigate caching and asset delivery before changing the database architecture. If the expensive work is a distant sequential query, move or reduce that work before adding another runtime boundary. Document the chosen fallback when a dependency is unavailable, and verify error responses as carefully as successful ones.

This guide does not recommend moving dattasable.com's Hostinger deployment or changing DNS. It supplies a way to compare alternatives without promising a universal speedup. Retain the existing operational path until a measured experiment justifies a more complex topology.

## Primary references

- [Next.js 15: NextRequest version history](https://nextjs.org/docs/15/app/api-reference/functions/next-request)
- [Next.js 15: Edge Runtime API](https://nextjs.org/docs/15/app/api-reference/edge)
- [Web.dev: Largest Contentful Paint](https://web.dev/articles/lcp)
