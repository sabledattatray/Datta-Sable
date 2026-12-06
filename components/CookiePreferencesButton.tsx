'use client';
import { SlidersHorizontal } from 'lucide-react';
import { OPEN_CONSENT_EVENT } from '@/lib/analytics-consent';
export default function CookiePreferencesButton() {
  return <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
    style={{ fontSize: 'var(--text-small)', color: 'var(--muted)' }}><SlidersHorizontal size={14} strokeWidth={1.6} aria-hidden="true" /><span>Cookie preferences</span></button>;
}
