const { spawn } = require('node:child_process');
const [command, ...args] = process.argv.slice(2);
if (!command) throw Error('A repository verification command is required.');
let tail = '';
const child = spawn(command === 'node' ? process.execPath : command, args, { shell: false, env: process.env, stdio: ['ignore', 'pipe', 'pipe'] });
for (const [stream, output] of [[child.stdout, process.stdout], [child.stderr, process.stderr]]) stream.on('data', chunk => { output.write(chunk); tail = (tail + chunk.toString()).slice(-6000); });
child.on('error', error => { console.error(error.message); process.exitCode = 1; });
child.on('close', code => {
  if (code) console.log('::error title=Verification command failed::' + tail.slice(-3500).replaceAll('%', '%25').replaceAll('\r', '%0D').replaceAll('\n', '%0A'));
  process.exitCode = code ?? 1;
});
