import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/mobile/shared";

export const messages = {
  "mobile.shared.crop.choose": "انتخاب",
  "mobile.shared.crop.label": "برش تصویر",
  "mobile.shared.crop.hint": "برای جابه‌جایی بکشید. با دو انگشت مقیاس را تغییر دهید.",
  "mobile.shared.splash.loading": "در حال بارگذاری حساب",
  "mobile.shared.photo.openFailed": "باز کردن این تصویر ممکن نشد. دوباره تلاش کنید.",
  "mobile.shared.photo.tooLarge": "کوچک‌سازی این تصویر ممکن نشد. تصویر ساده‌تری برگزینید.",
  "mobile.shared.save.changes": "ذخیره تغییرات",
  "mobile.shared.permission.openSettings": "باز کردن تنظیمات",
  "mobile.shared.permission.notNow": "فعلاً نه",
  "mobile.shared.permission.camera.title": "دسترسی به دوربین خاموش است",
  "mobile.shared.permission.camera.body":
    "برای اسکن کد و عکس گرفتن، دسترسی دوربین KiyaCodBots را در تنظیمات روشن کنید.",
  "mobile.shared.permission.microphone.title": "میکروفون خاموش است",
  "mobile.shared.permission.microphone.body":
    "برای دیکته و گفتگو، دسترسی میکروفون KiyaCodBots را در تنظیمات روشن کنید.",
  "mobile.shared.permission.photos.title": "دسترسی به تصاویر خاموش است",
  "mobile.shared.permission.photos.body": "برای ذخیره و پیوست عکس، دسترسی تصاویر KiyaCodBots را در تنظیمات روشن کنید.",
  "mobile.shared.permission.notifications.title": "اعلان‌ها خاموش هستند",
  "mobile.shared.permission.notifications.body":
    "برای دریافت پاسخ‌ها و درخواست‌ها، اعلان‌های KiyaCodBots را در تنظیمات روشن کنید.",
  "mobile.shared.permission.location.title": "دسترسی به موقعیت خاموش است",
  "mobile.shared.permission.location.body": "برای اشتراک موقعیت مکانی، دسترسی KiyaCodBots را در تنظیمات روشن کنید.",
  "mobile.shared.unavailable.permissionTitle": "برای نقش شما در دسترس نیست",
  "mobile.shared.unavailable.permissionBody": "از مالک یا مدیر این سرور درخواست کنید.",
  "mobile.shared.unavailable.updateTitle": "این سرور نیاز به به‌روزرسانی دارد",
  "mobile.shared.unavailable.updateBody": "برای استفاده روی گوشی، KiyaCodBots این سرور را به‌روز کنید.",
  "mobile.shared.unavailable.offlineTitle": "این سرور آفلاین است",
  "mobile.shared.unavailable.offlineBody": "پس از اتصال سرور نمایش داده می‌شود.",
} as const satisfies PartialTranslation<typeof source>;
