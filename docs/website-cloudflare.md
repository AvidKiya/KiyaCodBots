# Deploying the KiyaBot Website to Cloudflare

The standalone flagship website lives in `apps/website/` — pure static HTML, CSS, and vanilla JavaScript with zero server bindings and instant edge caching on Cloudflare.

## Option 1 — Cloudflare Wrangler CLI (Fastest)

```bash
cd apps/website
npx wrangler login
npx wrangler deploy
```

`apps/website/wrangler.jsonc` uses Cloudflare Workers Static Assets (`./public`) and works out of the box with no external services or D1/KV bindings required.

## Option 2 — Cloudflare Dashboard (Pages / Git Connect)

1. Open **Cloudflare Dashboard → Workers & Pages → Create → Connect to Git**.
2. Select repository **`AvidKiya/KiyaHub`**.
3. Set:
   - **Root directory:** `apps/website`
   - **Build command:** *(leave empty — static assets)*
   - **Build output directory:** `public`
4. Deploy. Add your custom domain (for example `kiyabot.kiyahub.app` or `kiyahub.app`) under **Settings → Domains & Routes**.

## Option 3 — Automatic GitHub Actions Deploy

Add two repository secrets in **GitHub → Settings → Secrets and variables → Actions**:
- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

The workflow `.github/workflows/deploy-website.yml` automatically deploys whenever files under `apps/website/` change on `main`.
