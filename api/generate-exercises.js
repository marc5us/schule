// Vercel-Adapter: nutzt die Logik aus lib/generate-exercises.js
const {handler} = require("../lib/generate-exercises.js");

module.exports = async (req, res) => {
  const body = req.body === undefined ? "" : (typeof req.body === "string" ? req.body : JSON.stringify(req.body));
  const out = await handler({httpMethod: req.method, headers: req.headers, body});
  Object.entries(out.headers || {}).forEach(([k, v]) => res.setHeader(k, v));
  res.status(out.statusCode).send(out.body);
};
