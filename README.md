# See Your Life Time

A quiet mirror of time. Visualize your life as a grid of dots—one for each week or month—from birth to 90 years.

No tracking. No goals. Just time.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS 4

## Project Structure

```
├── components/       # UI components (AuthScreen, DotGrid, Settings, etc.)
├── store/            # App state context
├── utils/            # Helper functions (time calculations, sharing)
├── types.ts          # TypeScript interfaces
└── constants.ts      # Life phases, colors, quotes
```

## How It Works

1. Enter your birth date
2. Choose your view: weeks or months
3. Each dot = one unit of time
4. Color dots to reflect on your past (red/orange/green/gold)
5. Watch your life unfold, one dot at a time

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |

---

Ideas? Issues? Contributions welcome. Open an issue or submit a PR.
