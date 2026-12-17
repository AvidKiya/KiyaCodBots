import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/attachment";

export const messages = {
  "attachment.openFile": "باز کردن فایل",
  "attachment.preview": "پیش‌نمایش {name}",
  "attachment.notFound": "فایل پیدا نشد",
  "attachment.download": "دانلود {name}",
  "attachment.downloadProgress": "{received} از {total}",
  "attachment.stopDownload": "توقف دانلود {name} ({percent}٪)",
  "attachment.downloadFailed": "دانلود ناموفق بود",
  "attachment.retryDownload": "تلاش دوباره برای دانلود {name}",
  "attachment.open": "باز کردن {name}",
  "attachment.loadMedia": "پخش {name}",
  "attachment.previewUnavailable": "پیش‌نمایش در دسترس نیست.",
  "attachment.error.preview": "پیش‌نمایش {name} ممکن نشد. دوباره تلاش کنید.",
  "attachment.error.download": "دانلود پیوست‌ها ممکن نشد. دوباره تلاش کنید.",
  "attachment.error.open": "باز کردن یا ذخیره این پیوست ممکن نشد. دوباره تلاش کنید.",
  "attachment.error.openFile": "باز کردن این فایل ممکن نشد. دوباره تلاش کنید.",
  "attachment.error.fileFallback": "فایل",
  "attachment.error.fileNotFound": "فایل «{name}» در این مسیر پیدا نشد. ممکن است جابه‌جا یا حذف شده باشد.",
  "attachment.error.linkBesideOriginal":
    "این پیوند نسبت به فایل اصلی است و پیوست پوشه خودش را نگه نمی‌دارد. از عامل بخواهید فایل پیوندشده را هم بفرستد یا فایل اصلی را از پوشه عامل باز کنید.",
  "attachment.error.previewFile": "پیش‌نمایش «{name}» ممکن نشد. دوباره تلاش کنید.",
} as const satisfies PartialTranslation<typeof source>;
