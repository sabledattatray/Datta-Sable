import fs from 'node:fs/promises';
import path from 'node:path';
const root = process.cwd();
const build = path.resolve(root, process.env.NEXT_BUILD_DIR || '.next');
if (path.dirname(build) !== root || !path.basename(build).startsWith('.next')) throw Error('Expected an in-repository generated Next.js build.');
const destination = path.join(build, 'standalone');
await fs.access(path.join(destination, 'server.js'));
await fs.mkdir(path.join(destination, '.next'), { recursive: true });
await fs.cp(path.join(build, 'static'), path.join(destination, '.next/static'), { recursive: true });
const privatePublicRoots = ['public/resumes', 'public/assets/ebooks'].map(relative => path.resolve(root, relative));
await fs.cp(path.join(root, 'public'), path.join(destination, 'public'), { recursive: true, filter: source => !privatePublicRoots.some(privateRoot => source === privateRoot || source.startsWith(privateRoot + path.sep)) });
const forbiddenRoots = ['storage/resumes', 'resume-system/source', 'resume-system/output', 'resume-system/previews', 'public/resumes', 'public/assets/ebooks'];
for (const relative of forbiddenRoots) {
  try { await fs.access(path.join(destination, relative)); } catch { continue; }
  throw Error('Private resume directory found in the generated package: ' + relative);
}
for (const entry of await fs.readdir(destination)) {
  if (/^\.env(?:\.|$)|service.account.*\.json$/i.test(entry)) throw Error('Environment/credential file must not be packaged: ' + entry);
}
console.log('Standalone server, static assets and public assets verified. Private resume, paid ebook and environment files excluded.');
