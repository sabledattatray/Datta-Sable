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
        <h3>Example of a helpful, safe report</h3>
        <p>
          A concise report allows faster triage than a generic scanner dump. For example, if you notice an unescaped
          query parameter or an overly permissive response header on a knowledge route, note the exact path (such as{' '}
          <code>/knowledge/power-bi</code>), the HTTP method, the specific header or DOM behavior observed, and why it
          diverges from expected sanitization. Avoid attaching full browser HAR exports that may contain your own
          cookies or authorization headers.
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
          <li>Do not social-engineer, phish, or send unsolicited payloads to consulting or fulfillment inboxes.</li>
        </ul>
        <p>
          This reporting channel is a good-faith coordination path and is not authorization for intrusive testing or a
          paid bug bounty program. Reports submitted in good faith that stay within these boundaries are reviewed
          directly by the site maintainer without threat of legal retaliation for honest, non-destructive research.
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
        <h3>Transport encryption &amp; payment isolation</h3>
        <p>
          All traffic to and from <strong>dattasable.com</strong> is served over HTTPS using modern TLS cipher suites,
          with HTTP-only, secure-flagged session cookies for authenticated users. Payment card details, UPI handles, and
          banking credentials never touch application servers or PostgreSQL tables: checkout flows hand off directly to
          Razorpay&apos;s PCI-DSS compliant checkout, and server-side webhook/order handlers verify cryptographic
          signatures before issuing digital entitlements.
        </p>
        <p>
          When a buyer completes an order for a Power BI template or Microsoft Fabric notebook under{' '}
          <Link href="/ebooks">digital products</Link>, the application validates the Razorpay order signature using
          server-side secrets, records only the minimal transaction identifier and product entitlement in Prisma, and
          serves the file through authenticated session checks rather than guessable public bucket URLs.
        </p>
        <h3>Local-first interactive labs</h3>
        <p>
          Interactive engineering tools such as the{' '}
          <Link href="/labs/weighted-kpi">Weighted KPI Aggregation Lab</Link> execute calculations strictly inside the
          client browser using synthetic datasets. Separating client-side educational sandboxes from authenticated API
          routes minimizes server attack surface and eliminates unnecessary user data collection. Similarly, all
          demonstration dashboards in <Link href="/portfolio">the portfolio showcase</Link> run on mock fixtures with no
          connection to live client tenants.
        </p>
        <h3>Consulting &amp; client tenant isolation</h3>
        <p>
          Public web infrastructure on <strong>dattasable.com</strong> is completely separated from client consulting
          environments. During active <Link href="/services">BI architecture</Link> or{' '}
          <Link href="/knowledge/data-engineering">data engineering</Link> engagements, code, semantic models, and
          credentials live exclusively inside the client&apos;s governed Microsoft Entra ID, Microsoft Fabric, Azure, or
          Git repositories under least-privilege role assignments—never on public web servers or shared databases.
        </p>
        <h3>Content sanitization &amp; diagram sandboxing</h3>
        <p>
          Any user-submitted fields in <Link href="/contact">contact inquiries</Link> or{' '}
          <Link href="/project-planner">project scoping forms</Link> undergo server-side schema validation before
          persistence or notification dispatch. Interactive diagramming and rich technical formatting pipelines apply
          strict sanitization—including stripping executable script attributes and foreign object payloads from rendered
          SVGs—so architectural diagrams across <Link href="/knowledge/architecture">the architecture library</Link> and{' '}
          <Link href="/research">research publications</Link> cannot execute arbitrary client-side JavaScript.
        </p>
        <h3>Dependency &amp; build-time verification</h3>
        <p>
          Before production deployments are promoted, automated CI checks validate TypeScript strictness, lockfile
          integrity, and minimum safe package floors for core framework dependencies (such as Next.js, React, and
          authentication libraries). Keeping third-party runtime dependencies lean reduces exposure to transitive
          supply-chain advisories and makes emergency patching straightforward when upstream maintainers publish fixes.
        </p>
      </section>

      <section>
        <h2>Triage workflow &amp; remediation lifecycle</h2>
        <p>
          When a report arrives at <code>info@dattasable.com</code>, it is triaged through a straightforward engineering
          workflow:
        </p>
        <ol>
          <li>
            <strong>Confirmation &amp; reproduction:</strong> The maintainer validates whether the reported behavior affects
            production routes, authentication boundaries, or build dependencies.
          </li>
          <li>
            <strong>Impact assessment:</strong> Issues are prioritized by whether they expose user data, bypass role
            gating, enable script injection, or affect availability.
          </li>
          <li>
            <strong>Fix &amp; regression check:</strong> Patches are verified locally against TypeScript, build checks,
            and route tests before deployment.
          </li>
          <li>
            <strong>Closure note:</strong> Where a valid issue is confirmed and resolved, the reporter receives a brief
            acknowledgment once the fix is live.
          </li>
        </ol>
        <p>
          Because this platform is operated by an independent principal consultant rather than a 24/7 security
          operations center, response times vary with active client delivery schedules. High-severity issues affecting
          authentication, session isolation, or payment verification are prioritized first. If a third-party dependency
          (such as a Next.js, Prisma, or NextAuth package) introduces an upstream advisory, remediation follows upstream
          patch availability and lockfile verification.
        </p>
        <h3>Coordinated disclosure expectations</h3>
        <p>
          We ask reporters to allow reasonable time for investigation and deployment before publishing exploit details
          publicly, especially if an issue involves authenticated routes or third-party integrations. In return, we
          commit to honest communication about what was fixed, what could not be reproduced, and whether a finding falls
          outside the technical boundaries of this site.
        </p>
        <h3>Example: Handling an authentication or webhook edge case</h3>
        <p>
          Suppose a researcher observes an unexpected status code or unvalidated query parameter on an order-lookup or
          session endpoint. Rather than attempting to enumerate other users&apos; order IDs or replay Razorpay webhook
          payloads against production, the reporter should stop at the first non-destructive observation, note the
          request path, and share the exact reproduction steps with <code>info@dattasable.com</code>. Once confirmed, we
          add a regression test, verify role-gating and signature checks, and deploy the patch without exposing
          customer records.
        </p>
        <h3>Incident communication &amp; data exposure</h3>
        <p>
          If a confirmed vulnerability ever results in unauthorized access to stored user emails, inquiry submissions, or
          entitlement records, affected users will be notified directly via their registered email address with clear
          details of what was affected, what credentials or tokens were rotated, and what steps are recommended on the
          user&apos;s side. We do not conceal confirmed security incidents behind vague marketing language.
        </p>
        <h3>Hardening practices for public forms &amp; uploads</h3>
        <p>
          Public inquiry routes (<Link href="/contact">contact</Link> and{' '}
          <Link href="/project-planner">project planner</Link>) are intentionally scoped to plain-text project metadata
          rather than accepting arbitrary file attachments or database connection strings. Keeping sensitive credentials,
          service-principal secrets, and production datasets out of public web forms eliminates an entire class of
          accidental exposure before a consulting engagement even begins. When a client engagement requires exchanging
          architecture artifacts, credentials are shared inside the client&apos;s own governed vault or repository.
        </p>
      </section>

      <section>
        <h2>Scope &amp; honest limitations</h2>
        <p>
          Security controls require continuous maintenance as dependencies and runtime environments evolve. No
          independent penetration-test certification, SOC 2 attestation, ISO 27001 certification, or guaranteed SLA
          response window is claimed.
        </p>
        <h3>In-scope surfaces</h3>
        <ul>
          <li>
            Public knowledge, research, and marketing routes on <code>dattasable.com</code> (including{' '}
            <Link href="/knowledge/microsoft-fabric">Microsoft Fabric</Link>,{' '}
            <Link href="/knowledge/power-bi">Power BI</Link>, and <Link href="/research">research publications</Link>).
          </li>
          <li>
            Authenticated account, purchase-library, and digital-delivery handlers under <code>/account</code> and{' '}
            <code>/api</code>.
          </li>
          <li>
            Public inquiry and scoping forms (<Link href="/contact">contact</Link> and{' '}
            <Link href="/project-planner">project planner</Link>) where input validation and sanitization apply.
          </li>
        </ul>
        <h3>Out-of-scope observations</h3>
        <ul>
          <li>Missing optional HTTP headers that do not demonstrate a concrete, exploitable impact on this stack.</li>
          <li>Rate-limiting observations on low-risk public read endpoints without demonstrable abuse impact.</li>
          <li>Automated vulnerability scanner outputs lacking manual verification or reproduction steps.</li>
          <li>
            Reports requesting payment or bug-bounty compensation; this is strictly a voluntary, private coordination
            channel.
          </li>
          <li>
            Third-party domains, including <code>fabric.dattasable.com</code>, <code>excel.dattasable.com</code>,
            and external documentation or payment provider portals.
          </li>
        </ul>
        <p>
          For related governance details, review{' '}
          <Link href="/privacy">privacy and data handling</Link>,{' '}
          <Link href="/trust">Trust Center overview</Link>,{' '}
          <Link href="/trust/accessibility">accessibility commitments</Link>,{' '}
          <Link href="/terms">Terms of Service</Link>,{' '}
          <Link href="/delivery-policy">digital delivery policy</Link>, and{' '}
          <Link href="/knowledge/standards">engineering standards</Link>.
        </p>
      </section>
    </EngineeringPage>
  );
}
