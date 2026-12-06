import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import ts from 'typescript';
import { PGlite } from '@electric-sql/pglite';
function load(file, stubs = {}) {
  const mod = { exports: {} };
  const source = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  vm.runInNewContext(source, { module: mod, exports: mod.exports, URL, console, window: stubs.window, require: id => { if (id in stubs) return stubs[id]; throw Error('Unexpected dependency ' + id); } });
  return mod.exports;
}
const { searchDocuments, isPublicSearchPath } = load('lib/engineering-discovery.ts');
test('public search rejects encoded private routes, traversal and unpublished records', () => {
  for (const route of ['/admin', '/%61dmin', '/%2561dmin/users', '/blog/../account', '/blog/%252e%252e/checkout', '/ebooks/%6cibrary', '//external.test', '/%2f%2fexternal.test', '/%5cexternal.test']) assert.equal(isPublicSearchPath(route), false, route);
  assert.equal(isPublicSearchPath('/research/sql-join-aggregation'), true);
  assert.equal(searchDocuments([{ title: 'Draft', description: 'SQL', href: '/blog/draft', type: 'Article', topic: 'SQL', published: false }], 'SQL').length, 0);
});
test('search relevance supports exact titles, partial terms, case, Unicode and bounded long input', () => {
  const docs = [
    { title: 'SQL', description: 'Aggregation correctness', href: '/knowledge/sql', type: 'Knowledge', topic: 'SQL' },
    { title: 'SQL join investigation', description: 'Order grain', href: '/research/sql', type: 'Research', topic: 'SQL' },
    { title: 'डेटा गुणवत्ता', description: 'Synthetic examples', href: '/knowledge/data-quality', type: 'Knowledge', topic: 'Data quality' },
  ];
  assert.equal(searchDocuments(docs, 'sQl')[0].title, 'SQL');
  assert.equal(searchDocuments(docs, 'ＳＱＬ')[0].title, 'SQL');
  assert.equal(searchDocuments(docs, 'invest')[0].href, '/research/sql');
  assert.equal(searchDocuments(docs, 'डेटा')[0].href, '/knowledge/data-quality');
  assert.equal(searchDocuments(docs, '', 'Research', 'SQL').length, 1);
  assert.equal(searchDocuments(docs, '"<script>alert(1)</script>"').length, 0);
  assert.doesNotThrow(() => searchDocuments(docs, 'x'.repeat(100000)));
});
test('persistent setters compose successive functional updates without a stale closure', () => {
  const states = [], refs = [], callbacks = [];
  let cursor = 0;
  const storage = new Map();
  const react = {
    useState(initial) { const index = cursor++; if (!(index in states)) states[index] = initial; return [states[index], value => { states[index] = value; }]; },
    useRef(initial) { const index = cursor++; return refs[index] ||= { current: initial }; },
    useEffect() { cursor++; },
    useCallback(fn, dependencies) { const index = cursor++; const old = callbacks[index]; if (!old || dependencies.some((v, i) => v !== old.dependencies[i])) callbacks[index] = { fn, dependencies }; return callbacks[index].fn; },
  };
  const { useSurgicalPersistence } = load('lib/hooks/useSurgicalPersistence.ts', { react, window: { localStorage: { getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value) } } });
  cursor = 0; const [, set] = useSurgicalPersistence('counter', 0);
  set(value => value + 1); set(value => value + 1);
  cursor = 0; const [value, nextSet] = useSurgicalPersistence('counter', 0);
  assert.equal(value, 2); assert.equal(set, nextSet); assert.equal(storage.get('surgical_counter'), '2');
});
test('an SQL total at order grain remains correct when different orders share the same amount', async () => {
  const db = new PGlite();
  try {
    await db.exec('CREATE TABLE orders(id int, amount int); CREATE TABLE lines(order_id int); INSERT INTO orders VALUES(1,100),(2,100); INSERT INTO lines VALUES(1),(1),(2);');
    const naive = await db.query('SELECT SUM(o.amount)::int total FROM orders o JOIN lines l ON l.order_id=o.id');
    const distinct = await db.query('SELECT SUM(DISTINCT o.amount)::int total FROM orders o JOIN lines l ON l.order_id=o.id');
    const correct = await db.query('SELECT SUM(o.amount)::int total FROM orders o WHERE EXISTS(SELECT 1 FROM lines l WHERE l.order_id=o.id)');
    assert.equal(naive.rows[0].total, 300); assert.equal(distinct.rows[0].total, 100); assert.equal(correct.rows[0].total, 200);
  } finally { await db.close(); }
});
test('connected staging tools refuse unknown or production databases before writing', () => {
  const result = spawnSync(process.execPath, ['scripts/seed-isolated-staging.cjs'], { env: { ...process.env, PHASE2_STAGING_CONFIRM: 'isolated-synthetic-only', DATABASE_URL: 'postgresql://invalid:invalid@production.example.invalid/production' }, encoding: 'utf8' });
  assert.notEqual(result.status, 0); assert.match(result.stderr, /Only the explicitly named local quality database/);
});

test('standalone packaging excludes private resumes and paid ebook import sources', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'phase2-package-'));
  try {
    for (const folder of ['.next/standalone', '.next/static', 'public/resumes', 'public/assets/ebooks']) fs.mkdirSync(path.join(directory, folder), { recursive: true });
    fs.writeFileSync(path.join(directory, '.next/standalone/server.js'), '// synthetic package fixture');
    fs.writeFileSync(path.join(directory, 'public/resumes/private.pdf'), 'private synthetic fixture');
    fs.writeFileSync(path.join(directory, 'public/assets/ebooks/paid.pdf'), 'private synthetic fixture');
    fs.writeFileSync(path.join(directory, 'public/favicon.svg'), '<svg/>');
    const result = spawnSync(process.execPath, [path.resolve('scripts/package-standalone.mjs')], { cwd: directory, env: { ...process.env, NEXT_BUILD_DIR: '.next' }, encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
    assert.equal(fs.existsSync(path.join(directory, '.next/standalone/public/favicon.svg')), true);
    assert.equal(fs.existsSync(path.join(directory, '.next/standalone/public/resumes')), false);
    assert.equal(fs.existsSync(path.join(directory, '.next/standalone/public/assets/ebooks')), false);
  } finally {
    assert.equal(path.dirname(path.resolve(directory)), path.resolve(os.tmpdir()));
    assert.ok(path.basename(directory).startsWith('phase2-package-'));
    fs.rmSync(directory, { recursive: true, force: true });
  }
});

test('landing page template links resolve by their public slug', () => {
  const { TEMPLATES } = load('data/templates.ts');
  const { LANDING_PAGES } = load('data/landing-pages.ts');
  for (const page of LANDING_PAGES) if (page.associatedTemplate) assert.ok(TEMPLATES.some(template => template.slug === page.associatedTemplate), page.slug);
});
