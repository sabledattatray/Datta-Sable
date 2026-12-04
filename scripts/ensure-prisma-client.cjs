const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

// Avoid Windows DLL replacement errors when another dev process uses a current client.
let current = false;
const schemaTokens = source => (source.match(/"(?:\\.|[^"\\])*"|\/\/[^\n]*|\/\*[\s\S]*?\*\/|[\w]+|[^\s]/g) || []).filter(token => !token.startsWith('//') && !token.startsWith('/*')).join('\n');
try {
  const generated = require.resolve('.prisma/client/schema.prisma', { paths: [path.dirname(require.resolve('@prisma/client'))] });
  current = schemaTokens(fs.readFileSync(generated, 'utf8')) === schemaTokens(fs.readFileSync('prisma/schema.prisma', 'utf8'));
  if (current) require('@prisma/client');
} catch { current = false; }
if (current) console.log('Prisma client matches the current schema.');
else {
  const result = spawnSync(process.execPath, [require.resolve('prisma/build/index.js'), 'generate'], { stdio: 'inherit' });
  if (result.error) console.error(result.error.message);
  process.exitCode = result.status ?? 1;
}
