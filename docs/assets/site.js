const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const fa = document.documentElement.lang === 'fa';
const t = (persian, english) => (fa ? persian : english);
const motion = matchMedia('(prefers-reduced-motion: reduce)');

function navigation() {
  const menu = $('#menu');
  const opener = $('.menu-button');
  function toggle(open) {
    menu.classList.toggle('open', open);
    opener.setAttribute('aria-expanded', String(open));
  }
  opener.addEventListener('click', (e) => {
    toggle(!menu.classList.contains('open'));
    if (!e.detail && menu.classList.contains('open')) menu.querySelector('a').focus();
  });
  document.addEventListener('click', (e) => {
    if (!opener.contains(e.target)) toggle(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      toggle(false);
      opener.focus();
    }
  });
  document.addEventListener('focusin', (e) => {
    if (!menu.contains(e.target) && !opener.contains(e.target)) toggle(false);
  });
  const links = $$('#menu a');
  function updateLinks() {
    for (const link of links) {
      if (link.hash === location.hash) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    const target = document.getElementById(location.hash.slice(1));
    if (target?.matches('details[name="faq"]')) target.open = true;
    if (target?.matches('.platform')) target.querySelector('details').open = true;
    for (const link of $$('.language')) link.hash = location.hash;
  }
  updateLinks();
  window.addEventListener('hashchange', updateLinks);
}

function setupDownload() {
  const ua = navigator.userAgent;
  let os;
  if (/Android/i.test(ua)) os = 'android';
  else if (/Windows NT/i.test(ua) && /(Win64|WOW64|x64)/i.test(ua)) os = 'windows';
  else if (/Linux x86_64/i.test(ua)) os = 'linux';
  for (const anchor of $$('.get')) {
    anchor.addEventListener('click', () => {
      anchor.closest('.platform').querySelector('details').open = true;
    });
  }
  if (!os) return;
  const link = $('.get[data-os="' + os + '"]');
  const quick = $('#quick-download');
  quick.querySelector('span').textContent = link.dataset.label;
  quick.href = os === 'android' && /x86_64/i.test(ua) ? $('[data-variant=x86]').href : link.href;
  quick.title = decodeURIComponent(quick.href.split('/').pop());
  quick.addEventListener('click', () => {
    $('#' + os + ' details').open = true;
    $('#' + os).scrollIntoView({ block: 'start' });
  });
}

function guide() {
  const steps = $$('[data-step]');
  function select(i) {
    steps.forEach((button, index) => {
      button.setAttribute('aria-expanded', String(i === index));
      document.getElementById(button.getAttribute('aria-controls')).hidden = i !== index;
    });
    $$('.guide-device').forEach((group) => {
      group.querySelectorAll('.mock-screen').forEach((screen, index) => (screen.hidden = i !== index));
    });
    $('.demo').dataset.screen = i;
  }
  steps.forEach((step, i) =>
    step.addEventListener('click', () => {
      select(i);
      if (matchMedia('(max-width:760px)').matches && step.getBoundingClientRect().top < 70) {
        step.scrollIntoView({ block: 'start' });
      }
    }),
  );
  const modes = $$('.device-switch button');
  function showDevice(mode) {
    modes.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.device === mode)));
    $$('.guide-device').forEach((group) => (group.hidden = group.dataset.model !== mode));
    $('.demo').dataset.device = mode;
  }
  modes.forEach((btn) => btn.addEventListener('click', () => showDevice(btn.dataset.device)));
  if (/Windows NT|Linux x86_64/i.test(navigator.userAgent) && !/Android/i.test(navigator.userAgent))
    showDevice('desktop');
  select(0);
}

// Project the Android client's land points onto the phone preview, only while in view.
const canvas = $('.world');
const ctx = canvas.getContext('2d');
let land,
  angle = 0.3,
  visible = false,
  frame,
  last;
