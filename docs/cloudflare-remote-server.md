# سرور ریموت امن کلادفلر (Cloudflare Worker Relay v2.0.0)

با استفاده از پکیج **`apps/relay-server`** می‌توانید سرور ریموت اختصاصی و کاملاً قفل‌شده‌ی خودتان را روی **Cloudflare Workers + Durable Objects** بسازید تا دسکتاپ و موبایل کیابات بدون نیاز به IP ثابت یا ذخیره‌ی پیام‌ها در دیتابیس، به هم متصل شوند.

---

## مدل امنیتی Zero-Trust (چرا هیچ‌کس نمی‌تواند وارد شود؟)

| لایه‌ی امنیتی | رفتار |
| :--- | :--- |
| **Fail-Closed Pairing** | تا زمانی که سکرت `RELAY_ADMIN_KEY` (حداقل ۱۶ کاراکتر) ثبت نشود، `POST /api/pair` با کد **`503`** قفل است. |
| **توکن‌های مستقل ۲۵۶ بیتی** | `desktopToken` و `mobileToken` کاملاً جدا تولید می‌شوند و فقط هش **`SHA-256`** آن‌ها در Durable Object ذخیره می‌شود. |
| **قفل تک‌دستگاهی (`409`)** | در هر اتاق حداکثر **۱ دسکتاپ** و **۱ موبایل** اجازه اتصال دارند؛ تلاش برای تصاحب نقش فعال رد می‌شود. |
| **ضد Brute-Force (`429`)** | پس از **۵ تلاش ناموفق** روی یک اتاق، آن اتاق **۱۵ دقیقه** قفل می‌شود. ساخت اتاق هم روی هر IP محدود به ۱۰ درخواست/دقیقه است. |
| **حذف خودکار (TTL Alarm)** | پس از پایان عمر اتاق (پیش‌فرض ۲۴ ساعت)، `alarm()` تمام سوکت‌ها را می‌بندد و `storage.deleteAll()` اجرا می‌کند. |
| **بدون لو دادن اطلاعات** | `GET /api/rooms/:id/status` نیازمند احراز هویت است؛ بدون توکن معتبر فقط `401` برمی‌گردد. |
| **احراز هویت خارج از URL** | پشتیبانی کامل از `Authorization: Bearer` و `Sec-WebSocket-Protocol: kiyabot-v1, kiyabot-auth.<token>` (بدون نیاز به قرار دادن توکن در Query String). |
| **ابطال و چرخش فوری** | پشتیبانی از `DELETE /api/rooms/:id` (لغو فوری اتاق) و `POST /api/rooms/:id/rotate` (تعویض توکن‌ها و قطع اتصال قبلی). |

---

## راه‌اندازی امن (۳ دستور)

```bash
# ۱. ورود به حساب کلادفلر
npx wrangler login

# ۲. ثبت کلید ادمین تصادفی و قوی (حداقل ۱۶ کاراکتر — بدون این کلید سرور قفل می‌ماند)
npx wrangler secret put RELAY_ADMIN_KEY --config apps/relay-server/wrangler.jsonc

# ۳. انتشار ورکر اختصاصی شما
npx wrangler deploy --config apps/relay-server/wrangler.jsonc
```

### محدود کردن Origin مرورگر (اختیاری و توصیه‌شده)

در `wrangler.jsonc` یا از طریق `wrangler secret put`:

```text
ALLOWED_ORIGINS = https://kiyahub.pages.dev
ROOM_TTL_HOURS = 24
```

---

## API Endpoints

| متد | مسیر | احراز هویت | کاربرد |
| :--- | :--- | :---: | :--- |
| `GET` | `/` | عمومی (بدون اطلاعات حساس) | صفحه‌ی وضعیت قفل‌شده |
| `GET` | `/health` | عمومی | `{ ok, service, version, authRequired }` |
| `POST` | `/api/pair` | `x-relay-key` | ساخت اتاق امن با دو توکن مجزا و `expiresAt` |
| `GET` | `/api/rooms/:roomId/status` | Bearer / `x-relay-key` | وضعیت همتایان متصل |
| `POST` | `/api/rooms/:roomId/rotate` | `x-relay-key` | تعویض فوری توکن‌ها و قطع سوکت‌های قبلی |
| `DELETE` | `/api/rooms/:roomId` | `desktopToken` / `x-relay-key` | ابطال کامل اتاق و پاک‌سازی حافظه |
| `WSS` | `/ws/:roomId?role=desktop\|mobile` | `Sec-WebSocket-Protocol` / Bearer | کانال زنده‌ی WebSocket |

---

## English Quick Summary

```bash
npx wrangler login
npx wrangler secret put RELAY_ADMIN_KEY --config apps/relay-server/wrangler.jsonc
npx wrangler deploy --config apps/relay-server/wrangler.jsonc
```

Pairing is **fail-closed** (`HTTP 503`) unless `RELAY_ADMIN_KEY` (16+ chars) is configured. Each room issues separate 256-bit desktop/mobile tokens (stored only as SHA-256 hashes), enforces 1-device-per-role locks (`409`), applies 5-failure 15-min lockout (`429`), authenticates `/status`, supports instant revocation (`DELETE`) and rotation (`POST /rotate`), and auto-wipes expired rooms via Durable Object `alarm()`.
