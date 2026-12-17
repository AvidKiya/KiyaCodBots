<div align="center" dir="rtl">

<img src="build/icon-production.png" alt="لوگوی کیابات (KiyaBot)" width="136" height="136" />

# KiyaBot · کیابات

### تیم ایجنت‌های هوش مصنوعی زنده‌ی سه‌بعدی — محصول **KiyaHub (کیاهاب)**

ساخته شده توسط **KiyaHub** · پوسته‌ی **Obsidian Nova Glass** · رنگ‌بندی کاملاً آزاد برای هر شخصیت · سرور ریموت اختصاصی **Cloudflare** · مدل‌های محلی **Unsloth × Hugging Face**

<p>
  <a href="https://kiyahub.pages.dev"><img alt="Live Site" src="https://img.shields.io/badge/Website-kiyahub.pages.dev-14f1c6?style=flat-square&labelColor=020608" /></a>
  <a href="https://github.com/KiyaHub/KiyaBot/releases/latest"><img alt="Release" src="https://img.shields.io/badge/Release-v0.93.0-00d4ff?style=flat-square&labelColor=020608" /></a>
  <img alt="Android" src="https://img.shields.io/badge/Android-v2.2.0-8b5cf6?style=flat-square&labelColor=020608" />
  <img alt="Relay" src="https://img.shields.io/badge/Cloudflare%20Worker-v2.0.0-f472b6?style=flat-square&labelColor=020608" />
  <img alt="Unsloth" src="https://img.shields.io/badge/Local-Unsloth%20GGUF-34d399?style=flat-square&labelColor=020608" />
  <a href="LICENSE"><img alt="License" src="https://img.shields.io/badge/License-PolyForm%20Noncommercial-0b1714?style=flat-square&labelColor=020608" /></a>
</p>

<p dir="ltr">
  <strong>فارسی</strong> ·
  <a href="docs/readme/README.en.md">English</a> ·
  <a href="docs/readme/README.ar.md">العربية</a> ·
  <a href="docs/readme/README.tr.md">Türkçe</a> ·
  <a href="docs/readme/README.zh-CN.md">简体中文</a> ·
  <a href="docs/readme/README.ru.md">Русский</a> ·
  <a href="docs/readme/README.es.md">Español</a> ·
  <a href="docs/readme/README.fr.md">Français</a> ·
  <a href="docs/readme/README.de.md">Deutsch</a> ·
  <a href="docs/readme/README.ja.md">日本語</a>
</p>

