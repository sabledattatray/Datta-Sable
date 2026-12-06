import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawn, execFileSync } from 'node:child_process';

const [label, ...command] = process.argv.slice(2);
if (!/^[a-z0-9-]+$/.test(label || '') || !command.length) throw Error('Usage: node scripts/phase2-evidence.mjs label command [args]');
const directory = 'output/mission95-phase2';
fs.mkdirSync(directory, { recursive: true });
const git = (...args) => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
const files = git('ls-files', '--cached', '--others', '--exclude-standard').split('\n').filter(p => /^(app|components|lib|data|content|tests|scripts|prisma|\.github)\//.test(p) && fs.existsSync(p));
const hash = crypto.createHash('sha256');
for (const file of files.sort()) hash.update(file).update(fs.readFileSync(file));
const record = { label, command, cwd: process.cwd(), startedAt: new Date().toISOString(), node: process.version, platform: process.platform, architecture: process.arch, commit: git('rev-parse', 'HEAD'), branch: git('branch', '--show-current'), sourceDigest: hash.digest('hex'), environment: Object.fromEntries(['NEXT_BUILD_DIR', 'NEXT_BUILD_OUTPUT', 'QUALITY_BASE_URL', 'QUALITY_REPORT_DIR', 'QUALITY_BROWSER_CHANNEL'].filter(k => process.env[k]).map(k => [k, process.env[k]])) };
const log = fs.openSync(path.join(directory, label + '.log'), 'w');
// Commands are operator-supplied repository tooling, never request/form input.
let executable = command[0], args = command.slice(1);
if (command[0] === 'node') executable = process.execPath;
if (command[0] === 'npm') {
  const cli = path.join(path.dirname(process.execPath), 'node_modules/npm/bin/npm-cli.js');
  if (!fs.existsSync(cli)) throw Error('Use node with an explicit npm CLI path in this runtime.');
  executable = process.execPath; args = [cli, ...args];
}
const child = spawn(executable, args, { shell: false, stdio: ['ignore', log, log], env: process.env });
child.on('error', error => { record.spawnError = error.message; });
child.on('close', code => {
  fs.closeSync(log);
  record.finishedAt = new Date().toISOString(); record.exitCode = code;
  fs.writeFileSync(path.join(directory, label + '.json'), JSON.stringify(record, null, 2) + '\n');
  console.log(JSON.stringify(record, null, 2)); process.exitCode = code ?? 1;
});
