import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/email";

export const messages = {
  "error.email.serverTooOld": "این سرور از ایمیل پشتیبانی نمی‌کند؛ KiyaCodBots میزبان را به‌روز کنید.",
  "error.email.tooLargeToSend": "این ایمیل برای ارسال به این کلاینت بیش از حد بزرگ است.",
  "error.email.auth": "سرور ایمیل این نام کاربری و رمز عبور را نپذیرفت.",
  "error.email.appPassword": "این سرویس نیازمند رمز برنامه (App Password) است، نه رمز اصلی.",
  "error.email.oauthOnly": "این سرویس فقط ورود اختصاصی خود را می‌پذیرد و هنوز پشتیبانی نمی‌شود.",
  "error.email.network": "اتصال به سرور ایمیل ممکن نشد؛ نام سرور، پورت و اینترنت را بررسی کنید.",
  "error.email.tls": "اتصال امن با سرور ایمیل برقرار نشد.",
  "error.email.timeout": "سرور ایمیل در زمان مقرر پاسخ نداد.",
  "error.email.server": "سرور ایمیل درخواست را رد کرد؛ بعداً تلاش کنید.",
  "error.email.keywords": "این سرور ایمیل از برچسب‌گذاری پشتیبانی نمی‌کند.",
  "error.email.duplicate": "این مورد از قبل وجود دارد.",
  "error.email.limit": "سقف صندوق‌های پستی این سرور پر است.",
  "error.email.missing": "این مورد دیگر وجود ندارد؛ ایمیل را دوباره بارگذاری کنید.",
  "error.email.tooLarge": "حجم فایل‌ها بیش از حد زیاد است.",
  "error.email.filesGone": "فایل‌های پیوست دیگر روی سرور نیستند؛ دوباره پیوستشان کنید.",
  "error.email.secretStorage": "ذخیره رمز ایمیل روی این رایانه ممکن نشد.",
  "error.email.saveFailed": "ذخیره تنظیمات ایمیل روی این رایانه ممکن نشد.",
  "error.email.noReply": "مدل پاسخی ننوشت؛ دوباره تلاش کنید.",
} as const satisfies PartialTranslation<typeof source>;
