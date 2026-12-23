// Groq als zusätzlicher KI-Anbieter (OpenAI-kompatible API).
// Liegt im Netlify-Ordner neben chat.js. Schlüssel nur als Umgebungsvariable:
// Netlify → Site settings → Environment variables → GROQ_API_KEY

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL = process.env.GROQ_MODEL || 'llama-3.3-70b-versatile';

// messages: [{ role: 'system'|'user'|'assistant', content: '...' }]
async function askGroq(messages, { maxTokens = 1024, temperature = 0.4 } = {}) {
  const key = process.env.GROQ_API_KEY;
  if (!key) throw new Error('GROQ_API_KEY fehlt');

  const r = await fetch(GROQ_URL, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: 'Bearer ' + key,
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages,
      max_tokens: maxTokens,
      temperature,
    }),
  });

  const j = await r.json().catch(() => ({}));
  if (!r.ok) {
    const err = new Error('Groq ' + r.status + ': ' + (j.error?.message || 'Fehler'));
    err.status = r.status;
    throw err;
  }
  const text = j.choices?.[0]?.message?.content;
  if (!text) throw new Error('Groq: leere Antwort');
  return text.trim();
}

// Fallback: erst Gemini (primaryFn), bei Fehler oder Limit dann Groq.
// primaryFn: async () => string   (deine bestehende Gemini-Funktion)
// groqMessages: gleiche Nachrichten im Groq-Format
async function withGroqFallback(primaryFn, groqMessages, opts) {
  try {
    return { text: await primaryFn(), provider: 'gemini' };
  } catch (e) {
    console.warn('Gemini fehlgeschlagen, nutze Groq:', e.message);
    return { text: await askGroq(groqMessages, opts), provider: 'groq' };
  }
}

module.exports = { askGroq, withGroqFallback };
