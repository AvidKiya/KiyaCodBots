import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "OpenBot نتوانست شروع به کار کند",
  "startup.failedBody":
    "{message}\n\nداده‌های محلی شما بازنشانی یا بازنویسی نشده است. برای مراحل بازیابی به راهنمای عیب‌یابی مراجعه کنید.",
  "startup.damagedDataBody":
    "داده‌های OpenBot روی این رایانه آسیب دیده و قابل باز کردن نیست. داده‌های محلی شما پاک نشده است.\n\nپوشه داده‌های OpenBot را حذف نکنید. پیش از تلاش دوباره یک نسخه پشتیبان از آن تهیه کنید. اگر برنامه پس از چند تلاش باز نشد، پنجره بازیابی نمایش داده می‌شود.",
  "startup.archiveChangedTitle": "فایل‌های OpenBot تغییر کرده‌اند",
  "startup.archiveChangedBody":
    "برنامه دیگری فایل app.asar مربوط به OpenBot را تغییر داده است. برنامه اکنون اجرا می‌شود، اما پس از بستن دوباره باز نخواهد شد.\n\nبرای تعمیر، OpenBot را دوباره نصب کنید. داده‌های محلی شما حفظ می‌شوند.",
  "startup.archiveChangedDownload": "دانلود OpenBot",
  "startup.filesDamagedBody":
    "برخی از فایل‌های OpenBot آسیب دیده یا گم شده‌اند.\n\nبرای تعمیر، OpenBot را دوباره نصب کنید. داده‌های محلی شما حفظ می‌شوند.",
  "startup.newerDataUpdatingTitle": "در حال به‌روزرسانی OpenBot",
  "startup.newerDataUpdatingBody":
    "نسخه جدیدتری از OpenBot داده‌های شما را ذخیره کرده است. برنامه آخرین نسخه را نصب کرده و دوباره باز می‌شود.\n\nداده‌های محلی شما بازنشانی نشده است.",
  "startup.newerDataTitle": "آخرین نسخه OpenBot را نصب کنید",
  "startup.newerDataBody":
    "نسخه جدیدتری از OpenBot داده‌های شما را ذخیره کرده و این نسخه ({version}) قادر به باز کردن آن نیست. برای ادامه، آخرین نسخه را نصب کنید.\n\nداده‌های محلی شما محفوظ مانده است.",
  "startup.newerDataDownload": "دانلود OpenBot",
  "startup.newerDataGuide": "باز کردن راهنما",
  "startup.newerDataQuit": "خروج",
  "startup.newerDataLoopTitle": "آخرین نسخه OpenBot باز نشد",
  "startup.newerDataLoopBody":
    "نسخه جدیدتری از OpenBot داده‌های شما را ذخیره کرده است و نسخه ({version}) آن را نمی‌خواند. نسخه {loopVersion} چند بار پیاپی پیش از باز شدن متوقف شد و دوباره نصب نمی‌شود.\n\nپس از انتشار نسخه جدیدتر از {loopVersion} آن را نصب کنید. داده‌های محلی شما محفوظ است.",
  "startup.newerDataReleases": "نمایش نسخه‌ها",
  "startup.windowBlockedTitle": "OpenBot نتوانست پنجرهٔ خود را باز کند",
  "startup.windowBlockedBody":
    "احتمالاً نرم‌افزار امنیتی روی این رایانه پنجرهٔ OpenBot را متوقف کرده است. آخرین نسخهٔ OpenBot را نصب کنید و دوباره اجرا کنید. اگر OpenBot همچنان باز نشد، OpenBot.exe را به‌عنوان برنامهٔ مورد اعتماد در نرم‌افزار امنیتی خود اضافه کنید. Smart App Control در Windows Security گزینه‌ای برای این کار ندارد.\n\nداده‌های محلی شما بازنشانی یا بازنویسی نشده‌اند.",
  "startup.windowBlockedUpdatingBody":
    "احتمالاً نرم‌افزار امنیتی روی این رایانه پنجرهٔ OpenBot را متوقف کرده است. OpenBot آخرین نسخه را نصب می‌کند و دوباره باز می‌شود.\n\nداده‌های محلی شما بازنشانی یا بازنویسی نشده‌اند.",
  "startup.recoveryWindowTitle": "بازیابی OpenBot",
  "startup.recoveryTitle": "OpenBot باز نشد",
  "startup.recoveryBody": {
    one: "نسخه {version} از OpenBot پیش از باز شدن {count} بار متوقف شد. داده‌های محلی شما محفوظ است.",
    other: "نسخه {version} از OpenBot پیش از باز شدن {count} بار متوقف شد. داده‌های محلی شما محفوظ است.",
  },
  "startup.recoveryHint":
    "دوباره تلاش کنید یا آخرین نسخه سالم را نصب نمایید. برای دریافت کمک، فایل عیب‌یابی را خروجی بگیرید.",
  "startup.recoveryHintLatest":
    "نسخه قدیمی‌تری که داده‌های شما را بخواند یافت نشد. دوباره تلاش کنید یا آخرین نسخه را نصب نمایید.",
  "startup.recoveryHintDamagedData":
    "داده‌های OpenBot روی این رایانه آسیب دیده است. پوشه داده‌ها را حذف نکنید؛ از آن کپی بگیرید و فایل عیب‌یابی را خروجی بگیرید.",
  "startup.recoveryRetry": "تلاش دوباره",
  "startup.recoveryPreviousVersion": "دانلود نسخه قبلی",
  "startup.recoveryLatestVersion": "دانلود آخرین نسخه",
  "startup.recoveryExportDiagnostics": "خروجی عیب‌یابی",
  "startup.recoveryOpenDataFolder": "باز کردن پوشه داده‌ها",
  "startup.recoveryQuit": "خروج",
  "startup.recoveryDiagnosticsSaved": "فایل عیب‌یابی ذخیره شد.",
  "startup.recoveryActionFailed": "OpenBot نتوانست این کار را انجام دهد.",
  "startup.databaseCheckTitle": "در حال بررسی پایگاه داده",
  "startup.databaseCheckBody":
    "OpenBot پیش از باز شدن داده‌های شما را بررسی می‌کند. در پایگاه داده‌های بزرگ، این کار ممکن است چند دقیقه طول بکشد.",
} as const satisfies PartialTranslation<typeof source>;
