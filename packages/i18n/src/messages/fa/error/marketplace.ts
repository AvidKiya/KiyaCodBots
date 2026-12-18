import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/marketplace";

export const messages = {
  "error.marketplace.timezoneInvalid": "منطقه زمانی محلی نامعتبر است.",
  "error.marketplace.installedAgentMissing": "عامل نصب‌شده دیگر وجود ندارد.",
  "error.marketplace.differentListing": "این عامل محلی از مورد دیگری در مارکت‌پلیس نصب شده است.",
  "error.marketplace.marketplaceAvatarInvalid": "آواتار عامل مارکت‌پلیس نامعتبر است.",
  "error.marketplace.shareCardInvalid": "کارت اشتراک‌گذاری نامعتبر است.",
  "error.marketplace.cannotPublish": "انتشار این عامل ممکن نیست.",
  "error.marketplace.templateName": {
    one: "نامی با طول ۱ تا {count} نویسه انتخاب کنید.",
    other: "نامی با طول ۱ تا {count} نویسه انتخاب کنید.",
  },
  "error.marketplace.templateRole": {
    one: "نقش بیش از {count} نویسه است؛ کوتاه‌ترش کنید.",
    other: "نقش بیش از {count} نویسه است؛ کوتاه‌ترش کنید.",
  },
  "error.marketplace.templateNoInstructions": "پیش از انتشار دستورالعمل‌های عامل را اضافه کنید.",
  "error.marketplace.templateInstructions": {
    one: "دستورالعمل‌ها بیش از {count} نویسه هستند؛ کوتاه‌ترشان کنید.",
    other: "دستورالعمل‌ها بیش از {count} نویسه هستند؛ کوتاه‌ترشان کنید.",
  },
  "error.marketplace.templateAvatar": "آواتار این عامل معتبر نیست؛ دوباره انتخابش کنید.",
  "error.marketplace.templateSkills": {
    one: "حداکثر {count} مهارت قابل انتشار است.",
    other: "حداکثر {count} مهارت قابل انتشار است.",
  },
  "error.marketplace.templateLocalSkills": {
    one: "حداکثر {count} مهارت محلی قابل انتشار است.",
    other: "حداکثر {count} مهارت محلی قابل انتشار است.",
  },
  "error.marketplace.templateSkill": "مهارت «{name}» قابل انتشار نیست؛ نام و SKILL.md آن را بررسی کنید.",
  "error.marketplace.templateRoutines": {
    one: "حداکثر {count} روتین قابل انتشار است.",
    other: "حداکثر {count} روتین قابل انتشار است.",
  },
  "error.marketplace.templateRoutine": {
    one: "روتین «{name}» به نام حداکثر {count} نویسه‌ای و دستورالعمل نیاز دارد.",
    other: "روتین «{name}» به نام حداکثر {count} نویسه‌ای و دستورالعمل نیاز دارد.",
  },
  "error.marketplace.templateRoutineNoName": "بدون نام",
  "error.marketplace.templateTooLarge": "حجم عامل برای انتشار بیش از حد زیاد است.",
  "error.marketplace.linkInvalid": "لینک عامل نامعتبر است.",
  "error.marketplace.changedSinceOpened": "این عامل پس از باز شدن تغییر کرده است؛ لینک را دوباره باز کنید.",
  "error.marketplace.avatarInvalid": "آواتار عامل نامعتبر است.",
  "error.marketplace.secretInName": "اطلاعات محرمانه یا ایمیل را از نام حذف کنید.",
  "error.marketplace.secretInTitle": "اطلاعات محرمانه یا ایمیل را از عنوان حذف کنید.",
  "error.marketplace.secretInInstructions": "اطلاعات محرمانه یا ایمیل را از دستورالعمل‌ها حذف کنید.",
  "error.marketplace.secretInRoutine": "اطلاعات محرمانه یا ایمیل را از روتین «{name}» حذف کنید.",
  "error.marketplace.secretInSkill": "اطلاعات محرمانه یا ایمیل را از مهارت «{name}» حذف کنید.",
  "error.marketplace.savedSecretInName": "نام شامل یکی از رمزهای ذخیره‌شده در KiyaCodBots است؛ آن را تغییر دهید.",
  "error.marketplace.savedSecretInTitle": "عنوان شامل یکی از رمزهای ذخیره‌شده در KiyaCodBots است؛ آن را تغییر دهید.",
  "error.marketplace.savedSecretInInstructions":
    "دستورالعمل شامل یکی از رمزهای ذخیره‌شده در KiyaCodBots است؛ آن را تغییر دهید.",
  "error.marketplace.savedSecretInRoutine": "روتین «{name}» شامل رمز ذخیره‌شده است؛ آن را تغییر دهید.",
  "error.marketplace.savedSecretInSkill": "مهارت «{name}» شامل رمز ذخیره‌شده است؛ آن را تغییر دهید.",
  "error.marketplace.catalogLoadFailed": "بارگذاری مارکت‌پلیس ممکن نشد؛ دوباره تلاش کنید.",
  "error.marketplace.templateUnreadable": "خواندن این عامل اشتراکی ممکن نشد.",
} as const satisfies PartialTranslation<typeof source>;
