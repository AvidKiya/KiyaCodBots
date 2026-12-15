import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/attachment";

export const messages = {
  "error.attachment.notFound": "پیوست یافت نشد.",
  "error.attachment.fileTooLarge": "حجم یکی از فایل‌ها از سقف ۱۰۰ مگابایت بیشتر است.",
  "error.attachment.namedFileTooLarge": "حجم {name} از سقف ۱۰۰ مگابایت بیشتر است.",
  "error.attachment.emptyFile": "{name} خالی یا غیرقابل خواندن است. دوباره ذخیره‌اش کرده و پیوست کنید.",
  "error.attachment.totalTooLarge": "مجموع حجم پیوست‌ها از سقف ۲۵۰ مگابایت بیشتر است.",
  "error.attachment.unavailable": "این فایل دیگر در دسترس نیست.",
  "error.attachment.noApp": "برنامه‌ای برای باز کردن این فایل یافت نشد. آن را دانلود و از مدیر فایل باز کنید.",
  "error.attachment.tooMany": "حداکثر {limit} فایل انتخاب کنید.",
  "error.attachment.mediaUnsupported": "این سرور از پیوست MP3 یا MOV پشتیبانی نمی‌کند. میزبان را به‌روز کنید.",
  "error.attachment.emlUnsupported": "این سرور از پیوست EML پشتیبانی نمی‌کند. میزبان را به‌روز کنید.",
  "error.attachment.zipUnsupported": "این سرور از پیوست ZIP پشتیبانی نمی‌کند. میزبان را به‌روز کنید.",
  "error.attachment.mp4Unsupported": "این سرور از پیوست MP4 پشتیبانی نمی‌کند. میزبان را به‌روز کنید.",
  "error.attachment.svgUnsupported": "این سرور از پیوست SVG پشتیبانی نمی‌کند. میزبان را به‌روز کنید.",
  "error.attachment.previewTooLarge": "حجم فایل از سقف ۱۰۰ مگابایت بیشتر است.",
} as const satisfies PartialTranslation<typeof source>;
