import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const outputDir = resolve('public/images/home');

function dashboard({ dark }) {
  const c = dark
    ? { page: '#070707', frame: '#131313', panel: '#191919', panelAlt: '#131313', border: '#2b2b2b', text: '#ffffff', muted: '#b1b1b1', faint: '#858585', accent: '#1591EA', accentText: '#1591EA', accentChart: '#1591EA', accentSoft: '#292e17', grid: '#333333', green: '#a8c84d' }
    : { page: '#eaf0f5', frame: '#ffffff', panel: '#ffffff', panelAlt: '#f7f9fb', border: '#dce4eb', text: '#172b3d', muted: '#647789', faint: '#8b9baa', accent: '#0a66c2', accentText: '#0a66c2', accentChart: '#0a66c2', accentSoft: '#e8f1fa', grid: '#e8edf2', green: '#24845a' };

  const text = (x, y, value, size, color = c.text, weight = 400, extra = '') => `<text x="${x}" y="${y}" fill="${color}" font-family="Arial, Helvetica, sans-serif" font-size="${size}" font-weight="${weight}" ${extra}>${value}</text>`;
  const rect = (x, y, w, h, fill, rx = 14, stroke = 'none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}"/>`;
  const line = (x1, y1, x2, y2, color, width = 2, dash = '') => `<path d="M${x1} ${y1}H${x2}" stroke="${color}" stroke-width="${width}" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
  const kpis = [
    ['Net revenue', '$248.6k', '+12.8%', 'M0 25 C18 20 28 24 42 12 S66 18 84 4'],
    ['Orders', '3,842', '+8.4%', 'M0 23 C16 28 28 10 42 16 S66 7 84 3'],
    ['Average order value', '$64.70', '+4.1%', 'M0 21 C16 14 26 20 40 10 S65 16 84 4'],
    ['Returning customers', '38.2%', '+2.6%', 'M0 24 C18 18 28 22 40 13 S66 12 84 3'],
  ];
  const kpiMarkup = kpis.map((k, i) => {
    const x = 354 + i * 492;
    return `${rect(x, 326, 462, 204, c.panel, 16, c.border)}${text(x + 26, 365, k[0], 24, c.muted, 500)}${text(x + 26, 428, k[1], 48, c.text, 700)}${rect(x + 26, 452, 94, 38, c.accentSoft, 19)}${text(x + 38, 478, k[2], 18, c.accentText, 700)}<path d="${k[3]}" transform="translate(${x + 340} 390)" fill="none" stroke="${c.accentChart}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  }).join('');

  const chartX = 386;
  const chartY = 658;
  const chartW = 1222;
  const chartH = 258;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
  const values = [220, 190, 220, 160, 175, 112, 122];
  const points = values.map((y, i) => `${chartX + i * (chartW / 6)},${chartY + y}`).join(' ');
  const previousValues = [238, 250, 224, 235, 213, 194, 211];
  const previousPoints = previousValues.map((y, i) => `${chartX + i * (chartW / 6)},${chartY + y}`).join(' ');
  const chartGrid = [0, 1, 2, 3].map(i => line(chartX, chartY + i * 86, chartX + chartW, chartY + i * 86, c.grid, 1)).join('');
  const chartLabels = months.map((m, i) => text(chartX + i * (chartW / 6) - 12, chartY + chartH + 34, m, 19, c.faint, 400)).join('');
  const dots = values.map((y, i) => `<circle cx="${chartX + i * (chartW / 6)}" cy="${chartY + y}" r="6" fill="${c.panel}" stroke="${c.accentChart}" stroke-width="3"/>`).join('');

  const tableRows = [
    ['#10482', 'Northwind Supply', 'Web', '$8,420', 'Complete'],
    ['#10479', 'Studio Fieldwork', 'Partner', '$6,180', 'Complete'],
    ['#10465', 'Cedar &amp; Co.', 'Web', '$4,960', 'Processing'],
  ].map((r, i) => {
    const y = 1260 + i * 54;
    const statusColor = i < 2 ? c.green : c.accentText;
    return `${line(354, y - 31, 2260, y - 31, c.grid, 1)}${text(374, y, r[0], 20, c.muted, 500)}${text(570, y, r[1], 20, c.text, 500)}${text(1110, y, r[2], 20, c.muted, 400)}${text(1474, y, r[3], 20, c.text, 600)}${rect(1882, y - 23, 160, 34, i < 2 ? (dark ? '#1d3c35' : '#e8f4ed') : c.accentSoft, 17)}${text(1900, y, r[4], 17, statusColor, 600)}`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1013" viewBox="0 0 1600 1013">
  <defs><linearGradient id="canvas" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${dark ? '#171717' : '#f5f8fb'}"/><stop offset="1" stop-color="${c.page}"/></linearGradient><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${c.accent}" stop-opacity=".20"/><stop offset="1" stop-color="${c.accent}" stop-opacity="0"/></linearGradient><filter id="shadow" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="18" stdDeviation="26" flood-color="#07111a" flood-opacity="${dark ? '.34' : '.10'}"/></filter></defs>
  <g transform="scale(0.6666667)">
  ${rect(0, 0, 2400, 1520, 'url(#canvas)', 0)}
  <rect x="34" y="32" width="2332" height="1456" rx="24" fill="${c.frame}" stroke="${c.border}" filter="url(#shadow)"/>
  ${rect(34, 32, 2332, 82, dark ? '#101010' : '#fbfcfd', 24)}
  <circle cx="78" cy="73" r="7" fill="${c.faint}"/><circle cx="103" cy="73" r="7" fill="${c.faint}"/><circle cx="128" cy="73" r="7" fill="${c.faint}"/>
  ${text(166, 80, 'DATTA SABLE', 16, c.text, 700, 'letter-spacing="2"')}${text(327, 80, '/', 17, c.faint, 400)}${text(352, 80, 'BUSINESS INTELLIGENCE', 15, c.muted, 500, 'letter-spacing="1.5"')}
  ${rect(1976, 53, 180, 40, c.panelAlt, 9, c.border)}${text(1996, 79, 'Last 30 days', 14, c.muted, 500)}${text(2142, 79, '⌄', 18, c.faint, 500)}
  ${rect(2174, 53, 152, 40, c.accent, 9)}${text(2202, 79, 'Export report', 14, '#ffffff', 600)}
  ${rect(34, 114, 250, 1374, c.panelAlt, 0)}
  ${text(66, 169, 'WORKSPACE', 15, c.faint, 700, 'letter-spacing="2"')}
  ${rect(52, 193, 212, 54, c.accentSoft, 10)}<rect x="71" y="211" width="18" height="18" rx="4" fill="${c.accent}"/>${text(106, 229, 'Overview', 20, c.accentText, 600)}
  ${text(106, 294, 'Revenue', 20, c.muted, 500)}${text(106, 354, 'Orders', 20, c.muted, 500)}${text(106, 414, 'Customers', 20, c.muted, 500)}${text(106, 474, 'Products', 20, c.muted, 500)}
  <circle cx="80" cy="289" r="8" fill="none" stroke="${c.faint}" stroke-width="2"/><path d="M74 292l6-6 5 4 6-8" fill="none" stroke="${c.faint}" stroke-width="2"/>
  <circle cx="80" cy="349" r="8" fill="none" stroke="${c.faint}" stroke-width="2"/><rect x="73" y="344" width="14" height="10" rx="2" fill="none" stroke="${c.faint}" stroke-width="2"/>
  <circle cx="80" cy="409" r="8" fill="none" stroke="${c.faint}" stroke-width="2"/><circle cx="77" cy="407" r="2" fill="${c.faint}"/><circle cx="84" cy="407" r="2" fill="${c.faint}"/><path d="M74 415q6-7 12 0" fill="none" stroke="${c.faint}" stroke-width="2"/>
  <rect x="73" y="466" width="14" height="13" rx="2" fill="none" stroke="${c.faint}" stroke-width="2"/><path d="M74 470h12M74 474h12" stroke="${c.faint}" stroke-width="2"/>
  ${line(56, 1390, 258, 1390, c.border, 1)}${text(66, 1430, 'Executive workspace', 13, c.faint, 400)}
  ${text(354, 174, 'Revenue overview', 40, c.text, 700)}${text(354, 211, 'Performance across channels and customer segments', 20, c.muted, 400)}
  ${rect(2098, 139, 150, 35, c.accentSoft, 17)}<circle cx="2118" cy="156" r="5" fill="${c.accentChart}"/>${text(2132, 161, 'SAMPLE DATA', 15, c.accentText, 700, 'letter-spacing="1"')}
  ${kpiMarkup}
  ${rect(354, 558, 1284, 550, c.panel, 16, c.border)}${text(382, 600, 'Sales performance', 25, c.text, 600)}${text(382, 632, 'Revenue by month', 19, c.muted, 400)}
  <circle cx="1252" cy="592" r="6" fill="${c.accent}"/>${text(1265, 599, 'Current period', 18, c.muted, 400)}<circle cx="1398" cy="592" r="6" fill="${c.faint}"/>${text(1411, 599, 'Previous', 18, c.muted, 400)}
  ${chartGrid}<path d="M${points.replaceAll(' ', ' L')} L${chartX + chartW} ${chartY + chartH} L${chartX} ${chartY + chartH} Z" fill="url(#area)"/><polyline points="${previousPoints}" fill="none" stroke="${c.faint}" stroke-width="2.5" stroke-dasharray="8 8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="${points}" fill="none" stroke="${c.accentChart}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${dots}${chartLabels}
  ${rect(1648, 558, 612, 550, c.panel, 16, c.border)}${text(1680, 600, 'Revenue by channel', 25, c.text, 600)}${text(1680, 633, 'Share of total revenue', 19, c.muted, 400)}
  ${text(1680, 694, 'Direct', 20, c.text, 500)}${text(2206, 694, '48%', 20, c.text, 600, 'text-anchor="end"')}${rect(1680, 712, 516, 12, c.grid, 6)}${rect(1680, 712, 248, 12, c.accent, 6)}
  ${text(1680, 770, 'Retail partners', 20, c.text, 500)}${text(2206, 770, '32%', 20, c.text, 600, 'text-anchor="end"')}${rect(1680, 788, 516, 12, c.grid, 6)}${rect(1680, 788, 165, 12, dark ? '#829544' : '#5b9dd3', 6)}
  ${text(1680, 846, 'Marketplace', 20, c.text, 500)}${text(2206, 846, '20%', 20, c.text, 600, 'text-anchor="end"')}${rect(1680, 864, 516, 12, c.grid, 6)}${rect(1680, 864, 103, 12, c.faint, 6)}
  ${line(1680, 918, 2228, 918, c.grid, 1)}${text(1680, 962, 'Top region', 14, c.muted, 400)}${text(2206, 962, 'North America', 14, c.text, 600, 'text-anchor="end"')}${text(1680, 1008, 'Growth vs. prior period', 14, c.muted, 400)}${text(2206, 1008, '+12.8%', 14, c.green, 600, 'text-anchor="end"')}
  ${rect(354, 1132, 1906, 310, c.panel, 16, c.border)}${text(382, 1176, 'Recent orders', 19, c.text, 600)}${text(382, 1208, 'Latest activity across all sales channels', 14, c.muted, 400)}
  ${text(374, 1240, 'ORDER', 12, c.faint, 700, 'letter-spacing="1"')}${text(570, 1240, 'CUSTOMER', 12, c.faint, 700, 'letter-spacing="1"')}${text(1110, 1240, 'CHANNEL', 12, c.faint, 700, 'letter-spacing="1"')}${text(1474, 1240, 'TOTAL', 12, c.faint, 700, 'letter-spacing="1"')}${text(1882, 1240, 'STATUS', 12, c.faint, 700, 'letter-spacing="1"')}
  ${tableRows}
  ${text(2140, 1464, 'Illustrative interface', 12, c.faint, 400, 'text-anchor="end"')}
  </g></svg>`;
}

await mkdir(outputDir, { recursive: true });
for (const dark of [false, true]) {
  const svg = Buffer.from(dashboard({ dark }));
  const output = resolve(outputDir, dark ? 'hero-architecture-hd-dark.webp' : 'hero-architecture-hd.webp');
  await writeFile(output.replace(/\.webp$/, '.svg'), svg);
  await sharp(svg).webp({ quality: 94, alphaQuality: 100 }).toFile(output);
  console.log(`Generated ${output}`);
}
