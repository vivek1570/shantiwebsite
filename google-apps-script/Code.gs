/**
 * ============================================================================
 *  SHANTI SPECIAL SCHOOL — WEBSITE DATA (Google Sheet + Apps Script)
 * ============================================================================
 *  This small script turns a normal Google Sheet into the website's
 *  "database". It is free, runs on Google's servers, and needs no maintenance.
 *
 *  It stores:
 *    • News & events, Gallery photos, Shop products, Meal menu, Holidays
 *    • Meal bookings (breakfast / lunch slots)
 *    • Settings (announcement banner, phone, WhatsApp, UPI…)
 *  Photos uploaded from the admin panel are saved in a Google Drive folder.
 *
 *  ONE-TIME SETUP — full steps with screenshots-level detail in WEBSITE_GUIDE.md
 *    1. Create a new Google Sheet → Extensions → Apps Script.
 *    2. Delete everything in Code.gs, paste this whole file, click 💾 Save.
 *    3. Select the function "setup" at the top and click ▶ Run. Allow access.
 *       → This creates all tabs, sample rows and prints your ADMIN PASSWORD
 *         in the "Execution log". (Change it under ⚙ Project Settings →
 *         Script properties → ADMIN_PASSWORD.)
 *    4. Deploy → New deployment → type "Web app"
 *         Execute as: Me      Who has access: Anyone
 *       → Copy the "Web app URL" into the website setting
 *         NEXT_PUBLIC_SHEETS_API_URL.
 *    5. After ANY change to this code: Deploy → Manage deployments → ✏ Edit →
 *       Version: "New version" → Deploy  (the URL stays the same).
 *
 *  You can edit the Sheet directly at any time — it is just a spreadsheet.
 *  Keep the first row (column names) exactly as they are.
 * ============================================================================
 */

var SCHEMA = {
  News: ['id', 'date', 'type', 'title', 'title_ml', 'summary', 'summary_ml', 'image', 'location', 'link', 'published'],
  Gallery: ['id', 'date', 'category', 'image', 'caption', 'caption_ml', 'published'],
  Products: ['id', 'name', 'name_ml', 'price', 'description', 'description_ml', 'image', 'in_stock', 'published'],
  Menu: ['id', 'meal', 'name', 'name_ml', 'published'],
  Holidays: ['id', 'date', 'name'],
  Bookings: ['id', 'date', 'meal', 'menu', 'occasion', 'name', 'phone', 'show_name', 'status', 'notes', 'created_at'],
  Settings: ['key', 'value'],
};

/** Tabs the public website reads (only rows where "published" is not FALSE). */
var PUBLIC = { news: 'News', gallery: 'Gallery', products: 'Products', menu: 'Menu', holidays: 'Holidays' };

/** Settings that are never sent to the public website. */
var PRIVATE_SETTINGS = ['notify_email'];

var DEFAULT_SETTINGS = [
  ['announcement', ''],
  ['announcement_ml', ''],
  ['phone', ''],
  ['whatsapp', ''],
  ['upi_id', ''],
  ['upi_name', ''],
  ['students_count', ''],
  ['staff_count', ''],
  ['booking_days_ahead', '60'],
  ['closed_weekdays', '0,6'],
  ['booking_note', ''],
  ['booking_note_ml', ''],
  ['notify_email', ''],
];

var MEALS = ['breakfast', 'lunch'];
var TOKEN_HOURS = 12;

