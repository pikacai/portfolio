/* Counts visits for pikacai.com/result.
   It sends: which page, how long it was open, how far down, what was clicked, which photos were opened,
   which website the visitor came from, the kind of phone or computer, and its time zone.
   Every browser gets a random number, so two visits by the same person can be told apart from two people.
   It never sends names, email addresses or anything somebody typed. */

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
  const memory = {
    get: (k) => {
      try {
        return localStorage.getItem(k);
      } catch (e) {
        return null;
      }
    },
    set: (k, v) => {
      try {
        localStorage.setItem(k, v);
      } catch (e) {}
    },
  };
  const random = (n) =>
    Array.from(
      crypto.getRandomValues(new Uint8Array(n)),
      (b) => 'abcdefghijkmnpqrstuvwxyz23456789'[b % 32],
    ).join('');

  /* ---------- a short, readable name for whatever was clicked ---------- */
  const file = (url) => new URL(url, location.href).pathname.split('/').pop().replace('.html', '');
  function nameOf(el) {
    const href = el.getAttribute('href') || '';
    const text = (el.getAttribute('aria-label') || el.textContent).replace(/\s+/g, ' ').trim();
    // the photographer page
    if (el.id === 'se') return 'Send the ticket';
    if (el.id === 'cp') return 'Copy the ticket';
    if (el.id === 'nx') return 'Next photo, at the top';
    if (el.dataset.al) {
      // the cover of an album, or "See all photos" under a shoot
      const cover = el.querySelector('b'),
        shoot = el.closest('section[aria-label]');
      return (
        'Album: ' +
        (cover ? cover.textContent.trim() : shoot ? shoot.getAttribute('aria-label') : el.dataset.al)
      );
    }
    if (/^Open photo/.test(text) || el.matches('.pc, #vw *')) return ''; // photos are counted one by one, below
    if (href.startsWith('tel:')) return 'Call me';
    if (href.includes('instagram.com')) return 'Instagram';
    // everywhere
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

  if (!store || navigator.webdriver) return;

  /* ---------- who: a random number that stays in this browser ---------- */
  let who = memory.get('pika-id');
  if (!/^u[a-z0-9]{9}$/.test(who)) memory.set('pika-id', (who = 'u' + random(9)));
  // the results page tells the sheet that this browser is Pika's own, so it doesn't count
  if (file(location.href) === 'result') {
    window.PIKA_ME = who;
    return;
  }

  const ua = navigator.userAgent,
    touch = navigator.maxTouchPoints > 1;
  const app = /LinkedInApp/.test(ua)
    ? 'LinkedIn'
    : /Instagram/.test(ua)
      ? 'Instagram'
      : /FBAN|FBAV/.test(ua)
        ? 'Facebook'
        : '';
  const browser = app
    ? app + ' app'
    : /Edg/.test(ua)
      ? 'Edge'
      : /CriOS|Chrome/.test(ua)
        ? 'Chrome'
        : /FxiOS|Firefox/.test(ua)
          ? 'Firefox'
          : /Safari/.test(ua)
            ? 'Safari'
            : 'Browser';
  const machine = /iPhone/.test(ua)
    ? 'an iPhone'
    : /iPad/.test(ua) || (/Macintosh/.test(ua) && touch)
      ? 'an iPad'
      : /Android/.test(ua)
        ? /Mobile/.test(ua)
          ? 'an Android phone'
          : 'an Android tablet'
        : /Windows/.test(ua)
          ? 'a Windows computer'
          : /Macintosh/.test(ua)
            ? 'a Mac'
            : 'a computer';
  let zone = '';
  try {
    zone = Intl.DateTimeFormat().resolvedOptions().timeZone.split('/').pop().replace(/_/g, ' ');
  } catch (e) {}
  function place() {
    const tag = new URLSearchParams(location.search),
      own = tag.get('from') || tag.get('utm_source');
    if (own) return own.slice(0, 40);
    if (app) return app;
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
  }

  /* ---------- the visit: it ends after half an hour without anything ---------- */
  let visit = null;
  try {
    visit = JSON.parse(memory.get('pika-visit'));
  } catch (e) {}
  if (!visit || !(Date.now() - visit.t < 18e5)) {
    const n = (+memory.get('pika-visits') || 0) + 1;
    memory.set('pika-visits', n);
    visit = { id: 'v' + random(8), n, from: place() };
  }
  const alive = () => {
    visit.t = Date.now();
    memory.set('pika-visit', JSON.stringify(visit));
  };
  alive();

  /* ---------- this page ---------- */
  const path = file(location.href),
    known = { '': 'home', index: 'home', about: 'about', resume: 'resume', photographer: 'photographer' };
  const page =
    path === 'arc' && document.title === 'ARC, locked'
      ? 'arc-locked'
      : known[path] || (PAGES[path] ? path : '404');
  const view = 'p' + random(7);
  let seconds = 0,
    sent = 0,
    depth = 0,
    moved = Date.now(),
    photos = [];
  let album = document.querySelector('#al[open]') ? location.hash.slice(1) : ''; // an album that is open on the photographer page
  const parts = new Map(); // part of the page → seconds that aren't sent yet
  ['scroll', 'pointermove', 'pointerdown', 'keydown', 'touchstart'].forEach((t) =>
    addEventListener(t, () => (moved = Date.now()), { passive: true, capture: true }),
  );
  const part = (id, s) => parts.set(id, (parts.get(id) || 0) + s);

  // home: which projects were really on the screen
  if (page === 'home') {
    const eye = new IntersectionObserver(
      (list) =>
        list.forEach((x) => {
          clearTimeout(x.target.eye);
          if (x.isIntersecting)
            x.target.eye = setTimeout(() => {
              part(x.target.dataset.p, 0);
              eye.unobserve(x.target);
            }, 700);
        }),
      { threshold: 0.5 },
    );
    setTimeout(() => document.querySelectorAll('.pj[data-p]').forEach((p) => eye.observe(p)), 600);
  }
  // photographer: which shoot is in the middle of the screen, and every photo that gets opened (photographer/app.js tells)
  const shoots =
    page === 'photographer'
      ? document.querySelectorAll('#top, .ev[id], #graduations, #video, #prices, #contact')
      : [];
  let last = '';
  function middle() {
    if (album) return album;
    let id = '';
    for (const s of shoots) if (s.getBoundingClientRect().top < innerHeight * 0.55) id = s.id;
    return id;
  }
  addEventListener('pika-photo', (e) => {
    if (photos.length < 120) photos.push(e.detail);
  });
  addEventListener('pika-album', (e) => {
    album = e.detail;
  });

  function send() {
    if (seconds === sent && !clicks.length && !photos.length && !parts.size) return;
    const data = {
      u: who,
      n: visit.n,
      v: visit.id,
      r: visit.from,
      d: `${browser} on ${machine}`,
      z: zone,
      k: view,
      p: page,
      s: seconds - sent,
      y: depth,
      c: clicks,
      i: photos,
      w: [...parts].map(([id, s]) => `${id} ${s}s`),
    };
    if (!navigator.sendBeacon(store, JSON.stringify(data))) return;
    sent = seconds;
    clicks = [];
    photos = [];
    parts.clear();
    alive();
  }
  const root = document.documentElement;
  let quarter = 0;
  const timer = setInterval(() => {
    if (document.documentElement !== root) return clearInterval(timer); // ARC was unlocked: that page counts for itself
    // a page that is open but forgotten doesn't count: no scroll, touch or key for 45 seconds
    if (document.visibilityState !== 'visible' || Date.now() - moved > 45000) return;
    const now = shoots.length ? middle() : '';
    if (now && now === last && !parts.has(now)) part(now, 0); // it stayed for a moment, so it was seen
    last = now;
    if (++quarter % 4) return;
    seconds++;
    if (now) part(now, 1);
    depth = Math.max(
      depth,
      Math.min(100, Math.round(((scrollY + innerHeight) / document.documentElement.scrollHeight) * 100)),
    );
    if (seconds === 5 || seconds === 60 || seconds % 180 === 0) send();
  }, 250);
  document.addEventListener('visibilitychange', () => document.visibilityState === 'hidden' && send());
  addEventListener('pagehide', send);
})();
