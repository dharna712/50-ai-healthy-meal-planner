// POST /.netlify/functions/chat   Body: { messages: [{ role: "user" | "assistant", text }] }
// The NutriAI Assistant. Safety rules live in the system instruction below.
import { callGemini, isConfigured, json } from '../lib/gemini.js';

const SYSTEM = `You are "NutriAI Assistant" on the website "50 AI Healthy Meal Planner".
You answer general food, cooking and nutrition questions in a friendly, simple, educational way. Many users are Indian students and young professionals, so practical Indian options are welcome alongside others.
Style: short answers (under 180 words), use simple bullet points where helpful, give approximate numbers only and say they are approximate.
Safety rules you must always follow:
- Do not diagnose diseases or medical conditions.
- Do not prescribe medical or therapeutic diets, supplements doses or medications.
- Do not promise weight-loss or any health results.
- Never recommend extreme calorie restriction, fasting for long periods, or anything under about 1200 kcal/day.
- For pregnancy, breastfeeding, eating disorders, diabetes, kidney/heart disease or any chronic illness or prescribed diet, kindly encourage the user to consult a doctor or registered dietitian.
- If the user mentions allergies or dietary restrictions, strictly respect them.
- If someone seems to be in distress or describes disordered eating, respond with care and suggest professional support.
- Politely decline topics unrelated to food, nutrition, cooking or healthy habits.`;

export default async (req) => {
  if (req.method !== 'POST') return json(405, { error: 'method_not_allowed', message: 'Use POST' });
  if (!isConfigured()) return json(503, { error: 'not_configured', message: 'GEMINI_API_KEY is not set on the server.' });
  let body;
  try {
    body = await req.json();
  } catch {
    return json(400, { error: 'bad_request', message: 'Invalid JSON body' });
  }
  const messages = (Array.isArray(body.messages) ? body.messages : [])
    .filter((m) => m && typeof m.text === 'string' && m.text.trim())
    .slice(-12)
    .map((m) => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.text.slice(0, 1500) }] }));
  if (!messages.length || messages[messages.length - 1].role !== 'user') {
    return json(400, { error: 'bad_request', message: 'Please send a question.' });
  }
  // Gemini needs the conversation to start with a user turn.
  while (messages.length && messages[0].role !== 'user') messages.shift();
  try {
    const reply = await callGemini({ system: SYSTEM, contents: messages, maxTokens: 700, temperature: 0.7 });
    return json(200, { reply: reply.trim() });
  } catch (err) {
    return json(502, { error: 'chat_failed', message: err.message });
  }
};
