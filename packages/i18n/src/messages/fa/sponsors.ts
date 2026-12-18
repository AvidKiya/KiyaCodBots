import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/sponsors";

export const messages = {
  "sponsors.title": "اسپانسرها",
  "sponsors.status": "درحال توسعه زیرساخت",
  "sponsors.open": "اسپانسرها",
  "sponsors.openFor": "اسپانسرها برای {name}",
  "sponsors.heroTitle": "تبلیغات در KiyaCodBots",
  "sponsors.heroBody":
    "برند خود را مقابل هزاران کاربر ایرانی نمایش دهید؛ کاربران از همین صفحه با دلار یا ریال خرید می‌کنند و شما مستقیم به آن‌ها می‌رسید.",
  "sponsors.telegramCta": "مذاکره در تلگرام",
  "sponsors.telegramForProviders": "مدیر ارائه‌دهنده هستید؟ برای اسپانسر شدن در تلگرام پیام دهید.",
  "sponsors.forUsers": "کاربران: از اسپانسرهای زیر با دلار یا ریال خرید کنید.",
  "sponsors.sponsorChip": "اسپانسر",
  "sponsors.buyUsd": "خرید دلاری",
  "sponsors.buyIrr": "خرید ریالی",
  "sponsors.whyTitle": "چرا اسپانسر شوید؟",
  "sponsors.why1": "برند شما داخل برنامه، مقابل کاربران فعال ایرانی.",
  "sponsors.why2": "مشتریانتان هم دلاری هم ریالی پرداخت می‌کنند.",
  "sponsors.why3": "مذاکره مستقیم — بدون واسطه، توافق مستقیم با ما.",
} as const satisfies PartialTranslation<typeof source>;
