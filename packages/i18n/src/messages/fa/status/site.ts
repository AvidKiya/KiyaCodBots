import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/site";

export const messages = {
  "status.site.protectedTitle": "صفحه محافظت‌شده",
  "status.site.passwordPrompt": "این صفحه به رمز عبور نیاز دارد.",
  "status.site.passwordLabel": "رمز عبور صفحه",
  "status.site.open": "باز کردن",
  "status.site.wrongPassword": "رمز عبور نادرست است.",
  "status.site.unsupported": "این مرورگر نمی‌تواند این صفحه را باز کند.",
  "status.site.showPassword": "نمایش رمز عبور",
  "status.site.hidePassword": "پنهان کردن رمز عبور",
  "status.site.encryptedNote": "این صفحه رمزگذاری شده است و فقط با رمز عبور باز می‌شود.",
  "status.site.publishDashboard": "آخرین نسخه «{title}» برای هر کسی با این لینک منتشر شود؟",
  "status.site.publishLockedDashboard": "آخرین نسخه «{title}» با رمز عبور منتشر شود؟",
  "status.site.stopDashboard": "انتشار «{title}» متوقف شود؟",
  "status.site.deleteDashboard": "«{title}» برای همه اعضا حذف شود؟ این عمل قابل بازگردانی نیست.",
} as const satisfies PartialTranslation<typeof source>;
