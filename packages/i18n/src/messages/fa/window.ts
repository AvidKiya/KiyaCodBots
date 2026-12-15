import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/window";

export const messages = {
  "window.localHostTitle": "میزبان محلی KiyaHub",
  "window.localClientTitle": "کلاینت محلی KiyaHub",
  "window.computerUsePermissionTitle": "فعال‌سازی کنترل رایانه",
  "window.rendererStoppedTitle": "اجرای KiyaHub متوقف شد",
  "window.rendererStoppedBody": "این پنجره چند بار متوقف شد. گفتگوهای شما ذخیره شده و عامل‌ها همچنان مشغول کار هستند.",
  "window.rendererStoppedReload": "بارگذاری دوباره",
} as const satisfies PartialTranslation<typeof source>;
