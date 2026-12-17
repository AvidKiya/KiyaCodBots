import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/window";

export const messages = {
  "window.localHostTitle": "میزبان محلی OpenBot",
  "window.localClientTitle": "کلاینت محلی OpenBot",
  "window.computerUsePermissionTitle": "فعال‌سازی کنترل رایانه",
  "window.rendererStoppedTitle": "اجرای OpenBot متوقف شد",
  "window.rendererStoppedBody": "این پنجره چند بار متوقف شد. گفتگوهای شما ذخیره شده و عامل‌ها همچنان مشغول کار هستند.",
  "window.rendererStoppedReload": "بارگذاری دوباره",
} as const satisfies PartialTranslation<typeof source>;
