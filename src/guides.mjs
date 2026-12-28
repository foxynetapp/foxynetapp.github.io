import { github, spec, clients } from './project.mjs';
import { protocols, schema } from './protocols.mjs';

const link = (label, url) => `[${label}](${url})`;
const list = (items) => items.join('\n');
const ordered = (items) => list(items.map((item, i) => `${i + 1}. ${item}`));

// Keep the discovery file small. Download links live in the generated guides and JSON.
export function directory({ origin, sites }) {
  return `# Foxy (فاکسی)

> Foxy is a free, open-source VPN client for Android, Windows and Linux from foxynetapp. It requires a server configuration or subscription. No VPN servers are included.

## Guides

- [راهنمای فارسی فاکسی](${sites.fa}index.md): دانلود، نصب، افزودن کانفیگ، عیب‌یابی و راهنمای پنل
- [Foxy in English](${sites.en}index.md): Downloads, installation, setup, troubleshooting and panel integration
- [Foxy project data](${origin}/foxy.json): Releases, platform requirements, checksums, protocol support and USUB fields

## Source and specifications

- [Android](${github}/android): Android client and releases
- [Desktop](${github}/desktop): Windows and Linux clients and releases
- [foxy-core](${github}/core/blob/main/docs/protocols.md): Shared Rust core and import formats
- [Universal Subscription](${spec}): USUB v1 draft for panel authors. A field in this schema does not imply client support.
`;
}

export function markdown({
  t,
  origin,
  url,
  title,
  intro,
  needsConfig,
  platforms,
  steps,
  features,
  compatibility,
  exceptions,
  core,
  usub,
  integration,
  faq,
}) {
  const section = (id, label) => '## ' + link(label, url + '#' + id);
  const available = t('بله', 'Yes');
  const unavailable = t('خیر', 'No');
  const platformGuide = ({ id, name, req, client, variants, install }) => {
    const { files, release, tag, date } = client;
    return [
      '### ' + link(name, url + '#' + id),
      [req, link(tag, release), date.slice(0, 10), link('SHA256SUMS', files.sums.url)].join(' · '),
      list(variants.map(([key, label, variant]) => `- ${link(variant, files[key].url)} — ${label}`)),
      install,
    ].join('\n\n');
  };
  return (
    [
      '# ' + link(title, url),
      intro,
      needsConfig,
      section('download', t('دانلود و نصب', 'Download and install')),
      ...platforms.map(platformGuide),
      section('guide', t('چطور به فاکسی وصل شم؟', 'How do I connect to Foxy?')),
      ordered(steps.map(([heading, body]) => `**${heading}** ${body}`)),
      section('features', t('امکانات فاکسی', 'Foxy features')),
      ...features.map(([, heading, body]) => `**${heading}** ${body}`),
      section('protocols', t('با چه پروتکل‌هایی می‌تونم وصل شم؟', 'Which protocols can I connect with?')),
      compatibility,
      exceptions,
      list([
        t(
          '| پروتکل | فیلد USUB | اتصال در اندروید | اتصال در ویندوز و لینوکس |',
          '| Protocol | USUB field | Android connection | Windows and Linux connection |',
        ),
        '| --- | --- | --- | --- |',
        ...protocols.map(
          ({ key, line, name, hint, android, desktop }) =>
            `| ${hint ? name + ' (' + hint + ')' : name} | ${link(key, schema + '#L' + line)} | ${android ? available : unavailable} | ${desktop ? available : unavailable} |`,
        ),
      ]),
      clients.map((c) => link(c.name, c.support)).join(' · '),
      '### ' + link('foxy-core', github + '/core/blob/main/docs/protocols.md'),
      core,
      section('developers', t('خروجی پنل برای فاکسی', 'Panel integration for Foxy')),
      '**Universal Subscription (USUB) v1 · ' + t('پیش‌نویس', 'Draft') + '**',
      usub,
      ordered(integration),
      [
        link(t('مشخصات USUB', 'USUB specification'), spec),
        link('Protobuf', schema),
        link(t('نمونهٔ کامل JSON', 'JSON example'), github + '/usub/blob/main/examples/full.json'),
        link('HTTP', spec + '#6-http'),
      ].join(' · '),
      section('faq', t('سؤالات متداول', 'Frequently asked questions')),
      ...faq.map(([id, question, answer]) => '### ' + link(question, url + '#faq-' + id) + '\n\n' + answer),
      [
        link('GitHub', github),
        link(t('راهنمای تصویری', 'Illustrated guide'), url),
        link(t('داده‌های پروژه', 'Project data'), origin + '/foxy.json'),
      ].join(' · '),
    ].join('\n\n') + '\n'
  );
}
