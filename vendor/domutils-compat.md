# domutils compatibility archive

Owner explicitly approved this compatibility patch on 29 December 2026 after automatic approval review rejected an unapproved custom dependency. See audit report 33.

Upstream: official npm `domutils@4.1.2`, BSD-2-Clause; the archive retains its license. Upstream tarball SHA-256: `dd94ffcc4ca6c168f7003293a2728f23a6ad1bd449e3abf32a4bd2f47ceece0b`.

The only source changes append this line (with a compatibility comment) to `dist/index.js` and `dist/index.d.ts`:

```js
export { isTag, isCDATA, isText, isComment, isDocument, hasChildren } from 'domhandler';
```

These deprecated exports existed in domutils 3 and are still used by cheerio-select 2.1.0. No security fixes, parsing or traversal implementations are altered. The predicate implementations come directly from upstream domhandler.

Reproduction: `npm pack domutils@4.1.2 --ignore-scripts`, extract its package directory, append the above exports to both files, and run `npm pack ./package --ignore-scripts`. Rename the resulting archive to `domutils-4.1.2-compat.tgz`. npm's root dependency/reference override and pnpm's override use this same archive. Packaging timestamps may change byte hashes; compare extracted contents when reproducing.

Approved archive SHA-256: `0955c445c9c1f61fa5dd9d8f9ee882a1d3eb6fbbee5c96144e4c1580e340697a`. The dependency-floor script checks this hash and pnpm's recorded SHA-512 integrity; tests check predicate identity and selection behavior. Replace this bridge with a compatible upstream release when available.
