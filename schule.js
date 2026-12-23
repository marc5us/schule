// marc5us Schule – Push-Dienst. Wird von poll.js eingebunden: require('./schule').start();
const admin = require('firebase-admin');

const DBURL = 'https://marc5us-schule-default-rtdb.europe-west1.firebasedatabase.app';
const ADMIN_UID = '3tYlhdxTJiONFSQLtcvQaZfje1z1';
const DEAD = /registration-token-not-registered|invalid-registration-token/;
const DK = ['', 'mon', 'tue', 'wed', 'thu', 'fri', ''];
const DEF = { on: false, lead: 1, time: '17:00', mat: true, tests: true, testDays: [14, 7, 3, 1],
  bad: true, badMin: 4, badChance: 50, motiv: false, motivTime: '08:00', qOn: false, qFrom: '21:00', qTo: '07:00',
  ausfall: true };
const EVENT_DAYS = [14, 7, 3, 1, 0];
const MOT = ['Kleine Schritte jeden Tag schlagen den großen Sprint am Abend davor.',
  'Du musst nicht perfekt sein. Du musst heute nur ein kleines Stück weiterkommen.',
  'Fehler sind Notizen für deinen nächsten Erfolg.',
  'Zehn Minuten Lernen sind besser als gar keine. Fang einfach an.',
  'Der schwierigste Teil ist der Anfang. Danach wird es leichter.',
  'Wer heute übt, muss morgen nicht panisch lernen.',
  'Dein Ziel ist nicht die Eins, sondern dass du weißt, was du kannst.',
  'Konzentration ist wie ein Muskel: Trainiere sie mit kurzen, ruhigen Einheiten.',
  'Pausen gehören zum Lernen. Mach eine, dann kommst du freier zurück.',
  'Jede Aufgabe, die du schaffst, macht die nächste ein bisschen leichter.',
  'Du bist nicht schlechter als andere. Du bist noch am Lernen.',
  'Heute ein bisschen mehr als gestern. Mehr ist nicht nötig. – marc5us',
  'Du musst den ganzen Berg nicht heute besteigen. Ein Schritt reicht.',
  'Lernen ist kein Sprint, sondern ein Spaziergang mit Pausen.',
  'Was du heute verstehst, hast du morgen schon leichter.',
  'Stell dein Handy kurz weg und fang mit der ersten Aufgabe an.',
  'Du hast schon ganz andere Sachen geschafft. Diese auch.',
  'Der Anfang ist die halbe Miete. Also heute: anfangen.',
  'Lieber regelmäßig ein bisschen als einmal alles auf den letzten Drücker.',
  'Ruhig bleiben, Schritt für Schritt. Du kommst an.',
  'Auch Fragen stellen ist Lernen. Trau dich, sie zu stellen.',
  'Ein guter Plan ist schon die halbe Arbeit. Dein nächster Schritt steht fest.',
  'Gib nicht auf, wenn es gerade hakt. Es wird besser.'];
const BADM = ['Eine schwache Note ist ein Hinweis, kein Urteil. Lern heute 15 Minuten {fach}.',
  '{fach}: 10 Minuten wiederholen reichen, um dranzubleiben.',
  'Kurz vor dem nächsten Test lohnt sich {fach}. Fang mit dem Schwersten an.'];
const TIPS = ['Aktives Abrufen: Buch zu und aufschreiben, was du noch weißt.',
  'Lerne in kurzen Einheiten von 25 Minuten mit kleinen Pausen.',
  'Erkläre den Stoff laut, als würdest du ihn jemandem beibringen.',
  'Mach Probeaufgaben unter Zeitdruck, nicht nur Durchlesen.'];

const L = o => Object.entries(o || {});
const days = (a, b) => Math.round((new Date(a) - new Date(b)) / 864e5);
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const cdTxt = d => d === 0 ? 'heute' : d === 1 ? 'morgen' : 'in ' + d + ' Tagen';

