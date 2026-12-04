import Link from 'next/link';

export default function SearchReadiness() {
  return <section aria-labelledby="search-readiness-heading" style={{ padding: 24, marginBottom: 24, border: '1px solid var(--border)', borderRadius: 12, background: 'var(--surface)', color: 'var(--text)' }}>
    <h2 id="search-readiness-heading" style={{ fontSize: 20, marginBottom: 12 }}>Search & enquiry measurement</h2>
    <p style={{ color: 'var(--muted)', lineHeight: 1.8 }}>Search Console and Bing performance are not connected to this panel. Rankings, impressions, clicks and indexing counts remain unavailable here until verified provider data is supplied. A successful technical audit does not establish search indexing or rankings.</p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, marginBlock: 18 }}><a href="https://search.google.com/search-console?resource_id=sc-domain%3Adattasable.com" target="_blank" rel="noopener noreferrer">Open Search Console ↗</a><a href="https://www.bing.com/webmasters/" target="_blank" rel="noopener noreferrer">Open Bing Webmaster Tools ↗</a><Link href="/project-planner">Review the project planner →</Link></div>
    <p style={{ lineHeight: 1.8 }}>With analytics consent, the site emits fixed events for service/project calls to action, planner choices, brief downloads, calculator use, enquiry starts, delivery errors and successful enquiry delivery. Form contents and full query URLs are excluded from these events.</p>
    <p style={{ color: 'var(--muted)', lineHeight: 1.8 }}>In GA4, mark <code>inquiry_form_submit</code> as a key event and compare completed enquiries with <code>inquiry_form_start</code>. Review planner downloads separately: a download is interest, not a qualified lead. Configuration in the external provider account is required before those reports can be used.</p>
  </section>;
}