// ============================================================================
//  ONE-TIME SETUP
// ============================================================================
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(SCHEMA).forEach(function (name) {
    var sh = ss.getSheetByName(name) || ss.insertSheet(name);
    if (sh.getLastRow() === 0) {
      sh.getRange(1, 1, 1, SCHEMA[name].length).setValues([SCHEMA[name]]).setFontWeight('bold').setBackground('#fadcea');
      sh.setFrozenRows(1);
    }
  });

  var settings = ss.getSheetByName('Settings');
  settings.getRange('B:B').setNumberFormat('@'); // keep values like "0,6" as plain text
  ss.getSheetByName('Bookings').getRange('G:G').setNumberFormat('@'); // phone numbers as text
  if (settings.getLastRow() < 2) settings.getRange(2, 1, DEFAULT_SETTINGS.length, 2).setValues(DEFAULT_SETTINGS);

  seed_('Menu', [
    ['m1', 'breakfast', 'Puttu & Kadala Curry', 'പുട്ടും കടല കറിയും', true],
    ['m2', 'breakfast', 'Idli & Sambar', 'ഇഡ്ഡലിയും സാമ്പാറും', true],
    ['m3', 'breakfast', 'Dosa & Chutney', 'ദോശയും ചട്ണിയും', true],
    ['m4', 'breakfast', 'Appam & Stew', 'അപ്പവും സ്റ്റൂവും', true],
    ['m5', 'breakfast', 'Upma & Banana', 'ഉപ്പുമാവും പഴവും', true],
    ['m6', 'lunch', 'Biriyani', 'ബിരിയാണി', true],
    ['m7', 'lunch', 'Naichor & Chicken Curry', 'നെയ്‌ച്ചോറും ചിക്കൻ കറിയും', true],
    ['m8', 'lunch', 'Sadhya (Full Meals)', 'സദ്യ (ഊണ്)', true],
    ['m9', 'lunch', 'Rice & Fish Curry', 'ചോറും മീൻ കറിയും', true],
    ['m10', 'lunch', 'Vegetarian Meals', 'സസ്യ ഊണ്', true],
  ]);
  seed_('News', [
    ['n1', '2025-02-28', 'event', 'Cubs & Bulbuls of MES Central School, Tirur visit our school', 'തിരൂർ എം.ഇ.എസ് സെൻട്രൽ സ്‌കൂളിലെ കബ്‌സ് & ബുൾബുൾസ് സന്ദർശനം',
      'As part of Scout & Guide Thinking Day, the Cubs and Bulbuls wing of MES Central School, Tirur spent the day with our students — songs, games and new friendships.', '',
      'morning-assembly', 'Vettom', 'https://mestcs.ac.in/news-and-events/cub-and-bulbul-visit', true],
    ['n2', '', 'achievement', 'Donations eligible for 80G tax exemption', 'സംഭാവനകൾക്ക് 80G നികുതി ഇളവ്',
      'The school is registered (Edn/mpm/38/05) and donations are eligible for Income Tax 80G exemption.', '', '', '', '', true],
  ]);
  seed_('Products', [
    ['p1', 'Hand-stitched cloth bags', 'കൈകൊണ്ട് തയ്ച്ച തുണി സഞ്ചികൾ', '', 'Sturdy, reusable cloth bags made in our tailoring unit.', '', 'vocational-tailoring', true, true],
    ['p2', 'Floor cleaner & phenyl', 'ഫ്ലോർ ക്ലീനറും ഫിനൈലും', '', 'Household cleaning liquids prepared by students under supervision.', '', '', true, true],
  ]);

  var props = PropertiesService.getScriptProperties();
  if (!props.getProperty('ADMIN_PASSWORD')) {
    props.setProperty('ADMIN_PASSWORD', 'shanti-' + Utilities.getUuid().slice(0, 8));
  }
  getUploadFolder_();
  Logger.log('✅ Setup complete.');
  Logger.log('🔑 ADMIN PASSWORD: ' + props.getProperty('ADMIN_PASSWORD'));
  Logger.log('Next: Deploy → New deployment → Web app (Execute as: Me, Who has access: Anyone).');
}

function seed_(name, rows) {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  if (sh.getLastRow() < 2 && rows.length) sh.getRange(2, 1, rows.length, rows[0].length).setValues(rows);
}

// ============================================================================
//  WEB ENDPOINTS
// ============================================================================
function doGet(e) {
  try {
    var action = (e && e.parameter && e.parameter.action) || 'content';
    if (action === 'content') return json_(getContent_());
    if (action === 'bookings') return json_({ ok: true, bookings: publicBookings_() });
    if (action === 'ping') return json_({ ok: true, time: new Date().toISOString() });
    return json_({ ok: false, error: 'Unknown action' });
  } catch (err) {
    return json_({ ok: false, error: String(err.message || err) });
  }
}

function doPost(e) {
  try {
    if (!e || !e.postData || e.postData.contents.length > 10 * 1024 * 1024) throw new Error('Request too large.');
    var b = JSON.parse(e.postData.contents);
    switch (b.action) {
      case 'book':
        return json_(book_(b));
      case 'login':
        return json_(login_(b.password));
    }
    // ---- everything below needs a logged-in admin ----
    requireAdmin_(b.token);
    switch (b.action) {
      case 'list':
        return json_({ ok: true, rows: listRows_(b.sheet) });
      case 'save':
        saveRow_(checkSheet_(b.sheet), b.row || {});
        changed_();
        return json_({ ok: true });
      case 'delete':
        deleteRow_(checkSheet_(b.sheet), String(b.id || ''));
        changed_();
        return json_({ ok: true });
      case 'saveSettings':
        saveSettings_(b.settings || {});
        changed_();
        return json_({ ok: true });
      case 'upload':
        return json_({ ok: true, url: upload_(b) });
    }
    throw new Error('Unknown action');
  } catch (err) {
    return json_({ ok: false, error: String(err.message || err) });
  }
}

