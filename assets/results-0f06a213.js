const e=`/**
 * @OnlyCurrentDoc
 *
 * The line above limits this script to the one sheet it lives in. It can't open anything else in your Google account.
 *
 * It is the memory behind pikacai.com/result: every visit becomes a row in this sheet.
 * It keeps no names, no email addresses and no IP addresses. A "person" is a random number in somebody's browser.
 */

const TITLES = ['Time', 'Person', 'Visit number', 'Came from', 'Device', 'Time zone', 'Page', 'Seconds', 'Read to (%)', 'Clicks', 'Photos opened', 'Parts seen', 'More', 'Visit', 'Page view'];
const TEXT = [2, 4, 5, 6, 7, 10, 11, 12, 13, 14, 15]; // these columns are plain text, never numbers, dates or formulas

/* The two tabs of this sheet. The first time, they get their names and titles. */
function tabs_() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let settings = book.getSheetByName('Settings');
  if (!settings) {
    const first = book.getSheets()[0];
    settings = book.insertSheet('Settings', 1);
    settings.getRange('B1:B2').setNumberFormat('@');
    settings.getRange('A1:B2').setValues([['Password for pikacai.com/result (empty = no password)', ''], ['Your own phones and computers (their visits don’t count)', '']]);
    settings.setColumnWidth(1, 420).setColumnWidth(2, 420);
    first.setName('Visits');
    TEXT.forEach((c) => first.getRange(1, c, first.getMaxRows(), 1).setNumberFormat('@'));
    first.getRange(1, 1, 1, TITLES.length).setValues([TITLES]).setFontWeight('bold');
    first.setFrozenRows(1);
    try { book.rename('Visits on pikacai.com'); } catch (x) {} // the name is nice to have
  }
  return { visits: book.getSheetByName('Visits') || book.getSheets()[0], settings: settings };
}

const text_ = (x, n) => String(x == null ? '' : x).replace(/[\\u0000-\\u001f|]/g, ' ').trim().slice(0, n).replace(/^[=+\\-@\\s]+/, '');
const number_ = (x, low, high) => Math.max(low, Math.min(high, Math.round(Number(x) || 0)));
const list_ = (x, n) => (Array.isArray(x) ? x : []).slice(0, n).map((t) => text_(t, 60)).filter(String).join(' | ');
const say_ = (x) => ContentService.createTextOutput(JSON.stringify(x)).setMimeType(ContentService.MimeType.JSON);

/* A visitor's browser reports in. */
function doPost(e) {
  const raw = (e && e.postData && e.postData.contents) || '';
  if (!raw || raw.length > 9000) return say_({ ok: false });
  const d = JSON.parse(raw), who = text_(d.u, 14);
  if (d.read) return numbers_(d.read, d.key);
  if (!/^u[a-z0-9]{6,12}$/.test(who)) return say_({ ok: false });
  // more than 200 a minute or 5000 in six hours: somebody is playing with it
  const cache = CacheService.getScriptCache(), now = Date.now(), full = [['m' + Math.floor(now / 6e4), 200, 120], ['h' + Math.floor(now / 216e5), 5000, 21600]].some((r) => {
    const n = Number(cache.get(r[0]) || 0) + 1;
    cache.put(r[0], String(n), r[2]);
    return n > r[1];
  });
  if (full) return say_({ ok: false });
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const tabs = tabs_();
    if ('me' in d) {
      const cell = tabs.settings.getRange('B2'), own = String(cell.getValue()).split(' | ').filter((x) => x && x !== who);
      cell.setValue((d.me ? own.concat(who) : own).slice(-60).join(' | '));
    } else {
      tabs.visits.appendRow([new Date(), who, number_(d.n, 1, 99999), text_(d.r, 40), text_(d.d, 40), text_(d.z, 40), text_(d.p, 40), number_(d.s, 0, 36000), number_(d.y, 0, 100), list_(d.c, 60), list_(d.i, 120), list_(d.w, 60), text_(d.m, 300), text_(d.v, 14), text_(d.k, 14)]);
    }
  } finally {
    lock.releaseLock();
  }
  return say_({ ok: true });
}

/* pikacai.com/result asks for the numbers. With a password it asks through doPost, so the password is never part of an address. */
function doGet(e) {
  return numbers_((e && e.parameter && e.parameter.days) || 60, '');
}
function numbers_(days, word) {
  const tabs = tabs_(), key = String(tabs.settings.getRange('B1').getValue()).trim();
  if (key && key !== String(word || '').trim()) return say_({ locked: true });
  const since = Date.now() - number_(days, 1, 400) * 864e5, last = tabs.visits.getLastRow(), first = Math.max(2, last - 15000);
  const rows = last < 2 ? [] : tabs.visits.getRange(first, 1, last - first + 1, TITLES.length).getValues();
  return say_({
    rows: rows.filter((r) => new Date(r[0]).getTime() > since).map((r) => [new Date(r[0]).getTime()].concat(r.slice(1).map((x, i) => (i === 1 || i === 6 || i === 7 ? Number(x) || 0 : String(x))))),
    mine: String(tabs.settings.getRange('B2').getValue()).split(' | ').filter(String),
  });
}
`;export{e as default};
