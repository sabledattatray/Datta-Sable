import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

// Deterministic editorial compositions. No generated photographs or invented UI.
const destination = 'public/images/home';
await fs.mkdir(destination, { recursive: true });
const svg = (content, width = 1200, height = 760) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${content}</svg>`);
const frame = (label, background = '#eaf0f5') => svg(`
  <rect width="1200" height="760" fill="${background}"/>
  <path d="M48 50h1104M48 710h1104" stroke="#cbd5df"/>
  <text x="48" y="34" font-family="Segoe UI,Arial,sans-serif" font-size="14" letter-spacing="3" fill="#43576c">DATTA SABLE / ${label}</text>
  <text x="48" y="738" font-family="Segoe UI,Arial,sans-serif" font-size="13" fill="#52677a">Actual application screens · Independent design &amp; engineering</text>
  <rect x="77" y="104" width="1046" height="564" rx="8" fill="#d5dfe8"/>
  <rect x="68" y="92" width="1046" height="564" rx="8" fill="#fff" stroke="#bbc9d6"/>
  <circle cx="90" cy="109" r="3" fill="#9bafc0"/><circle cx="102" cy="109" r="3" fill="#9bafc0"/><circle cx="114" cy="109" r="3" fill="#9bafc0"/>
  <text x="590" y="114" text-anchor="middle" font-family="Segoe UI,Arial,sans-serif" font-size="12" fill="#65778a">${label.toLowerCase()}</text>`);

function darkArtwork(buffer) {
  const colors = { '#eaf0f5':'#14171b', '#edf2f7':'#14171b', '#cbd5df':'#30363e', '#c6d2df':'#30363e', '#43576c':'#a1aab6', '#52677a':'#a1aab6', '#d5dfe8':'#090b0e', '#fff':'#20252c', '#bbc9d6':'#3a434e', '#9bafc0':'#737f8c', '#65778a':'#a1aab6', '#172b40':'#f4f4f5', '#0059b3':'#1591EA', '#7892ac':'#707e8e', '#b9c9d8':'#3a434e', '#f7f9fc':'#1b2026', '#d9e9f8':'#354208' };
  let source=buffer.toString().replace(/#[a-fA-F0-9]{3,6}/g, color=>colors[color] || color);
  // Dark ink on the lime validation node.
  source=source.replace('stroke="#20252c" stroke-width="3"','stroke="#14171b" stroke-width="3"').replace('font-weight="600" fill="#20252c">Validate','font-weight="600" fill="#14171b">Validate');
  return Buffer.from(source);
}

async function screen(name, source, label, options = {}) {
  const screenshot = await sharp(source).resize(1044, 524, { fit: 'cover', position: 'top' }).toBuffer();
  const image = await sharp(options.dark ? darkArtwork(frame(label, '#14171b')) : frame(label, options.background)).composite([{ input: screenshot, left: 69, top: 126 }]).webp({ quality: 82, effort: 6 }).toBuffer();
  await fs.writeFile(path.join(destination, `${name}.webp`), image);
  await sharp(image).resize(640).webp({ quality: 78, effort: 6 }).toFile(path.join(destination, `${name}-640.webp`));
}

await screen('web-applications', 'public/images/portfolio/quickworld-home.webp', 'WEB APPLICATIONS');
await screen('analytics-workspace', 'public/images/portfolio/excel-dashboard.webp', 'BUSINESS ANALYTICS', { background: '#eaf0ed' });
await screen('fabric-workbench', 'public/images/portfolio/fabric-workspace.webp', 'FABRIC MASTER', { background: '#edf0e8' });

await screen('web-applications-dark', 'public/images/portfolio/quickworld-home.webp', 'WEB APPLICATIONS', { dark: true });
await screen('analytics-workspace-dark', 'public/images/portfolio/excel-dashboard.webp', 'BUSINESS ANALYTICS', { dark: true });
await screen('fabric-workbench-dark', 'public/images/portfolio/fabric-workspace.webp', 'FABRIC MASTER', { dark: true });

const workflow = svg(`
  <rect width="1200" height="760" fill="#edf2f7"/>
  <path d="M48 50h1104M48 710h1104" stroke="#c6d2df"/>
  <text x="48" y="34" font-family="Segoe UI,Arial,sans-serif" font-size="14" letter-spacing="3" fill="#43576c">DATTA SABLE / CONNECTED WORKFLOWS</text>
  <text x="70" y="147" font-family="Segoe UI,Arial,sans-serif" font-size="38" font-weight="600" fill="#172b40">From scattered files</text>
  <text x="70" y="195" font-family="Segoe UI,Arial,sans-serif" font-size="38" font-weight="600" fill="#0059b3">to a reliable reporting system.</text>
  <path d="M260 352h142m196 0h142M500 410v110h240" stroke="#7892ac" stroke-width="3" fill="none"/>
  <path d="m390 344 12 8-12 8m338-16 12 8-12 8m-12 160 12 8-12 8" stroke="#0059b3" stroke-width="3" fill="none"/>
  <g font-family="Segoe UI,Arial,sans-serif">
    <rect x="70" y="285" width="190" height="135" rx="10" fill="#fff" stroke="#b9c9d8"/>
    <path d="M93 307h20l8 8v27H93zM113 307v9h8m-22 8h15m-15 7h15" fill="none" stroke="#0059b3" stroke-width="2"/>
    <text x="93" y="375" font-size="19" font-weight="600" fill="#172b40">Source files</text><text x="93" y="399" font-size="13" fill="#52677a">CSV · Excel · APIs</text>
    <rect x="402" y="285" width="196" height="135" rx="10" fill="#0059b3"/>
    <path d="m427 325 8 8 17-20m-24 26h44" fill="none" stroke="#fff" stroke-width="3"/>
    <text x="426" y="375" font-size="19" font-weight="600" fill="#fff">Validate &amp; model</text><text x="426" y="399" font-size="13" fill="#d9e9f8">Shared business rules</text>
    <rect x="740" y="285" width="385" height="135" rx="10" fill="#fff" stroke="#b9c9d8"/>
    <path d="M769 337v-26m13 26v-17m13 17v-36" stroke="#0059b3" stroke-width="5"/>
    <text x="768" y="375" font-size="19" font-weight="600" fill="#172b40">Clear reporting</text><text x="768" y="399" font-size="13" fill="#52677a">Consistent metrics · Repeatable refresh</text>
    <rect x="740" y="476" width="385" height="88" rx="10" fill="#f7f9fc" stroke="#b9c9d8"/>
    <circle cx="776" cy="520" r="13" fill="none" stroke="#7892ac" stroke-width="2"/><path d="m770 520 4 4 8-9" stroke="#0059b3" stroke-width="2" fill="none"/>
    <text x="804" y="516" font-size="17" font-weight="600" fill="#172b40">Exceptions stay visible</text><text x="804" y="539" font-size="13" fill="#52677a">Human review where it matters</text>
    <text x="70" y="648" font-size="15" fill="#52677a">An illustrative architecture, tailored to your data and operations.</text>
    <text x="48" y="738" font-size="13" fill="#52677a">Architecture illustration · Not a client performance claim</text>
  </g>`);
await sharp(workflow).webp({ quality: 88, effort: 6 }).toFile(path.join(destination, 'reporting-workflow.webp'));
await sharp(workflow).resize(640).webp({ quality: 82, effort: 6 }).toFile(path.join(destination, 'reporting-workflow-640.webp'));
await sharp(darkArtwork(workflow)).webp({ quality: 88, effort: 6 }).toFile(path.join(destination, 'reporting-workflow-dark.webp'));
await sharp(darkArtwork(workflow)).resize(640).webp({ quality: 82, effort: 6 }).toFile(path.join(destination, 'reporting-workflow-dark-640.webp'));
await sharp('public/images/author.webp').resize(480, 560, { fit: 'cover', position: 'top' }).webp({ quality: 80, effort: 6 }).toFile(path.join(destination, 'datta-sable.webp'));

const manifest = [];
for (const file of await fs.readdir(destination)) {
  if (!file.endsWith('.webp')) continue;
  const asset = path.join(destination, file);
  const metadata = await sharp(asset).metadata();
  manifest.push({ file: `/${asset.replaceAll('\\', '/').replace(/^public\//, '')}`, width: metadata.width, height: metadata.height, bytes: (await fs.stat(asset)).size });
}
await fs.writeFile(path.join(destination, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log(JSON.stringify(manifest, null, 2));
