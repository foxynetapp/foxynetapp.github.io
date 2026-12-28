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
  const md = readFileSync('docs' + path + 'index.md', 'utf8');
  const { faq, intro, needsConfig, platforms, steps, integration } = content((fa, en) =>
    lang === 'fa' ? fa : en,
  );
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
      faq.map(([, question, answer]) => [question, answer]),
    );
    for (const [i, [id, question, answer]] of faq.entries()) {
      assert.ok(html.includes('<summary>' + question));
      assert.ok(html.includes('id="faq-' + id + '"'));
      assert.equal(list[i]['@id'], origin + path + '#faq-' + id);
      assert.ok(md.includes(list[i]['@id']) && md.includes(answer));
    }
  });
  test(lang + ' public text and machine-readable sources agree', () => {
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])[
      '@graph'
    ];
    const ids = new Set(graph.map((node) => node['@id']));
    assert.equal(ids.size, graph.length);
    const webPage = graph.find((n) => n['@type'] === 'WebPage');
    assert.equal(webPage.url, origin + path);
    assert.equal(webPage.inLanguage, lang);
    assert.ok(ids.has(webPage.publisher['@id']) && ids.has(webPage.isPartOf['@id']));
    assert.equal(webPage.mainEntity.length, 2);
    for (const reference of webPage.mainEntity) {
      const app = graph.find((n) => n['@id'] === reference['@id']);
      assert.equal(app['@type'], 'SoftwareApplication');
      const build = release[app.url.split('/').pop()];
      assert.equal('v' + app.softwareVersion, build.tag);
      assert.ok(html.includes('datetime="' + build.date + '"') && md.includes(build.date.slice(0, 10)));
      assert.ok(html.includes('href="' + app.releaseNotes + '"') && md.includes(app.releaseNotes));
      assert.ok(existsSync('docs' + new URL(app.screenshot).pathname));
      assert.deepEqual(
        new Set(app.downloadUrl),
        new Set(
          Object.entries(build.files)
            .filter(([key]) => key !== 'sums')
            .map(([, file]) => file.url),
        ),
      );
    }
    const body = html.slice(html.indexOf('<body'));
    for (const sentence of [
      intro,
      needsConfig,
      ...platforms.map((p) => p.install),
      ...steps.map(([, s]) => s),
      ...integration,
    ])
      assert.ok(body.includes(sentence) && md.includes(sentence), sentence);
    assert.ok(html.includes('rel="alternate" type="text/markdown" href="' + origin + path + 'index.md"'));
    assert.ok(html.includes('rel="describedby" type="text/plain" href="' + origin + '/llms.txt"'));
    assert.ok(html.includes('rel="describedby" type="application/json" href="' + origin + '/foxy.json"'));
    assert.ok(html.includes('name="bingbot" content="ai-grounding:allow"'));
    assert.doesNotMatch(html, /noindex|nosnippet|nocache|noarchive|nofollow|ai-grounding:disallow/i);
    for (const p of protocols) assert.ok(md.includes(schema + '#L' + p.line + ')'));
    for (const { files } of Object.values(release))
      for (const file of Object.values(files)) assert.ok(md.includes(file.url));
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

test('Discovery files are public and point to existing documents', () => {
  assert.equal(robots, `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
  assert.deepEqual(
    [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]),
    [origin + '/', origin + '/en/'],
  );
  const directory = readFileSync('docs/llms.txt', 'utf8');
  assert.match(directory, /^# Foxy .*\n\n> /);
  for (const item of ['/index.md', '/en/index.md', '/foxy.json']) {
    assert.ok(directory.includes('(' + origin + item + ')'));
    assert.ok(existsSync('docs' + item));
  }
});

test('Public catalog maps binaries and connection support to the correct OS', () => {
  const data = JSON.parse(readFileSync('docs/foxy.json', 'utf8'));
  assert.equal(data.includesServers, false);
  assert.equal(data.subscription.status, 'draft');
  assert.equal(data.protocols.length, protocols.length);
  assert.equal(data.platforms.length, 3);
  const expected = { android: 23, windows: 24, linux: 24 };
  for (const { id, downloads, version, checksums } of data.platforms) {
    const build = release[id === 'android' ? 'android' : 'desktop'];
    assert.equal(version, build.tag);
    assert.equal(checksums, build.files.sums.url);
    assert.equal(downloads.filter((x) => x.primary).length, 1);
    for (const { url, bytes } of downloads) {
      assert.match(url, { android: /\.apk$/, windows: /\.(zip|exe)$/, linux: /\.(deb|rpm|AppImage)$/ }[id]);
      assert.ok(Object.values(build.files).some((file) => file.url === url && file.size === bytes));
    }
    assert.equal(data.protocols.filter((p) => p.canConnect[id]).length, expected[id]);
  }
  assert.equal(new Set(data.platforms.flatMap((p) => p.downloads.map((file) => file.url))).size, 8);
  const fields = Object.fromEntries(data.protocols.map((p) => [p.usubField, p]));
  assert.deepEqual(fields.pptp.canConnect, { android: false, windows: true, linux: true });
  assert.ok(!Object.values(fields.tor.canConnect).includes(true));
});
