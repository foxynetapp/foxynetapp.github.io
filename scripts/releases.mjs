import { readFile, writeFile } from 'node:fs/promises';

const patterns = {
  android: { arm: /-arm64-v8a\.apk$/, universal: /-universal\.apk$/, x86: /-x86_64\.apk$/ },
  desktop: {
    setup: /^foxy-setup-.*-win-x64\.exe$/,
    portable: /^foxy-portable-.*-win-x64\.zip$/,
    deb: /_amd64\.deb$/,
    rpm: /\.x86_64\.rpm$/,
    appimage: /\.AppImage$/,
  },
};
const catalog = {};
for (const [repo, variants] of Object.entries(patterns)) {
  const endpoint = 'https://api.github.com/repos/foxynetapp/' + repo + '/releases/latest';
  const release = process.argv[2]
    ? JSON.parse(await readFile(process.argv[2] + '/' + repo + '.json', 'utf8'))
    : await fetch(endpoint, { headers: { 'User-Agent': 'foxy-web-release-check' } }).then((r) => {
        if (!r.ok) throw Error(endpoint + ' HTTP ' + r.status);
        return r.json();
      });
  const { tag_name: tag, published_at: date, assets } = release;
  if (!/^v\d+\.\d+\.\d+$/.test(tag) || release.prerelease || release.draft)
    throw Error('Check release ' + tag);
  const files = {};
  for (const [id, pattern] of Object.entries({ ...variants, sums: /^SHA256SUMS$/ })) {
    const matches = assets.filter((asset) => pattern.test(asset.name));
    if (matches.length !== 1) throw Error('Check release assets for ' + id);
    const [{ name, size, browser_download_url: url }] = matches;
    if (
      !/^[\w.\-]+$/.test(name) ||
      url !== 'https://github.com/foxynetapp/' + repo + '/releases/download/' + tag + '/' + name ||
      !(size > 0)
    )
      throw Error('Check ' + name);
    files[id] = { url, size };
  }
  catalog[repo] = { tag, date, files };
}
await writeFile('src/releases.json', JSON.stringify(catalog, null, 2) + '\n');
