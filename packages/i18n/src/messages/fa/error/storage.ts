import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/storage";

export const messages = {
  "error.storage.unsupported": "فضای ذخیره توسط این سرور پشتیبانی نمی‌شود.",
  "error.storage.agentMissing": "این عامل وجود ندارد.",
  "error.storage.unreadableFile": "خواندن {path} ممکن نیست؛ فایل آسیب دیده است.",
} as const satisfies PartialTranslation<typeof source>;
