import { readdir, readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

// Notify only after deployment. A preview build or stale CDN response must never trigger a submission.
const host = 'foxynetapp.github.io';
const origin = 'https://' + host;
const urlList = [origin + '/', origin + '/en/'];
const keys = (await readdir('docs')).filter((name) => /^[a-f0-9]{32}\.txt$/.test(name));
assert.equal(keys.length, 1, 'Expected one public IndexNow verification file');
const key = keys[0].slice(0, -4);
const keyLocation = origin + '/' + keys[0];
const files = [
  [keyLocation, key],
  ...urlList.map((url) => [url, null]),
  ...['index.md', 'en/index.md', 'llms.txt', 'foxy.json', 'robots.txt', 'sitemap.xml'].map((file) => [
    origin + '/' + file,
    null,
  ]),
];
for (const [url, expected] of files) {
  const path = new URL(url).pathname;
  const local =
    expected ?? (await readFile('docs' + path + (path.endsWith('/') ? 'index.html' : ''), 'utf8'));
  const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(20000) });
  assert.ok(response.ok, url + ' returned ' + response.status);
  assert.ok(!/noindex|nosnippet|^none/i.test(response.headers.get('x-robots-tag') || ''), url);
  assert.ok((await response.text()) === local, 'Live file differs from local build at ' + url);
  console.log('Verified', url);
}

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation, urlList }),
  signal: AbortSignal.timeout(20000),
});
if (![200, 202].includes(response.status))
  throw Error('IndexNow HTTP ' + response.status + ' ' + (await response.text()));
console.log(
  'IndexNow HTTP',
  response.status,
  response.status === 202 ? 'Verification pending' : 'URLs received',
);