function drawGlobe() {
  cancelAnimationFrame(frame);
  if (!land || !visible || !ctx) return;

  const tilt = 0.6;
  const pitch = Math.sin(tilt),
    cosPitch = Math.cos(tilt);
  ctx.clearRect(0, 0, 950, 950);
  ctx.fillStyle = '#369d80';
  ctx.beginPath();
  for (const [lat, clat, lon] of land) {
    const a = lon - angle;
    const depth = clat * Math.cos(a);
    if (depth * cosPitch + lat * pitch < 0) continue;
    const x = 475 + 452 * clat * Math.sin(a),
      y = 475 - 452 * (lat * cosPitch - depth * pitch);
    ctx.moveTo(x + 2.1, y);
    ctx.arc(x, y, 2.1, 0, Math.PI * 2);
  }
  ctx.fill();
  if (motion.matches) return;
  function tick(now) {
    if (now - last < 48) {
      frame = requestAnimationFrame(tick);
      return;
    }
    angle += 0.0016;
    last = now;
    drawGlobe();
  }
  frame = requestAnimationFrame(tick);
}
function preview() {
  motion.addEventListener('change', () => drawGlobe());
  const observer = new IntersectionObserver(async (entries) => {
    visible = entries[0].isIntersecting;
    if (visible && !land) {
      try {
        const coords = await fetch(canvas.dataset.land).then((r) => r.json());
        land = [];
        for (let i = 0; i < coords.length; i += 2) {
          const a = (coords[i] * Math.PI) / 180;
          land.push([Math.sin(a), Math.cos(a), (coords[i + 1] * Math.PI) / 180]);
        }
      } catch {
        canvas.hidden = true;
        return;
      }
    }
    drawGlobe();
  });
  observer.observe(canvas);
}

function explorer() {
  const buttons = $$('[data-filter]');
  const input = $('.filters input');
  const items = $$('.protocol-list a');
  const status = $('#matches');
  let selected = 'all';
  const normalize = (value) =>
    value
      .toLowerCase()
      .replaceAll('ي', 'ی')
      .replaceAll('ك', 'ک')
      .replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
      .replace(/[\s\-._/()\u200c]/g, '');
  function update() {
    const query = normalize(input.value);
    let count = 0;
    for (const item of items) {
      const platform = selected === 'all' || item.dataset.platform.split(' ').includes(selected);
      item.hidden = !(platform && normalize(item.dataset.term).includes(query));
      if (!item.hidden) count++;
    }
    const num = count.toLocaleString(fa ? 'fa' : 'en');
    status.textContent = !count
      ? t(
          'موردی پیدا نشد. فیلتر یا عبارت جست‌وجو رو تغییر بده.',
          'No results. Try another filter or search term.',
        )
      : selected === 'all' && !query
        ? ''
        : t(num + ' نتیجه', count + ' result' + (count === 1 ? '' : 's'));
    $('.protocol-list').classList.toggle('schema-mode', selected === 'usub');
  }
  for (const button of buttons) {
    button.addEventListener('click', () => {
      selected = button.dataset.filter;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(button === b)));
      update();
    });
  }
  input.addEventListener('input', update);
  update();
}

function samples() {
  const buttons = $$('[data-example]');
  const copy = $('#copy');
  const status = $('#copy-status');
  let selected;
  function choose(button) {
    selected = document.getElementById(button.dataset.example);
    buttons.forEach((b) => {
      b.setAttribute('aria-pressed', String(b === button));
      document.getElementById(b.dataset.example).hidden = b !== button;
    });
    status.textContent = '';
  }
  buttons.forEach((b) => b.addEventListener('click', () => choose(b)));
  choose(buttons[0]);
  const code = $('#json code');
  const parts = code.textContent.split(/("[A-Za-z]+"(?=:))/);
  code.replaceChildren(
    ...parts.map((s, i) => {
      if (i % 2 === 0) return s;
      const node = document.createElement('span');
      node.className = 'field';
      node.textContent = s;
      return node;
    }),
  );
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(selected.textContent);
      status.textContent = t('کپی شد.', 'Copied.');
    } catch {
      const range = document.createRange();
      range.selectNodeContents(selected);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      status.textContent = t(
        'متن انتخاب شد. از گزینهٔ کپی دستگاهت استفاده کن.',
        'Text selected. Use your device’s Copy command.',
      );
    }
  });
}

navigation();
setupDownload();
guide();
explorer();
samples();
document.documentElement.classList.remove('no-js');
if ('IntersectionObserver' in window) {
  preview();
  const appear = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('in-view');
        appear.unobserve(entry.target);
      }
    },
    { threshold: 0.45 },
  );
  for (const item of $$('.features article,.device')) appear.observe(item);
}
