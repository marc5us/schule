// Netlify Function: erstellt Übungsaufgaben + Lösungen mit Google Gemini.
// Läuft kostenlos ohne Blaze. Der Schlüssel steht als Umgebungsvariable bei Netlify.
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

// Erlaubte Werte für Schulart und Bundesland (Schutz vor beliebigen Eingaben)
const SCHULARTEN = ["Grundschule", "Mittelschule", "Realschule", "Gymnasium", "Gesamtschule", "Berufsschule", "Förderschule", "Sonstige"];
const BUNDESLAENDER = ["Baden-Württemberg", "Bayern", "Berlin", "Brandenburg", "Bremen", "Hamburg", "Hessen",
  "Mecklenburg-Vorpommern", "Niedersachsen", "Nordrhein-Westfalen", "Rheinland-Pfalz", "Saarland", "Sachsen",
  "Sachsen-Anhalt", "Schleswig-Holstein", "Thüringen"];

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
    const grade = clean(body.grade, 10) || clean(body.klasse, 10);
    const schulart = SCHULARTEN.includes(body.schulart) ? body.schulart : "";
    const bundesland = BUNDESLAENDER.includes(body.bundesland) ? body.bundesland : "";
    const level = ["leicht", "mittel", "schwer"].includes(body.level) ? body.level : "mittel";
    const count = Math.min(8, Math.max(2, parseInt(body.count, 10) || 5));
    if (!topic) return reply(400, {error: "Thema fehlt"});

    const schulBlock = [
      schulart ? `Schulart: ${schulart}` : "",
      bundesland ? `Bundesland: ${bundesland}` : "",
    ].filter(Boolean).join("\n");

    const prompt = `Erstelle ein Übungsblatt auf Deutsch.
Fach: ${subject}
Thema: ${topic}
Klassenstufe: ${grade || "unbekannt"}
${schulBlock ? schulBlock + "\n" : ""}Schwierigkeit: ${level}
Anzahl Aufgaben: ${count}

Regeln:
- Aufgaben altersgerecht für die Klassenstufe${schulart ? " und die Schulart " + schulart : ""}, abwechslungsreich, mit klarer Fragestellung.
- Orientiere dich an üblichen Inhalten des Faches in dieser Klassenstufe${bundesland ? " in " + bundesland : ""}. Nenne keine Lehrplan-Nummern und erfinde keine Vorgaben.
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
          maxOutputTokens: 4000,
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
