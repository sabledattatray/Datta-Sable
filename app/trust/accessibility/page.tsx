import Link from 'next/link';
import EngineeringPage, { engineeringMetadata } from '@/components/engineering/EngineeringPage';

export const metadata = engineeringMetadata(
  'Accessibility statement',
  'WCAG 2.2 AA accessibility goals, supported keyboard and theme features, known limitations, and assistance channels.',
  '/trust/accessibility'
);

export default function Accessibility() {
  return (
    <EngineeringPage
      eyebrow="Trust / Accessibility"
      title="Engineering should be usable."
      description="Our accessibility target is WCAG 2.2 AA across public reading, navigation, and interactive lab experiences, paired with honest disclosure of ongoing manual audits."
    >
      <section>
        <h2>Implemented accessibility foundations</h2>
        <div className="engineering-grid">
          <article>
            <h3>Keyboard &amp; Focus Navigation</h3>
            <p>
              A skip-to-content bypass link, visible high-contrast focus outlines, logical tab order, and Escape-key
              dismissal across mega menus, modals, and mobile navigation drawers.
            </p>
          </article>
          <article>
            <h3>Theme &amp; Motion Preferences</h3>
            <p>
              Full Light and Dark theme switching alongside CSS <code>prefers-reduced-motion</code> rules that disable
              transitions and animations for motion-sensitive users.
            </p>
          </article>
          <article>
            <h3>Semantic Forms &amp; Labs</h3>
            <p>
              Interactive experiments such as the weighted KPI lab use native HTML controls, explicit{' '}
              <code>&lt;label&gt;</code> bindings, tabular numeric alignment, and live status validation messages.
            </p>
          </article>
        </div>
        <h3>Color contrast &amp; typography</h3>
        <p>
          Design tokens across both Light and Dark themes are calibrated to keep body copy, technical code blocks, and
          interactive controls legible without relying on color alone to convey meaning. Status indicators, validation
          errors, and active navigation states pair color shifts with explicit text labels, icons, or borders.
        </p>
        <p>
          Monospace code blocks for DAX, SQL, and Python examples maintain clear foreground-to-background separation and
          allow horizontal scrolling within bounded containers rather than clipping text or breaking page-level layout.
          Numeric readouts in interactive labs use tabular figures (<code>font-variant-numeric: tabular-nums</code>) so
          values do not jitter horizontally when sliders or inputs update in real time.
        </p>
      </section>

      <section>
        <h2>Supported approaches &amp; testing scope</h2>
        <p>
          Public pages use semantic HTML landmarks (<code>header</code>, <code>nav</code>, <code>main</code>,{' '}
          <code>footer</code>), descriptive link labels, and responsive typography that remains readable up to 200%
          browser zoom without horizontal overflow.
        </p>
        <p>
          Automated Playwright and axe-core checks run against representative pages in both Light and Dark modes,
          supplemented by keyboard-only navigation walkthroughs.
        </p>
        <h3>Keyboard &amp; screen-reader verification checklist</h3>
        <p>
          Before major layout or navigation updates ship, interactive flows are checked against practical usability
          criteria:
        </p>
        <ul>
          <li>
            <strong>Skip link &amp; landmarks:</strong> Pressing <code>Tab</code> on initial load exposes the skip-to-content
            link, and landmark regions allow assistive-technology users to jump straight to <code>main</code> content or
            footer links.
          </li>
          <li>
            <strong>Mega menu &amp; drawer focus:</strong> Opening navigation menus or mobile drawers keeps focus
            predictable, and pressing <code>Escape</code> closes the active overlay and returns focus cleanly.
          </li>
          <li>
            <strong>Form error clarity:</strong> On <Link href="/contact">the contact page</Link> and{' '}
            <Link href="/project-planner">project planner</Link>, required fields use explicit labels and clear validation
            feedback rather than placeholder-only hints.
          </li>
          <li>
            <strong>No motion traps:</strong> Enabling <code>prefers-reduced-motion: reduce</code> in the operating
            system suppresses decorative transitions and smooth-scroll animations across the interface.
          </li>
          <li>
            <strong>Reflow at 200%–400% zoom:</strong> Multi-column grids collapse cleanly into single-column stacks on
            narrow viewports and high browser zoom levels so readers never have to scroll horizontally to read prose.
          </li>
          <li>
            <strong>Descriptive link destinations:</strong> Navigation and cross-reference links name their target
            destination (for example, &quot;Privacy Policy&quot; or &quot;Weighted KPI Aggregation Lab&quot;) rather
            than relying on ambiguous &quot;click here&quot; or &quot;read more&quot; labels.
          </li>
        </ul>
        <h3>Practical design decisions for data &amp; BI readers</h3>
        <p>
          Data engineers and BI analysts frequently read technical documentation alongside an active Power BI Desktop,
          SQL Server Management Studio, or VS Code window—often in split-screen mode at 125%–150% display scaling.
          Designing for narrow viewports, clear heading hierarchy, and high-contrast Light/Dark themes directly improves
          everyday usability for both assistive-technology users and practitioners working across dual-pane setups.
        </p>
        <p>
          In interactive analytical views such as <Link href="/portfolio">portfolio case studies</Link> and{' '}
          <Link href="/research/weighted-kpi-aggregation">weighted KPI research</Link>, visual charts are paired with
          plain-language explanations and structured tables so key takeaways remain accessible even if a chart canvas
          is difficult to parse with a screen reader.
        </p>
        <h3>Interactive data &amp; technical content</h3>
        <p>
          Technical articles across <Link href="/knowledge/power-bi">Power BI</Link>,{' '}
          <Link href="/knowledge/dax">DAX</Link>, <Link href="/knowledge/sql">SQL</Link>, and{' '}
          <Link href="/knowledge/microsoft-fabric">Microsoft Fabric</Link> structure headings sequentially (<code>h1</code>{' '}
          through <code>h3</code>) so screen-reader users can jump between architectural sections and code examples.
          Where interactive tooling appears—such as the{' '}
          <Link href="/labs/weighted-kpi">Weighted KPI Aggregation Lab</Link>,{' '}
          <Link href="/research/weighted-kpi-aggregation">weighted KPI research notes</Link>, or{' '}
          <Link href="/project-planner">the project planner</Link>—controls rely on native form inputs rather than
          custom ARIA-only widgets whenever possible.
        </p>
        <h3>Alternative formats for commercial &amp; consulting materials</h3>
        <p>
          If you are evaluating <Link href="/ebooks">digital products</Link>, <Link href="/templates">templates</Link>,
          or <Link href="/services">consulting services</Link> and encounter difficulty navigating a checkout dialog,
          account library view, or PDF study companion, email{' '}
          <a href="mailto:info@dattasable.com?subject=Accessible%20format%20request">info@dattasable.com</a>. We can
          provide structured plain-text documentation, direct accessible downloads, or email-based scoping alternatives
          without requiring you to navigate an inaccessible step.
        </p>
        <h3>Assistive technology &amp; browser compatibility notes</h3>
        <p>
          Layout and interactive components are built with standard HTML5 semantics and modern CSS Grid/Flexbox rather
          than browser-specific hacks, making them compatible with current releases of Chrome, Edge, Firefox, and Safari
          on desktop and mobile devices. Focus indicators use explicit CSS outline offsets so keyboard focus remains
          clearly visible against both light and dark surface tokens without being clipped by overflow containers.
        </p>
        <p>
          Where icon-only buttons or decorative Lucide SVG icons appear (such as arrows or status badges), decorative
          graphics are marked with <code>aria-hidden=&quot;true&quot;</code> while the enclosing control carries an
          accessible text label or <code>aria-label</code>. Breadcrumb trails, policy sidebars, and footer navigation
          groups use distinct <code>aria-label</code> attributes so screen-reader landmark lists remain unambiguous.
        </p>
        <h3>Continuous improvement roadmap</h3>
        <p>
          Accessibility is treated as an ongoing engineering practice rather than a one-time audit badge. Upcoming
          improvements focus on expanding keyboard-accessible data-table alternatives for visual portfolio previews,
          verifying screen-reader announcements on multi-step scoping forms in{' '}
          <Link href="/project-planner">the project planner</Link>, and maintaining zero regressions across Light and
          Dark themes as new <Link href="/knowledge/architecture">architecture guides</Link> and{' '}
          <Link href="/labs/weighted-kpi">interactive labs</Link> are published.
        </p>
        <h3>Practical guidance for Power BI &amp; Excel consumers</h3>
        <p>
          Because many readers visit this site for Business Intelligence engineering patterns, we also encourage
          applying the same accessibility discipline inside your own deliverables: configure logical tab order across
          Power BI report visuals, add concise alt-text summaries to key KPI cards and trend charts, avoid red/green
          only conditional formatting in Excel workbooks, and validate keyboard navigation before publishing executive
          dashboards to an enterprise workspace. Practical standards in{' '}
          <Link href="/knowledge/standards">our engineering standards library</Link> and{' '}
          <Link href="/knowledge/power-bi">Power BI guides</Link> reinforce these habits alongside web-level WCAG 2.2
          AA goals.
        </p>
        <p>
          Whether you are reviewing <Link href="/knowledge/dax">DAX reference patterns</Link>, testing calculations in
          the <Link href="/labs/weighted-kpi">Weighted KPI Aggregation Lab</Link>, or scoping an engagement through{' '}
          <Link href="/contact">the contact page</Link>, accessible structure ensures that technical documentation and
          engineering tools remain usable across keyboards, screen readers, high-contrast displays, and mobile
          viewports alike. If you ever encounter a focus order issue, missing label, or contrast regression after a site
          update, let us know right away so we can resolve it promptly and document the fix.
        </p>
      </section>

      <section>
        <h2>Known limitations</h2>
        <p>
          Transparency means documenting where accessibility coverage is still maturing rather than claiming complete
          conformance across every historical or third-party surface:
        </p>
        <ul>
          <li>
            Automated accessibility checks detect structural and contrast issues reliably, but they do not replace full
            screen-reader testing across NVDA, JAWS, and VoiceOver.
          </li>
          <li>
            Some complex interactive charts and legacy workspace previews may require alternative tabular summaries for
            assistive technologies.
          </li>
          <li>
            External linked applications (such as Fabric Master and Excel Dashboard Studio) maintain their own
            accessibility implementations.
          </li>
          <li>
            Older downloadable templates (such as Power BI <code>.pbix</code> or Excel <code>.xlsm</code> files) depend
            on Microsoft desktop client accessibility features and may require per-visual alt-text customization when
            adapted for your organization&apos;s internal audience.
          </li>
          <li>
            Third-party consent or payment modals (such as Razorpay checkout or Google&apos;s Consent Management Platform)
            are rendered by external providers and follow those providers&apos; own accessibility implementations.
          </li>
        </ul>
      </section>

      <section>
        <h2>Request assistance or report a barrier</h2>
        <p>
          If any part of this website blocks you from reading content, using an interactive tool, or submitting a
          project inquiry, please <Link href="/contact">contact Datta Sable</Link> or email{' '}
          <a href="mailto:info@dattasable.com?subject=Accessibility%20feedback">info@dattasable.com</a>.
        </p>
        <p>
          Include the page URL, the task you were trying to complete, and your browser or assistive technology if
          applicable. We can also provide an accessible plain-text or direct email alternative without requiring
          confidential information.
        </p>
        <h3>How accessibility reports are handled</h3>
        <p>
          Accessibility barrier reports are reviewed directly by the site maintainer alongside functional bug fixes.
          When a keyboard trap, missing label, or contrast issue is confirmed on a public route, it is queued for
          remediation in the next deployment cycle, and you can request an immediate workaround (such as a direct
          document link or plain-text summary) in the meantime.
        </p>
        <h3>Related governance &amp; engineering pages</h3>
        <p>
          You can also review the <Link href="/trust">Trust Center overview</Link>,{' '}
          <Link href="/trust/security">security reporting guidelines</Link>,{' '}
          <Link href="/editorial-policy">editorial standards</Link>, <Link href="/cookies">cookie preferences</Link>,
          and <Link href="/privacy">privacy policy</Link>. For consulting engagements where your team needs WCAG-aware
          Power BI report design and semantic-model clarity, explore{' '}
          <Link href="/services">consulting services</Link> or{' '}
          <Link href="/portfolio">portfolio case studies</Link>.
        </p>
      </section>
    </EngineeringPage>
  );
}
