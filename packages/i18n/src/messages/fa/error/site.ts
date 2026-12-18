import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/site";

export const messages = {
  "error.site.absolutePath": "یک مسیر مطلق برای پوشه سایت انتخاب کنید.",
  "error.site.rootSymlink": "لینک‌های نمادین (Symlink) در سایت‌های میزبانی‌شده مجاز نیستند.",
  "error.site.notDirectory": "منبع سایت باید یک پوشه باشد.",
  "error.site.outsideWorkspace": "سایت باید داخل فضای کاری عامل یا پوشه مشترک KiyaCodBots باشد.",
  "error.site.packageJsonInvalid": "فایل package.json سایت نامعتبر است.",
  "error.site.astroServerOutput": "Astro باید از خروجی ایستا (static) استفاده کند.",
  "error.site.astroAdapter": "آداپتورهای سروری Astro و ادغام React مجاز نیستند.",
  "error.site.astroApiRoutes": "مسیرهای API و اکشن‌های سروری Astro مجاز نیستند.",
  "error.site.astroMiddleware": "میان‌افزار و کد سروری Astro مجاز نیستند.",
  "error.site.astroNotBuilt": "ابتدا پروژه Astro را بسازید؛ پوشه dist/ الزامی است.",
  "error.site.astroDistNotDirectory": "dist/ باید یک پوشه واقعی باشد.",
  "error.site.astroDistOutside": "dist/ باید داخل پوشه پروژه باشد.",
  "error.site.directoryOutsideRoot": "پوشه‌های سایت باید داخل ریشه منبع بمانند.",
  "error.site.siteTooLarge": "حجم سایت از سقف ۲ مگابایت بیشتر است.",
  "error.site.missingIndex": "ریشه سایت باید شامل index.html باشد.",
  "error.site.symlink": "لینک نمادین مجاز نیست: {name}",
  "error.site.unsupportedEntry": "ورودی پشتیبانی‌نشده: {name}",
  "error.site.tooManyFiles": "هر سایت حداکثر {limit} فایل می‌تواند داشته باشد.",
  "error.site.hiddenFile": "فایل‌های مخفی مجاز نیستند: {path}",
  "error.site.unsafePath": "این مسیر فایل مجاز نیست: {path}",
  "error.site.secretFile": "اعتبارنامه‌ها، کلیدهای خصوصی و کد سرور مجاز نیستند: {path}",
  "error.site.fileType": "این نوع فایل مجاز نیست: {path}",
  "error.site.fileOutsideRoot": "فایل‌های سایت باید داخل ریشه منبع باشند: {path}",
  "error.site.fileTooLarge": "حجم فایل از سقف ۱ مگابایت بیشتر است: {path}",
  "error.site.serverLimit": {
    one: "سقف {count} سایت فعال این سرور پر است. یک سایت را حذف کنید یا طرح را ارتقا دهید.",
    other: "سقف {count} سایت فعال این سرور پر است. یک سایت را حذف کنید یا طرح را ارتقا دهید.",
  },
  "error.site.sharedLimit": "ظرفیت مشترک سایت‌های فعال سرورهای بدون طرح پر است.",
  "error.site.accountLimit": "سقف کل سایت‌های فعال حساب ({count}) پر است.",
  "error.site.unlinkedLimit": {
    one: "سقف {count} سایت فعال این حساب پر است.",
    other: "سقف {count} سایت فعال این حساب پر است.",
  },
} as const satisfies PartialTranslation<typeof source>;
