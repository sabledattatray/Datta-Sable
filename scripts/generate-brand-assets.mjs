import fs from 'node:fs/promises';
import sharp from 'sharp';
const a = JSON.parse(await fs.readFile('data/brand-artwork.json','utf8'));
const ns='http://www.w3.org/2000/svg';
const mark=(ink,accent)=>`<svg x="0" y="0" width="50" height="112" viewBox="0 0 50 112" overflow="hidden"><path d="${a.markPath}" fill="${ink}" fill-rule="evenodd"/></svg><svg x="56" y="0" width="56" height="112" viewBox="56 0 56 112" overflow="hidden"><path d="${a.markPath}" fill="${accent}" fill-rule="evenodd"/></svg>`;
const palette={light:['#17212f','#076d67','#475569'],dark:['#e8eef4','#5ed9cb','#a8b4c3']};
await fs.mkdir('public/brand',{recursive:true});
for(const [theme,[ink,accent,caption]] of Object.entries(palette)){
 const svg=`<svg xmlns="${ns}" width="${a.width}" height="${a.height}" viewBox="0 ${a.viewBoxY} ${a.width} ${a.height}" role="img" aria-label="Datta Sable — Data / Design / Engineering"><g transform="translate(0 ${a.markY}) scale(${a.markSize/112})">${mark(ink,accent)}</g><path d="${a.wordmarkPath}" fill="${ink}"/><path d="${a.taglinePath}" fill="${caption}"/><rect x="${a.dotX}" y="${a.dotY}" width="${a.dotSize}" height="${a.dotSize}" fill="${accent}"/></svg>`;
 await fs.writeFile(`public/brand/datta-sable-logo-${theme}.svg`,svg+'\n');
 await sharp(Buffer.from(svg)).resize({width:2400}).png().toFile(`public/brand/datta-sable-logo-${theme}.png`);
 await fs.writeFile(`public/brand/datta-sable-mark-${theme}.svg`,`<svg xmlns="${ns}" viewBox="0 0 112 112">${mark(ink,accent)}</svg>\n`);
}
const favicon=`<svg xmlns="${ns}" viewBox="-4 -4 120 120"><style>svg{--ink:#17212f;--accent:#076d67}@media(prefers-color-scheme:dark){svg{--ink:#e8eef4;--accent:#5ed9cb}}@media(forced-colors:active){svg{--ink:CanvasText;--accent:LinkText}}</style>${mark('var(--ink)','var(--accent)')}</svg>\n`;
await Promise.all(['public/favicon.svg','app/favicon.svg'].map(p=>fs.writeFile(p,favicon)));
function tile(size,markSize){const offset=(size-markSize)/2;return `<svg xmlns="${ns}" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" rx="${size*.2}" fill="#f4f9fa"/><svg x="${offset}" y="${offset}" width="${markSize}" height="${markSize}" viewBox="0 0 112 112">${mark(...palette.light)}</svg></svg>`;}
const frames=await Promise.all([16,32,48].map(size=>sharp(Buffer.from(tile(64,56))).resize(size,size).png().toBuffer()));
const header=Buffer.alloc(6+16*frames.length);header.writeUInt16LE(1,2);header.writeUInt16LE(frames.length,4);let offset=header.length;
for(let i=0;i<frames.length;i++){const pos=6+i*16;header[pos]=[16,32,48][i];header[pos+1]=header[pos];header.writeUInt16LE(1,pos+4);header.writeUInt16LE(32,pos+6);header.writeUInt32LE(frames[i].length,pos+8);header.writeUInt32LE(offset,pos+12);offset+=frames[i].length;}
await fs.writeFile('app/favicon.ico',Buffer.concat([header,...frames]));
await sharp(Buffer.from(tile(180,132))).png().toFile('public/apple-touch-icon.png');
await sharp(Buffer.from(tile(180,132))).webp({quality:100,lossless:true}).toFile('public/apple-touch-icon.webp');
await sharp(Buffer.from(tile(256,208))).webp({quality:100,lossless:true}).toFile('public/logo-icon.webp');
for(const size of [192,512])await sharp(Buffer.from(tile(size,size*.78))).png().toFile(`public/brand/icon-${size}.png`);
await sharp(Buffer.from(tile(512,280))).png().toFile('public/brand/icon-maskable-512.png');
for(const p of ['public/manifest.json','public/site.webmanifest']){const m=JSON.parse(await fs.readFile(p,'utf8'));m.icons=[{src:'/favicon.svg',sizes:'any',type:'image/svg+xml'},{src:'/brand/icon-192.png',sizes:'192x192',type:'image/png',purpose:'any'},{src:'/brand/icon-512.png',sizes:'512x512',type:'image/png',purpose:'any'},{src:'/brand/icon-maskable-512.png',sizes:'512x512',type:'image/png',purpose:'maskable'}];await fs.writeFile(p,JSON.stringify(m,null,2)+'\n');}
console.log('Generated shared SVG masters, 2400px transparent PNGs, adaptive favicon, multi-size ICO and touch/PWA icons.');
