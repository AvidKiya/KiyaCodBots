<div align="center" dir="rtl">

<img src="build/icon-production.png" alt="KiyaHub Logo" width="128" height="128" />

# KiyaHub

**فضای کاری هوشمند چندعاملی (Multi-Agent) محلی‌محور — با پشتیبانی کامل زبان فارسی (RTL) و طراحی زمردی نیمه‌شب**

*A local-first multi-agent desktop, web, and mobile workspace — completely rebranded to KiyaHub, redesigned in Midnight Emerald, with Persian (`fa`) RTL & Vazirmatn as the default language.*

</div>

---

## ویژگی‌های کلیدی KiyaHub

- **ریبرندینگ کامل (Deep Rebrand)**: تمام بخش‌های پروژه شامل دسکتاپ Electron، کلاینت وب، اپلیکیشن موبایل، افزونه مرورگر، افزونه Obsidian، بات‌های Discord/Slack/Telegram، تنظیمات Docker/Remote، اسکوپ پکیج‌ها (`@kiyahub/*`)، متغیرهای CSS (`--kiyahub-*`)، شناسه‌های اپلیکیشن (`app.kiyahub.*`) و پروتکل `kiyahub://` به نام **KiyaHub** تغییر یافته‌اند.
- **پشتیبانی کامل زبان فارسی (RTL پیش‌فرض)**:
  - اضافه شدن لوکیل `fa` (فارسی) به `packages/contracts`, `packages/i18n`, دسکتاپ، وب و موبایل.
  - تنظیم زبان پیش‌فرض روی `fa` با چیدمان راست‌به‌چپ (`dir="rtl"`) و قوانین تایپوگرافی استاندارد فارسی (`letter-spacing: 0` و ایزوله‌سازی `LTR` برای کدها).
  - افزودن فونت متغیر **Vazirmatn** (`@fontsource-variable/vazirmatn`) در دسکتاپ، وب، افزونه مرورگر، صفحه وضعیت و وب‌سایت.
  - ترجمه کامل و روان فارسی برای ۲۷ ماژول اصلی رابط کاربری (`common`, `format`, `window`, `dialog`, `attachment`, `notification`, `preview`, `queue`, `menu`, `memory`, `startup`, `island`, `skill`, `update`, `usage`, `prompt`, `onboarding`, `agent`, `app`, `sidebar`, `composer`, `account`, `channel`, `files`, `language`, `conversation`, `agentSettings`) و یادداشت‌های انتشار `whats-new/fa.json`.
- **طراحی جدید زمردی نیمه‌شب (Midnight Emerald)**:
  - بازطراحی کامل پالت رنگی تیره و روشن در `packages/brand/src/tokens.css`, `tokens-light.css`, `tokens-native.css` با پس‌زمینه ذغالی-زمردی عمیق (`#0b1210` / `#0e1715`) و رنگ تاکیدی زمردی (`#10b981` / `#34d399`).
  - طراحی لوگوی اختصاصی شش‌ضلعی **K** با سه نسخه: **Production** (زمردی)، **Dev** (کهربایی) و **Preview** (آبی فیروزه‌ای)، هم در قالب SVG/SolidJS (`AppLogo.tsx`) و هم PNG/ICO/Tray.
  - گوشه‌های نرم‌تر، سایه‌های عمیق‌تر و گرادینت ظریف زمردی در پس‌زمینه اصلی برنامه.

---

## English Overview

**KiyaHub** is a customized, deeply rebranded fork based on [openbot-hub/openbot](https://github.com/openbot-hub/openbot), redesigned with the **Midnight Emerald** visual system and localized with **Persian (`fa`) RTL** + **Vazirmatn** as the default language.

### What Changed

| Area | Summary |
| --- | --- |
| **Brand & Identity** | Full deep rebrand across 8,200+ files (`OpenBot` → `KiyaHub`, `@openbot/*` → `@kiyahub/*`, `--openbot-*` → `--kiyahub-*`, `data-openbot-*` → `data-kiyahub-*`, `KIYAHUB_*`, `app.kiyahub.*`, `kiyahub://`, `AvidKiya/KiyaHub`) + 200+ renamed files/directories (including Android Java packages). |
| **Visual Design** | New **Midnight Emerald** dark & light token system (`packages/brand/src/tokens*.css`), softer modern radii, subtle emerald ambient radial wash, and **Vazirmatn** variable font. |
| **Logos & Icons** | New geometric hexagonal-K emblem in `build/icon.svg`, `packages/brand/src/AppLogo.tsx`, `app-logo-shape.ts`, `logo.css`, felt-card mark, tray templates, and rendered PNG/ICO icons (`production`, `dev`, `preview`, macOS safe-area, and mobile app icon). |
| **Persian (`fa`) & RTL** | Registered `fa` in `APP_LANGUAGES`, `TRANSLATED_LOCALES`, `RIGHT_TO_LEFT_LOCALES`, `LanguageWheel`, plural rules, all lazy/native/mobile/source catalog loaders, and set `DEFAULT_APP_LANGUAGE = "fa"`. Authored fluent Persian translations for all 27 core UI areas + `whats-new/fa.json`. Remaining specialized/less-common keys automatically fall back to English via `PartialTranslation`. |

---

## پیش‌نیازها و اجرا (Quick Start)

- **Bun**: `1.4.2` (مطابق `packageManager` در `package.json`)
- **Node.js**: `>= 24.0.0`

```bash
bun install
bun run dev
```

بررسی‌ها و بیلد:

```bash
bun run check:ui
bun run i18n:check
bun run build
```

---

## ساختار مخزن (Repository Structure)

- `src/` — برنامه دسکتاپ Electron (فرایند اصلی، پیش‌بارگذاری، بک‌اند و رندر SolidJS)
- `apps/web/` — کلاینت وب
- `apps/mobile/` — اپلیکیشن موبایل (Expo / React Native)
- `apps/auth-api/` — سرویس احراز هویت و وب‌سایت
- `apps/browser-extension/` — افزونه مرورگر
- `apps/obsidian-plugin/` — افزونه Obsidian
- `apps/discord-app/`, `apps/slack-app/`, `apps/telegram-app/` — اتصال‌های پیام‌رسان
- `apps/status/` — صفحه وضعیت سرویس‌ها
- `packages/brand/` — توکن‌های طراحی زمردی نیمه‌شب، لوگو و تم روشن/تیره
- `packages/i18n/` — کاتالوگ‌های ترجمه (شامل `messages/fa/`)
- `packages/ui/` — کامپوننت‌های مشترک رابط کاربری
- `docker/`, `remote/`, `scripts/`, `docs/` — استقرار، خودمیزبانی و مستندات

---

## مجوز و اعلان‌های حقوقی (License & Notices)

این پروژه بر پایه کدهای منبع‌باز **OpenBot** ساخته شده و تحت مجوز **PolyForm Noncommercial License 1.0.0** منتشر می‌شود. تمام اعلان‌های کپی‌رایت و شرایط اجباری (`Required Notice:`) در فایل‌های [`LICENSE`](LICENSE) و [`NOTICE`](NOTICE) مطابق مفاد مجوز بدون تغییر حفظ شده‌اند.
