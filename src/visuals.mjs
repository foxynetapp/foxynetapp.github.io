import { readFileSync } from 'node:fs';

const icons = new Map();
export function icon(id) {
  if (!icons.has(id)) {
    let original = readFileSync('src/icons/' + id + '.svg', 'utf8');
    const outline = original.includes('stroke="currentColor"');
    const content = original
      .replace(/^[\s\S]*?<svg[^>]*>/, '')
      .replace(/<title>.*?<\/title>/, '')
      .replace('</svg>', '')
      .trim();
    icons.set(
      id,
      `<symbol id="i-${id}" viewBox="0 0 24 24" ${outline ? 'fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"' : 'fill="currentColor"'}>${content}</symbol>`,
    );
  }
  return `<svg class="icon i-${id}" aria-hidden="true" focusable="false"><use href="#i-${id}"/></svg>`;
}

export function symbols() {
  return `<svg aria-hidden="true" style="display:none"><defs>${[...icons.values()].join('')}</defs></svg>`;
}

// The published Foxy screenshots are laid out in multi-screen strips. Show the
// original panels with CSS viewports. Coordinates are in source pixels.
const views = {
  phone: ['android-hero', 1280, 100, 592, 1180],
  list: ['desktop-hero', 1906, 207, 598, 1073],
  account: ['android-hero', 1907, 206, 594, 1074],
  android: ['android-add', 1728, 472, 640, 1248],
  desktop: ['desktop-add', 1728, 472, 640, 1248],
  add: ['android-add', 196, 472, 632, 1248],
  desktopAdd: ['desktop-add', 196, 472, 634, 1248],
  review: ['android-add', 964, 472, 632, 1248],
  desktopReview: ['desktop-add', 964, 472, 632, 1248],
};
function panel(base, view, alt, loading = 'lazy') {
  const [img, x, y, w, h] = views[view];
  return `<div class="panel" style="aspect-ratio:${w}/${h}"><img alt="${alt}" src="${base}assets/${img}.webp" loading="${loading}" style="width:${256000 / w}%;left:${(-100 * x) / w}%;top:${(-100 * y) / h}%"></div>`;
}
export function showcase(base, t) {
  return `<div class="showcase" dir="ltr">
    <canvas class="world" width="950" height="950" data-land="${base}assets/land.json" aria-hidden="true"></canvas>
    <div class="servers">${panel(base, 'list', t('لیست سرورها، حجم و پینگ در فاکسی دسکتاپ', 'Desktop server list with quota and latency'), 'eager')}</div>
    <div class="handset">${panel(base, 'phone', t('اتصال به سرور فرانکفورت در فاکسی اندروید', 'Foxy for Android connected to Frankfurt'), 'eager')}<i class="pulse"></i></div>
  </div>`;
}
export function walkthrough(base, t) {
  const labels = [
    t('دکمهٔ افزودن در صفحهٔ اصلی', 'Add on the main screen'),
    t('روش‌های وارد کردن کانفیگ', 'Available import methods'),
    t('پیش‌نمایش اشتراک و تأیید افزودن', 'Subscription preview and confirmation'),
    t('وضعیت سبز اتصال', 'Connected status in green'),
  ];
  return `<div class="tutorial">
    <div class="device-switch js-only" role="group" aria-label="${t('تصاویر برنامه', 'App screenshots')}">
      <button type="button" data-device="android" aria-pressed="true">Android</button>
      <button type="button" data-device="desktop" aria-pressed="false">Windows / Linux</button>
    </div>
    <div class="demo" data-screen="0" data-device="android" dir="ltr">
      ${['android', 'desktop']
        .map(
          (os, i) => `<div class="guide-device" data-model="${os}" ${i ? 'hidden' : ''}>
        ${[os, i ? 'desktopAdd' : 'add', i ? 'desktopReview' : 'review', os].map((view, step) => `<div class="mock-screen" ${step ? 'hidden' : ''}>${panel(base, view, labels[step])}</div>`).join('')}
      </div>`,
        )
        .join('')}
      <i class="target" aria-hidden="true"></i>
    </div>
  </div>`;
}

export function delivery(base, t) {
  return `<div class="delivery" dir="ltr">
    <div class="payload"><strong>USUB</strong><code>limits</code><code>account</code><code>servers</code></div>
    <svg viewBox="0 0 145 240" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 114H36C82 114 55 98 108 98H145 M0 147H45C84 147 63 115 107 115H145 M0 179H48C94 179 78 166 123 166H145"/>
    </svg>
    <div class="subscriber">${panel(base, 'account', t('فهرست سرورها، وضعیت اشتراک و ترافیک باقی‌مانده', 'Subscription expiry, available data and servers'))}</div>
  </div>`;
}
