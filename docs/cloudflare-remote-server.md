# سرور ریموت کلادفلر (Cloudflare Remote Relay Server)

با استفاده از پکیج **`apps/relay-server`** می‌توانید در کمتر از ۲ دقیقه سرور ریموت اختصاصی خودتان را روی **Cloudflare Workers + Durable Objects** بسازید و گوشی اندروید و دسکتاپ کیابات را بدون نیاز به IP ثابت یا ذخیره‌ی پیام‌ها در دیتابیس، به هم متصل کنید.

---

## معماری و حریم خصوصی

- **Zero Database / Ephemeral Relay:** هیچ پیامی روی سرور ذخیره نمی‌شود؛ Worker فقط فریم‌های WebSocket را بین `desktop` و `mobile` داخل یک اتاق ایزوله منتقل می‌کند.
- **توکن اختصاصی اتاق:** هر بار با `POST /api/pair` یک `roomId` و `token` تصادفی ساخته می‌شود و فقط هش `SHA-256` توکن داخل Durable Object نگهداری می‌شود.
- **سازگار با Free Tier کلادفلر:** برای استفاده‌ی شخصی هزینه‌ی اضافه ندارد.

---

## راه‌اندازی ۲ دقیقه‌ای (از طریق Wrangler CLI)

```bash
# ۱. ورود به حساب کلادفلر
npx wrangler login

# ۲. انتشار سرور رله
npx wrangler deploy --config apps/relay-server/wrangler.jsonc
```

اگر می‌خواهید نام دلخواه داشته باشد:

```bash
npx wrangler deploy --config apps/relay-server/wrangler.jsonc --name my-kiyabot-relay
```

پس از انتشار، آدرس اختصاصی شما چاپ می‌شود، مثلاً:

```text
https://my-kiyabot-relay.<your-subdomain>.workers.dev
```

### (اختیاری) قفل کردن ساخت اتاق با کلید ادمین

برای اینکه فقط خودتان بتوانید اتاق جفت‌سازی بسازید:

```bash
npx wrangler secret put RELAY_ADMIN_KEY --config apps/relay-server/wrangler.jsonc
```

---

## راه‌اندازی خودکار با GitHub Actions

فایل `.github/workflows/deploy-relay.yml` آماده است. اگر `CLOUDFLARE_API_TOKEN` و `CLOUDFLARE_ACCOUNT_ID` در **GitHub Repository Secrets** ثبت شده باشند، هر تغییر در `apps/relay-server/**` به‌طور خودکار منتشر می‌شود.

---

## اتصال دسکتاپ و موبایل

1. در **دسکتاپ** → Settings → **KiyaBot Hub** → بخش **سرور ریموت کلادفلر**:
   - آدرس `https://my-kiyabot-relay.<subdomain>.workers.dev` را وارد کنید.
   - روی **تست اتصال (/health)** بزنید تا وضعیت آنلاین تایید شود.
   - روی **ساخت کد جفت‌سازی موبایل** بزنید.
2. در **موبایل اندروید** → تب **سرویس‌ها** → بخش **سرور ریموت کلادفلر**:
   - همان آدرس سرور، `Room ID` و `Token` را وارد و ذخیره کنید (توکن به‌صورت رمزنگاری‌شده در `SecureStore` نگهداری می‌شود).

---

## API Endpoints

| متد | مسیر | کاربرد |
| :--- | :--- | :--- |
| `GET` | `/` | صفحه‌ی وضعیت سرور |
| `GET` | `/health` | بررسی آنلاین بودن (`{ ok: true, service, version, mode }`) |
| `POST` | `/api/pair` | ساخت اتاق جدید و دریافت `roomId`, `token`, `pairUri` |
| `GET` | `/api/rooms/:roomId/status` | تعداد دستگاه‌های متصل (`desktop` / `mobile`) |
| `WS` | `/ws/:roomId?role=desktop\|mobile&token=...` | کانال زنده‌ی WebSocket |

---

## English Quick Summary

Deploy your private ephemeral WebSocket relay on Cloudflare Workers + Durable Objects:

```bash
npx wrangler login
npx wrangler deploy --config apps/relay-server/wrangler.jsonc
```

Optionally lock room creation with `RELAY_ADMIN_KEY`:

```bash
npx wrangler secret put RELAY_ADMIN_KEY --config apps/relay-server/wrangler.jsonc
```

Then enter your Worker URL in KiyaBot Desktop (**Settings → KiyaBot Hub**), click **Generate Pairing Code**, and paste the `roomId` and `token` into KiyaBot Mobile (**Providers → Cloudflare Relay**).
