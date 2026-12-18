import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/mobile/share";

export const messages = {
  "mobile.share.signInTitle": "برای اشتراک‌گذاری وارد شوید",
  "mobile.share.signInDescription":
    "کد QR را در KiyaCodBots رایانه اسکن کنید تا عامل یا کانال دریافت‌کننده را انتخاب نمایید.",
  "mobile.share.reading": "در حال خواندن محتوای اشتراکی…",
  "mobile.share.readFailedTitle": "خواندن محتوا ممکن نشد",
  "mobile.share.readFailed": "KiyaCodBots نتوانست محتوای اشتراکی را بخواند. دوباره به اشتراک بگذارید.",
  "mobile.share.content": "محتوا",
  "mobile.share.footer": "گفتگو با این متن در کادر پیام باز می‌شود و تا ارسال نکنید فرستاده نمی‌شود.",
  "mobile.share.sendFooter": "KiyaCodBots این را ارسال می‌کند و سپس گفتگو را باز می‌کند.",
  "mobile.share.lastUsed": "آخرین استفاده",
  "mobile.share.noAgents": "بدون عامل یا کانال",
  "mobile.share.chooseAgent": "انتخاب گفتگو",
  "mobile.share.action": "اشتراک با {name}",
  "mobile.share.extension.send": "ارسال",
  "mobile.share.extension.footer": "KiyaCodBots هم‌اکنون ارسال می‌کند. برنامه باز نمی‌شود.",
  "mobile.share.extension.message": "افزودن پیام",
  "mobile.share.extension.sending": "در حال ارسال به {name}…",
  "mobile.share.extension.sent": "به {name} ارسال شد",
  "mobile.share.extension.failed": "ارسال ممکن نشد. برنامه را باز کنید و از آنجا بفرستید.",
  "mobile.share.extension.unconfirmed": "سرور پیام را تایید نکرد. پیش از ارسال دوباره گفتگو را بررسی کنید.",
  "mobile.share.extension.openApp": "باز کردن KiyaCodBots",
} as const satisfies PartialTranslation<typeof source>;
