# SHOWDOWN

Sitcom trivia with rarity-based scoring. Six shows only: Friends, The Office (US), Brooklyn Nine-Nine, How I Met Your Mother, Modern Family, The Big Bang Theory.

## Run locally
```
npm install
npm run dev      # http://localhost:5173/showdown/
npm test
npm run build
```

## Deploy (GitHub Pages)
1. Create a repo named `showdown` and push this project to `main`.
2. Repo Settings > Pages > Source: **GitHub Actions**.
3. (Later milestones) add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under Settings > Secrets and variables > Actions. Only public/anon values belong here; never the service-role key.
4. Push to `main`; `.github/workflows/deploy.yml` tests, builds and deploys. URL: `https://<your-username>.github.io/showdown/`.

Routing uses `HashRouter` and Vite `base: '/showdown/'`, so deep links work on Pages. If you rename the repo, update `base` in `vite.config.ts`.
