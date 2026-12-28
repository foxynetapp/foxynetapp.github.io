import { readFileSync } from 'node:fs';
import { content } from './content.mjs';
import { protocols, schema } from './protocols.mjs';
import { icon, symbols, showcase, walkthrough, delivery } from './visuals.mjs';

const catalog = JSON.parse(readFileSync('src/releases.json', 'utf8'));
const github = 'https://github.com/foxynetapp';
const spec = github + '/usub/blob/main/SPEC.md';
const demo = readFileSync('src/sample.json', 'utf8').trim();
const headers = `Content-Type: application/vnd.usub.v1+json
Content-Language: en
Vary: Accept, Accept-Language, User-Agent, USUB-Base
Cache-Control: private, no-cache, no-transform
ETag: "example-snapshot-1-en-json"`;
const join = (arr, fn) => arr.map(fn).join('');

export function page(lang, origin) {
  const fa = lang === 'fa';
  const t = (farsi, english) => (fa ? farsi : english);
  const base = t('./', '../');
  const other = t('en', 'fa');
  const sites = { fa: origin + '/', en: origin + '/en/' };
  const url = sites[lang];
  const { platforms, steps, features, faq } = content(t);
  const fmt = (n) => n.toLocaleString(lang);
  const sameVersion = catalog.android.tag === catalog.desktop.tag;
  const title = t(
    'دانلود فاکسی (Foxy) | کلاینت VPN اندروید، ویندوز و لینوکس',
    'Download Foxy | VPN client for Android, Windows and Linux',
  );
  const description = t(
    'دانلود مستقیم فاکسی، کلاینت رایگان و متن‌باز VPN برای اندروید، ویندوز و لینوکس. راهنمای نصب، وارد کردن کانفیگ V2Ray و وایرگارد، لینک ساب و مستندات USUB.',
    'Get the free, open-source Foxy VPN client. Install on Android, Windows or Linux, import VLESS and WireGuard configs, or add USUB support to your panel.',
  );
  const nav = [
    ['download', t('دانلود', 'Download')],
    ['guide', t('راهنمای اتصال', 'Get started')],
    ['features', t('امکانات', 'Features')],
    ['protocols', t('پروتکل‌ها', 'Protocols')],
    ['developers', t('توسعه‌دهندگان', 'Developers')],
    ['faq', t('سؤالات متداول', 'FAQ')],
  ];
  const brand = `<a class="brand" href="#top" aria-label="${t('Foxy، بالای صفحه', 'Foxy home')}" dir="ltr"><img src="${base}assets/foxy.svg" width="40" height="35" alt="">Foxy</a>`;
  const langLink = `<a class="language" hreflang="${other}" lang="${other}" dir="${t('ltr', 'rtl')}" href="${t('./en/', '../')}">${icon('globe')}${t('English', 'فارسی')}</a>`;
  const meta = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        url,
        name: title,
        description,
        inLanguage: lang,
        primaryImageOfPage: origin + '/assets/foxy.png',
      },
      ...Object.entries(catalog).map(([repo, build]) => ({
        '@type': 'SoftwareApplication',
        name: repo === 'desktop' ? 'Foxy Desktop' : 'Foxy Android',
        operatingSystem: repo === 'desktop' ? ['Windows x64', 'Linux x86_64'] : 'Android 8.0+',
        applicationCategory: 'UtilitiesApplication',
        softwareVersion: build.tag.slice(1),
        url: url + '#download',
        inLanguage: ['fa', 'en'],
        isAccessibleForFree: true,
        downloadUrl: Object.entries(build.files)
          .filter(([id]) => id !== 'sums')
          .map(([, file]) => file.url),
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        license: github + '/' + repo + '/blob/main/LICENSE',
      })),
      {
        '@type': 'FAQPage',
        inLanguage: lang,
        mainEntity: faq.map(([name, text]) => ({
          '@type': 'Question',
          name,
          acceptedAnswer: { '@type': 'Answer', text },
        })),
      },
    ],
  };
  function platform({ id, name, req, primary, type, variants, install }) {
    const repo = id === 'android' ? 'android' : 'desktop';
    const { tag, files } = catalog[repo];
    const label = t('دانلود فاکسی برای ' + name, 'Download Foxy for ' + name);
    return `<article id="${id}" class="platform">
      <div class="device">${id === 'linux' ? `<img width="46" height="46" src="${base}assets/linux.svg" alt="">` : icon(id)}
        <div><h3>${name}</h3><p>${req}</p></div>
        <a class="get" data-os="${id}" data-label="${t('دانلود برای ' + name, 'Get Foxy for ' + name)}" href="${files[primary].url}" aria-label="${label} (${type})" title="${label} (${type})">${icon('download')}</a>
      </div>
      <div class="file-info"><bdi dir="ltr">${type} · ${(files[primary].size / 1e6).toFixed(1)} MB</bdi><bdi dir="ltr">${tag}</bdi></div>
      <details name="install-options"><summary>${t('راهنمای نصب و فایل‌های دیگه', 'Install guide and other files')} ${icon('chevron-down')}</summary>
        <div class="instructions">
          ${join(variants, ([key, text, format]) => `<a data-variant="${key}" href="${files[key].url}">${icon('download')}<span>${text}</span><bdi dir="ltr">${format}</bdi></a>`)}
          <p>${install}</p>
          <div><a href="${github}/${repo}/releases/latest">${t('آخرین انتشار', 'Latest release')}</a> · <a href="${files.sums.url}" dir="ltr">SHA256SUMS</a></div>
        </div>
      </details>
    </article>`;
  }
  const intro = `<a class="skip" href="#download">${t('رفتن به دانلود', 'Skip to downloads')}</a>
  <header><div class="wrap mast">
    ${brand}
    <nav id="menu" aria-label="${t('بخش‌های صفحه', 'Sections')}">${join(nav, ([id, label]) => `<a href="#${id}">${label}</a>`)}</nav>
    <div class="tools">
      ${langLink}
      <a class="git" href="${github}" dir="ltr" aria-label="Foxy GitHub">${icon('github')}<span>GitHub</span></a>
      <button class="menu-button js-only" type="button" aria-label="${t('منو', 'Menu')}" aria-expanded="false" aria-controls="menu">${icon('menu')}${icon('x')}</button>
    </div>
  </div></header>
  <main>
  <section class="hero" aria-labelledby="headline">
    <div class="wrap">
      <div class="intro">
        <a class="release" href="#download"><i></i>${sameVersion ? t('نسخهٔ', 'Version') + ' <bdi dir="ltr">' + catalog.android.tag.slice(1) + '</bdi> ' + t('منتشر شد', 'is out') : t('نسخه‌های منتشرشده', 'Available releases')}</a>
        <h1 id="headline">${t('همهٔ کانفیگ‌هات،<br>توی یه برنامه', 'All your VPNs.<br>One app.')}</h1>
        <p>${t('فاکسی یه کلاینت رایگان و متن‌باز VPN برای اندروید، ویندوز و لینوکسه. لینک ساب یا کانفیگت رو اضافه کن و وصل شو.', 'Foxy is a free, open-source VPN client for Android, Windows and Linux. Add your config or subscription link and connect.')}</p>
        <div class="ctas">
          <a class="button primary" id="quick-download" href="#download">${icon('download')}<span>${t('دانلود فاکسی', 'Download Foxy')}</span></a>
          <a class="button outline" href="#guide">${icon('book-open')}${t('راهنمای اتصال', 'Setup guide')}</a>
        </div>
        <ul class="perks">${join([t('بدون تبلیغ', 'No ads'), t('بدون ثبت‌نام', 'No sign-up'), t('بدون ارسال آمار', 'No telemetry')], (item) => `<li>${icon('check')}${item}</li>`)}</ul>
      </div>
    ${showcase(base, t)}
    </div>
  </section>
  <section id="download" class="wrap downloads">
    <h2>${t('دانلود فاکسی', 'Download Foxy')}</h2>
    <div class="platforms">${join(platforms, platform)}</div>
    <p class="note">${t('فاکسی سرور آماده نداره. برای اتصال به کانفیگ یا اشتراک خودت نیاز داری.', 'Foxy doesn’t include servers. You’ll need your own config or subscription to connect.')}</p>
  </section>`;
  const guide = `<section class="guide" id="guide"><div class="wrap split">
    <div>
      <h2>${t('چطور به فاکسی وصل شم؟', 'How do I connect?')}</h2>
      <p class="subtitle">${t('هر مرحله رو بزن تا ببینی توی برنامه کدوم گزینه رو باید انتخاب کنی.', 'Follow the steps to see what to look for in the app.')}</p>
      <ol class="steps">
        ${join(
          steps,
          (
            [label, body],
            i,
          ) => `<li><h3><button type="button" aria-expanded="${i === 0}" aria-controls="step-${i}" data-step="${i}"><span>${fmt(i + 1)}</span>${label}${icon('chevron-down')}</button></h3>
          <p id="step-${i}">${body}${i === 0 ? ` <a href="#download">${t('انتخاب دستگاه', 'Choose device')}</a>` : ''}</p></li>`,
        )}
      </ol>
    </div>
    ${walkthrough(base, t)}
  </div></section>
  <section class="features wrap" id="features">
    <h2>${t('با فاکسی چه کارهایی می‌شه کرد؟', 'What can I do with Foxy?')}</h2>
    <div>${join(features, ([symbol, title, body]) => `<article><div class="feature-icon">${icon(symbol)}</div><div><h3>${title}</h3><p>${body}</p></div></article>`)}</div>
  </section>`;
  const explorer = `<section id="protocols"><div class="wrap">
    <h2>${t('فاکسی چه پروتکل‌هایی رو پشتیبانی می‌کنه؟', 'Which protocols does Foxy support?')}</h2>
    <p class="subtitle">${t('اندروید با ۲۳ پروتکل وصل می‌شه و دسکتاپ با ۲۴ تا. برای دیدن فیلدهای هر پروتکل توی استاندارد اشتراک USUB، روی اسمش بزن.', 'Android connects over 23 protocols and desktop over 24. Select a protocol to see its fields in the USUB subscription schema.')}</p>
    <div class="filters js-only">
      <div role="group" aria-label="${t('فیلتر پروتکل', 'Protocol filter')}">
        ${join(
          [
            ['all', t('همه', 'All')],
            ['android', t('اندروید', 'Android')],
            ['desktop', t('ویندوز و لینوکس', 'Windows & Linux')],
            ['usub', 'USUB'],
          ],
          ([id, label]) =>
            `<button type="button" data-filter="${id}" aria-pressed="${id === 'all'}">${label}</button>`,
        )}
      </div>
      <label>${icon('search')}<input type="search" dir="auto" aria-label="${t('جست‌وجوی پروتکل', 'Find a protocol')}" placeholder="${t('جست‌وجوی پروتکل…', 'Find a protocol…')}"></label>
    </div>
    <div class="protocol-list" dir="ltr">
      ${join(
        protocols,
        (
          p,
        ) => `<a href="${schema}#L${p.line}" data-platform="usub${p.android ? ' android' : ''}${p.desktop ? ' desktop' : ''}" data-key="${p.key}" data-term="${p.name} ${p.hint} ${p.aliases} ${p.key}">
        <bdi>${p.name}</bdi>${p.hint ? `<small>${p.hint}</small>` : ''}${p.key === 'tor' ? `<small>USUB</small>` : ''}${p.key === 'pptp' ? `<small>Desktop</small>` : ''}
      </a>`,
      )}
    </div>
    <p id="matches" role="status"></p>
    <p class="protocol-note">${t('در اندروید می‌تونی کانفیگ PPTP رو وارد و به اشتراک بذاری، ولی نمی‌تونی باهاش وصل بشی. قالب USUB برای ۲۵ پروتکل فیلد داره. Tor هم توی این قالب تعریف شده، اما فاکسی باهاش وصل نمی‌شه.', 'Android can import and share PPTP configs but cannot connect with them. USUB defines 25 protocol types, including Tor, which Foxy does not connect to.')}</p>
    <div class="core"><div>${icon('code-xml')}<bdi dir="ltr">foxy-core</bdi></div>
      <p>${t('هستهٔ مشترک فاکسی با Rust نوشته شده. لینک‌ها، لیست Base64، فایل‌های Xray JSON و SIP008 رو می‌خونه، قوانین مسیریابی رو اعمال می‌کنه و تنظیمات موتورهایی مثل Xray-core و sing-box رو می‌سازه.', 'The shared Rust core reads links, Base64 lists, Xray JSON and SIP008. It applies routing rules and builds configurations for engines including Xray-core and sing-box.')}</p>
      <a href="${github}/core/blob/main/docs/protocols.md">${t('پروتکل‌ها و فرمت‌ها', 'Protocols and formats')}</a>
      <a href="${github}/core/blob/main/docs/architecture.md">${t('معماری هسته', 'Core architecture')}</a>
    </div>
  </div></section>`;
  const provider = `<section id="developers">
    <div class="night"><div class="wrap split"><div>
      <span dir="ltr">USUB v1 · ${t('پیش‌نویس', 'Draft')}</span>
      <h2>${t('پنل داری؟ سرورها و حجم باقی‌مونده رو با یه لینک بفرست.', 'Run a panel? Send one subscription link.')}</h2>
      <p>${t('با قالب باز USUB می‌تونی تنظیمات هر سرور، حجم مصرفی، تاریخ انقضا، DNS و قوانین مسیریابی رو یکجا به کلاینت بدی. خروجی پنل می‌تونه JSON یا Protobuf باشه.', 'USUB is an open subscription format for server settings, data usage, expiry, DNS and routing rules. Serve one JSON or Protobuf response from your panel.')}</p>
      <a href="${spec}" class="button">${icon('book-open')}${t('مستندات USUB', 'USUB specification')}</a>
    </div>${delivery(base, t)}</div></div>
    <div class="wrap integration split">
      <div>
        <h2>${t('خروجی پنل رو چطور تنظیم کنم؟', 'How do I add USUB to my panel?')}</h2>
        <ol>
          <li>${t('برای هر سرور یه شناسهٔ ثابت و یکتا بذار. توی هر آیتم فقط تنظیمات یک پروتکل رو بنویس. شناسهٔ سرور با شناسهٔ کاربر فرق داره.', 'Give each server a stable, unique ID. Set exactly one protocol config per server. Keep the server ID separate from the user ID.')}</li>
          <li>${t('لینک اشتراک رو روی HTTPS بده. اگه کلاینت توی هدر Accept فرمت USUB خواست، یکی از فرمت‌های درخواستی رو با Content-Type مطابق برگردون. برای کلاینت‌های قدیمی همون خروجی قبلی رو نگه دار.', 'Serve the subscription over HTTPS. When Accept requests USUB, return a supported requested format with the matching Content-Type. Keep the existing response for older clients.')}</li>
          <li>${t('لینک رو توی فاکسی اضافه کن. پیش‌نمایش و حجم رو ببین. بعد از تغییر حجم، ساب رو به‌روز کن و چک کن انتخاب سرور حفظ شده باشه.', 'Add the URL in Foxy and check the preview and quota. Update usage in the panel and refresh the subscription. Verify that your selected server stays the same.')}</li>
        </ol>
        <div class="doc-links">
          <a href="${schema}">${t('ساختار داده', 'Schema')}</a>
          <a href="${github}/usub/blob/main/examples/full.json">${t('نمونهٔ کامل', 'Full example')}</a>
          <a href="${spec}#6-http">HTTP</a>
          <a href="${github}/usub/blob/main/DEFAULTS.md">${t('مقادیر پیش‌فرض', 'Field defaults')}</a>
          <a href="${spec}#9-notes-for-panel-authors">${t('راهنمای پنل', 'Panel notes')}</a>
        </div>
      </div>
      <div class="samples">
        <div class="code">
          <div class="code-head">
            <button type="button" data-example="json" aria-pressed="true">JSON</button>
            <button type="button" data-example="http" aria-pressed="false">HTTP</button>
            <button type="button" id="copy" class="js-only">${icon('copy')}<span>${t('کپی', 'Copy')}</span></button>
          </div>
          <pre id="json" dir="ltr" tabindex="0"><code>${demo}</code></pre>
          <pre id="http" dir="ltr" tabindex="0"><code>${headers}</code></pre>
        </div>
        <p role="status" id="copy-status"></p>
        <p>${t('این نمونه برای نمایش ساختار پاسخه. آدرس و شناسهٔ کاربر ساختگی‌ان. برای تست، مقادیر سرور خودت رو جایگزین کن. برای هر تغییر در خروجی هم ETag جدید بده.', 'This example uses a fictional host and user ID. Replace them before testing and change the ETag whenever the response changes.')}</p>
      </div>
    </div>
  </section>`;
  const end = `<section id="faq"><div class="wrap">
    <div>
      <h2>${t('سؤالات متداول', 'Common questions')}</h2>
      <p class="issue-links">${t('هنوز مشکل داری؟ گزارش خطا رو توی مخزن نسخه‌ای که نصب کردی ثبت کن.', 'Still stuck? Report the issue in the repository for your device.')}</p>
      <div class="doc-links"><a href="${github}/android/issues">Android</a><a href="${github}/desktop/issues">Desktop</a></div>
    </div>
    <div class="questions">${join(faq, ([question, answer]) => `<details name="faq"><summary>${question}${icon('plus')}</summary><p>${answer.replace(/\.(conf|ovpn)\b/g, '<bdi dir="ltr">$&</bdi>')}</p></details>`)}</div>
  </div></section>
  </main>
  <footer><div class="wrap">
    <div>${brand}<p>${t('پروژهٔ متن‌باز فاکسی در گیت‌هاب', 'The open-source Foxy project on GitHub')}</p><small dir="ltr"><a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a></small></div>
    <div class="repos" dir="ltr">${join(
      [
        ['android', 'Android'],
        ['desktop', 'Desktop'],
        ['core', 'Core'],
        ['usub', 'USUB'],
      ],
      ([id, label]) => `<a href="${github}/${id}">${label}</a>`,
    )}</div>
    ${langLink}
  </div></footer>`;
  return `<!doctype html>
<html lang="${lang}" dir="${t('rtl', 'ltr')}" class="no-js">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#080d14">
  <link rel="canonical" href="${url}">
  ${join(['fa', 'en', 'x-default'], (locale) => `<link rel="alternate" hreflang="${locale}" href="${sites[locale] || sites.fa}">`)}
  <meta property="og:type" content="website">
  <meta property="og:url" content="${url}">
  <meta property="og:site_name" content="Foxy">
  <meta property="og:locale" content="${t('fa_IR', 'en_US')}">
  <meta property="og:locale:alternate" content="${t('en_US', 'fa_IR')}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${origin}/assets/foxy.png">
  <meta property="og:image:alt" content="${t('نمای اتصال و فهرست سرورها در فاکسی', 'Foxy connection screen and server list')}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${base}assets/foxy.svg" type="image/svg+xml">
  <link rel="preload" href="${base}assets/fonts/${t('vazirmatn', 'geist')}.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${base}assets/site.css">
  <script type="application/ld+json">${JSON.stringify(meta)}</script>
  <script defer src="${base}assets/site.js"></script>
</head>
<body id="top">${symbols()}${intro}${guide}${explorer}${provider}${end}</body>
</html>`;
}
