/* Counts visits for pikacai.com/result.
   It sends: which page, how long it was open, how far down, what was clicked, and which website the visitor came from.
   It never sends names, email addresses or anything that follows a person around. No cookies. */

// The address of the Google Script that keeps the numbers (src/site/results.gs). Empty = nothing is sent.
window.PIKA_STORE = '';

(() => {
  const store = window.PIKA_STORE;
  const PAGES = {
    intoxiblock: 'IntoxiBlock',
    jukebox: 'Jukebox',
    reframe: 'Reframe',
    equipgo: 'EquipGo',
    'lord-of-savings': 'Lord of Savings',
    'google-cloud': 'Google Cloud',
    ping: 'P!NG',
    arc: 'ARC',
  };
  // browsers can block this kind of memory, so every use of it may fail
  const memo = (kind) => ({
    get: (k) => {
      try {
        return window[kind].getItem(k);
      } catch (e) {
        return null;
      }
    },
    set: (k, v) => {
      try {
        window[kind].setItem(k, v);
      } catch (e) {}
    },
  });
  const always = memo('localStorage'),
    tab = memo('sessionStorage');

  /* ---------- a short, readable name for whatever was clicked ---------- */
  const file = (url) => new URL(url, location.href).pathname.split('/').pop().replace('.html', '');
  function nameOf(el) {
    const href = el.getAttribute('href') || '';
    const text = (el.getAttribute('aria-label') || el.textContent).replace(/\s+/g, ' ').trim();
    if (href.startsWith('mailto:')) return 'Email me';
    if (href.includes('linkedin.com')) return 'LinkedIn';
    if (href.includes('figma.com')) return 'Prototype in Figma';
    if (el.hasAttribute('data-copy')) return 'Copy email';
    if (el.closest('form')) return 'Enter a password';
    if (href.startsWith('#')) return el.closest('.toc') ? 'Jump to: ' + text : text;
    if (href && !/^https?:/.test(href) && PAGES[file(href)]) return 'Open ' + PAGES[file(href)];
    if (el.matches('.pj')) return 'Open ' + el.querySelector('h3').textContent;
    if (el.matches('.br, .hm')) return 'Pika Cai (home)';
    if (/before: look at it again/.test(text)) return 'Before: ' + text.split(',')[0];
    if (/^Make bigger/.test(text)) return 'Make a picture bigger';
    if (/^Open photo/.test(text)) return 'Open a photo';
    if (/^Photo: /.test(text)) return 'Turn a photo over';
    if (/^Sound /.test(text)) return 'Sound on or off';
    if (/^\d{4}: /.test(text)) return 'Jump to a year';
    return text.slice(0, 40);
  }

  let clicks = [];
  document.addEventListener(
    'click',
    (e) => {
      const el = e.target.closest && e.target.closest('a, button, [role=button], summary, .pj');
      const name = el && nameOf(el);
      if (!name) return;
      clicks.push(name);
      if (window.gtag) window.gtag('event', 'button', { link_text: name });
    },
    true,
  );

  // your own visits don't count: opening /result marks this browser as yours
  if (file(location.href) === 'result') always.set('pika-me', '1');
  if (!store || navigator.webdriver || always.get('pika-me')) return;

  /* ---------- this visit ---------- */
  const place = () => {
    const tag = new URLSearchParams(location.search);
    const own = tag.get('from') || tag.get('utm_source');
    if (own) return own.slice(0, 40);
    if (!document.referrer) return 'Direct link';
    const host = document.referrer.split('/')[2].replace(/^www\./, '');
    if (host === location.host) return 'Direct link';
    const known = {
      linkedin: 'LinkedIn',
      'lnkd.in': 'LinkedIn',
      google: 'Google',
      bing: 'Bing',
      instagram: 'Instagram',
      facebook: 'Facebook',
      't.co': 'X',
      github: 'GitHub',
    };
    return known[Object.keys(known).find((k) => host.includes(k))] || host.slice(0, 40);
  };
  let visit = null;
  try {
    visit = JSON.parse(tab.get('pika-visit'));
  } catch (e) {}
  if (!visit) {
    const today = new Date().toLocaleDateString('en-CA'),
      last = always.get('pika-last');
    visit = {
      id: 'v' + Math.random().toString(36).slice(2, 10),
      gap: last ? Math.round((Date.parse(today) - Date.parse(last)) / 864e5) : -1, // days since this browser was here. -1 = never
      from: place(),
    };
    always.set('pika-last', today);
    tab.set('pika-visit', JSON.stringify(visit));
  }

  /* ---------- this page ---------- */
  const path = file(location.href),
    known = { '': 'home', index: 'home', about: 'about', resume: 'resume', photographer: 'photographer' };
  const page =
    path === 'arc' && document.title === 'ARC, locked'
      ? 'arc-locked'
      : known[path] || (PAGES[path] ? path : '404');
  const view = 'p' + Math.random().toString(36).slice(2, 8);
  const device = matchMedia('(pointer: coarse)').matches
    ? Math.min(screen.width, screen.height) < 600
      ? 'Phone'
      : 'Tablet'
    : 'Computer';
  let seconds = 0,
    sent = 0,
    depth = 0,
    moved = Date.now(),
    seen = new Set(),
    told = 0;
  ['scroll', 'pointermove', 'pointerdown', 'keydown', 'touchstart'].forEach((t) =>
    addEventListener(t, () => (moved = Date.now()), { passive: true, capture: true }),
  );

  // which projects were really on the screen, on the home page
  const eye = new IntersectionObserver(
    (list) =>
      list.forEach((x) => {
        clearTimeout(x.target.eye);
        if (x.isIntersecting) x.target.eye = setTimeout(() => seen.add(x.target.dataset.p), 700);
      }),
    { threshold: 0.5 },
  );
  if (page === 'home')
    setTimeout(() => document.querySelectorAll('.pj[data-p]').forEach((p) => eye.observe(p)), 600);

  function send() {
    if (seconds === sent && !clicks.length && seen.size === told) return;
    const data = {
      v: visit.id,
      g: visit.gap,
      r: visit.from,
      d: device,
      k: view,
      p: page,
      s: seconds - sent,
      y: depth,
      c: clicks,
      w: [...seen],
    };
    if (!navigator.sendBeacon(store, JSON.stringify(data))) return;
    sent = seconds;
    clicks = [];
    told = seen.size;
  }
  const root = document.documentElement;
  const timer = setInterval(() => {
    if (document.documentElement !== root) return clearInterval(timer); // ARC was unlocked: that page counts for itself
    // a page that is open but forgotten doesn't count: no scroll, touch or key for 45 seconds
    if (document.visibilityState !== 'visible' || Date.now() - moved > 45000) return;
    seconds++;
    depth = Math.max(
      depth,
      Math.min(100, Math.round(((scrollY + innerHeight) / document.documentElement.scrollHeight) * 100)),
    );
    if (seconds === 5) send();
  }, 1000);
  document.addEventListener('visibilitychange', () => document.visibilityState === 'hidden' && send());
  addEventListener('pagehide', send);
})();
