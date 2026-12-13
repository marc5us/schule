// Gemeinsame Schulausfall-Prognose für Schul-App, /ausfall und Admin-Vorschau.
// Eine Quelle für Daten und Design, damit alle Seiten dasselbe zeigen.
import { ref, get } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";

const WX = /glätte|glatt|eis|frost|schnee|sturm|orkan|böen|gewitter|unwetter/i;
const GLATT = /glätte|glatt|eis|schnee|sturm|orkan|böen/i;
const LVL = { minor: "Vorabinformation", moderate: "Warnung (Stufe 2)", severe: "Markante Warnung (Stufe 3)", extreme: "Extreme Warnung (Stufe 4)" };
const COND = { dry: "trocken", fog: "Nebel", rain: "Regen", sleet: "Schneeregen", snow: "Schnee", hail: "Hagel", thunderstorm: "Gewitter" };
export const STAT = {
  ausfall: ["fällt aus", "#ef4444"],
  sehr: ["sehr wahrscheinlich", "#f59e0b"],
  moeglich: ["möglich", "#eab308"],
  unwahrscheinlich: ["unwahrscheinlich", "#22c55e"],
  kein: ["fällt nicht aus", "#22c55e"],
};
const KEYS = Object.keys(STAT);
const SCHOOL_H = [7, 8, 9, 10, 11, 12, 13];

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const slug = s => (s || "").toLowerCase().replace(/[^a-zäöüß0-9]+/g, "-").replace(/^-|-$/g, "");
const isoD = d => d.toLocaleDateString("sv", { timeZone: "Europe/Berlin" });
const hhmm = d => d.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Berlin" });
const num = (x, d = 1) => x == null ? "–" : Number(x).toFixed(d).replace(".", ",");
const dayLbl = ds => new Date(ds + "T12:00:00").toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" });

// Daten laden: Wetter und Warnungen von Bright Sky, Einträge des Admins aus der Datenbank
export async function loadPrognose(db, o) {
  const to = new Date(Date.now() + 9 * 864e5);
  const [w, a, sa, sb] = await Promise.all([
    fetch(`https://api.brightsky.dev/weather?lat=${o.lat}&lon=${o.lon}&date=${isoD(new Date())}&last_date=${isoD(to)}&tz=Europe/Berlin`).then(r => r.json()),
    fetch(`https://api.brightsky.dev/alerts?lat=${o.lat}&lon=${o.lon}`).then(r => r.json()),
    get(ref(db, "schulausfall/staedte/" + slug(o.city))).then(s => s.val() || {}).catch(() => ({})),
    o.school ? get(ref(db, "schulausfall/schulen/" + slug(o.school))).then(s => s.val() || {}).catch(() => ({})) : Promise.resolve({}),
  ]);
  // die nächsten drei Schultage (Mo bis Fr)
  const schoolDs = [];
  for (let i = 0; schoolDs.length < 3 && i < 14; i++) {
    const ds = isoD(new Date(Date.now() + i * 864e5));
    const wd = new Date(ds + "T12:00:00").getDay();
    if (wd !== 0 && wd !== 6) schoolDs.push(ds);
  }
  const weekend = [0, 6].includes(new Date(isoD(new Date()) + "T12:00:00").getDay());
  const days = schoolDs.map(ds => {
    const hrs = (w.weather || []).filter(x => isoD(new Date(x.timestamp)) === ds);
    const temps = hrs.map(x => x.temperature).filter(x => x != null);
    const tmin = temps.length ? Math.min(...temps) : null, tmax = temps.length ? Math.max(...temps) : null;
    const prSum = hrs.reduce((s, x) => s + (x.precipitation || 0), 0);
    const gusts = hrs.map(x => x.wind_gust ?? x.wind_speed).filter(x => x != null);
    const windMax = gusts.length ? Math.max(...gusts) : null;
    const school = hrs.filter(x => SCHOOL_H.includes(new Date(x.timestamp).getHours()));
    const glatte = school.some(x => x.temperature != null && x.temperature <= 1 && ((x.precipitation || 0) > 0 || ["sleet", "snow"].includes(x.condition)));
    const start = new Date(ds + "T00:00:00").getTime(), end = start + 864e5;
    const al = (a.alerts || []).filter(x => {
      const on = new Date(x.onset).getTime(), ex = new Date(x.expires).getTime();
      return on < end && ex > start && WX.test((x.event_de || "") + " " + (x.headline_de || ""));
    });
    const mans = [];
    if (sb[ds]) mans.push({ ...sb[ds], src: "Schule" });
    if (sa[ds]) mans.push({ ...sa[ds], src: "Stadt" });
    let cls = "unwahrscheinlich", why = "Keine relevante Wetterwarnung für diesen Tag.";
    const ov = mans.find(m => KEYS.includes(m.status));
    if (ov) { cls = ov.status; why = ov.titel || ov.grund || STAT[ov.status][0] + " (vom Admin gemeldet)"; }
    else if (mans.length) { cls = "ausfall"; why = mans.map(m => m.titel || m.grund || "Ausfall gemeldet").join(" · "); }
    else if (al.some(x => x.severity === "severe" || x.severity === "extreme")) { cls = "sehr"; why = "Markante Wetterwarnung (Stufe 3 oder 4) für Glätte, Sturm oder Schnee."; }
    else if (al.some(x => x.severity === "moderate" && GLATT.test((x.event_de || "") + " " + (x.headline_de || "")))) { cls = "sehr"; why = "Warnung (Stufe 2) vor Glätte, Schnee oder Sturm."; }
    else if (glatte) { cls = "moeglich"; why = "Während der Schulzeit um 0 °C mit Niederschlag. Glätte ist möglich, aber keine offizielle Warnung."; }
    return { ds, cls, why, tmin, tmax, prSum, windMax, school, al, mans };
  });
  return { days, updated: new Date(), weekend, o };
}

