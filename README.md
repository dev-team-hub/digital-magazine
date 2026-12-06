# مجله نمونه (Majalleh Nemooneh)

RTL Persian digital magazine SPA — Vite + React + TypeScript + React Router + Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
npm run preview
```

## Routes

| Path | Screen |
|------|--------|
| `/` | Homepage |
| `/articles` | Articles listing |
| `/articles/empty` | Empty state (no articles) |
| `/articles/tehran-urban-space` | Article detail |
| `/categories` | All categories |
| `/categories/technology` | Technology category |
| `/authors` | Authors listing |
| `/authors/mahsa-rezaei` | Author profile |
| `/issues` | Magazine issues |
| `/issues/12` | Issue 12 detail |
| `/issues/12/read` | Online reader |
| `/search` | Search overlay |
| `/search/results?q=…` | Search results |
| `*` | 404 |

Mobile mockups `_15`–`_18` are merged into responsive layout + mobile nav drawer (from `_16`). Original HTML lives in `legacy-html/`.

## GitHub Pages

The site is built for project Pages at `/digital-magazine/` (`vite.config.ts` `base`).

1. Push to `main` — `.github/workflows/deploy-pages.yml` builds and deploys `dist`.
2. In the repo **Settings → Pages**, set **Source** to **GitHub Actions** (not “Deploy from a branch”).

Serving the repo root without a build leaves a blank page (`index.html` points at `/src/main.tsx`).

## Netlify

`netlify.toml` publishes `dist` with an SPA fallback rewrite. Node was installed via nvm if system Node is missing.
