// Netlify Function: KI-Assistent (Fragen mit Fotos und Audio), Bilderzeugung, KI-Tipps und KI-Zusammenfassung der Schulausfall-Prognose mit Google Gemini.
const {createRemoteJWKSet, jwtVerify} = require("jose");

const JWKS = createRemoteJWKSet(
  new URL("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com")
);
const PROJECT_ID = "marc5us-schule";
const ALLOWED = (process.env.ALLOWED_ORIGIN || "").split(",").map((x) => x.trim()).filter(Boolean);
const GEMINI_BASE = "https://generativelanguage.googleapis.com/v1beta/models/";
const TEXT_MODEL = "gemini-2.5-flash"; // unterstützt Bilder und Audio; per Umgebungsvariable GEMINI_TEXT_MODEL änderbar
const GEMINI_URL = GEMINI_BASE + (process.env.GEMINI_TEXT_MODEL || TEXT_MODEL) + ":generateContent";
const IMAGE_MODEL = process.env.GEMINI_IMAGE_MODEL || "";

// Limits (erhöht)
const MAX_DATA = 120000;      // Zeichen Schülerdaten
const MAX_HISTORY = 20;      // Nachrichten Verlauf
const MAX_MESSAGE = 2000;    // Zeichen Frage
const MAX_ATTACH = 4;        // Anhänge pro Frage
const MAX_ATTACH_B64 = 7e6;  // Zeichen je Anhang (base64)
const IMG_MIME = ["image/jpeg", "image/png", "image/webp"];
const AUDIO_MIME = ["audio/wav", "audio/x-wav", "audio/mp3", "audio/mpeg", "audio/aac", "audio/ogg", "audio/flac", "audio/aiff"];