function alertHtml(y) {
  const from = y.onset ? hhmm(new Date(y.onset)) : "", to = y.expires ? hhmm(new Date(y.expires)) : "";
  const desc = (y.description_de || "").replace(/\s+/g, " ").slice(0, 320);
  return `<div class="pg-al"><b>${esc(LVL[y.severity] || "Warnung")}: ${esc(y.headline_de || y.event_de || "")}</b>${from || to ? `<div class="pg-sub">Gültig ${from ? "ab " + from : ""}${to ? " bis " + to : ""} Uhr</div>` : ""}${desc ? `<div style="margin-top:4px">${esc(desc)}${(y.description_de || "").length > 320 ? " …" : ""}</div>` : ""}</div>`;
}
function manualHtml(m) {
  const st = KEYS.includes(m.status) ? m.status : "ausfall";
  const [lbl, col] = STAT[st];
  const text = m.beschreibung || m.grund || "";
  const extra = [m.stunden ? "Stunden: " + m.stunden : "", m.klassen ? "Klassen: " + m.klassen : ""].filter(Boolean).join(" · ");
  return `<div class="pg-manual" style="--m:${col}"><div class="pg-mtag" style="color:${col}">${esc(lbl.toUpperCase())} · ${esc(m.src)}</div><b>${esc(m.titel || "Unterricht fällt aus")}</b>${text ? `<div style="margin-top:4px;line-height:1.45">${esc(text)}</div>` : ""}<div class="pg-sub">${m.datum ? esc(dayLbl(m.datum)) : ""}${extra ? (m.datum ? " · " : "") + esc(extra) : ""}</div></div>`;
}
function hourTable(hrs) {
  if (!hrs.length) return '<div class="pg-sub">Keine Stundenwerte verfügbar.</div>';
  return `<div class="pg-wrapx"><table class="pg-table"><tr><th>Uhr</th><th>Temp.</th><th>Regen</th><th>Wind</th><th>Böen</th><th>Wetter</th></tr>${hrs.map(x => `<tr><td>${hhmm(new Date(x.timestamp))}</td><td>${num(x.temperature, 0)} °C</td><td>${num(x.precipitation)} mm</td><td>${num(x.wind_speed, 0)} km/h</td><td>${num(x.wind_gust ?? x.wind_speed, 0)} km/h</td><td>${esc(COND[x.condition] || "–")}</td></tr>`).join("")}</table></div>`;
}

// Darstellung: gleiche Karten überall
export function renderPrognose(root, o, data, opts = {}) {
  const { days, updated, weekend } = data;
  const compact = !!opts.compact;
  const title = (o.school ? o.school + " · " : "") + o.city;
  const tags = days.map(x => { const [l, c] = STAT[x.cls]; return `<span class="pg-tag" style="color:${c}">${dayLbl(x.ds).split(",")[0]}: ${l}</span>`; }).join("");
  const cards = days.map(x => {
    const [l, c] = STAT[x.cls];
    const wx = [x.al.length ? `${x.al.length} Warnung(en)` : "keine Warnung", x.glatte ? "" : ""].filter(Boolean).join(" · ");
    const det = [x.tmin != null ? `Tiefstwert ${num(x.tmin, 0)} °C` : "", `Niederschlag ${num(x.prSum)} mm`, x.windMax != null ? `Böen bis ${Math.round(x.windMax)} km/h` : ""].filter(Boolean).join(" · ");
    return `<div class="pg-day">
      <span class="pg-bar" style="background:${c}"></span>
      <div class="pg-dayhead"><b>${dayLbl(x.ds)}</b><span style="color:${c};font-weight:700">${l}</span></div>
      <div class="pg-sub" style="margin-top:6px;line-height:1.45">${esc(x.why)}</div>
      <div class="pg-tiles">
        <div class="pg-tile"><small>Temperatur</small><b>${num(x.tmin, 0)} bis ${num(x.tmax, 0)} °C</b></div>
        <div class="pg-tile"><small>Niederschlag</small><b>${num(x.prSum)} mm</b></div>
        <div class="pg-tile"><small>Böen max.</small><b>${num(x.windMax, 0)} km/h</b></div>
        <div class="pg-tile"><small>Wetterlage</small><b>${esc(wx)}</b></div>
      </div>
      ${x.al.map(alertHtml).join("")}
      ${x.mans.map(manualHtml).join("")}
      ${compact ? "" : `<details class="pg-details"><summary>Stundenwerte während der Schulzeit (7–13 Uhr)</summary>${hourTable(x.school)}</details><div class="pg-sub" style="font-size:.75rem;margin-top:6px">${det}</div>`}
    </div>`;
  }).join("");
  root.innerHTML = `<div class="pg-root">
    <div class="pg-head">
      <div><div class="pg-where">${esc(title)}</div><div class="pg-sub">Stand ${hhmm(updated)} Uhr</div>
        ${weekend ? '<div class="pg-sub" style="margin-top:6px">Heute ist Wochenende, kein Schulbetrieb. Angezeigt werden die nächsten Schultage.</div>' : ""}</div>
      <div class="pg-tags">${tags}</div>
    </div>
    <div class="pg-days">${cards}</div>
    <div class="pg-foot">Quellen: Deutscher Wetterdienst (DWD) über Bright Sky. Gemeldete Ausfälle werden von der Schule, der Stadt oder dem Admin eingetragen. Das ist eine Orientierung, keine verbindliche Auskunft.</div></div>`;
}
