// lib/ai/gemini.ts
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
if (!GEMINI_API_KEY) {
  console.warn("[Gemini] Missing GEMINI_API_KEY in environment variables");
}

let GEMINI_MODEL = process.env.GEMINI_MODEL_NAME || "gemini-2.0-flash";

/** Normalize model name (accepts gemini-2.0-flash or models/gemini-2.0-flash) */
function normalizeModelName(model: string) {
  if (!model) return model;
  return model.startsWith("models/") ? model : `models/${model}`;
}

GEMINI_MODEL = normalizeModelName(GEMINI_MODEL);

/** Call Gemini API and return plain text */
export async function callGemini(
  prompt: string,
  maxOutputTokens = 500,
  temperature = 0.2
): Promise<string> {
  if (!GEMINI_API_KEY) throw new Error("GEMINI_API_KEY not set");
  if (!GEMINI_MODEL) throw new Error("GEMINI_MODEL_NAME not set");

  const url = `https://generativelanguage.googleapis.com/v1beta/${GEMINI_MODEL}:generateContent`;

  const payload = {
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    generationConfig: { maxOutputTokens, temperature },
  };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": GEMINI_API_KEY,
      },
      body: JSON.stringify(payload),
    });

    const textBody = await res.text();

    if (!res.ok) {
      let errText = textBody;
      try {
        const parsed = JSON.parse(textBody);
        errText = JSON.stringify(parsed, null, 2);
      } catch (_) {}
      throw new Error(`Gemini API Error (${res.status}): ${errText}`);
    }

    const json = JSON.parse(textBody);
    const text =
      json?.candidates?.[0]?.content?.parts?.[0]?.text ||
      json?.candidates?.[0]?.output ||
      json?.candidates?.[0]?.content?.parts?.map((p: any) => p.text).join("\n") ||
      "";

    return text.trim();
  } catch (err: any) {
    console.error("[Gemini] callGemini error:", err);
    throw new Error(err?.message || "Gemini API request failed");
  }
}
