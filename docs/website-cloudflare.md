# استقرار وب‌سایت مستقل کیابات روی Cloudflare

وب‌سایت زنده: **https://kiyabot-website.avidkiya.workers.dev**

## معماری

- مسیر فایل‌های استاتیک: `apps/website/public/`
- پیکربندی Wrangler: `apps/website/wrangler.jsonc` (`workers_dev: true`, `assets.directory: "./public"`)
- موتور شخصیت‌های زنده‌ی ۳D بدون وابستگی خارجی: `apps/website/public/kiyabot-3d.js`
- گردش‌کار خودکار GitHub Actions: `.github/workflows/deploy-website.yml`

## استقرار دستی

```bash
npx wrangler login
npx wrangler deploy --config apps/website/wrangler.jsonc
```

## استقرار خودکار با GitHub Actions

در **Settings → Secrets and variables → Actions** مخزن، دو سکرت زیر را اضافه کنید:

- `CLOUDFLARE_API_TOKEN` (با دسترسی `Workers Scripts: Edit`, `Workers Routes: Edit`, `Account Settings: Read`)
- `CLOUDFLARE_ACCOUNT_ID`

پس از ثبت سکرت‌ها، هر پوش به `main` که فایل‌های `apps/website/**` را تغییر دهد، سایت را به‌طور خودکار در Cloudflare منتشر می‌کند و لینک زنده را در GitHub Job Summary نمایش می‌دهد.
