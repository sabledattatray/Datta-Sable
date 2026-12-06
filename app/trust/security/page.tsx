import Link from 'next/link';
import EngineeringPage, { engineeringMetadata } from '@/components/engineering/EngineeringPage';

export const metadata = engineeringMetadata(
  'Security reporting',
  'Responsible vulnerability disclosure, application security boundaries, and private reporting guidelines for dattasable.com.',
  '/trust/security'
);

export default function Security() {
  return (
    <EngineeringPage
      eyebrow="Trust / Security"
      title="Report a security concern."
      description="Help protect the platform and the people using it through clear, private vulnerability reporting and transparent engineering boundaries."
    >
      <section>
        <h2>Private reporting channel</h2>
        <p>
          If you discover a suspected security issue on <strong>dattasable.com</strong>, email{' '}
          <a href="mailto:info@dattasable.com?subject=Security%20report">info@dattasable.com</a> using the subject
          line <code>Security report</code>. Please include:
        </p>
        <ul>
          <li>The affected public URL, route, or API endpoint.</li>
          <li>Expected behavior versus the observed behavior.</li>
          <li>Minimal, non-destructive reproduction steps.</li>
          <li>Optional proof-of-concept notes without sensitive payload data.</li>
        </ul>
        <p>
          Do not include passwords, session tokens, customer records, confidential datasets, or exploit output
          containing personal information. Request a suitable private exchange channel first if larger artifacts are
          needed.
        </p>
      </section>

      <section>
        <h2>Responsible testing boundaries</h2>
        <p>
          We ask researchers and visitors to keep testing strictly non-intrusive and focused on public platform
          integrity:
        </p>
        <ul>
          <li>Do not access, modify, or exfiltrate another user&apos;s account or order records.</li>
          <li>Do not run automated denial-of-service floods, credential stuffing, or brute-force traffic.</li>
          <li>Do not bypass authentication or role-gated administrative checks.</li>
          <li>Do not test linked external platforms under this policy; each external domain has its own scope.</li>
        </ul>
        <p>
          This reporting channel is a good-faith coordination path and is not authorization for intrusive testing or a
          paid bug bounty program.
        </p>
      </section>

      <section>
        <h2>Application security controls</h2>
        <div className="engineering-grid">
          <article>
            <h3>Authentication &amp; Route Gating</h3>
            <p>
              Protected administrative, account, and digital-delivery routes enforce server-side NextAuth session and
              role checks via Prisma-backed user records.
            </p>
          </article>
          <article>
            <h3>Sanitization &amp; Validation</h3>
            <p>
              Public forms, rich-text inputs, and interactive tools apply server-side validation and strict sanitization
              (including strict SVG sandboxing for diagramming tools).
            </p>
          </article>
          <article>
            <h3>Supply-Chain Hygiene</h3>
            <p>
              Every production build enforces dependency floor checks against known advisories alongside automated
              lockfile audits in CI.
            </p>
          </article>
        </div>
      </section>

      <section>
        <h2>Scope &amp; honest limitations</h2>
        <p>
          Security controls require continuous maintenance as dependencies and runtime environments evolve. No
          independent penetration-test certification, SOC 2 attestation, or guaranteed SLA response window is claimed.
        </p>
        <p>
          Review <Link href="/privacy">privacy and data handling</Link>,{' '}
          <Link href="/trust">Trust Center overview</Link>, or{' '}
          <Link href="/trust/accessibility">accessibility commitments</Link>.
        </p>
      </section>
    </EngineeringPage>
  );
}
