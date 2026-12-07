# MarketMate AI — Project Context

## Overview
MarketMate AI is an agency-free marketing workspace for independent small businesses. It helps a founder turn real product data (price, cost, stock, USPs) and brand guardrails into margin-safe offers, objection-first buyer hooks, channel-native campaign copy, a 15-minute weekly action sprint, and a Keep/Tweak/Drop performance loop.

The seeded demo brand is **Noor & Hue Cosmetics** (indie makeup, Jaipur), but the workspace supports any small business.

## Stack
- **Frontend:** React 18 + Vite
- **Styling:** Tailwind CSS (with small custom component classes in `src/index.css`)
- **Routing:** React Router DOM (`BrowserRouter`)
- **Icons:** `lucide-react`
- **State/persistence:** React Context + `localStorage` (key: `marketmate_workspace_v1`)
- **AI (optional):** Gemini REST `generateContent` with structured JSON schema (`responseMimeType` + `responseSchema`), with deterministic local fallback

## Routes
- `/` — Public landing page
- `/login` — Sign in / Create account (demo login supported)
- `/app` — Protected workspace shell (Business & Product Hub)
- `/app/products/:id` — Interactive product detail page
- `/app/studio` — Audience & Offer Studio
- `/app/planner` — Campaign Planner (weekly sprint)
- `/app/performance` — Performance & Coach

## Key Features
- **Landing:** editorial hero, 3-pillar value strip, interactive product→campaign→sprint showcase, INR pricing (`₹0 / ₹499/mo / ₹1,299/mo`).
- **Auth:** split-screen login/onboarding, one-click Noor & Hue demo, local session persistence.
- **Business Hub:** brand voice/guardrails editor, product catalogue, add-product flow, launch-campaign action.
- **Product Detail:** full-width `ProductHeaderBanner` with local image upload (FileReader), drag-and-drop, and image URL input (persisted in state/localStorage); editable product fields; live gross margin/profit calculation; stock status.
- **Audience & Offer Studio:** segment cards with buyer objection + hook, margin-safe offer engine (goal + local trigger), tabbed Instagram/WhatsApp/Poster copy with one-click copy, Gemini generation + fallback.
- **Campaign Planner:** 15-minute weekly sprint grouped by day/channel, interactive checklist and progress bar.
- **Performance & Coach:** Reach/Inquiries/Orders/ROI (₹ net) metrics, simple charts, results log form, Keep/Tweak/Drop recommendation logic.

## Design System (Editorial Tan & Crimson)
- **Canvas/background:** `#F6F1EA` (linen), `#EDE4D7` (parchment)
- **Cards/surfaces:** `#FAF7F2` (ivory) with `1px` hairline `#D8CBB8`
- **Primary accent/CTA:** `#B8332A` (crimson), hover `#96261E`
- **Secondary accents:** `#8C4A32` (clay), `#C68B59` (ochre)
- **Text:** `#1F1A17` (espresso), `#5C5047` (umber)
- **Typography:** Fraunces (serif display) + DM Sans (UI/body), tabular numerals for prices/metrics
- **Style rules:** no neon gradients, no purple/cyan glow, no glassmorphism blobs, no generic SaaS robot illustrations; use whitespace, crisp grid, print-inspired hierarchy.

## Important Files
- `src/App.jsx` — route definitions and protected/public route guards
- `src/context/AppContext.jsx` — auth, workspace state, persistence, mutations
- `src/data/seedData.js` — demo business/products/segments/offers/copy/sprint/metrics + margin & recommendation helpers
- `src/services/gemini.js` — Gemini structured generation + fallback
- `src/components/WorkspaceLayout.jsx` — app shell, nav, Strategy & Pitch drawer
- `src/components/ProductHeaderBanner.jsx` — reusable product image banner (upload/URL/drag-drop)
- `src/pages/Landing.jsx` — public landing page
- `src/pages/Login.jsx` — auth/onboarding
- `src/pages/BusinessHub.jsx` — brand voice + product catalogue
- `src/pages/ProductDetail.jsx` — product editor/detail + launch campaign
- `src/pages/AudienceStudio.jsx` — segments, offers, multi-channel copy
- `src/pages/CampaignPlanner.jsx` — weekly sprint checklist
- `src/pages/PerformanceCoach.jsx` — metrics logging + Keep/Tweak/Drop coach
- `netlify.toml` — Netlify build config + SPA redirect (`/* -> /index.html`)

## Data & AI Behavior
- The app is fully usable without an API key because all core flows have seeded/fallback data.
- Gemini is used only for campaign generation in the studio (`generateCampaign`).
- Env var: `VITE_GEMINI_API_KEY` (see `.env.example`). Never commit real secrets.
- Margin logic: `calcMargin(price, cost)`; offer guidance respects the brand rule “never discount below 15% on hero SKUs”.
- Recommendation logic: `computeRecommendation(metrics)` returns `Keep`, `Tweak`, or `Drop` with reasons/actions based on reach/inquiries/orders/revenue/spend.

## Run / Build / Deploy
```bash
npm install
npm run dev      # local dev (Vite)
npm run build    # production build (verified passing)
npm run preview  # preview production build
```

- **Netlify:** build command `npm run build`, publish `dist` (configured in `netlify.toml`).
- **Live site:** https://marketmate-ai-noor-hue.netlify.app
- **GitHub:** https://github.com/mohdnajiii17-tech/marketmate.ai (branch `main`)

## Demo Credentials
- Email: `demo@noorandhue.in`
- Password: `demo123`
- Also available via the one-click demo button on `/login`.

## Notes for Future Changes
- Keep changes consistent with the editorial tan/crimson design system and small-business tone.
- Preserve offline/fallback behavior for core flows.
- When adding new campaign/product fields, update both `seedData.js` defaults and `AppContext.jsx` state normalization/persistence as needed.
- For SPA deploys, keep the redirect rule so client-side routes resolve on refresh.
