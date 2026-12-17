# شخصی‌سازی کامل شخصیت‌های زنده‌ی سه‌بعدی و رنگ‌ها

در **کیابات (KiyaBot v0.93.0 / Mobile v2.2.0)** هیچ تصویر ثابتی وجود ندارد. همه‌ی شخصیت‌ها به‌صورت زنده با موتور ۳D اجرا می‌شوند و می‌توانید **هر نوع رنگ‌بندی** را برای آن‌ها تنظیم کنید:

- **رنگ بدنه (Body Color):** آزاد — Color Wheel، کد Hex، اسلایدر HSL یا ۱۸ پالت آماده
- **رنگ حلقه‌ی مداری (Orbit Ring Color):** کاملاً مستقل از رنگ بدنه
- **فرم بدنه‌ی سه‌بعدی (Silhouette):** `squircle`, `hexagone`, `galet`, `nuage`, `losange`, `capsule`, `cercle`, `fantome`, `meduse`, `poulpe`
- **نوع حلقه‌ی مداری (Orbit Style):** `dual`, `diamond`, `aurora`, `halo`, `radar`, `satellite`
- **حالت و احساس (Mood):** `idle`, `thinking`, `happy`, `wink`, `wide`, `asleep`

## نحوه استفاده در هر پلتفرم

### وب‌سایت زنده (`apps/website`)
وارد بخش **استودیوی رنگ‌بندی نامحدود ۳D** در [`kiyabot-website.avidkiya.workers.dev`](https://kiyabot-website.avidkiya.workers.dev/#studio) شوید، شخصیت مورد نظر را انتخاب کنید، رنگ را با Color Wheel / HSL / Hex تغییر دهید و روی **«اعمال روی شخصیت»** بزنید تا در تمام بخش‌های سایت ذخیره شود.

### دسکتاپ (`KiyaBot v0.93.0`)
وارد **Settings → KiyaBot Hub** شوید، روی کارت هر شخصیت کلیک کنید و رنگ بدنه، رنگ حلقه، فرم و نوع مدار را تغییر دهید. تغییر همان لحظه در تمام آواتارهای باز داخل برنامه به‌روزرسانی و در `localStorage` (`kiyabot_character_overrides_v1`) ذخیره می‌شود.

### اندروید (`KiyaBot Mobile v2.2.0`)
در تب **شخصیت‌ها**، روی ایجنت بزنید و در کارت **شخصی‌سازی کامل** از ۱۸ تم رنگی یا کد Hex دلخواه بدنه و حلقه، فرم بدنه و نوع حلقه استفاده کنید. تنظیمات داخل `SecureStore` گوشی ذخیره می‌شوند.

## نمونه‌ی ساختار JSON

```json
{
  "kiya": {
    "plushColor": "#7c3aed",
    "orbitSecondary": "#14f1c6",
    "plushShape": "hexagone",
    "orbitStyle": "aurora"
  }
}
```
