/* Dialogflow ES fulfillment webhook for CareerGuide AI.
   Zero external dependencies — uses Node's built-in http module. */
"use strict";

const http = require("http");
const { createEngine } = require("./engine");

const PORT = process.env.PORT || 3000;
const engines = new Map(); // one conversation state per Dialogflow session

function engineFor(sessionId) {
  if (!engines.has(sessionId)) engines.set(sessionId, createEngine());
  return engines.get(sessionId);
}

function send(res, status, body) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*"
  });
  res.end(JSON.stringify(body));
}

const server = http.createServer((req, res) => {
  if (req.method === "GET" && (req.url === "/" || req.url === "/healthz")) {
    return send(res, 200, { status: "ok", service: "careerguide-ai-dialogflow-webhook" });
  }

  if (req.method !== "POST" || !req.url.startsWith("/webhook")) {
    return send(res, 404, { error: "Use POST /webhook" });
  }

  let raw = "";
  req.on("data", (chunk) => {
    raw += chunk;
    if (raw.length > 1_000_000) req.destroy();
  });

  req.on("end", () => {
    let body;
    try { body = JSON.parse(raw || "{}"); }
    catch (e) { return send(res, 400, { fulfillmentText: "I couldn't read that request." }); }

    const queryResult = body.queryResult || {};
    const text = String(queryResult.queryText || "").trim();
    const sessionId = String(body.session || "default-session");

    if (!text) {
      return send(res, 200, { fulfillmentText: "Please type your question and I'll help." });
    }

    const engine = engineFor(sessionId);
    const reply = engine.handle(text);

    return send(res, 200, {
      fulfillmentText: reply.text,
      payload: { suggestions: reply.suggestions || [] },
      source: "careerguide-ai"
    });
  });
});

server.listen(PORT, () => {
  console.log(`CareerGuide AI webhook listening on port ${PORT}`);
});
