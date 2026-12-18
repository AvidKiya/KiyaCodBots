import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/kind";

export const messages = {
  "error.kind.network": "اتصال ممکن نشد؛ اینترنت را بررسی کرده و دوباره تلاش کنید.",
  "error.kind.timeout": "درخواست بیش از حد طول کشید؛ پیش از تلاش مجدد نتیجه را بررسی کنید.",
  "error.kind.storage": "فضای ذخیره‌سازی کافی نیست؛ کمی فضا آزاد کنید.",
  "error.kind.filePermission": "KiyaCodBots مجوز دسترسی به فایل یا پوشه را ندارد.",
  "error.kind.notFound": "یک فایل یا پوشه ضروری یافت نشد.",
  "error.kind.readOnly": "این پوشه فقط‌خواندنی است؛ پوشه قابل نوشتن انتخاب کنید.",
  "error.kind.conflict": "موردی با این نام از قبل وجود دارد.",
  "error.kind.auth": "احراز هویت ناموفق بود؛ حساب یا اتصال سرور را بررسی کنید.",
  "error.kind.permission": "شما مجوز انجام این کار را ندارید.",
  "error.kind.rateLimit": "درخواست بیش از حد؛ لحظاتی صبر کنید.",
  "error.kind.service": "سرویس در دسترس نیست؛ لحظاتی دیگر تلاش کنید.",
  "error.kind.clock": "تاریخ یا ساعت رایانه احتمالاً نادرست است؛ اصلاحش کرده و دوباره تلاش کنید.",
  "error.kind.interrupted": "اتصال پیش از اتمام پاسخ قطع شد؛ پیام را دوباره بفرستید.",
} as const satisfies PartialTranslation<typeof source>;
