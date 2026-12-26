# Keerthi Priya Malyala, portfolio
## Run
Node 18+. `npm install`, then `npm run dev`.
## Images
- Photo: `src/assets/Profile1.jpeg`
- Screenshots: `src/assets/projects/<finora|astraos|blooptalk>/1.png` to `7.png`
Names are case-sensitive. Restart the dev server if a new image doesn't appear.
## Email form
`.env` holds your EmailJS IDs (template: `.env.example`). Your EmailJS template must use `{{from_name}}`, `{{from_email}}`, `{{message}}`.
## Edit content
- `src/data/profile.js`: details, links, skills, journey, achievements
- `src/data/projects.js`: projects; replace every `[Add: ...]`
- `src/pages/Project.jsx`: screenshot captions
- `src/sections/Hero.jsx`: headline; `index.html`: SEO text
## Deploy on Vercel
Push to GitHub, import the repo in Vercel (preset: Vite), add the three `VITE_EMAILJS_*` environment variables, deploy. `vercel.json` makes project URLs work on refresh.
