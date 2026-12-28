import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { protocols, schema } from '../src/protocols.mjs';
import { content } from '../src/content.mjs';
const release = JSON.parse(readFileSync('src/releases.json', 'utf8'));
const sitemap = readFileSync('docs/sitemap.xml', 'utf8');
const robots = readFileSync('docs/robots.txt', 'utf8');
const origin = new URL(robots.match(/Sitemap: (\S+)/)[1]).origin;

for (const [lang, dir, path] of [
  ['fa', 'rtl', '/'],
  ['en', 'ltr', '/en/'],
]) {
  const html = readFileSync('docs' + path + 'index.html', 'utf8');
  const { faq } = content((fa, en) => (lang === 'fa' ? fa : en));
  test(lang + ' metadata, locale links and FAQ', () => {
    assert.ok(html.includes(`<html lang="${lang}" dir="${dir}"`));
    assert.equal(html.match(/<h1\b/g).length, 1);
    assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`));
    assert.ok(sitemap.includes(`<loc>${origin}${path}</loc>`));
    for (const [locale, link] of [
      ['fa', '/'],
      ['en', '/en/'],
      ['x-default', '/'],
    ]) {
      const alt = `hreflang="${locale}" href="${origin}${link}"`;
      assert.ok(html.includes(alt) && sitemap.includes(alt));
    }
    const metadata = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    const list = metadata['@graph'].find((node) => node['@type'] === 'FAQPage').mainEntity;
    assert.deepEqual(
      list.map((item) => [item.name, item.acceptedAnswer.text]),
      faq,
    );
    for (const [question] of faq) assert.ok(html.includes('<summary>' + question));
  });
  test(lang + ' all anchors, assets and release downloads', () => {
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length);
    for (const [, href] of html.matchAll(/(?:href|src|data-land)="([^"]+)"/g)) {
      if (href.startsWith('#')) assert.ok(ids.includes(href.slice(1)), href);
      if (href.startsWith('.')) assert.ok(existsSync('docs' + new URL(href, origin + path).pathname), href);
    }
    for (const { files } of Object.values(release))
      for (const file of Object.values(files)) {
        assert.ok(html.includes('href="' + file.url + '"'));
        assert.match(file.url, /^https:\/\/github.com\/foxynetapp\/(android|desktop)\/releases\/download\//);
      }
    assert.equal((html.match(/data-variant=/g) || []).length, 8);
    assert.ok(!html.includes('undefined'));
    assert.ok(existsSync('docs/assets/foxy.png'));
    assert.ok(html.includes('data-model="android"') && html.includes('data-model="desktop"'));
    assert.equal((html.match(/class="mock-screen"/g) || []).length, 8);
  });
  test(lang + ' protocol field links and sample', () => {
    assert.equal(protocols.filter((p) => p.android).length, 23);
    assert.equal(protocols.filter((p) => p.desktop).length, 24);
    assert.equal(new Set(protocols.map((p) => p.key)).size, 25);
    for (const p of protocols) assert.ok(html.includes(schema + '#L' + p.line + '"'));
    const data = JSON.parse(html.match(/id="json"[^>]*><code>([\s\S]*?)<\/code>/)[1]);
    assert.equal(data.format, 'usub');
    assert.equal(data.version, 1);
    for (const server of data.servers.items) assert.equal(protocols.filter((p) => p.key in server).length, 1);
  });
}
