// Small helper for calling Google's Gemini REST API from Netlify Functions (server side only).
export const MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

export const isConfigured = () => Boolean(process.env.GEMINI_API_KEY);

export const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

export async function callGemini({ system, contents, jsonMode = false, maxTokens = 4000, temperature = 0.8 }) {
  const generationConfig = { temperature, maxOutputTokens: maxTokens };
  if (jsonMode) generationConfig.responseMimeType = 'application/json';
  // Gemini 2.5 Flash "thinks" by default; turning that off keeps responses inside Netlify's 10 s limit.
  if (/2\.5-flash/.test(MODEL)) generationConfig.thinkingConfig = { thinkingBudget: 0 };

  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
    body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents, generationConfig }),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    console.error('Gemini error', res.status, detail.slice(0, 500));
    if (res.status === 429) throw new Error('The AI is receiving too many requests right now. Please wait a minute and try again.');
    throw new Error('The AI service returned an error. Please try again.');
  }
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
  if (!text) throw new Error('The AI returned an empty response. Please try again.');
  return text;
}

/** Parse JSON even if the model wrapped it in ```json fences. */
export function parseJson(text) {
  const cleaned = text.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '').trim();
  return JSON.parse(cleaned);
}
