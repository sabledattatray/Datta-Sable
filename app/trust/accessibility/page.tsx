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
      </section>

      <section>
        <h2>Known limitations</h2>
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
      </section>
    </EngineeringPage>
  );
}
