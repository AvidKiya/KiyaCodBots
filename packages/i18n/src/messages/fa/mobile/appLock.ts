import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/mobile/appLock";

export const messages = {
  "mobile.appLock.title": "قفل برنامه",
  "mobile.appLock.method.pin": "کد PIN",
  "mobile.appLock.method.faceId": "Face ID",
  "mobile.appLock.method.touchId": "Touch ID",
  "mobile.appLock.method.phone": "قفل گوشی",
  "mobile.appLock.methods.title": "باز کردن قفل با",
  "mobile.appLock.methods.footer":
    "PIN، {method} یا هر دو را روشن کنید. KiyaCodBots هنگام خروج قفل می‌شود و هنگام بازگشت یکی از آن‌ها را می‌خواهد.",
  "mobile.appLock.methods.footerPinOnly":
    "کد PIN را روشن کنید. KiyaCodBots هنگام خروج قفل می‌شود و هنگام بازگشت آن را می‌خواهد.",
  "mobile.appLock.changePin": "تغییر PIN",
  "mobile.appLock.lockAfter.title": "قفل کردن KiyaCodBots",
  "mobile.appLock.lockAfter.immediately": "فوری",
  "mobile.appLock.lockAfter.minutes": { one: "پس از {count} دقیقه", other: "پس از {count} دقیقه" },
  "mobile.appLock.lockAfter.hours": { one: "پس از {count} ساعت", other: "پس از {count} ساعت" },
  "mobile.appLock.lockWithPhone": "هنگام قفل شدن گوشی",
  "mobile.appLock.lockAfter.footer":
    "زمان از لحظه خروج از KiyaCodBots حساب می‌شود. برنامه هنگام باز شدن مجدد همیشه قفل است.",
  "mobile.appLock.device.turnOnPrompt": "روشن کردن {method} برای KiyaCodBots",
  "mobile.appLock.device.failed": "{method} تایید نکرد. دوباره تلاش کنید.",
  "mobile.appLock.device.unavailable": "ابتدا روی گوشی خود رمز عبور بگذارید.",
  "mobile.appLock.pinSetup.title": "کد PIN",
  "mobile.appLock.pinSetup.enter": "یک PIN چهاررقمی جدید وارد کنید",
  "mobile.appLock.pinSetup.confirm": "PIN را دوباره وارد کنید",
  "mobile.appLock.pinSetup.mismatch": "کدهای PIN یکسان نیستند. دوباره تلاش کنید.",
  "mobile.appLock.pinSetup.saveFailed": "ذخیره PIN ممکن نشد. دوباره تلاش کنید.",
  "mobile.appLock.lock.title": "KiyaCodBots قفل است",
  "mobile.appLock.lock.confirmTitle": "هویت خود را تایید کنید",
  "mobile.appLock.lock.enterPin": "کد PIN خود را وارد کنید",
  "mobile.appLock.lock.unlockPrompt": "باز کردن قفل KiyaCodBots",
  "mobile.appLock.lock.useDevice": "استفاده از {method}",
  "mobile.appLock.lock.unlock": "باز کردن قفل",
  "mobile.appLock.lock.wrongPin": "کد PIN نادرست است.",
  "mobile.appLock.lock.attemptsLeft": {
    one: "PIN نادرست است. {count} تلاش تا خروج باقی مانده.",
    other: "PIN نادرست است. {count} تلاش تا خروج باقی مانده.",
  },
  "mobile.appLock.lock.waitSeconds": {
    one: "تلاش بیش از حد. {count} ثانیه دیگر امتحان کنید.",
    other: "تلاش بیش از حد. {count} ثانیه دیگر امتحان کنید.",
  },
  "mobile.appLock.lock.waitMinutes": {
    one: "تلاش بیش از حد. {count} دقیقه دیگر امتحان کنید.",
    other: "تلاش بیش از حد. {count} دقیقه دیگر امتحان کنید.",
  },
  "mobile.appLock.lock.checkFailed": "بررسی PIN ممکن نشد. دوباره تلاش کنید.",
  "mobile.appLock.lock.pinMissing": "این گوشی PINی برای KiyaCodBots ندارد. برای بازنشانی قفل، خارج شوید.",
  "mobile.appLock.lock.loadFailed": "خواندن تنظیمات قفل برنامه ممکن نشد.",
  "mobile.appLock.lock.retry": "تلاش مجدد",
  "mobile.appLock.lock.forgotPin": "PIN را فراموش کرده‌اید؟",
  "mobile.appLock.lock.signOut": "خروج",
  "mobile.appLock.lock.signOutTitle": "از KiyaCodBots خارج شوید؟",
  "mobile.appLock.lock.signOutBody":
    "قفل برنامه حذف و از این گوشی خارج می‌شوید. برای اتصال دوباره، کد جدید را از KiyaCodBots دسکتاپ اسکن کنید.",
  "mobile.appLock.lock.delete": "حذف رقم",
  "mobile.appLock.lock.progress": { one: "{count} از ۴ رقم وارد شد", other: "{count} از ۴ رقم وارد شد" },
} as const satisfies PartialTranslation<typeof source>;
