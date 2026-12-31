const ALLOWED = "https://harviesharma-05tech.github.io";
const MODEL = "gemini-3.5-flash-lite";

export default {
  async fetch(request, env) {
    const headers = {
      "Access-Control-Allow-Origin": ALLOWED,
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Allow-Methods": "POST, OPTIONS"
    };
    const reply = (data, status = 200) => Response.json(data, { status, headers });

    if (request.method === "OPTIONS") return new Response(null, { headers });
    if (request.method !== "POST" || request.headers.get("Origin") !== ALLOWED) {
      return reply({ error: "Not allowed" }, 403);
    }

    try {
      const { contents } = await request.json();
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: "You are Saathi AI, a helpful assistant. Reply in the user's language, briefly and clearly, in plain text." }] },
            contents
          })
        }
      );
      const data = await res.json();
      if (!res.ok) return reply({ error: data.error?.message || "Gemini error" }, res.status);
      const answer = (data.candidates?.[0]?.content?.parts || []).map(p => p.text || "").join("");
      return reply({ answer: answer || "Jawab nahi mila, dobara poochho." });
    } catch (err) {
      return reply({ error: "Request fail hui." }, 500);
    }
  }
};