function berlin() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', year: 'numeric',
    month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', weekday: 'short' })
    .formatToParts(new Date()).map(x => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, hm: `${p.hour}:${p.minute}`,
    wd: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday) };
}
function quiet(s, hm) {
  if (!s.qOn) return false;
  return s.qFrom < s.qTo ? (hm >= s.qFrom && hm < s.qTo) : (hm >= s.qFrom || hm < s.qTo);
}
function lessonNums(c) {
  const g = c.content?.grid, raw = g ? Object.values(g) : [];
  const rows = raw.length ? raw : Array.from({ length: 10 }, (_, i) => ({ t: 'les', n: i + 1 }));
  return rows.filter(r => r.t !== 'pause').map(r => r.n);
}
function subjAt(c, n, dk) {
  const x = c.content?.timetable?.[n]?.[dk];
  return x ? c.content?.subjects?.[x.s] : null;
}
async function once(db, uid, k) {
  const r = await db.ref(`users/${uid}/pushSent/${k}`).transaction(v => v ? undefined : { ts: Date.now() });
  return r.committed;
}
async function sendTo(ctx, uid, tokenMap, title, body) {
  const seen = new Map();
  for (const [k, v] of L(tokenMap)) if (v && v.token && !seen.has(v.token)) seen.set(v.token, k);
  const entries = [...seen.entries()];
  if (!entries.length) return;
  const res = await ctx.msg.sendEachForMulticast({ tokens: entries.map(([t]) => t),
    data: { title, body, tag: 'marc5us-schule' }, webpush: { headers: { Urgency: 'high' }, fcmOptions: { link: '/' } } });
  await Promise.all(res.responses.map((r, i) => (!r.success && DEAD.test(r.error?.code || ''))
    ? ctx.db.ref(`users/${uid}/pushTokens/${entries[i][1]}`).remove() : null));
  console.log('Schule-Push an', uid, '→', title, '| ok', res.successCount, 'Fehler', res.failureCount);
}


// ---------- Schulausfall-Prognose (gleiche Regeln wie in der App) ----------
const AUS_WX = /glätte|glatt|eis|frost|schnee|sturm|orkan|böen|gewitter|unwetter/i;
const AUS_GLATT = /glätte|glatt|eis|schnee|sturm|orkan|böen/i;
const AUS_STATUS = ['ausfall', 'sehr', 'moeglich', 'unwahrscheinlich', 'kein'];
const ausCheckedAt = {};
const ortSlug = c => (c || '').toLowerCase().replace(/[^a-zäöüß0-9]+/g, '-').replace(/^-|-$/g, '');
const isoDay = d => new Date(d).toLocaleDateString('sv', { timeZone: 'Europe/Berlin' });
const dayLabel = ds => new Date(ds + 'T12:00:00').toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'numeric' });

async function ausfallDaten(db, o) {
  const from = new Date(), to = new Date(Date.now() + 9 * 864e5);
  const [w, a, sa, sb] = await Promise.all([
    fetch(`https://api.brightsky.dev/weather?lat=${o.lat}&lon=${o.lon}&date=${isoDay(from)}&last_date=${isoDay(to)}&tz=Europe/Berlin`).then(r => r.json()),
    fetch(`https://api.brightsky.dev/alerts?lat=${o.lat}&lon=${o.lon}`).then(r => r.json()),
    db.ref('schulausfall/staedte/' + ortSlug(o.city)).get().then(x => x.val() || {}).catch(() => ({})),
    o.school ? db.ref('schulausfall/schulen/' + ortSlug(o.school)).get().then(x => x.val() || {}).catch(() => ({})) : Promise.resolve({})]);
  // die nächsten drei Schultage (Mo–Fr), wie in der App
  const schoolDs = [];
  for (let i = 0; schoolDs.length < 3 && i < 14; i++) {
    const ds = isoDay(Date.now() + i * 864e5);
    const wd = new Date(ds + 'T12:00:00').getDay();
    if (wd !== 0 && wd !== 6) schoolDs.push(ds);
  }
  const out = [];
  for (const ds of schoolDs) {
    const hrs = (w.weather || []).filter(x => isoDay(x.timestamp) === ds);
    const tmin = hrs.length ? Math.min(...hrs.map(x => x.temperature ?? 99)) : null;
    const pr = hrs.reduce((t, x) => t + (x.precipitation || 0), 0);
    const start = new Date(ds + 'T00:00:00').getTime(), end = start + 864e5;
    const al = (a.alerts || []).filter(x => new Date(x.onset).getTime() < end && new Date(x.expires).getTime() > start
      && AUS_WX.test((x.event_de || '') + ' ' + (x.headline_de || '')));
    const mans = [];
    if (sb[ds]) mans.push(sb[ds]);
    if (sa[ds]) mans.push(sa[ds]);
    let cls = 'unwahrscheinlich', why = 'Keine relevante Wetterwarnung für diesen Tag.';
    const ov = mans.find(m => AUS_STATUS.includes(m.status));
    if (ov) { cls = ov.status; why = ov.titel || ov.grund || 'Vom Admin gemeldet'; }
    else if (mans.length) { cls = 'ausfall'; why = mans.map(m => m.titel || m.grund || 'Ausfall gemeldet').join(' · '); }
    else if (al.some(x => x.severity === 'severe' || x.severity === 'extreme')) { cls = 'sehr'; why = 'Markante Wetterwarnung für Glätte, Sturm oder Schnee.'; }
    else if (al.some(x => x.severity === 'moderate' && AUS_GLATT.test((x.event_de || '') + ' ' + (x.headline_de || '')))) { cls = 'sehr'; why = 'Warnung vor Glätte, Schnee oder Sturm.'; }
    else if (tmin != null && tmin <= 0 && pr > 0.5) { cls = 'moeglich'; why = 'Glättegefahr möglich, aber keine offizielle Warnung.'; }
    out.push({ ds, cls, why });
  }
  return out;
}

