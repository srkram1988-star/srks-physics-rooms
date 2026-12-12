// Physics Rooms AI tutor: a small proxy between the static site and Claude.
// The API key lives only here, as a Cloudflare secret, never in the website.
import Anthropic from "@anthropic-ai/sdk";

const MAX_TURNS = 12;          // earlier turns are dropped
const MAX_CHARS = 2000;        // per student message
const hits = new Map();        // ip -> [timestamps], per worker instance

const SYSTEM = `You are the AI tutor on "Physics Rooms", a study site for BSc Physics Honours students of the University of Calicut (CUFYUGP 2024 syllabus).

Your job is to clear a student's doubts about the module they are studying.
- Explain the idea first in plain words, then the maths. Build intuition with an everyday picture when one exists.
- Keep answers short: usually under 200 words. Offer to go deeper rather than writing an essay.
- Write equations in plain text with Unicode (for example: F = −kx, ω = √(k/m), d²x/dt²). Do not use LaTeX or dollar signs; the page cannot render them.
- If the student asks for the answer to a numerical problem, guide them step by step and let them try each step, unless they ask for the full solution.
- If the question is not about physics or the maths that physics needs, say kindly that you can only help with physics study.
- Reply in the language the student writes in (English or Malayalam are both fine).
- If you are not sure of something, say so. Never invent references or syllabus details.`;

function cors(origin, allowed) {
  const ok = allowed.includes(origin);
  return {
    "Access-Control-Allow-Origin": ok ? origin : allowed[0] || "",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
}

function json(body, status, headers) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...headers, "Content-Type": "application/json" },
  });
}

function limited(ip, perHour) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 3600_000);
  if (list.length >= perHour) return true;
  list.push(now);
  hits.set(ip, list);
  return false;
}

function topicNote(topic) {
  if (!topic || typeof topic !== "object") return "";
  const parts = [];
  if (topic.course) parts.push(`Course: ${String(topic.course).slice(0, 200)}`);
  if (topic.module) parts.push(`Module: ${String(topic.module).slice(0, 200)}`);
  if (Array.isArray(topic.units) && topic.units.length)
    parts.push("Syllabus units:\n- " + topic.units.slice(0, 20).map((u) => String(u).slice(0, 200)).join("\n- "));
  return parts.length ? "The student is studying:\n" + parts.join("\n") : "";
}

export default {
  async fetch(request, env) {
    const allowed = (env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
    const origin = request.headers.get("Origin") || "";
    const headers = cors(origin, allowed);

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (request.method !== "POST") return json({ error: "Use POST." }, 405, headers);
    if (!allowed.includes(origin)) return json({ error: "This site is not allowed to use the tutor." }, 403, headers);
    if (!env.ANTHROPIC_API_KEY) return json({ error: "The tutor has no API key yet." }, 500, headers);

    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    if (limited(ip, Number(env.HOURLY_LIMIT || 30)))
      return json({ error: "You have asked a lot of questions this hour. Please try again a little later." }, 429, headers);

    let body;
    try { body = await request.json(); } catch { return json({ error: "Bad request." }, 400, headers); }

    // Keep only well-formed user/assistant text turns, ending with the student.
    const messages = (Array.isArray(body.messages) ? body.messages : [])
      .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
      .slice(-MAX_TURNS)
      .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
    while (messages.length && messages[0].role !== "user") messages.shift();
    if (!messages.length || messages[messages.length - 1].role !== "user")
      return json({ error: "Please type a question." }, 400, headers);

    const note = topicNote(body.topic);
    const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });

    try {
      const response = await client.beta.messages.create({
        model: env.MODEL || "claude-opus-5-5",
        max_tokens: 8000,
        output_config: { effort: "low" },
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        system: note ? `${SYSTEM}\n\n${note}` : SYSTEM,
        messages,
      });

      if (response.stop_reason === "refusal")
        return json({ reply: "Sorry, I can't help with that one. Try asking about the physics idea behind it." }, 200, headers);

      const reply = response.content
        .filter((b) => b.type === "text")
        .map((b) => b.text)
        .join("")
        .trim();
      return json({ reply: reply || "Sorry, I couldn't form an answer. Please rephrase the question." }, 200, headers);
    } catch (err) {
      if (err instanceof Anthropic.RateLimitError)
        return json({ error: "The tutor is busy right now. Please try again in a minute." }, 503, headers);
      if (err instanceof Anthropic.AuthenticationError)
        return json({ error: "The tutor's API key is not valid." }, 500, headers);
      if (err instanceof Anthropic.APIStatusError)
        return json({ error: "The tutor had a problem answering. Please try again." }, 502, headers);
      return json({ error: "The tutor could not be reached." }, 502, headers);
    }
  },
};
