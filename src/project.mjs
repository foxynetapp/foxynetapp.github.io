import { readFileSync } from 'node:fs';
import { content } from './content.mjs';
import { protocols, schema } from './protocols.mjs';

export const github = 'https://github.com/foxynetapp';
export const spec = github + '/usub/blob/main/SPEC.md';
export const catalog = JSON.parse(readFileSync('src/releases.json', 'utf8'));

export const clients = Object.entries(catalog).map(([repo, build]) => {
  const count = protocols.filter((p) => p[repo]).length;
  return {
    repo,
    name: repo === 'desktop' ? 'Foxy Desktop' : 'Foxy Android',
    source: github + '/' + repo,
    support: `${github}/${repo}#${count}-protocols`,
    release: `${github}/${repo}/releases/tag/${build.tag}`,
    count,
    ...build,
  };
});

export function documentFor(lang, origin) {
  const t = (fa, en) => (lang === 'fa' ? fa : en);
  const sites = { fa: origin + '/', en: origin + '/en/' };
  const copy = content(t);
  const fmt = (n) => n.toLocaleString(lang);
  const [a, d] = ['android', 'desktop'].map((repo) => fmt(clients.find((c) => c.repo === repo).count));
  return {
    lang,
    origin,
    sites,
    t,
    url: sites[lang],
    ...copy,
    platforms: copy.platforms.map((platform) => ({
      ...platform,
      client: clients.find((c) => c.repo === (platform.id === 'android' ? 'android' : 'desktop')),
    })),
    compatibility: t(
      `فاکسی روی اندروید با ${a} پروتکل و روی ویندوز و لینوکس با ${d} پروتکل وصل می‌شه.`,
      `Foxy connects over ${a} protocols on Android and ${d} on Windows and Linux.`,
    ),
    exceptions: t(
      `روی اندروید می‌تونی کانفیگ PPTP رو وارد کنی و به اشتراک بذاری. اتصال با PPTP فقط روی ویندوز و لینوکس کار می‌کنه. قالب USUB برای ${fmt(protocols.length)} پروتکل فیلد داره. Tor هم توی این قالب تعریف شده، اما فاکسی باهاش وصل نمی‌شه.`,
      `Only Windows and Linux can connect over PPTP. Android can import and share PPTP configs. USUB defines ${fmt(protocols.length)} protocol types, including Tor. Foxy cannot connect over Tor.`,
    ),
  };
}

// The public data file describes the same downloads and capabilities as the two guides.
export function projectData({ sites, platforms }) {
  return {
    name: 'Foxy',
    alternateName: 'فاکسی',
    type: 'VPN client',
    source: github,
    pages: sites,
    includesServers: false,
    freeClient: true,
    platforms: platforms.map(({ id, req, client, variants, primary }) => ({
      id,
      requirements: id === 'linux' ? req + ', glibc 2.39+' : req,
      source: client.source,
      version: client.tag,
      publishedAt: client.date,
      release: client.release,
      checksums: client.files.sums.url,
      downloads: variants.map(([key, label, variant]) => ({
        label,
        variant,
        primary: key === primary,
        url: client.files[key].url,
        bytes: client.files[key].size,
      })),
    })),
    core: github + '/core',
    subscription: {
      name: 'Universal Subscription',
      acronym: 'USUB',
      version: 1,
      status: 'draft',
      specification: spec,
      schema,
    },
    protocols: protocols.map(({ name, hint, key, android, desktop, line }) => ({
      name,
      ...(hint ? { relatedTerms: hint.split(' · ') } : {}),
      usubField: key,
      definition: schema + '#L' + line,
      canConnect: { android, windows: desktop, linux: desktop },
      ...(key === 'pptp' ? { androidNote: 'Import and share only' } : {}),
    })),
  };
}