// Pro Tag und Stufe einmal. Prüfung höchstens alle 30 Minuten. "kein" und "moeglich" lösen keinen Push aus.
async function ausfallPush(ctx, uid, c, tokenMap) {
  const o = c.profile?.ort;
  if (!o || typeof o.lat !== 'number' || typeof o.lon !== 'number') return;
  if (Date.now() - (ausCheckedAt[uid] || 0) < 30 * 60e3) return;
  ausCheckedAt[uid] = Date.now();
  const list = await ausfallDaten(ctx.db, o);
  for (const x of list) {
    if (!['ausfall', 'sehr'].includes(x.cls)) continue;
    if (!(await once(ctx.db, uid, `aus_${x.ds}_${x.cls}`))) continue;
    await sendTo(ctx, uid, tokenMap,
      x.cls === 'ausfall' ? 'Schulausfall gemeldet' : 'Schulausfall wahrscheinlich',
      `${dayLabel(x.ds)}: ${x.why}`);
  }
}

async function runUser(ctx, uid, c) {
  const tokenMap = c.pushTokens || {};
  for (const [rid, r] of L(c.pushRequests)) {
    await ctx.db.ref(`users/${uid}/pushRequests/${rid}`).remove();
    if (!r || typeof r.ts !== 'number' || Date.now() - r.ts > 3600e3) continue;
    await sendTo(ctx, uid, tokenMap, 'marc5us Schule 🔔', 'Test erfolgreich! So kommen deine Erinnerungen an.');
  }
  if (!L(tokenMap).length) return;

  // Hinweise des Admins sofort zustellen (nicht von den Ruhezeiten blockiert)
  for (const [hid, h] of L(c.hinweise)) {
    if (!h || h.gesendet || !h.text) continue;
    const titel = String(h.titel || '').trim().slice(0, 60) || 'Nachricht vom Admin';
    await sendTo(ctx, uid, tokenMap, titel, String(h.text).slice(0, 180));
    await ctx.db.ref(`users/${uid}/hinweise/${hid}`).update({ gesendet: true, gesendetAm: Date.now() });
  }

  const s = { ...DEF, ...(c.pushSettings || {}) };
  const now = berlin();
  if (quiet(s, now.hm)) return;
  const send = (t, b) => sendTo(ctx, uid, tokenMap, t, b);
  if (s.ausfall) { try { await ausfallPush(ctx, uid, c, tokenMap); } catch (e) { console.error('schule ausfall', uid, e.message); } }
  const subs = c.content?.subjects || {};

  // Klassenarbeiten
  if (s.tests) for (const [id, t] of L(c.content?.tests)) {
    const sub = subs[t.subject]; if (!sub || !t.date) continue;
    const d = days(t.date, now.date); if (d < 0) continue;
    if (!(d === 0 || s.testDays.includes(d))) continue;
    if (!(await once(ctx.db, uid, `t_${id}_${d}`))) continue;
    await send(`📝 Klassenarbeit ${cdTxt(d)}`, `${sub.name}${t.topic ? ': ' + t.topic : ''} – ${pick(TIPS)}`);
  }

  // Kalendereinträge (Zeugnis, Zwischenbericht, Sonstiges)
  if (s.events !== false) for (const [id, e] of L(c.content?.events)) {
    if (!e || !e.date) continue;
    const d = days(e.date, now.date); if (d < 0) continue;
    if (!EVENT_DAYS.includes(d)) continue;
    if (!(await once(ctx.db, uid, `e_${id}_${d}`))) continue;
    await send(`📅 ${e.type || 'Termin'} ${cdTxt(d)}`, [e.title, e.stunde].filter(Boolean).join(' · ') || 'Bitte im Kalender ansehen');
  }

  // Schlechte Noten
  if (s.bad) for (const [, x] of L(subs)) for (const [gid, g] of L(x.grades)) {
    if (!(g.value >= s.badMin) || !g.date) continue;
    if (days(now.date, g.date) > 3) continue;
    if (!(await once(ctx.db, uid, `g_${gid}`))) continue;
    if (Math.random() * 100 >= s.badChance) continue;
    await send(`Lern kurz für ${x.name}`, pick(BADM).replace('{fach}', x.name));
  }

  // Motivation
  if (s.motiv && now.hm >= s.motivTime && await once(ctx.db, uid, `m_${now.date}_${s.motivTime}`))
    await send('marc5us 💪', pick(MOT));

  // Tagesübersicht: Hausaufgaben und Mitnehmen
  const WDK = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'][now.wd];
  const dayCfg = (s.days && s.days[WDK]) || {};
  const dOn = dayCfg.on !== undefined ? dayCfg.on : s.on;
  const dTime = dayCfg.time || s.time;
  if (dOn && now.hm >= dTime && await once(ctx.db, uid, `d_${now.date}_${dTime}`)) {
    const out = [], hw = [];
    for (const [, x] of L(subs)) for (const [, h] of L(x.homeworkHistory)) {
      if (h.done || !/^\d{4}-/.test(h.dueDate || '')) continue;
      const d = days(h.dueDate, now.date);
      if (d <= s.lead) hw.push(`${x.short}: ${h.task}${d < 0 ? ' (überfällig)' : d === 0 ? ' (heute)' : d === 1 ? ' (morgen)' : ''}`);
    }
    if (hw.length) out.push('Hausaufgaben: ' + hw.slice(0, 5).join(' · '));
    const dk = DK[(now.wd + 1) % 7];
    if (s.mat && dk) {
      const m = [];
      for (const n of lessonNums(c)) { const x = subjAt(c, n, dk);
        if (x?.materials && !m.includes(x.short + ': ' + x.materials)) m.push(x.short + ': ' + x.materials); }
      if (m.length) out.push('Morgen mitnehmen: ' + m.join(' · '));
    }
    if (out.length) await send('marc5us Schule 📚', out.join('\n'));
  }
}

