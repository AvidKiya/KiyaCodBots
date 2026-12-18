import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/host";

export const messages = {
  "status.host.registered": "این KiyaCodBots برای دسترسی WebRTC ثبت شد.",
  "status.host.keyRotated": "کلید سرور تغییر کرد. دستگاه‌های جفت‌شده متصل باقی می‌مانند.",
  "status.host.identityUpdated": "هویت سرور به‌روزرسانی شد.",
  "status.host.starting": "در حال راه‌اندازی میزبان WebRTC…",
  "status.host.ready": "این KiyaCodBots برای اتصالات WebRTC آماده است.",
  "status.host.signalLost": "سایر دستگاه‌ها فعلاً به این KiyaCodBots دسترسی ندارند. در حال اتصال مجدد…",
  "status.host.stopping": "در حال خصوصی کردن این KiyaCodBots…",
  "status.host.private": "این KiyaCodBots خصوصی است.",
  "status.host.removed": "این KiyaCodBots از حساب شما حذف شد. برای اشتراک‌گذاری، دوباره منتشرش کنید.",
} as const satisfies PartialTranslation<typeof source>;
