import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/messaging";

export const messages = {
  "error.messaging.notConnected": "این فضای کاری Slack متصل نیست.",
  "error.messaging.unsupported": "این رایانه نمی‌تواند به Slack متصل شود.",
  "error.messaging.relayUnavailable":
    "دریافت رویدادهای Slack روی این رایانه ممکن نیست؛ وارد شوید و نامی برای رایانه انتخاب کنید.",
  "error.messaging.discordNotConnected": "این سرور Discord متصل نیست.",
  "error.messaging.discordUnsupported": "این رایانه نمی‌تواند به Discord متصل شود.",
  "error.messaging.discordRelayUnavailable":
    "دریافت رویدادهای Discord روی این رایانه ممکن نیست؛ وارد شوید و نامی برای رایانه انتخاب کنید.",
  "error.messaging.discordRolesUnsupported": "فهرست کردن نقش‌های Discord هنوز پشتیبانی نمی‌شود.",
  "error.messaging.telegramNotConnected": "این گفتگوی Telegram متصل نیست.",
  "error.messaging.telegramUnsupported": "این رایانه نمی‌تواند به Telegram متصل شود.",
  "error.messaging.telegramRelayUnavailable":
    "دسترسی به Telegram روی این رایانه ممکن نیست؛ وارد شوید و نامی برای رایانه انتخاب کنید.",
  "error.messaging.telegramRelayUnreachable": "اتصال به سرویس ممکن نشد؛ اینترنت، VPN، پروکسی یا فایروال را بررسی کنید.",
  "error.messaging.telegramRelayCertificate":
    "اتصال امن برقرار نشد؛ نرم‌افزار امنیتی یا تاریخ/ساعت سیستم را بررسی کنید.",
  "error.messaging.telegramServiceUnavailable": "اتصال به Telegram فعلاً ممکن نیست.",
  "error.messaging.whatsappNotConnected": "این شماره WhatsApp متصل نیست.",
  "error.messaging.whatsappUnsupported": "این رایانه نمی‌تواند به WhatsApp متصل شود.",
  "error.messaging.whatsappTooManySenders": "هر شماره واتساپ حداکثر ۲۰۰ مخاطب و گروه مجاز می‌پذیرد.",
  "error.messaging.whatsappNumberNotFound": "این شماره حساب واتساپ ندارد؛ همراه با کد کشور وارد کنید.",
  "error.messaging.whatsappSenderNotFound": "این مخاطب یا گروه در فهرست نیست.",
  "error.messaging.whatsappRequestEnded": "این درخواست منقضی شده است؛ از فرد بخواهید دوباره پیام دهد.",
  "error.messaging.whatsappAgentUnsupported": "این رایانه نمی‌تواند عامل WhatsApp متصل کند.",
  "error.messaging.whatsappAgentAgentMissing": "این عامل دیگر وجود ندارد؛ عامل دیگری انتخاب کنید.",
  "error.messaging.whatsappAgentTokenRefused":
    "واتساپ این کلید API را نپذیرفت؛ کلید را از تنظیمات عامل‌ها دوباره کپی کنید.",
  "error.messaging.whatsappAgentUnreachable": "دسترسی به WhatsApp فعلاً ممکن نیست؛ اینترنت را بررسی کنید.",
  "error.messaging.whatsappAgentLimit": "واتساپ حداکثر ۵ عامل را مجاز می‌کند؛ ابتدا یکی را قطع کنید.",
  "error.messaging.memoryLimit": "فضای کاری متصل حداکثر {limit} خاطره می‌تواند داشته باشد.",
} as const satisfies PartialTranslation<typeof source>;