// Admin trägt Ausfall ein: betroffene Kunden bekommen eine Nachricht (ohne Hinweis auf den Admin)
const AUS_TITLE = { ausfall: 'Schulausfall', sehr: 'Schulausfall wahrscheinlich', moeglich: 'Schulausfall möglich',
  unwahrscheinlich: 'Kein Ausfall wahrscheinlich', kein: 'Kein Ausfall' };
const AUS_SEEN = {};
async function ausEntry(ctx, kind, slug, ds, e) {
  const sig = JSON.stringify(e);
  const k = `${kind}/${slug}/${ds}`;
  if (AUS_SEEN[k] === sig) return;
  AUS_SEEN[k] = sig;
  const today = isoDay(Date.now());
  if (ds < today || days(ds, today) > 7) return;
  const users = (await ctx.db.ref('users').get()).val() || {};
  const text = e.titel || e.grund || e.beschreibung || '';
  const title = AUS_TITLE[e.status] || 'Schulausfall';
  const body = `${dayLabel(ds)}: ${text || title}`;
  for (const [uid, c] of Object.entries(users)) {
    const o = c?.profile?.ort;
    if (!o) continue;
    const match = kind === 'staedte' ? ortSlug(o.city) === slug : ortSlug(o.school) === slug;
    if (!match) continue;
    await sendTo(ctx, uid, c.pushTokens || {}, title, body);
  }
}
async function ausSeed(ctx) {
  for (const kind of ['staedte', 'schulen']) {
    const all = (await ctx.db.ref('schulausfall/' + kind).get()).val() || {};
    for (const [slug, dates] of Object.entries(all))
      for (const [ds, e] of Object.entries(dates || {})) AUS_SEEN[`${kind}/${slug}/${ds}`] = JSON.stringify(e);
  }
}
function ausListen(ctx) {
  for (const kind of ['staedte', 'schulen']) {
    const h = snap => {
      const slug = snap.key;
      for (const [ds, e] of Object.entries(snap.val() || {})) {
        if (e) ausEntry(ctx, kind, slug, ds, e).catch(err => console.error('ausfall-push', err.message));
      }
    };
    ctx.db.ref('schulausfall/' + kind).on('child_added', h);
    ctx.db.ref('schulausfall/' + kind).on('child_changed', h);
  }
}

