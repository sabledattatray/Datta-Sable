const fs = require('node:fs');
const floors = { 'js-yaml': { 3: [3,15,3], 4: [4,3,3] }, undici: { 6: [6,29,2], 7: [7,30,4], 8: [8,14,1] }, minimatch: { 7: [11,0,10], 8: [11,0,10], 9: [11,0,10], 10: [11,0,10], 11: [11,0,10] }, next: { 15: [15,5,31] }, dompurify: { 3: [3,5,0] }, 'cross-spawn': { 7: [7,1,1] }, nodemailer: { 10: [10,6,7], 11: [11,4,1] }, 'form-data': { 4: [4,0,7] } };
floors['css-what'] = Object.fromEntries([2,3,4,5,6,7,8].map(major => [major, [8,1,0]]));
floors.semver = { 5: [5,7,3], 6: [6,3,2], 7: [7,8,6] };
floors['sanitize-html'] = { 2: [2,19,0] };
floors.launder = { 1: [1,7,3] };
floors.parse5 = { 7: [8,1,1], 8: [8,1,1] };
floors.domutils = Object.fromEntries([1,2,3,4].map(major => [major, [4,1,0]]));
floors.axios = { 1: [1,22,0] };
floors['es-toolkit'] = { 1: [1,53,1] };
const found = [], failures = [];
const compatibilityArchive = 'vendor/domutils-4.1.2-compat.tgz';
const expectedCompatibilityHash = '0955c445c9c1f61fa5dd9d8f9ee882a1d3eb6fbbee5c96144e4c1580e340697a';
const compatibilityBytes = fs.readFileSync(compatibilityArchive);
if (require('node:crypto').createHash('sha256').update(compatibilityBytes).digest('hex') !== expectedCompatibilityHash) failures.push('The approved domutils compatibility archive changed; review its provenance.');
function check(name, version, source) {
  const parts = version.split('.').map(Number), floor = floors[name]?.[parts[0]];
  if (!floor) return;
  found.push({name,version,source});
  if (parts.some(Number.isNaN) || parts[0] < floor[0] || parts[0] === floor[0] && (parts[1] < floor[1] || parts[1] === floor[1] && parts[2] < floor[2])) failures.push(name + '@' + version + ' in ' + source + ' is below the security floor ' + floor.join('.'));
}
const lock = fs.readFileSync('pnpm-lock.yaml','utf8');
const compatibilityIntegrity = 'sha512-' + require('node:crypto').createHash('sha512').update(compatibilityBytes).digest('base64');
if (!lock.includes('domutils@file:vendor/domutils-4.1.2-compat.tgz:') || !lock.includes(compatibilityIntegrity)) failures.push('The pnpm lockfile must use the approved patched domutils archive.');
for (const match of lock.matchAll(/^  ['"]?(js-yaml|undici|minimatch|next|dompurify|cross-spawn|css-what|nodemailer|form-data|semver|sanitize-html|launder|parse5|domutils|axios|es-toolkit)@(\d+\.\d+\.\d+)/gm)) check(match[1],match[2],'pnpm-lock.yaml');
const npm = JSON.parse(fs.readFileSync('package-lock.json','utf8'));
for (const [entry,value] of Object.entries(npm.packages)) { const match=entry.match(/(?:^|\/)node_modules\/(js-yaml|undici|minimatch|next|dompurify|cross-spawn|css-what|nodemailer|form-data|semver|sanitize-html|launder|parse5|domutils|axios|es-toolkit)$/); if(match) check(match[1],value.version,'package-lock.json'); }
if (!found.some(x=>x.name==='undici'&&x.source==='pnpm-lock.yaml')) failures.push('No production undici entries were inspected in the pnpm lockfile.');
if (failures.length) { console.error(failures.join('\n')); process.exitCode=1; } else console.log('Known vulnerable dependency versions excluded from both lockfiles: ' + [...new Set(found.map(x=>x.name+'@'+x.version))].join(', '));
