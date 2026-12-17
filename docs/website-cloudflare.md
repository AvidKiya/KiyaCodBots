# استقرار وب‌سایت مستقل کیابات روی Cloudflare Pages

وب‌سایت زنده: **https://kiyahub.pages.dev**

## معماری

- پروژه‌ی Cloudflare Pages: **`kiyahub`**
- مسیر فایل‌های استاتیک: `apps/website/public/`
- هدرهای امنیتی و CSP: `apps/website/public/_headers`
- گردش‌کار خودکار GitHub Actions: `.github/workflows/deploy-website.yml`

## استقرار دستی

```bash
npx wrangler login
npx wrangler pages project create kiyahub --production-branch=main
npx wrangler pages deploy apps/website/public --project-name=kiyahub --branch=main
```

## استقرار خودکار با GitHub Actions

در **Settings → Secrets and variables → Actions** مخزن، سکرت‌های زیر را اضافه کنید:

- `CLOUDFLARE_API_TOKEN` (با دسترسی **`Cloudflare Pages: Edit`** و `Account Settings: Read` — و برای رله: `Workers Scripts: Edit`)
- `CLOUDFLARE_ACCOUNT_ID`

هر تغییر روی `apps/website/**` پس از مرج در `main` به‌طور خودکار روی **`https://kiyahub.pages.dev`** منتشر می‌شود.
