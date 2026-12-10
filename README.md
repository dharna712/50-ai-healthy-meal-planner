# 50 AI Healthy Meal Planner

> Eat Better. Live Healthier. Let AI Plan Your Plate.

An AI-powered healthy meal planning website. Users enter their goals, diet type, cuisines, allergies, budget and cooking time, and get a 7-day meal plan with recipes, approximate nutrition, a weekly dashboard, a smart grocery list and an AI nutrition chatbot.

*B.Tech AI & ML student project. General wellness tool, not medical advice.*

---

## Features

| Page | What it does |
|---|---|
| **Home** `/` | Landing page: hero, features, how it works, popular meals, sample testimonials (labelled), FAQ |
| **Meal Planner** `/planner` | 5-step form with validation → generates a 7-day plan |
| **Weekly Plan** `/plan` | Day tabs, meal cards, recipe pop-ups, nutrition ring and bars, weekly chart, replace a meal, regenerate a day or the week, rename, print or save as PDF |
| **Grocery List** `/grocery` | Ingredients combined across the week and grouped by category. Tick off items, add or remove items, print. Saved locally |
| **Explore Meals** `/explore` | 31 sample meals with search, 11 categories, diet / prep-time filters and sorting |
| **Nutrition** `/nutrition` | Daily targets in plain language, **planned vs. eaten** (eaten = only what *you* log), weekly chart |
| **My Plans** `/profile` | Saved plans (open/delete), edit preferences, allergies and dislikes, delete all data |
| **NutriAI Assistant** | Floating chatbot with safety rules (no diagnosis, no extreme diets, refers to professionals) |

### How the AI part works
1. The browser sends your preferences to a **Netlify Function** (`netlify/functions/generate-plan.js`).
2. The function calls **Google Gemini** with your API key, which is stored only on the server, and asks for **JSON**.
3. The response is **validated** (`netlify/lib/planSchema.js`): every day and meal is present, and the numbers are sensible.
4. An **allergy check** scans every meal name and ingredient for your allergens. If it finds one, the function retries once, then shows an error. The browser runs the same check again.
5. The 7 days are requested **in parallel** (one small request per day) so each call stays under Netlify's 10-second free-plan limit.

### Demo mode (no API key)
If `GEMINI_API_KEY` is not set, the site still works fully. Plans are built from the local meal library (respecting diet, allergies and dislikes) and are **clearly labelled "Demo data — not AI-generated"**. The chatbot gives a few labelled offline answers.

---

## Project structure

```
├── netlify.toml               ← build settings + SPA redirect
├── .env.example               ← environment variables to set
├── netlify/
│   ├── functions/
│   │   ├── generate-plan.js   ← AI meal plans (server-side)
│   │   └── chat.js            ← NutriAI chatbot (server-side)
│   └── lib/
│       ├── gemini.js          ← Gemini API helper
│       └── planSchema.js      ← validation + allergy checker (shared with browser)
└── src/
    ├── App.jsx                ← routes
    ├── pages/                 ← one file per page
    ├── components/            ← Navbar, Footer, Chatbot, MealDetail, Charts, ...
    └── lib/
        ├── mealsData.js       ← sample meal library (edit to add meals!)
        ├── planService.js     ← AI-or-demo plan creation
        ├── api.js             ← calls the Netlify Functions
        ├── storage.js         ← LocalStorage (saved plans, prefs, grocery, logs)
        ├── grocery.js         ← combines ingredients
        ├── nutrition.js       ← calorie/macro targets (Mifflin-St Jeor)
        └── images.js          ← food photos (Unsplash) + fallbacks
```

---

## Run it on your computer

