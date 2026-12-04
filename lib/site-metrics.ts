import { hasAnalyticsConsent } from './analytics-consent';

// Coarse groups keep query strings, article titles and account paths out of telemetry.
export function publicRouteGroup(path: string): string | null {
  const clean = path.split(/[?#]/, 1)[0];
  if (clean === '/') return 'home';
  if (/^\/(tools|blog|portfolio|services|dashboards)(\/|$)/.test(clean)) return clean.split('/')[1];
  return /^\/(contact|about|pricing|project-planner)$/.test(clean) ? clean.slice(1) : null;
}

export function reportWebVital(metric: { name: string; value: number; id: string; rating: string }) {
  if (!hasAnalyticsConsent() || !Number.isFinite(metric.value)) return;
  const route = publicRouteGroup(window.location.pathname);
  if (!route) return;
  const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
  analytics.gtag?.('event', 'web_vital', {
    metric_name: metric.name, metric_value: Math.round(metric.value * (metric.name === 'CLS' ? 1000 : 1)),
    metric_rating: metric.rating, metric_id: metric.id, route_group: route, non_interaction: true,
  });
}
