# KBUN.SYS — Kongmony Bun's Portfolio

Retro pixel-art portfolio. React + Vite, multi-page via React Router.
All pixel sprites were cropped from `many_assets.png` into `public/assets/`.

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

- GitHub URL: placeholder `https://github.com/` in `src/components/Footer.jsx` and `src/pages/Contact.jsx`
- Skill percentages: `src/pages/Home.jsx` (`skills` array)
- Projects: `src/pages/Projects.jsx` (`projects` array)
- Colors/fonts: `src/styles.css` (`:root` variables at the top)