function json_(obj) {
  return ContentService.createTextOutput(typeof obj === 'string' ? obj : JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// ============================================================================
//  PUBLIC CONTENT (cached for 5 minutes; cleared whenever the admin saves)
// ============================================================================
function getContent_() {
  var cache = CacheService.getScriptCache();
  var hit = cache.get('content');
  if (hit) return hit;

  var out = { ok: true };
  Object.keys(PUBLIC).forEach(function (key) {
    out[key] = readRows_(PUBLIC[key])
      .filter(function (r) { return isYes_(r.published); })
      .map(strip_);
  });
  var settings = readSettings_();
  PRIVATE_SETTINGS.forEach(function (k) { delete settings[k]; });
  out.settings = settings;

  var s = JSON.stringify(out);
  try { cache.put('content', s, 300); } catch (err) { /* too big to cache — fine */ }
  return s;
}

/** Called after every admin change */
function changed_() {
  CacheService.getScriptCache().remove('content');
  triggerRebuild_();
}

/**
 * Optional: if DEPLOY_HOOK_URL is set (Cloudflare Pages / Netlify / Vercel deploy hook),
 * the website is rebuilt after admin changes so Google sees the new content too.
 * Debounced to at most once every 5 minutes.
 */
function triggerRebuild_() {
  var url = PropertiesService.getScriptProperties().getProperty('DEPLOY_HOOK_URL');
  if (!url) return;
  var cache = CacheService.getScriptCache();
  if (cache.get('rebuild')) return;
  cache.put('rebuild', '1', 300);
  try { UrlFetchApp.fetch(url, { method: 'post', muteHttpExceptions: true }); } catch (err) {}
}

// ============================================================================
//  MEAL BOOKINGS
// ============================================================================
function publicBookings_() {
  var today = today_();
  return readRows_('Bookings')
    .filter(function (r) { return r.date >= today && String(r.status).toLowerCase() !== 'cancelled'; })
    .map(function (r) {
      // Never send phone numbers or notes to the public website
      return {
        date: r.date,
        meal: String(r.meal).toLowerCase(),
        name: isYes_(r.show_name) ? firstName_(r.name) : '',
      };
    });
}

function book_(b) {
  var date = String(b.date || '');
  var meal = String(b.meal || '').toLowerCase();
  var name = String(b.name || '').trim();
  var phone = String(b.phone || '').replace(/\D/g, '').slice(-10);

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error('Please choose a date.');
  if (MEALS.indexOf(meal) < 0) throw new Error('Please choose breakfast or lunch.');
  if (name.length < 2 || name.length > 80) throw new Error('Please enter your name.');
  if (!/^[6-9]\d{9}$/.test(phone)) throw new Error('Please enter a valid 10-digit mobile number.');

  var s = readSettings_();
  var today = today_();
  var days = Number(s.booking_days_ahead) || 60;
  var closed = String(s.closed_weekdays === undefined ? '0,6' : s.closed_weekdays).split(/[,\s]+/).filter(String).map(Number);
  var holidays = readRows_('Holidays').map(function (r) { return r.date; });
  var weekday = new Date(date + 'T00:00:00Z').getUTCDay();

  if (date <= today || date > addDays_(today, days)) throw new Error('This date cannot be booked online. Please call the school.');
  if (closed.indexOf(weekday) >= 0 || holidays.indexOf(date) >= 0) throw new Error('The school is closed on this day. Please choose another date.');

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var all = readRows_('Bookings');
    var taken = all.some(function (r) {
      return r.date === date && String(r.meal).toLowerCase() === meal && String(r.status).toLowerCase() !== 'cancelled';
    });
    if (taken) throw new Error('Sorry — this slot was just booked by someone else. Please choose another date.');
    var mine = all.filter(function (r) { return String(r.phone).replace(/\D/g, '').slice(-10) === phone && r.date >= today && String(r.status) !== 'cancelled'; });
    if (mine.length >= 6) throw new Error('You already have several upcoming bookings. Please call the school to book more.');

    saveRow_('Bookings', {
      date: date,
      meal: meal,
      menu: String(b.menu || '').slice(0, 300),
      occasion: String(b.occasion || '').slice(0, 150),
      name: name,
      phone: phone,
      show_name: b.showName !== false,
      status: 'new',
      notes: '',
      created_at: Utilities.formatDate(new Date(), tz_(), 'yyyy-MM-dd HH:mm'),
    });
  } finally {
    lock.releaseLock();
  }

  if (s.notify_email) {
    try {
      MailApp.sendEmail(
        s.notify_email,
        'New meal booking: ' + date + ' ' + meal,
        'A new meal sponsorship was booked on the website.\n\n' +
          'Date: ' + date + '\nMeal: ' + meal + '\nName: ' + name + '\nPhone: ' + phone +
          '\nMenu: ' + (b.menu || '-') + '\nOccasion: ' + (b.occasion || '-') +
          '\n\nPlease call the sponsor to confirm, then mark the booking "confirmed" in the admin panel or Sheet.'
      );
    } catch (err) { /* email is optional */ }
  }
  return { ok: true };
}

function firstName_(n) {
  return String(n || '').trim().split(/\s+/)[0].slice(0, 24);
}

// ============================================================================
//  ADMIN LOGIN (signed token, valid 12 hours; 8 wrong tries → 15 min pause)
// ============================================================================
function login_(password) {
  var cache = CacheService.getScriptCache();
  var fails = Number(cache.get('login_fails') || 0);
  if (fails >= 8) throw new Error('Too many wrong attempts. Please wait 15 minutes.');
  var real = PropertiesService.getScriptProperties().getProperty('ADMIN_PASSWORD');
  if (!real || String(password) !== real) {
    cache.put('login_fails', String(fails + 1), 900);
    Utilities.sleep(800);
    throw new Error('Wrong password.');
  }
  cache.remove('login_fails');
  var exp = String(Date.now() + TOKEN_HOURS * 3600 * 1000);
  return { ok: true, token: exp + '.' + sign_(exp) };
}

function requireAdmin_(token) {
  var parts = String(token || '').split('.');
  if (parts.length !== 2 || Number(parts[0]) < Date.now() || sign_(parts[0]) !== parts[1]) {
    throw new Error('Your session has expired. Please log in again.');
  }
}

function sign_(text) {
  var props = PropertiesService.getScriptProperties();
  // Changing ADMIN_PASSWORD also logs everybody out
  var secret = (props.getProperty('TOKEN_SECRET') || initSecret_()) + props.getProperty('ADMIN_PASSWORD');
  return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(text, secret));
}

