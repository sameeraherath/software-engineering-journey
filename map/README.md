# The Climb 🏔️

An interactive 2D cartoon map of my learning journey. Each stage is a camp on the way up the mountain, from **Forest Base Camp** (JavaScript) to **The Summit** (Cloud Native & SRE). AI Engineering is an optional side peak.

## Features

- Click a tent to see its topics and project, and tick them off.
- The hiker walks to the first camp that isn't finished yet, and the trail lights up behind them.
- The sky follows your clock: dawn, morning, day, evening and night (moon, stars, fireflies, lanterns). Click the time badge to preview the others.
- "When to apply" signposts at stages 04, 06 and 07.
- Progress is saved in your browser (`localStorage`).
- Works on phone: pan the map sideways, and the panel opens as a bottom sheet.

## Tech

Vite · React 18 · TypeScript · Framer Motion · inline SVG · plain CSS variables

## Run it

```bash
cd map
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Deploy (Vercel)

1. Go to vercel.com → **Add New Project** → import this GitHub repo.
2. Set **Root Directory** to `map`. Vercel detects Vite by itself.
3. Deploy. Every push to `main` then goes live, and every pull request gets a preview link.

## Where things are

| File | What it does |
|---|---|
| `src/data/stages.ts` | All stage data (copied from the READMEs) |
| `src/hooks/useProgress.ts` | Ticks, current camp, altitude (swap localStorage for an API later) |
| `src/hooks/useTimeOfDay.ts` | Reads the clock and picks the time of day |
| `src/scene/*` | The SVG drawing: sky, mountain, forest, trail, camps, hiker |
| `src/ui/*` | Panel, altitude meter, time badge, reset dialog |
| `src/styles/theme.css` | Colours for each time of day + all animations |

> If you change a stage README, update `src/data/stages.ts` too.