**[وب‌سایت زنده](https://kiyahub.pages.dev)** · **[دانلود آخرین نسخه](https://github.com/KiyaHub/KiyaBot/releases/latest)** · **[سرور امن کلادفلر](docs/cloudflare-remote-server.md)** · **[استودیو رنگ داخل برنامه](docs/custom-characters.md)**

</div>

---

<div dir="rtl">

## کیابات (KiyaBot) چیست؟

**کیابات (KiyaBot)** یک فضای کاری چندایجنتی **Local-First** است که روی کامپیوتر، گوشی اندروید و مرورگر اجرا می‌شود. هر ایجنت یک **شخصیت سه‌بعدی زنده** است که نفس می‌کشد، پلک می‌زند، نشانگر موس را دنبال می‌کند و می‌توانید **رنگ بدنه، رنگ حلقه‌ی مداری، فرم سه‌بعدی و نوع مدار** آن را بدون هیچ محدودیتی شخصی‌سازی کنید.

### قابلیت‌های کلیدی

- **شخصیت‌های زنده‌ی سه‌بعدی با رنگ‌بندی نامحدود:** پالت آزاد (Color Wheel)، اسلایدر **HSL**، کد **Hex**، ۱۸ تم جواهری آماده، ۱۰ فرم سه‌بعدی و ۶ نوع حلقه‌ی مداری روی دسکتاپ، وب و موبایل. ← [راهنمای کامل](docs/custom-characters.md)
- **سرور ریموت شخصی روی Cloudflare (`apps/relay-server`):** با یک دستور `npx wrangler deploy` سرور WebSocket اختصاصی خودتان را روی **Cloudflare Workers + Durable Objects** بسازید تا گوشی و دسکتاپ بدون ذخیره‌ی پیام‌ها در دیتابیس، به هم متصل شوند. ← [راهنمای راه‌اندازی ۲ دقیقه‌ای](docs/cloudflare-remote-server.md)
- **مدل‌های محلی Hugging Face × Unsloth Dynamic 2.0:** تشخیص خودکار سخت‌افزار (RAM/VRAM) و تولید یک‌کلیکی دستورات `ollama run`، `llama-server` و `unsloth python`. ← [مستندات Unsloth](docs/local-models-unsloth.md)
- **ارائه‌دهندگان ایرانی هوش مصنوعی:** پیش‌تنظیم آماده برای **AvalAI**، **GapGPT** (داخلی و CDN)، **Liara AI**، **Metis AI** و **ArvanCloud AI** به‌همراه **OpenRouter** و **Hugging Face Router**. ← [راهنمای اتصال](docs/iranian-providers.md)
- **اپلیکیشن اندروید مستقل (`v2.2.0`):** چت مستقیم با API، رنگ‌بندی شخصی شخصیت‌های زنده (`KiyaOrb3D`)، دانلودر مدل‌های GGUF و اتصال به سرور ریموت کلادفلر. ← [مستندات اندروید](apps/mobile/ANDROID_BUILD.md)
- **وب‌سایت زنده روی Cloudflare Pages:** منتشرشده روی [`kiyahub.pages.dev`](https://kiyahub.pages.dev) با تشخیص خودکار سیستم‌عامل و دانلود مستقیم نصاب‌ها. ← [راهنمای وب‌سایت](docs/website-cloudflare.md)

---

## ۶ هم‌تیمی پیش‌فرض

| شخصیت | نقش | فرم ۳D | رنگ پیش‌فرض |
| :--- | :--- | :---: | :---: |
| **کیا (Kiya)** | فرمانده‌ی مداری و هماهنگ‌کننده | `squircle` | `#14f1c6` |
| **نووا (Nova)** | معمار کد و مهندس اصلی | `hexagone` | `#00d4ff` |
| **سایه (Sayeh)** | پژوهشگر و تحلیلگر عمیق | `galet` | `#9b7bff` |
| **آرتین (Artin)** | طراح و نویسنده | `nuage` | `#f472b6` |
| **رادار (Radar)** | نگهبان امنیت و QA | `losange` | `#fbbf24` |
| **سروش (Soroush)** | خودکارسازی و عملیات محلی | `capsule` | `#34d399` |

*(رنگ، فرم و نوع حلقه‌ی همه‌ی شخصیت‌ها کاملاً قابل تغییر است.)*

---

## دانلود و استقرار

| پلتفرم | وضعیت | دریافت / مستندات |
| :--- | :---: | :--- |
| **Windows (x64)** | آماده | [دانلود `KiyaBot-x64.exe`](https://github.com/KiyaHub/KiyaBot/releases/latest) |
| **Linux (x86_64)** | آماده | [دانلود `KiyaBot-x86_64.AppImage`](https://github.com/KiyaHub/KiyaBot/releases/latest) |
| **Android (`v2.2.0` Test APK)** | آماده دانلود | [دانلود مستقیم `arm64 APK`](https://github.com/KiyaHub/KiyaBot/releases/latest) · [راهنمای ساخت](apps/mobile/ANDROID_BUILD.md) |
| **وب‌سایت زنده** | آنلاین | [`kiyahub.pages.dev`](https://kiyahub.pages.dev) |
| **سرور ریموت کلادفلر** | آماده استقرار | [`docs/cloudflare-remote-server.md`](docs/cloudflare-remote-server.md) |

---

## ساختار مخزن

```text
KiyaHub/
├── src/                  # برنامه‌ی دسکتاپ Electron + SolidJS (پوسته‌ی Obsidian Nova Glass)
├── packages/
│   ├── brand/            # توکن‌های طراحی و رجیستری شخصیت‌های زنده‌ی سه‌بعدی
│   ├── ui/               # کامپوننت‌های مشترک و AgentAvatar زنده
│   ├── contracts/        # تایپ‌ها، کاتالوگ Unsloth و درگاه‌های ایرانی
│   └── i18n/             # ترجمه‌های کامل از جمله فارسی RTL
├── apps/
│   ├── website/          # وب‌سایت زنده کلادفلر با موتور ۳D ۶۰ فریم
│   ├── relay-server/     # سرور ریموت Cloudflare Workers + Durable Objects
│   └── mobile/           # کلاینت مستقل اندروید (Expo / React Native)
└── docs/                 # مستندات فارسی و انگلیسی
```

---

## شروع سریع (توسعه)

```bash
git clone https://github.com/KiyaHub/KiyaBot.git
cd KiyaHub
bun install
bun run dev
```

### استقرار سرور ریموت کلادفلر

```bash
npx wrangler login
npx wrangler deploy --config apps/relay-server/wrangler.jsonc
```

</div>

---

## Commands

```bash
bun install
bun run dev
bun run build
bun run typecheck:node
bun run typecheck:renderer
bun run check:ui
bun run check:assets
bun run check:doc-links
bun run i18n:check
bun run test:desktop
```

## License

Licensed under [PolyForm Noncommercial 1.0.0](LICENSE). Attribution notices are preserved in [NOTICE](NOTICE).
