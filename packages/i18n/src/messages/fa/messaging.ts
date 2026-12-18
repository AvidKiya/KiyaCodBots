import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/messaging";

export const messages = {
  "messaging.help.invalid_token":
    "Slack دیگر KiyaCodBots را در این فضای کاری نمی‌پذیرد. ممکن است حذف نصب شده باشد. فضای کاری را دوباره متصل کنید.",
  "messaging.help.secret_storage_unavailable":
    "KiyaCodBots نمی‌تواند توکن‌های ذخیره‌شده روی این رایانه را بخواند. اتصال فضای کاری را قطع کرده و دوباره متصل کنید.",
  "messaging.help.relay_unavailable":
    "KiyaCodBots نمی‌تواند رویدادهای Slack را روی این رایانه دریافت کند. وارد شوید، در تنظیمات سرور نامی برای این رایانه بگذارید و KiyaCodBots را باز نگه دارید.",
  "messaging.help.not_linked": "این فضای کاری به این سرور متصل نیست. برای اتصال مجدد «اتصال دوباره» را بزنید.",
  "messaging.discordHelp.invalid_token":
    "Discord دیگر KiyaCodBots را در این سرور Discord نمی‌پذیرد. ممکن است حذف شده باشد. سرور Discord را دوباره متصل کنید.",
  "messaging.discordHelp.secret_storage_unavailable":
    "KiyaCodBots نمی‌تواند توکن‌های ذخیره‌شده روی این رایانه را بخواند. اتصال سرور Discord را قطع کرده و دوباره متصل کنید.",
  "messaging.discordHelp.relay_unavailable":
    "KiyaCodBots نمی‌تواند رویدادهای Discord را روی این رایانه دریافت کند. وارد شوید، در تنظیمات سرور نامی برای این رایانه بگذارید و KiyaCodBots را باز نگه دارید.",
  "messaging.discordHelp.not_linked":
    "این سرور Discord به این سرور KiyaCodBots متصل نیست. برای اتصال مجدد «اتصال دوباره» را بزنید.",
} as const satisfies PartialTranslation<typeof source>;