function initSecret_() {
  var s = Utilities.getUuid() + Utilities.getUuid();
  PropertiesService.getScriptProperties().setProperty('TOKEN_SECRET', s);
  return s;
}

// ============================================================================
//  SHEET HELPERS
// ============================================================================
function checkSheet_(name) {
  if (!SCHEMA[name] || name === 'Settings') throw new Error('Unknown sheet: ' + name);
  return name;
}

function sheet_(name) {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  if (!sh) throw new Error('Tab "' + name + '" is missing. Run setup() once in Apps Script.');
  return sh;
}

function tz_() {
  return SpreadsheetApp.getActiveSpreadsheet().getSpreadsheetTimeZone() || 'Asia/Kolkata';
}

function today_() {
  return Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd');
}

function addDays_(dateStr, n) {
  var d = new Date(dateStr + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

function headers_(sh) {
  return sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(function (h) { return String(h).trim().toLowerCase(); });
}

function cellOut_(v, tz) {
  if (v instanceof Date) {
    var s = Utilities.formatDate(v, tz, 'yyyy-MM-dd HH:mm');
    return s.slice(-6) === ' 00:00' ? s.slice(0, 10) : s;
  }
  return v;
}

function readRows_(name) {
  var sh = sheet_(name);
  if (sh.getLastRow() < 2) return [];
  var values = sh.getDataRange().getValues();
  var head = values[0].map(function (h) { return String(h).trim().toLowerCase(); });
  var tz = tz_();
  var rows = [];
  for (var i = 1; i < values.length; i++) {
    if (!values[i].some(function (c) { return c !== '' && c !== null; })) continue;
    var o = { _row: i + 1 };
    for (var j = 0; j < head.length; j++) if (head[j]) o[head[j]] = cellOut_(values[i][j], tz);
    rows.push(o);
  }
  return rows;
}

function strip_(r) {
  var o = {};
  Object.keys(r).forEach(function (k) { if (k !== '_row') o[k] = r[k]; });
  return o;
}

function listRows_(name) {
  if (name === 'Settings') {
    var s = readSettings_();
    return Object.keys(s).map(function (k) { return { key: k, value: s[k] }; });
  }
  checkSheet_(name);
  var rows = readRows_(name);
  // Give rows typed directly into the Sheet an id, so they can be edited from the admin panel
  var sh = sheet_(name);
  var idCol = headers_(sh).indexOf('id') + 1;
  rows.forEach(function (r) {
    if (!r.id && idCol) {
      r.id = newId_();
      sh.getRange(r._row, idCol).setValue(r.id);
    }
  });
  return rows.map(strip_);
}

function readSettings_() {
  var out = {};
  readRows_('Settings').forEach(function (r) { if (r.key) out[String(r.key).trim()] = r.value === undefined ? '' : String(r.value); });
  return out;
}

function newId_() {
  return Utilities.getUuid().slice(0, 8);
}

/** Prevents formulas being injected through the public booking form */
function safe_(key, v) {
  if (typeof v === 'boolean' || typeof v === 'number' || v === null || v === undefined) return v === undefined || v === null ? '' : v;
  var s = String(v);
  if (key === 'phone') return "'" + s.replace(/[^\d+ ]/g, '');
  if (/^[=+\-@]/.test(s)) return "'" + s;
  return s;
}

function saveRow_(name, row) {
  var sh = sheet_(name);
  var head = headers_(sh);
  var allowed = SCHEMA[name];
  var id = String(row.id || '');
  var rowIndex = -1;

  if (id) {
    var ids = sh.getLastRow() > 1 ? sh.getRange(2, head.indexOf('id') + 1, sh.getLastRow() - 1, 1).getValues() : [];
    for (var i = 0; i < ids.length; i++) if (String(ids[i][0]) === id) { rowIndex = i + 2; break; }
  } else {
    id = newId_();
  }

  var current = rowIndex > 0 ? sh.getRange(rowIndex, 1, 1, head.length).getValues()[0] : head.map(function () { return ''; });
  var next = head.map(function (h, j) {
    if (h === 'id') return id;
    if (allowed.indexOf(h) >= 0 && Object.prototype.hasOwnProperty.call(row, h)) return safe_(h, row[h]);
    return current[j];
  });

  if (rowIndex > 0) sh.getRange(rowIndex, 1, 1, head.length).setValues([next]);
  else sh.appendRow(next);
}

function deleteRow_(name, id) {
  if (!id) throw new Error('Missing id');
  var sh = sheet_(name);
  var col = headers_(sh).indexOf('id') + 1;
  var ids = sh.getRange(2, col, Math.max(sh.getLastRow() - 1, 1), 1).getValues();
  for (var i = 0; i < ids.length; i++) {
    if (String(ids[i][0]) === id) { sh.deleteRow(i + 2); return; }
  }
  throw new Error('Item not found — it may already be deleted.');
}

function saveSettings_(obj) {
  var sh = sheet_('Settings');
  var rows = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 2).getValues() : [];
  Object.keys(obj).forEach(function (key) {
    if (!/^[a-z_]{2,40}$/.test(key)) return;
    var val = safe_(key, obj[key]);
    for (var i = 0; i < rows.length; i++) {
      if (String(rows[i][0]).trim() === key) { sh.getRange(i + 2, 2).setValue(val); return; }
    }
    sh.appendRow([key, val]);
  });
}

function isYes_(v) {
  if (v === true) return true;
  if (v === false) return false;
  var s = String(v === undefined || v === null ? '' : v).trim().toLowerCase();
  return ['false', 'no', '0', 'n', 'hide', 'hidden'].indexOf(s) < 0; // blank = yes
}

// ============================================================================
//  PHOTO UPLOADS → Google Drive folder "Shanti Website Photos"
// ============================================================================
function upload_(b) {
  var mime = String(b.mimeType || '');
  if (!/^image\/(jpeg|png|webp)$/.test(mime)) throw new Error('Only JPG, PNG or WebP photos can be uploaded.');
  var bytes = Utilities.base64Decode(String(b.data || ''));
  if (bytes.length > 8 * 1024 * 1024) throw new Error('Photo is too large (max 8 MB).');
  var name = Utilities.formatDate(new Date(), tz_(), 'yyyy-MM-dd_HHmmss') + '_' + String(b.name || 'photo.jpg').replace(/[^\w.-]/g, '_');
  var file = getUploadFolder_().createFile(Utilities.newBlob(bytes, mime, name));
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  return 'https://lh3.googleusercontent.com/d/' + file.getId();
}

function getUploadFolder_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('UPLOAD_FOLDER_ID');
  if (id) {
    try { return DriveApp.getFolderById(id); } catch (err) { /* folder deleted — make a new one */ }
  }
  var folder = DriveApp.createFolder('Shanti Website Photos');
  props.setProperty('UPLOAD_FOLDER_ID', folder.getId());
  return folder;
}
