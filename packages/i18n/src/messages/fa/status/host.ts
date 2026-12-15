import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/host";

export const messages = {
  "status.host.registered": "این KiyaHub برای دسترسی WebRTC ثبت شد.",
  "status.host.keyRotated": "کلید سرور تغییر کرد. دستگاه‌های جفت‌شده متصل باقی می‌مانند.",
  "status.host.identityUpdated": "هویت سرور به‌روزرسانی شد.",
  "status.host.starting": "در حال راه‌اندازی میزبان WebRTC…",
  "status.host.ready": "این KiyaHub برای اتصالات WebRTC آماده است.",
  "status.host.signalLost": "سایر دستگاه‌ها فعلاً به این KiyaHub دسترسی ندارند. در حال اتصال مجدد…",
  "status.host.stopping": "در حال خصوصی کردن این KiyaHub…",
  "status.host.private": "این KiyaHub خصوصی است.",
  "status.host.removed": "این KiyaHub از حساب شما حذف شد. برای اشتراک‌گذاری، دوباره منتشرش کنید.",
} as const satisfies PartialTranslation<typeof source>;
