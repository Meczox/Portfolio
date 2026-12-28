# KBUN.SYS — Kongmony Bun's Portfolio

Retro pixel-art portfolio. React + Vite, multi-page via React Router.
Pixel sprites live in `public/assets/`. Badges and window buttons are drawn in CSS.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Deploy to Vercel

1. Push this folder to a GitHub repo (or run `npx vercel` inside it).
2. In Vercel: New Project → import the repo. Framework preset: **Vite**. Defaults are fine.
3. `vercel.json` already handles SPA routing (so /projects etc. work on refresh).

## Things you may want to edit

- Skill percentages and toolchain list: `src/pages/Home.jsx` (`skills`, `toolchain`)
- Projects and filter tags: `src/pages/Projects.jsx` (`projects`)
- Jobs and course marks: `src/pages/Experience.jsx` (`jobs`, `courses`)
- Contact details and status: `src/pages/Contact.jsx`, `src/components/Footer.jsx`
- Badge colours: `src/components/Badge.jsx`
- Walking character speed and pauses: constants at the top of `src/components/Walker.jsx`
- Colors/fonts: `src/styles.css` (`:root` variables at the top)
- Link preview image: `public/assets/og.png`
