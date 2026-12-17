import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/host";

export const messages = {
  "status.host.registered": "این OpenBot برای دسترسی WebRTC ثبت شد.",
  "status.host.keyRotated": "کلید سرور تغییر کرد. دستگاه‌های جفت‌شده متصل باقی می‌مانند.",
  "status.host.identityUpdated": "هویت سرور به‌روزرسانی شد.",
  "status.host.starting": "در حال راه‌اندازی میزبان WebRTC…",
  "status.host.ready": "این OpenBot برای اتصالات WebRTC آماده است.",
  "status.host.signalLost": "سایر دستگاه‌ها فعلاً به این OpenBot دسترسی ندارند. در حال اتصال مجدد…",
  "status.host.stopping": "در حال خصوصی کردن این OpenBot…",
  "status.host.private": "این OpenBot خصوصی است.",
  "status.host.removed": "این OpenBot از حساب شما حذف شد. برای اشتراک‌گذاری، دوباره منتشرش کنید.",
} as const satisfies PartialTranslation<typeof source>;
