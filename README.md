# UI/UX Designer Academy

A learning platform for becoming a UI/UX designer: 11 levels, 47 lessons, 64 assignments, 11 assessments plus practicals, 4 practical projects, 32 curated resources, a 43-term glossary, notes, tasks, portfolio and analytics.

**Stack:** React 19 + Vite · React Router · GSAP (ScrollTrigger, Flip, ScrollToPlugin, `@gsap/react`) · Lucide icons · Express · MongoDB (Mongoose).

All progress lives in MongoDB. Nothing shown on a dashboard is hard-coded — it is derived from saved activity.

## Requirements
- Node.js 18+ (developed on 22)
- MongoDB running locally at `mongodb://localhost:27017/`

## Setup

```bash
# 1. API
cd server
cp .env.example .env        # defaults match a local MongoDB
npm install
npm run dev                 # http://localhost:4000 — seeds the curriculum on first start

# 2. App (second terminal)
cd client
npm install
npm run dev                 # http://localhost:5173 (proxies /api to :4000)
```

Re-seed the curriculum (learner data is untouched): `cd server && npm run seed`.

Production: `cd client && npm run build`, then `cd server && npm start` — Express serves `client/dist` on port 4000.

Database name: `ui_ux_academy` (change with `MONGODB_DB`).

## How completion works
- A **lesson** completes only when every checklist item (key points + the exercise) is ticked **and** the knowledge check is passed. Opening a lesson counts for nothing. Rules are enforced on the server.
- An **assignment** needs written evidence (20+ characters).
- A **level** completes only when all lessons are complete, the assessment is passed (default 70%, adjustable in Settings) and the practical is submitted.
- A **skill** shows *Demonstrated* only after its lessons and the related practical are done.
- Completing the course is a record of study, not a professional qualification.

## Things to know
- Single learner: one profile is stored (no login). Add authentication before hosting it for several people.
- Smooth scrolling is GSAP `ScrollToPlugin` for in-app jumps; the wheel itself is not hijacked.
- Reminders use the browser Notification API and fire only while the app is open in a tab.
- Animations respect `prefers-reduced-motion`, and Settings can force reduced or full motion.
- Resource links come only from the supplied list; those you add yourself are marked as yours. All open in a new tab with `rel="noopener noreferrer"`.
- Case studies are fictional teaching examples.

## Structure
```
server/src  app.js · index.js · models.js · routes/ (content, learner, collections, data) · seed/ (data + seed.js)
client/src  App.jsx · pages/ · components/ · context/AppContext.jsx · lib/ (api, motion, progress) · styles/
```