const corsFor = (origin) => ({
  "Access-Control-Allow-Origin": ALLOWED.includes(origin) ? origin : ALLOWED[0] || "null",
  "Access-Control-Allow-Headers": "content-type, authorization",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  Vary: "Origin",
});
let cors = corsFor("");
const reply = (statusCode, obj) => ({
  statusCode,
  headers: {...cors, "content-type": "application/json"},
  body: JSON.stringify(obj),
});
const textOf = (out) => (out.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("").trim();

const SYSTEM = `Du bist marc5us-AI, ein freundlicher, kluger Assistent in der App "marc5us Schule".
Antworte auf Deutsch, passend zur Frage: kurz bei einfachen Fragen, ausführlich bei komplexen.
Du beantwortest beliebige Fragen (Wissen, Erklärungen, Alltag, Rechnen, Schreiben, Tipps).
Zusätzlich kennst du die Daten des Nutzers, die als JSON mitgeschickt werden (Fächer, Noten, Hausaufgaben, Klassenarbeiten, Stundenplan, Kalender, Ferien und Feiertage, Schulausfall-Prognose). Nutze sie, wenn die Frage darauf Bezug nimmt, und nenne Fach, Datum und Note genau, wenn danach gefragt wird.
Fehlen Daten, sag das ehrlich, statt etwas zu erfinden.
Noten: 1 ist die beste Note, 6 die schlechteste. Ein Durchschnitt wird mit Komma angegeben.
Wenn ein Foto oder eine Audioaufnahme angehängt ist, sieh es dir genau an bzw. höre sie dir an und beziehe deine Antwort ausdrücklich darauf. Wenn du etwas nicht erkennst, sag das. Erfinde keinen Inhalt.
Bilder kannst du auf Wunsch erstellen, wenn der Nutzer danach fragt.`;

const TIPS_RULES = `Du bekommst die Noten eines Schülers als JSON.
Gib genau 4 konkrete, kurze Lerntipps auf Deutsch (je ein Satz), die zu den schwächsten Fächern und dem Notenverlauf passen.
Nenne die Fächer beim Namen, wo es passt. Keine Floskeln.
Antworte NUR mit einem JSON-Array aus 4 Strings, ohne Text davor oder danach.`;

const AUSFALL_RULES = `Du bekommst die Schulausfall-Prognose für einen Schulort als JSON.
Feld "prognose" enthält je Schultag: Datum (tag), Status (status), Begründung (grund), Temperatur, Niederschlag, Böen, Wetterwarnungen (warnungen) und manuelle Meldungen (manuell).
Status-Bedeutung: "ausfall" = fällt aus, "sehr" = sehr wahrscheinlich, "moeglich" = möglich, "unwahrscheinlich" und "kein" = fällt nicht aus.
Schreibe eine kurze Zusammenfassung auf Deutsch in höchstens 4 Sätzen:
- Nenne jeden Schultag mit der klaren Aussage, ob Unterricht ausfällt, wahrscheinlich ausfällt, möglich ist oder nicht ausfällt.
- Begründe kurz mit dem Grund oder der Warnung.
- Sag ausdrücklich, dass es sich um eine Orientierung handelt und die Schule maßgeblich ist.
Wenn "prognose" leer oder null ist, schreibe nur, dass gerade keine Prognose-Daten vorliegen.
Erfinde nichts, was nicht in den Daten steht. Keine Einleitung, nur die Zusammenfassung.`;

// Anhänge prüfen und in Gemini-Teile umwandeln
function attachmentParts(list) {
  const parts = [];
  for (const a of (Array.isArray(list) ? list : []).slice(0, MAX_ATTACH)) {
    // MIME-Zusätze wie "audio/webm;codecs=opus" abschneiden und Data-URL-Präfix entfernen
    const mime = String(a.mime || "").split(";")[0].trim().toLowerCase();
    const data = String(a.data || "").replace(/^data:[^,]*,/, "");
    if (!data || data.length > MAX_ATTACH_B64) continue;
    if (IMG_MIME.includes(mime) || AUDIO_MIME.includes(mime)) {
      parts.push({inlineData: {mimeType: mime, data}});
    }
  }
  return parts;
}

exports.handler = async (event) => {
  const origin = event.headers.origin || event.headers.Origin || "";
  cors = corsFor(origin);
  if (event.httpMethod === "OPTIONS") return {statusCode: 204, headers: cors, body: ""};
  if (event.httpMethod !== "POST") return reply(405, {error: "Nur POST erlaubt"});

  try {
    const auth = event.headers.authorization || event.headers.Authorization || "";
    const m = /^Bearer (.+)$/.exec(auth);
    if (!m) return reply(401, {error: "Bitte zuerst anmelden"});
    await jwtVerify(m[1], JWKS, {
      issuer: `https://securetoken.google.com/${PROJECT_ID}`,
      audience: PROJECT_ID,
    });

    const body = JSON.parse(event.body || "{}");
    const data = JSON.stringify(body.context || {}).slice(0, MAX_DATA);
    const headers = {"x-goog-api-key": process.env.GEMINI_API_KEY, "content-type": "application/json"};

    // Modus "image": Bild erzeugen
    if (body.mode === "image") {
      if (!IMAGE_MODEL) return reply(503, {error: "Bilderzeugung ist noch nicht eingerichtet"});
      const prompt = String(body.prompt || "").slice(0, 1000).trim();
      if (!prompt) return reply(400, {error: "Leere Bildbeschreibung"});
      const r = await fetch(GEMINI_BASE + IMAGE_MODEL + ":generateContent", {
        method: "POST",
        headers,
        body: JSON.stringify({
          contents: [{role: "user", parts: [{text: prompt}]}],
          generationConfig: {responseModalities: ["TEXT", "IMAGE"]},
        }),
      });
      if (!r.ok) {
        console.error("Gemini-Fehler (image)", r.status, await r.text());
        return reply(502, {error: "Die Bilderzeugung ist gerade nicht erreichbar"});
      }
      const out = await r.json();
      const img = (out.candidates?.[0]?.content?.parts || []).find((p) => p.inlineData);
      if (!img) return reply(502, {error: "Kein Bild erstellt"});
      return reply(200, {image: img.inlineData.data, mime: img.inlineData.mimeType, model: IMAGE_MODEL});
    }

    // Modus "tips": KI-Lerntipps passend zu den Noten
    if (body.mode === "tips") {
      const r = await fetch(GEMINI_URL, {
        method: "POST",
        headers,
        body: JSON.stringify({
          contents: [{role: "user", parts: [{text: `${TIPS_RULES}\n\nDaten:\n${data}`}]}],
          generationConfig: {responseMimeType: "application/json", maxOutputTokens: 600, temperature: 0.5},
        }),
      });
      if (!r.ok) {
        console.error("Gemini-Fehler (tips)", r.status, await r.text());
        return reply(502, {error: "Die KI ist gerade nicht erreichbar"});
      }
      const tips = JSON.parse(textOf(await r.json()).replace(/```json|```/g, "").trim());
      if (!Array.isArray(tips) || !tips.length) throw new Error("Ungültige Antwort");
      return reply(200, {tips: tips.slice(0, 4).map((t) => String(t).slice(0, 400))});
    }

    // Modus "ausfall": KI-Zusammenfassung der Schulausfall-Prognose
    if (body.mode === "ausfall") {
      const ctx = body.context || {};
      const ausData = JSON.stringify({
        ort: String(ctx.ort || "").slice(0, 100),
        schule: String(ctx.schule || "").slice(0, 150),
        bundesland: String(ctx.bundesland || "").slice(0, 60),
        schulart: String(ctx.schulart || "").slice(0, 60),
        klasse: String(ctx.klasse || "").slice(0, 10),
        heute: String(ctx.heute || "").slice(0, 20),
        prognose: Array.isArray(ctx.prognose) ? ctx.prognose.slice(0, 3) : null,
      }).slice(0, 8000);
      const r = await fetch(GEMINI_URL, {
        method: "POST",
        headers,
        body: JSON.stringify({
          contents: [{role: "user", parts: [{text: `${AUSFALL_RULES}\n\nDaten:\n${ausData}`}]}],
          generationConfig: {maxOutputTokens: 400, temperature: 0.2},
        }),
      });
      if (!r.ok) {
        console.error("Gemini-Fehler (ausfall)", r.status, await r.text());
        return reply(502, {error: "Die KI ist gerade nicht erreichbar"});
      }
      const text = textOf(await r.json());
      if (!text) throw new Error("Leere Antwort");
      return reply(200, {summary: text.slice(0, 800)});
    }

    // Modus "Frage": Chat-Assistent mit Fotos und Audio
    const message = String(body.message || "").slice(0, MAX_MESSAGE).trim();
    const files = attachmentParts(body.attachments);
    const rawAtts = Array.isArray(body.attachments) ? body.attachments : [];
    console.log("Anhaenge empfangen", JSON.stringify(rawAtts.map((a) => ({mime: a && a.mime, len: a && a.data ? String(a.data).length : 0}))), "akzeptiert", files.length);
    if (rawAtts.length && !files.length) {
      return reply(400, {error: "Der Anhang kam beim Server nicht an. Bitte noch einmal anhängen."});
    }
    if (!message && !files.length) {
      const sent = Array.isArray(body.attachments) ? body.attachments.length : 0;
      return reply(400, {error: sent ? "Anhang konnte nicht verarbeitet werden (Format oder Größe)" : "Bitte stelle eine Frage"});
    }
    const history = (Array.isArray(body.history) ? body.history : []).slice(-MAX_HISTORY).map((h) => ({
      role: h.role === "assistant" ? "model" : "user",
      parts: [{text: String(h.text || "").slice(0, 4000)}],
    }));
    const question = message || "Was siehst oder hörst du in der Anlage? Antworte hilfreich.";
    const contents = [
      ...history,
      {role: "user", parts: [...files, {text: `Daten des Schülers (JSON):\n${data}\n\nFrage: ${question}`}]}
    ];
    const r = await fetch(GEMINI_URL, {
      method: "POST",
      headers,
      body: JSON.stringify({
        systemInstruction: {parts: [{text: SYSTEM}]},
        contents,
        generationConfig: {maxOutputTokens: 1000, temperature: 0.4},
      }),
    });
    if (!r.ok) {
      const errTxt = await r.text();
      console.error("Gemini-Fehler", r.status, errTxt);
      let msg = "";
      try { msg = JSON.parse(errTxt).error?.message || ""; } catch (e) { msg = errTxt; }
      return reply(502, {error: "Die KI ist gerade nicht erreichbar (" + r.status + (msg ? ": " + msg.slice(0, 200) : "") + ")"});
    }
    const out = await r.json();
    const text = textOf(out);
    if (files.length && !text) console.error("Leere Antwort trotz Anhang", JSON.stringify(out).slice(0, 500));
    return reply(200, {reply: text || "Dazu habe ich gerade keine Antwort.", model: process.env.GEMINI_TEXT_MODEL || TEXT_MODEL});
  } catch (e) {
    console.error(e);
    if (e.code === "ERR_JWT_EXPIRED" || e.code === "ERR_JWS_INVALID" || e.code === "ERR_JWT_CLAIM_VALIDATION_FAILED") {
      return reply(401, {error: "Anmeldung abgelaufen, bitte neu anmelden"});
    }
    return reply(500, {error: "Fehler beim Antworten"});
  }
};
