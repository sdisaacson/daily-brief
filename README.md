# Daily Brief

A morning intelligence dashboard for Salem, NH — tech news, political headlines, and local weather.

## Features

- **Seasonal Color Palette** — Auto-detects season and swaps CSS variables
- **Tech News** — HackerNews API top stories
- **Political News** — NewsAPI US politics headlines
- **Weather** — National Weather Service data for Salem, NH (03079)
- **Auto-Deploy** — Rebuilds daily at 6:05 AM EST via GitHub Actions

## Tech Stack

- Vite + React 18
- Tailwind CSS
- Lucide React icons
- NWS API + NewsAPI + HackerNews API

## Setup

```bash
# 1. Clone and install
git clone <repo-url>
cd daily-brief
npm install

# 2. Add API keys
cp .env.example .env
# Edit .env and add your NewsAPI key

# 3. Run dev server
npm run dev

# 4. Build for production
npm run build
```

## Deployment

### GitHub Pages (Recommended — Free)

1. Push to `main` branch
2. Go to repo Settings → Pages → Source: GitHub Actions
3. The workflow auto-deploys on push and daily at 6:05 AM EST

### Vercel

1. Uncomment the Vercel section in `.github/workflows/deploy.yml`
2. Add secrets: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`
3. Push to trigger deployment

### Netlify

1. Uncomment the Netlify section in `.github/workflows/deploy.yml`
2. Add secrets: `NETLIFY_AUTH_TOKEN`, `NETLIFY_SITE_ID`
3. Push to trigger deployment

## API Keys Required

| Service | Key Name | How to Get |
|---------|----------|------------|
| NewsAPI | `NEWS_API_KEY` (GitHub Secret) / `VITE_NEWS_API_KEY` (local) | [newsapi.org](https://newsapi.org) — free tier: 100 req/day |
| HackerNews | None | Public API, no key needed |
| NWS Weather | None | Public API, no key needed |

## Seasonal Colors

| Season | Primary | Secondary | Accent | Background |
|--------|---------|-----------|--------|------------|
| Spring | #88D498 | #1A936F | #C6DABF | #F3E9D2 |
| Summer | #FF6B35 | #004E89 | #F7C548 | #FFF8F0 |
| Autumn | #D62828 | #003049 | #F77F00 | #FDF0D5 |
| Winter | #5C80BC | #1D2D44 | #BEE9E8 | #F0F7F4 |

## Schedule

The GitHub Action runs at **6:05 AM EST daily** (`cron: '5 11 * * *'` in UTC) to rebuild the site with fresh data.

## License

MIT
