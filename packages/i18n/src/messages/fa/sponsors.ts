import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/sponsors";

export const messages = {
  "sponsors.title": "اسپانسرها",
  "sponsors.open": "اسپانسرها",
  "sponsors.openFor": "اسپانسرها برای {name}",
  "sponsors.heroTitle": "اسپانسر این برنامه شوید",
  "sponsors.heroBody":
    "ارائه‌دهندگان سرویس‌های هوش مصنوعی و API می‌توانند اسپانسر KiyaCodBots شوند و در این صفحه در معرض دید کاربران قرار بگیرند؛ کاربران از آن‌ها API می‌خرند یا به API رایگان‌شان متصل می‌شوند.",
  "sponsors.telegramCta": "پیام با تلگرام",
  "sponsors.telegramForProviders": "مدیر ارائه‌دهنده هستید؟ برای اسپانسر شدن در تلگرام پیام دهید.",
  "sponsors.forUsers": "کاربران: از ارائه‌دهندگان زیر API بخرید یا به API رایگان آن‌ها متصل شوید.",
  "sponsors.sponsorChip": "اسپانسر",
  "sponsors.getApi": "دریافت API",
  "sponsors.githubCta": "گیت‌هاب",
  "sponsors.whyTitle": "چرا اسپانسر شوید؟",
  "sponsors.why1": "برند شما داخل برنامه، مقابل کاربران فعال.",
  "sponsors.why2": "کاربران مستقیم به شما می‌رسند — خرید API یا اتصال به نسخه رایگان.",
  "sponsors.why3": "مذاکره مستقیم — بدون واسطه، توافق مستقیم با ما.",
} as const satisfies PartialTranslation<typeof source>;
