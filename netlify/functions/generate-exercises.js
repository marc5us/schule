// Netlify Function: erstellt Übungsaufgaben + Lösungen mit der Claude API.
// Läuft kostenlos ohne Blaze. Nutzt die Google Gemini API. Der Schlüssel steht als Umgebungsvariable bei Netlify.
const {createRemoteJWKSet, jwtVerify} = require("jose");

const JWKS = createRemoteJWKSet(
  new URL("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com")
);
// Die Projekt-ID ist kein Geheimnis (steht ohnehin in der index.html)
const PROJECT_ID = "marc5us-schule";
// Erlaubte Seiten, getrennt durch Komma, z. B. "https://marc5us.github.io,https://marc5us-schule.web.app"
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
const clean = (v, max) => String(v || "").replace(/[<>]/g, "").trim().slice(0, max);

exports.handler = async (event) => {
  const origin = event.headers.origin || event.headers.Origin || "";
  cors = corsFor(origin);
  if (event.httpMethod === "OPTIONS") return {statusCode: 204, headers: cors, body: ""};
  if (event.httpMethod !== "POST") return reply(405, {error: "Nur POST erlaubt"});

  try {
    // Firebase-ID-Token prüfen: nur angemeldete Nutzer
    const auth = event.headers.authorization || event.headers.Authorization || "";
    const m = /^Bearer (.+)$/.exec(auth);
    if (!m) return reply(401, {error: "Bitte zuerst anmelden"});
    await jwtVerify(m[1], JWKS, {
      issuer: `https://securetoken.google.com/${PROJECT_ID}`,
      audience: PROJECT_ID,
    });

    const body = JSON.parse(event.body || "{}");
    const subject = clean(body.subject, 60) || "Allgemein";
    const topic = clean(body.topic, 120);
    const grade = clean(body.grade, 10);
    const level = ["leicht", "mittel", "schwer"].includes(body.level) ? body.level : "mittel";
    const count = Math.min(5, Math.max(2, parseInt(body.count, 10) || 5));
    if (!topic) return reply(400, {error: "Thema fehlt"});

    const prompt = `Erstelle ein Übungsblatt auf Deutsch.
Fach: ${subject}
Thema: ${topic}
Klassenstufe: ${grade || "unbekannt"}
Schwierigkeit: ${level}
Anzahl Aufgaben: ${count}

Regeln:
- Aufgaben altersgerecht für die Klassenstufe, abwechslungsreich, mit klarer Fragestellung.
- Schreibe Formeln und Rechnungen in Klartext (z. B. "x^2", "1/2", "Wurzel aus 16"), keine Sonderzeichen wie ≤, √, →.
- Die Lösungen sind vollständig und nachvollziehbar (Rechenweg bzw. Begründung), aber kurz.

Antworte NUR mit gültigem JSON in genau diesem Format, ohne Text davor oder danach und ohne Markdown:
{"title": "Übungsblatt: ...", "tasks": [{"nr": 1, "text": "..."}], "solutions": [{"nr": 1, "text": "..."}]}`;

    const model = "gemini-3.5-flash-lite";
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: {
        "x-goog-api-key": process.env.GEMINI_API_KEY,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        contents: [{parts: [{text: prompt}]}],
        generationConfig: {
          responseMimeType: "application/json",
          maxOutputTokens: 2500,
          temperature: 0.7,
        },
      }),
    });
    if (!r.ok) {
      console.error("Gemini-Fehler", r.status, await r.text());
      return reply(502, {error: "Die KI ist gerade nicht erreichbar"});
    }
    const data = await r.json();
    const text = (data.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("");
    const parsed = JSON.parse(text.replace(/```json|```/g, "").trim());
    if (!Array.isArray(parsed.tasks) || !Array.isArray(parsed.solutions)) throw new Error("Ungültiges Format");

    return reply(200, {
      title: clean(parsed.title, 120) || `Übungsblatt: ${topic}`,
      tasks: parsed.tasks.map((t, i) => ({nr: i + 1, text: clean(t.text, 1500)})),
      solutions: parsed.solutions.map((t, i) => ({nr: i + 1, text: clean(t.text, 1500)})),
    });
  } catch (e) {
    console.error(e);
    if (e.code === "ERR_JWT_EXPIRED" || e.code === "ERR_JWS_INVALID" || e.code === "ERR_JWT_CLAIM_VALIDATION_FAILED") {
      return reply(401, {error: "Anmeldung abgelaufen, bitte neu anmelden"});
    }
    return reply(500, {error: "Fehler beim Erstellen"});
  }
};
