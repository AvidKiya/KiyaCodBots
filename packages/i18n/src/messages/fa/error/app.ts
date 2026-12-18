import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/app";

export const messages = {
  "error.app.externalLinkProtocol": "فقط لینک‌های HTTP(S) در مرورگر خارجی باز می‌شوند.",
  "error.app.notificationsUnsupported": "این سیستم از اعلان‌های دسکتاپ پشتیبانی نمی‌کند.",
  "error.app.notificationSettingsMissing": "این سیستم صفحه تنظیمات اعلان ندارد.",
  "error.app.notReady": "KiyaCodBots هنوز آماده نیست.",
  "error.app.macSecureStorageUnavailable": "حافظه امن macOS در دسترس نیست.",
  "error.app.secretStorageUnavailable": "حافظه امن سیستم در دسترس نیست.",
  "error.app.remoteIdentityUnavailable": "هویت میزبان راه‌دور در دسترس نیست.",
  "error.app.iceServersMissing": "Remote Signal هنوز سرورهای ICE را ارسال نکرده است.",
  "error.app.finishLocalTest": "پیش از تغییر نمایشگر آزمایش محلی را تمام کنید.",
  "error.app.windowBlockedBySecuritySoftware":
    "احتمالاً نرم‌افزار امنیتی (مثل آنتی‌ویروس) پنجره KiyaCodBots را مسدود کرده است. KiyaCodBots.exe را به فهرست مورد اعتماد بیفزایید و دوباره اجرا کنید.",
} as const satisfies PartialTranslation<typeof source>;
