import { useEffect, useRef, useState } from 'react';
import { MessageCircleHeart, X, Send, Loader2, Trash2, Info } from 'lucide-react';
import { askNutriAI } from '../lib/api';
import { getChat, saveChat } from '../lib/storage';

const SUGGESTIONS = [
  'Suggest a healthy Indian breakfast',
  'Give me affordable high-protein meals',
  'What can I cook with oats and bananas?',
  'Suggest vegetarian protein sources',
  'Give me a healthy evening snack',
  'How can I prepare a balanced plate?',
];

// Offline answers used ONLY when the AI isn't connected. Clearly labelled as demo answers in the UI.
const OFFLINE = [
  [/vegetarian|vegan|plant/, 'Vegetarian protein sources: dals and lentils, chana, rajma, soya chunks, tofu, paneer, curd/Greek yogurt, milk, peanuts and seeds, quinoa. Try to include one in every meal.'],
  [/breakfast/, 'A few healthy Indian breakfasts:\n• Vegetable poha with peas (~320 kcal)\n• Moong dal chilla with mint chutney (~19 g protein)\n• Idli with sambar\n• Vegetable upma with a glass of buttermilk\nAdd a fruit for extra fibre.'],
  [/protein|afford|cheap|budget/, 'Affordable high-protein options:\n• Soya chunk masala (~32 g protein per bowl)\n• Rajma or chole with rice\n• Moong sprouts chaat\n• Boiled eggs (if you eat eggs)\n• Paneer bhurji or curd\nCombining dal + rice gives a complete protein.'],
  [/oat|banana/, 'With oats and bananas you can make:\n• Banana cinnamon oats (cook oats in milk/water, mash in banana)\n• Overnight oats with sliced banana and chia\n• A banana-oat smoothie\n• Simple 2-ingredient banana oat pancakes'],
  [/snack|evening/, 'Healthy evening snacks:\n• Roasted makhana\n• Sprouts chaat\n• Roasted chana with a fruit\n• Hummus with carrot and cucumber sticks\n• A glass of masala chaas'],
  [/plate|balanced/, 'The balanced plate: fill ½ with vegetables (and some fruit), ¼ with protein (dal, paneer, tofu, eggs, fish, chicken), ¼ with whole grains (brown rice, roti, millets), plus a little healthy fat.'],
];
const offlineAnswer = (q) => {
  const hit = OFFLINE.find(([re]) => re.test(q.toLowerCase()));
  return hit ? hit[1] : 'I can share a few ready-made tips about breakfasts, protein, snacks, oats & bananas, and balanced plates while the AI is offline. Try one of the suggested questions!';
};

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(getChat);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, open, loading]);

  const send = async (text) => {
    const q = (text ?? input).trim().slice(0, 500);
    if (!q || loading) return;
    const history = [...messages, { role: 'user', text: q }];
    setMessages(history);
    setInput('');
    setLoading(true);
    let reply;
    try {
      reply = { role: 'assistant', text: await askNutriAI(history.filter((m) => !m.demo && !m.error)) };
    } catch (err) {
      reply = err.code === 'not_configured'
        ? { role: 'assistant', text: offlineAnswer(q), demo: true }
        : { role: 'assistant', text: `Sorry — ${err.message}`, error: true };
    }
    const all = [...history, reply];
    setMessages(all);
    saveChat(all);
    setLoading(false);
  };

  const clear = () => { setMessages([]); saveChat([]); };

  return (
    <div className="no-print">
      {!open && (
        <button onClick={() => setOpen(true)} className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-leaf-700 px-4 py-3 text-sm font-semibold text-white shadow-soft hover:bg-leaf-800" aria-label="Open NutriAI Assistant">
          <MessageCircleHeart className="h-5 w-5" /><span className="hidden sm:inline">Ask NutriAI</span>
        </button>
      )}
      {open && (
        <div className="fixed inset-x-0 bottom-0 z-50 flex h-[85vh] flex-col overflow-hidden rounded-t-3xl border border-leaf-100 bg-white shadow-2xl sm:inset-x-auto sm:bottom-5 sm:right-5 sm:h-[600px] sm:w-[390px] sm:rounded-3xl" role="dialog" aria-label="NutriAI Assistant">
          <div className="flex items-center gap-3 bg-leaf-800 px-5 py-4 text-white">
            <MessageCircleHeart className="h-6 w-6" />
            <div className="flex-1"><p className="font-semibold">NutriAI Assistant</p><p className="text-xs text-leaf-100/80">General food & nutrition help</p></div>
            {messages.length > 0 && <button onClick={clear} className="rounded-full p-2 hover:bg-white/10" aria-label="Clear chat"><Trash2 className="h-4 w-4" /></button>}
            <button onClick={() => setOpen(false)} className="rounded-full p-2 hover:bg-white/10" aria-label="Close assistant"><X className="h-5 w-5" /></button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-cream/60 p-4">
            <div className="rounded-2xl bg-white p-3 text-sm shadow-sm">
              Hi! I’m NutriAI 🌿 Ask me about healthy meals, protein sources, snacks or balanced plates.
              <p className="mt-2 text-xs muted">I give general information only — I can’t diagnose conditions or prescribe diets. For pregnancy, eating disorders, chronic illness or medical diets, please consult a doctor or dietitian.</p>
            </div>
            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => <button key={s} onClick={() => send(s)} className="rounded-full border border-leaf-200 bg-white px-3 py-1.5 text-xs hover:border-leaf-400">{s}</button>)}
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm ${m.role === 'user' ? 'bg-leaf-700 text-white' : m.error ? 'bg-red-50 text-red-800' : 'bg-white shadow-sm'}`}>
                  {m.demo && <span className="mb-1 flex items-center gap-1 text-[11px] font-semibold text-amber-700"><Info className="h-3 w-3" />Demo answer — AI not connected</span>}
                  {m.text.replace(/\*\*(.*?)\*\*/g, '$1')}
                </div>
              </div>
            ))}
            {loading && <div className="flex items-center gap-2 text-sm muted"><Loader2 className="h-4 w-4 animate-spin" />NutriAI is thinking…</div>}
            <div ref={endRef} />
          </div>

          <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex gap-2 border-t border-leaf-100 p-3">
            <input className="input" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask a nutrition question…" maxLength={500} aria-label="Your question" />
            <button className="btn-primary px-4" disabled={!input.trim() || loading} aria-label="Send"><Send className="h-4 w-4" /></button>
          </form>
        </div>
      )}
    </div>
  );
}
