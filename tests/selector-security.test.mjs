import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { load } from 'cheerio';
const root = createRequire(import.meta.url);
const fromCheerio = createRequire(root.resolve('cheerio'));
const fromSelect = createRequire(fromCheerio.resolve('cheerio-select'));
const selectors = fromSelect('css-what');

test('patched DOM utilities retain legacy predicate exports for Cheerio', () => {
  const utilities = fromSelect('domutils');
  const fromUtilities = createRequire(fromSelect.resolve('domutils'));
  const predicates = fromUtilities('domhandler');
  for (const name of ['isTag', 'isCDATA', 'isText', 'isComment', 'isDocument', 'hasChildren']) {
    assert.equal(typeof utilities[name], 'function');
    assert.equal(utilities[name], predicates[name]);
  }
});
test('Cheerio uses the patched selector parser and preserves article audit selection semantics', () => {
  const version = fromSelect('css-what/package.json').version.split('.').map(Number);
  assert.ok(version[0] > 8 || version[0] === 8 && version[1] >= 1);
  const $ = load('<article><h2 id="start">Start</h2><p class="lead">One</p><p><a href="https://example.test">Source</a></p><pre><code>x</code></pre></article>');
  assert.equal($('article > p:not(.lead)').length, 1);
  assert.equal($('p:has(a[href^="https://"])').length, 1);
  assert.equal($('h2, pre code').length, 2);
  assert.equal($('p:nth-of-type(2) a').text(), 'Source');
});
test('selector parser round-trips nested selectors without parser/serializer stack exhaustion', () => {
  const selector = ':is('.repeat(3000) + 'article' + ')'.repeat(3000);
  assert.equal(selectors.stringify(selectors.parse(selector)), selector);
});