You need **Node.js 18+** (https://nodejs.org).

```bash
npm install
npm run dev
```
Open http://localhost:5173. This runs the website only, so the planner uses **demo mode**.

### Test with real AI locally
```bash
npm install -g netlify-cli
copy .env.example .env        # Windows (use "cp" on Mac/Linux), then paste your key into .env
netlify dev
```
Open the URL it prints (usually http://localhost:8888).

### Get a free Gemini API key
1. Go to https://aistudio.google.com/apikey and sign in with Google.
2. Click **Create API key** and copy it.
3. **Never** put it in `src/` code or commit it to GitHub. `.env` is already in `.gitignore`.

---

## Deploy to Netlify (free)

### Option A: via GitHub (recommended, auto-deploys on every push)
1. Create a GitHub repository and push this folder to it.
2. Go to https://app.netlify.com → **Add new site → Import an existing project → GitHub** → pick the repo.
3. Netlify reads `netlify.toml` automatically (build command `npm run build`, publish folder `dist`, functions folder `netlify/functions`). Click **Deploy**.
4. Go to **Site configuration → Environment variables → Add a variable**:
   - `GEMINI_API_KEY` = your key
   - (optional) `GEMINI_MODEL` = `gemini-2.5-flash`
5. Go to **Deploys → Trigger deploy → Deploy site** so the key takes effect.
6. Go to **Site configuration → Change site name** and type `50-ai-healthy-meal-planner`.
   Your site will be at **https://50-ai-healthy-meal-planner.netlify.app**.
   If that name is taken, try `ai-healthy-meal-planner-50`, `fifty-ai-meal-planner` or `healthy-plate-ai-planner`.

### Option B: from the command line
```bash
npm install -g netlify-cli
netlify login
netlify init                         # create a new site, choose a name
netlify env:set GEMINI_API_KEY "your-key"
netlify deploy --build --prod
```

### After deploying, check
- The home page loads, and refreshing on `/plan` or `/explore` still works (SPA redirect).
- Generate a plan: the badge should say **AI-generated** (not "Demo data").
- Ask NutriAI a question: the reply should *not* have the "Demo answer" label.
- If you see errors, check **Netlify → Logs → Functions**.

---

## Deploy to Vercel (free, alternative to Netlify)

The project already includes `vercel.json` and an `api/` folder. The `api/` routes reuse the same server code as the Netlify Functions, so nothing else needs to change.

### Option A: via GitHub
1. Push the project to a GitHub repository.
2. Go to https://vercel.com/new and sign in with GitHub. **Import** the repo. Vercel detects Vite automatically.
3. Before you click Deploy, open **Environment Variables** and add `GEMINI_API_KEY` (optional: `GEMINI_MODEL` = `gemini-2.5-flash`).
4. Click **Deploy**. Your link will look like `https://your-project-name.vercel.app`.
   Rename it under **Settings → Domains** (e.g. `50-ai-healthy-meal-planner.vercel.app`, if free).

### Option B: from the command line
```bash
npm install -g vercel
vercel login
vercel                      # first deploy (answers: link new project, keep defaults)
vercel env add GEMINI_API_KEY production
vercel --prod               # deploy again so the key is used
```

## Troubleshooting
| Problem | Fix |
|---|---|
| Always shows "Demo data" on Netlify | Add `GEMINI_API_KEY` and **redeploy** |
| "Too many requests" | Free Gemini quota reached; wait a minute |
| Plan generation times out | Use `gemini-2.5-flash` (fast). Choose fewer meals per day |
| Page 404 on refresh | Make sure `netlify.toml` is in the project root |

## Customising
- **Add meals**: edit `src/lib/mealsData.js`. Each meal has ingredients, macros and steps.
- **Colours**: edit `tailwind.config.js` (`leaf`, `mint`, `cream`).
- **AI prompts and safety rules**: edit `netlify/functions/generate-plan.js` and `chat.js`.

## Disclaimer
Nutrition values and costs are approximate estimates. This website does not diagnose, treat or cure any condition. Consult a doctor or registered dietitian for pregnancy, eating disorders, chronic illnesses or medically prescribed diets. Food photos are from [Unsplash](https://unsplash.com).
