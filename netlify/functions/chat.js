// Netlify Function: KI-Assistent für Noten, Fächer und Hausaufgaben (Google Gemini).
const {createRemoteJWKSet, jwtVerify} = require("jose");

const JWKS = createRemoteJWKSet(
  new URL("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com")
);
const PROJECT_ID = "marc5us-schule";
const ALLOWED = (process.env.ALLOWED_ORIGIN || "").split(",").map((x) => x.trim()).filter(Boolean);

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

const SYSTEM = `Du bist ein freundlicher Lern-Assistent in einer Schul-App für einen Schüler.
Antworte auf Deutsch, kurz und verständlich.
Du bekommst die Daten des Schülers als JSON (Fächer, Noten, offene Hausaufgaben, Klassenarbeiten).
Beantworte Fragen zu diesen Daten genau und nenne Fach, Datum und Note, wenn danach gefragt wird.
Fehlen Daten, sag das ehrlich, statt etwas zu erfinden.
Noten: 1 ist die beste Note, 6 die schlechteste. Ein Durchschnitt wird mit Komma angegeben.
Bei allgemeinen Fragen (Erklärungen, Lerntipps) hilfst du gern, bleibst aber beim Thema Schule und Lernen.`;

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
    const message = String(body.message || "").slice(0, 1000).trim();
    if (!message) return reply(400, {error: "Leere Frage"});
    const history = (Array.isArray(body.history) ? body.history : []).slice(-8).map((h) => ({
      role: h.role === "assistant" ? "model" : "user",
      parts: [{text: String(h.text || "").slice(0, 2000)}],
    }));
    const data = JSON.stringify(body.context || {}).slice(0, 12000);

    const contents = [
      ...history,
      {role: "user", parts: [{text: `Daten des Schülers (JSON):\n${data}\n\nFrage: ${message}`}]},
    ];

    const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent", {
      method: "POST",
      headers: {"x-goog-api-key": process.env.GEMINI_API_KEY, "content-type": "application/json"},
      body: JSON.stringify({
        systemInstruction: {parts: [{text: SYSTEM}]},
        contents,
        generationConfig: {maxOutputTokens: 800, temperature: 0.4},
      }),
    });
    if (!r.ok) {
      console.error("Gemini-Fehler", r.status, await r.text());
      return reply(502, {error: "Die KI ist gerade nicht erreichbar"});
    }
    const out = await r.json();
    const text = (out.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("").trim();
    return reply(200, {reply: text || "Dazu habe ich gerade keine Antwort."});
  } catch (e) {
    console.error(e);
    if (e.code === "ERR_JWT_EXPIRED" || e.code === "ERR_JWS_INVALID" || e.code === "ERR_JWT_CLAIM_VALIDATION_FAILED") {
      return reply(401, {error: "Anmeldung abgelaufen, bitte neu anmelden"});
    }
    return reply(500, {error: "Fehler beim Antworten"});
  }
};
