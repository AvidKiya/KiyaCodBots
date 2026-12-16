<div align="center" dir="rtl">

<img src="build/icon-production.png" alt="لوگوی کیابات (KiyaBot)" width="144" height="144" />

# KiyaBot · کیابات

### محصول هوشمند پرچم‌دار **KiyaHub (کیاهاب)** — تیم ایجنت‌های هوش مصنوعی روی سیستم و گوشی خودت

ساخته شده توسط **AvidKiya** · طراحی **Aurora Obsidian Glass v2** · اجرای محلی با **Unsloth & Hugging Face** · آماده برای کاربران ایرانی

<p>
  <a href="https://github.com/AvidKiya/KiyaHub/releases/latest"><img alt="Release" src="https://img.shields.io/badge/KiyaBot-v0.91.0-14f1c6?style=flat-square&labelColor=030707" /></a>
  <img alt="Parent Brand" src="https://img.shields.io/badge/brand-KiyaHub-00d4ff?style=flat-square&labelColor=030707" />
  <img alt="Platforms" src="https://img.shields.io/badge/platform-Windows%20%7C%20Linux%20%7C%20Android%20%7C%20Web-14f1c6?style=flat-square&labelColor=030707" />
  <img alt="Unsloth" src="https://img.shields.io/badge/local-Unsloth%20%2B%20HF%20GGUF-8b5cf6?style=flat-square&labelColor=030707" />
  <img alt="Languages" src="https://img.shields.io/badge/i18n-18%20Languages%20%7C%20RTL-5eead4?style=flat-square&labelColor=030707" />
  <a href="LICENSE"><img alt="License" src="https://img.shields.io/badge/license-PolyForm%20Noncommercial-0b1714?style=flat-square&labelColor=030707" /></a>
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

</div>

---

<div dir="rtl">

## کیابات (KiyaBot) چیست؟

**کیابات (KiyaBot)** محصول هوشمند چت و اتاق فرمان چندایجنتی زیرمجموعه‌ی برند **کیاهاب (KiyaHub)** است که توسط **AvidKiya** توسعه داده می‌شود. همه‌ی مدل‌های پیشرو، اجرای **کاملاً محلی مدل‌ها با Hugging Face و Unsloth**، درگاه‌های **هوش مصنوعی ایرانی با پرداخت ریالی** و **اپلیکیشن مستقل اندروید** در یک طراحی چشم‌نواز **Aurora Obsidian Glass** کنار هم قرار گرفته‌اند.

---

## ۶ شخصیت مداری جدید (KiyaBot Orbital Personas)

| شخصیت | نقش | رنگ مداری | آواتار |
| :--- | :--- | :---: | :---: |
| **کیا (Kiya)** | فرمانده‌ی مداری و هماهنگ‌کننده‌ی تیم | `#14f1c6` | <img src="src/renderer/src/assets/characters/kiya-orchestrator.webp" width="56" alt="Kiya" /> |
| **نووا (Nova)** | معمار کد و مهندس اصلی | `#00d4ff` | <img src="src/renderer/src/assets/characters/nova-coder.webp" width="56" alt="Nova" /> |
| **سایه (Sayeh)** | پژوهشگر و تحلیلگر عمیق | `#a78bfa` | <img src="src/renderer/src/assets/characters/sayeh-research.webp" width="56" alt="Sayeh" /> |
| **آرتین (Artin)** | کارگردان خلاق، طراح و نویسنده | `#f472b6` | <img src="src/renderer/src/assets/characters/artin-creative.webp" width="56" alt="Artin" /> |
| **رادار (Radar)** | نگهبان امنیت و کنترل کیفیت | `#fbbf24` | <img src="src/renderer/src/assets/characters/radar-security.webp" width="56" alt="Radar" /> |
| **سروش (Soroush)** | معمار خودکارسازی، DevOps و مدل‌های محلی | `#34d399` | <img src="src/renderer/src/assets/characters/soroush-automation.webp" width="56" alt="Soroush" /> |

---

## دانلود و استفاده

| پلتفرم | وضعیت | دریافت / راهنما |
| :--- | :---: | :--- |
| **Windows (x64)** | آماده | [دانلود `KiyaBot-0.91.0-x64.exe`](https://github.com/AvidKiya/KiyaHub/releases/latest) |
| **Linux (x86_64)** | آماده | [دانلود `KiyaBot-0.91.0-x86_64.AppImage`](https://github.com/AvidKiya/KiyaHub/releases/latest) |
| **Android (Standalone v2.0.0)** | سورس آماده کامپایل | [راهنمای کامپایل APK (`apps/mobile/ANDROID_BUILD.md`)](apps/mobile/ANDROID_BUILD.md) |
| **وب‌سایت مستقل (Cloudflare)** | آماده استقرار | [مستندات استقرار روی کلادفلر (`docs/website-cloudflare.md`)](docs/website-cloudflare.md) |

---

## امکانات کلیدی

- **مدل‌های محلی Hugging Face + Unsloth Dynamic 2.0:** تشخیص هوشمند مدل مناسب برای RAM و VRAM سیستم شما + تولید یک‌کلیکی دستورات `ollama run`، `llama-server` و `unsloth python` + جستجوی زنده در هاگینگ‌فیس. ← [راهنمای کامل](docs/local-models-unsloth.md)
- **ارائه‌دهندگان ایرانی هوش مصنوعی:** پیش‌تنظیم آماده برای **AvalAI**، **GapGPT** (داخلی و CDN خارجی)، **Liara AI**، **Metis AI** و **ArvanCloud AI** به‌همراه **OpenRouter** و **Hugging Face Router**. ← [راهنمای اتصال](docs/iranian-providers.md)
- **اپ اندروید مستقل (Standalone):** نه صرفاً ریموت کنترل کامپیوتر! چت مستقیم با کلیدهای API رمزنگاری‌شده در `SecureStore`، ۶ شخصیت آفلاین و دانلودر فایل‌های GGUF. ← [مستندات موبایل](docs/mobile-standalone.md)
- **وب‌سایت پرچم‌دار کلادفلر:** طراحی تمام‌شیشه‌ای RTL/LTR در مسیر `apps/website/` با پیشنهاددهنده‌ی تعاملی مدل محلی. ← [راهنمای کلادفلر](docs/website-cloudflare.md)
- **حریم خصوصی Local-First و فارسی RTL کامل:** ۱۹٬۶۳۱ از ۱۹٬۶۳۱ کلید فارسی ترجمه‌شده با فونت **Vazirmatn**.

---

## اجرا از سورس (توسعه)

```bash
git clone https://github.com/AvidKiya/KiyaHub.git
cd KiyaHub
bun install
bun run dev
```

</div>

---

## License

Licensed under [PolyForm Noncommercial 1.0.0](LICENSE). Attribution notices are preserved in [NOTICE](NOTICE).