// Kunden-Meldungen: Admin bekommt neue Meldungen, Kunde bekommt Antworten
async function melKick(ctx, id, m) {
  if (!m) return;
  if ((m.status || 'neu') === 'neu' && !m.adminPushGesendet) {
    await ctx.db.ref(`meldungen/${id}`).update({ adminPushGesendet: true });
    const tok = (await ctx.db.ref(`users/${ADMIN_UID}/pushTokens`).get()).val() || {};
    await sendTo(ctx, ADMIN_UID, tok, 'Neue Meldung', `${m.kategorie || 'Meldung'}: ${String(m.text || '').slice(0, 120)}`);
  }
  let sentAnswer = false;
  if (m.antwort && m.antwortAm && m.uid && (!m.pushAntwortAm || m.pushAntwortAm < m.antwortAm)) {
    sentAnswer = true;
    await ctx.db.ref(`meldungen/${id}`).update({ pushAntwortAm: m.antwortAm, pushStatus: m.status || 'neu' });
    const tok = (await ctx.db.ref(`users/${m.uid}/pushTokens`).get()).val() || {};
    await sendTo(ctx, m.uid, tok, 'Antwort auf deine Meldung', `${m.status ? m.status + ': ' : ''}${m.antwort}`.slice(0, 180));
  }
  // Statusänderung ohne Antwort (z. B. „umgesetzt“): Kunde bekommt trotzdem Bescheid.
  // Beim ersten Lauf nach dem Update wird der Stand nur gemerkt, nicht gemeldet.
  if (m.uid && !sentAnswer) {
    const st = m.status || 'neu';
    if (m.pushStatus === undefined) {
      await ctx.db.ref(`meldungen/${id}`).update({ pushStatus: st });
    } else if (st !== m.pushStatus) {
      await ctx.db.ref(`meldungen/${id}`).update({ pushStatus: st });
      if (st !== 'neu') {
        const tok = (await ctx.db.ref(`users/${m.uid}/pushTokens`).get()).val() || {};
        await sendTo(ctx, m.uid, tok, 'Status deiner Meldung', `Deine Meldung ist jetzt: ${st}`);
      }
    }
  }
}

function start() {
  try { startInner(); } catch (e) { console.error('schule: Start fehlgeschlagen, übersprungen:', e.message); }
}
function startInner() {
  if (!process.env.SERVICE_ACCOUNT_SCHULE) { console.log('schule: kein Secret SERVICE_ACCOUNT_SCHULE, übersprungen'); return; }
  const app = admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.SERVICE_ACCOUNT_SCHULE)),
    databaseURL: DBURL }, 'schule');
  const ctx = { db: app.database(), msg: app.messaging() };
  ausSeed(ctx).then(() => ausListen(ctx)).catch(e => console.error('ausfall seed', e.message));
  let busy = false;
  const tick = async () => {
    if (busy) return; busy = true;
    try {
      const users = (await ctx.db.ref('users').get()).val() || {};
      for (const [uid, c] of Object.entries(users)) {
        if (!c || typeof c !== 'object') continue;
        try { await runUser(ctx, uid, c); } catch (e) { console.error('schule', uid, e.message); }
      }
    } catch (e) { console.error('schule tick', e.message); }
    finally { busy = false; }
  };
  // Sofort reagieren, sobald sich ein Konto ändert (Test, Hinweis, Einstellungen)
  const pending = {};
  const kick = uid => {
    clearTimeout(pending[uid]);
    pending[uid] = setTimeout(async () => {
      try {
        const v = (await ctx.db.ref('users/' + uid).get()).val();
        if (v && typeof v === 'object') await runUser(ctx, uid, v);
      } catch (e) { console.error('schule', uid, e.message); }
    }, 500);
  };
  ctx.db.ref('users').on('child_added', s => kick(s.key));
  ctx.db.ref('users').on('child_changed', s => kick(s.key));
  // Meldungen
  const melH = s => melKick(ctx, s.key, s.val()).catch(e => console.error('meldung', e.message));
  ctx.db.ref('meldungen').on('child_added', melH);
  ctx.db.ref('meldungen').on('child_changed', melH);
  // Sicherheitsnetz für zeitgesteuerte Erinnerungen
  setInterval(tick, 15 * 1000);
  tick();
  console.log('schule: Push-Dienst gestartet');
}
module.exports = { start };
