// Netlify Function: KI-Assistent (Fragen mit Fotos und Audio), Bilderzeugung, KI-Tipps und KI-Zusammenfassung der Schulausfall-Prognose mit Google Gemini.
const {createRemoteJWKSet, jwtVerify} = require("jose");
const {askGroq} = require("./groq");

const JWKS = createRemoteJWKSet(
  new URL("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com")
);
const PROJECT_ID = "marc5us-schule";
const ALLOWED = (process.env.ALLOWED_ORIGIN || "").split(",").map((x) => x.trim()).filter(Boolean);
const GEMINI_BASE = "https://generativelanguage.googleapis.com/v1beta/models/";
const TEXT_MODEL = "gemini-3.5-flash-lite";
const GEMINI_URL = GEMINI_BASE + (process.env.GEMINI_TEXT_MODEL || TEXT_MODEL) + ":generateContent";
const IMAGE_MODEL = process.env.GEMINI_IMAGE_MODEL || "";

// Limits (erhöht)
const MAX_DATA = 60000;      // Zeichen Schülerdaten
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

// Gemini-Aufruf für Text. Gibt den Text zurück, oder null, wenn Gemini nicht antwortet.
async function tryGemini(url, headers, payload, label) {
  try {
    const r = await fetch(url, {method: "POST", headers, body: JSON.stringify(payload)});
    if (r.ok) return textOf(await r.json());
    console.error(`Gemini-Fehler (${label})`, r.status, await r.text());
  } catch (e) {
    console.error(`Gemini-Netzwerkfehler (${label})`, e.message);
  }
  return null;
}

// Groq-Fallback: gleiche Aufgabe, Verlauf im OpenAI-Format
async function fallbackGroq(system, userText, history = []) {
  const messages = [{role: "system", content: system}];
  for (const h of history) {
    messages.push({role: h.role === "model" ? "assistant" : "user", content: h.parts[0].text});
  }
  messages.push({role: "user", content: userText});
  return askGroq(messages, {maxTokens: 1000, temperature: 0.4});
}

const SYSTEM = `Du bist marc5us-AI, ein freundlicher Assistent in der Schul-App eines Schülers.
Antworte auf Deutsch, kurz und verständlich.
Du bekommst die Daten des Schülers als JSON (Name, Fächer, Noten, Hausaufgaben, Klassenarbeiten, Stundenplan).
Beantworte Fragen zu diesen Daten genau und nenne Fach, Datum und Note, wenn danach gefragt wird.
Fehlen Daten, sag das ehrlich, statt etwas zu erfinden.
Noten: 1 ist die beste Note, 6 die schlechteste. Ein Durchschnitt wird mit Komma angegeben.
Fotos und Audioaufnahmen kannst du ansehen beziehungsweise anhören und dazu antworten.
Bilder kannst du auf Wunsch erstellen, wenn der Schüler danach fragt.
Bei allgemeinen Fragen (Erklärungen, Lerntipps) hilfst du gern, bleibst aber beim Thema Schule und Lernen.`;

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
      let raw = await tryGemini(GEMINI_URL, headers, {
        contents: [{role: "user", parts: [{text: `${TIPS_RULES}\n\nDaten:\n${data}`}]}],
        generationConfig: {responseMimeType: "application/json", maxOutputTokens: 600, temperature: 0.5},
      }, "tips");
      if (raw === null) raw = await fallbackGroq(TIPS_RULES, `Daten:\n${data}`);
      const tips = JSON.parse(raw.replace(/```json|```/g, "").trim());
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
      let text = await tryGemini(GEMINI_URL, headers, {
        contents: [{role: "user", parts: [{text: `${AUSFALL_RULES}\n\nDaten:\n${ausData}`}]}],
        generationConfig: {maxOutputTokens: 400, temperature: 0.2},
      }, "ausfall");
      if (text === null) text = await fallbackGroq(AUSFALL_RULES, `Daten:\n${ausData}`);
      if (!text) throw new Error("Leere Antwort");
      return reply(200, {summary: text.slice(0, 800)});
    }

    // Modus "Frage": Chat-Assistent mit Fotos und Audio
    const message = String(body.message || "").slice(0, MAX_MESSAGE).trim();
    const files = attachmentParts(body.attachments);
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
    const payload = {
      systemInstruction: {parts: [{text: SYSTEM}]},
      contents,
      generationConfig: {maxOutputTokens: 1000, temperature: 0.4},
    };
    let text = await tryGemini(GEMINI_URL, headers, payload, "Frage");
    let model = TEXT_MODEL;
    if (text === null) {
      // Groq kann keine Fotos oder Audio verarbeiten, daher nur bei reinen Textfragen
      if (files.length) return reply(502, {error: "Die KI ist gerade nicht erreichbar"});
      text = await fallbackGroq(SYSTEM, `Daten des Schülers (JSON):\n${data}\n\nFrage: ${question}`, history);
      model = "groq";
    }
    return reply(200, {reply: text || "Dazu habe ich gerade keine Antwort.", model});
  } catch (e) {
    console.error(e);
    if (e.code === "ERR_JWT_EXPIRED" || e.code === "ERR_JWS_INVALID" || e.code === "ERR_JWT_CLAIM_VALIDATION_FAILED") {
      return reply(401, {error: "Anmeldung abgelaufen, bitte neu anmelden"});
    }
    return reply(500, {error: "Fehler beim Antworten"});
  }
};
