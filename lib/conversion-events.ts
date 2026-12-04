import { hasAnalyticsConsent } from './analytics-consent';

export type BusinessEvent = 'planner_goal_select' | 'project_brief_download' | 'calculator_use' | 'project_cta_click' | 'service_view' | 'portfolio_project_view' | 'pricing_view' | 'inquiry_form_start' | 'inquiry_form_submit' | 'inquiry_form_error' | 'phone_click' | 'whatsapp_click' | 'email_click' | 'initiative_view' | 'initiative_apply' | 'consultation_click';

// Only fixed UI metadata is accepted. Never pass form values or full URLs here.
export function trackBusinessEvent(event: BusinessEvent, location: string, category?: string) {
  if (!hasAnalyticsConsent()) return;
  const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
  analytics.gtag?.('event', event, { cta_location: location, ...(category ? { service_category: category } : {}) });
}
