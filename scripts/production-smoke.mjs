const origin = process.env.SMOKE_ORIGIN || 'https://dattasable.com';
const checks = [
  ['/api/health', body => JSON.parse(body).status === 'UP'],
  ['/ads.txt', body => body.includes('google.com, pub-4242010382827250, DIRECT, f08c47fec0942fa0')],
  ['/', body => body.includes('home-hero-title')],
  ['/contact', body => body.includes('contact-form')],
  ['/blog', body => body.includes('Browse by topic')],
];
let failed = false;
for (const [path, valid] of checks) {
  let error;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(new URL(path, origin), { signal: AbortSignal.timeout(20000), headers: { 'Cache-Control': 'no-cache' } });
      if (!response.ok || !valid(await response.text())) throw new Error('Unexpected response: HTTP ' + response.status);
      error = null;
      break;
    } catch (failure) { error = failure; }
  }
  console.log(`${error ? 'FAIL' : 'PASS'} ${path}${error ? ': ' + error.message : ''}`);
  if (error) failed = true;
}
if (failed) process.exitCode = 1;
