// Netlify Function: KI-Assistent (Fragen), KI-Tipps (Noten) und KI-Zusammenfassung der Schulausfall-Prognose mit Google Gemini.
const {createRemoteJWKSet, jwtVerify} = require("jose");

const JWKS = createRemoteJWKSet(
  new URL("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com")
);
const PROJECT_ID = "marc5us-schule";
const ALLOWED = (process.env.ALLOWED_ORIGIN || "").split(",").map((x) => x.trim()).filter(Boolean);
const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent";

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
    const data = JSON.stringify(body.context || {}).slice(0, 12000);
    const headers = {"x-goog-api-key": process.env.GEMINI_API_KEY, "content-type": "application/json"};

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
      const out = await r.json();
      const text = (out.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("");
      const tips = JSON.parse(text.replace(/```json|```/g, "").trim());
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
      const out = await r.json();
      const text = (out.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("").trim();
      if (!text) throw new Error("Leere Antwort");
      return reply(200, {summary: text.slice(0, 800)});
    }

    // Modus "Frage": Chat-Assistent
    const message = String(body.message || "").slice(0, 1000).trim();
    if (!message) return reply(400, {error: "Leere Frage"});
    const history = (Array.isArray(body.history) ? body.history : []).slice(-8).map((h) => ({
      role: h.role === "assistant" ? "model" : "user",
      parts: [{text: String(h.text || "").slice(0, 2000)}],
    }));
    const contents = [
      ...history,
      {role: "user", parts: [{text: `Daten des Schülers (JSON):\n${data}\n\nFrage: ${message}`}]},
    ];
    const r = await fetch(GEMINI_URL, {
      method: "POST",
      headers,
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
