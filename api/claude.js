// api/claude.js - Vercel Serverless Function
// CORS + Anthropic proxy (server-side). Keep your API key safe in Vercel env vars.
//
// Set env var on Vercel: ANTHROPIC_API_KEY
//
export default async function handler(req, res) {
  // CORS headers
  const origin = req.headers.origin || "*";
  res.setHeader("Access-Control-Allow-Origin", origin);
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const API_KEY = process.env.ANTHROPIC_API_KEY;
  if (!API_KEY) {
    res.status(500).json({ error: "Missing ANTHROPIC_API_KEY" });
    return;
  }

  try {
    const { prompt, max_tokens = 200, model = "claude-3-opus-20240229" } = req.body || {};
    const upstream = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model,
        max_tokens,
        messages: [{ role: "user", content: prompt || "" }]
      })
    });
    const data = await upstream.json();
    const text = data?.content?.[0]?.text;
    res.status(200).json(text ? { text } : data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
